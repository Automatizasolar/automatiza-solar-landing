import Anthropic from "@anthropic-ai/sdk";
import { estaViva, responde, type Mensaje } from "@/lib/prueba/asistente";

/**
 * El chat en vivo de la página («Escríbele como si fueras tu cliente»).
 *
 * GET  dice si el chat está encendido. Si no hay clave de Claude, la página muestra el ejemplo grabado.
 * POST recibe la conversación y devuelve la respuesta y la ficha del tablero. Aquí no se guarda nada.
 *
 * Frenos al gasto: 14 mensajes por conversación, 400 letras por mensaje, 40 mensajes por hora desde una
 * misma dirección y 400 por hora en total. Los dos últimos viven en la memoria de cada servidor, así que
 * son un freno y no un tope exacto: el tope de verdad es el límite de gasto mensual de la clave en la
 * consola de Claude. PRUEBA_EN_VIVO=no en Vercel apaga el chat sin tocar el código.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 45;

const MAX_MENSAJES = 14;
const MAX_LETRAS = 400;
const HORA = 3_600_000;
const POR_PERSONA = 40;
const EN_TOTAL = 400;

const cuentas = new Map<string, { n: number; hasta: number }>();
function pasa(llave: string, tope: number) {
  const ahora = Date.now();
  if (cuentas.size > 5_000) for (const [k, c] of cuentas) if (c.hasta < ahora) cuentas.delete(k);
  const c = cuentas.get(llave);
  if (!c || c.hasta < ahora) {
    cuentas.set(llave, { n: 1, hasta: ahora + HORA });
    return true;
  }
  c.n += 1;
  return c.n <= tope;
}

const responder = (cuerpo: unknown, status = 200) =>
  Response.json(cuerpo, { status, headers: { "cache-control": "no-store" } });

export function GET() {
  return responder({ viva: estaViva() });
}

function lee(cuerpo: unknown): Mensaje[] | null {
  const lista = (cuerpo as { mensajes?: unknown } | null)?.mensajes;
  if (!Array.isArray(lista) || !lista.length || lista.length > MAX_MENSAJES * 4) return null;
  const salida: Mensaje[] = [];
  for (const m of lista) {
    const de = m?.de, t = typeof m?.texto === "string" ? m.texto.replace(/\s+/g, " ").trim() : "";
    if ((de !== "cliente" && de !== "asistente") || !t || t.length > MAX_LETRAS * 2) return null;
    salida.push({ de, texto: de === "cliente" ? t.slice(0, MAX_LETRAS) : t });
  }
  return salida.at(-1)?.de === "cliente" ? salida : null;
}

export async function POST(req: Request) {
  if (!estaViva()) return responder({ motivo: "apagada" }, 503);

  // Solo desde la propia página: otro sitio no puede usar este chat.
  const origen = req.headers.get("origin") ?? "";
  if (!URL.canParse(origen) || new URL(origen).host !== req.headers.get("host")) return responder({ motivo: "origen" }, 403);

  const mensajes = lee(await req.json().catch(() => null));
  if (!mensajes) return responder({ motivo: "formato" }, 400);
  if (mensajes.filter((m) => m.de === "cliente").length > MAX_MENSAJES) return responder({ motivo: "tope" }, 429);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sin-ip";
  if (!pasa(ip, POR_PERSONA) || !pasa("total", EN_TOTAL)) return responder({ motivo: "tope" }, 429);

  try {
    return responder(await responde(mensajes));
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) console.error("[prueba] Claude pidió esperar (429)");
    else if (e instanceof Anthropic.APIError) console.error(`[prueba] Claude respondió ${e.status}: ${e.name}`);
    else console.error("[prueba] falló:", e instanceof Error ? e.message : "error");
    return responder({ motivo: "falla" }, 503);
  }
}

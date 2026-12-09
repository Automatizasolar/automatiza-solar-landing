/**
 * La landing avisa aquí apenas alguien reserva (desde el 9 de diciembre de 2026).
 * Se le pasa al agente de WhatsApp junto con la IP y el navegador de la persona,
 * que este servidor sí ve. El agente ya recibe la reserva de Calendly y se la manda
 * a Meta por la API de conversiones, cifrada (ver agente-whatsapp/lib/meta.ts).
 * Va por el mismo dominio para que los bloqueadores de anuncios no lo corten.
 * Siempre responde 204: a la persona no le cambia nada si algo falla.
 */
const AGENTE = "https://automatiza-solar-agente.vercel.app/api/reserva-web";

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : undefined);

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const video = b.video && typeof b.video === "object" ? (b.video as Record<string, unknown>) : undefined;
  const datos = {
    invitee: texto(b.invitee, 200),
    fbp: texto(b.fbp, 120),
    fbc: texto(b.fbc, 600),
    url: texto(b.url, 600),
    cookies: texto(b.cookies, 12),
    video: video ? { video: texto(video.video, 12), video_porcentaje: Number(video.video_porcentaje) || undefined } : undefined,
    ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || undefined,
    ua: texto(req.headers.get("user-agent") ?? undefined, 512),
  };
  if (!datos.invitee) return new Response(null, { status: 400 });
  try {
    await fetch(AGENTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    // El agente igual manda la reserva sin estos datos (como evento «other»).
  }
  return new Response(null, { status: 204 });
}

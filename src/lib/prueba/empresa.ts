/**
 * La empresa de ejemplo del chat en vivo de la página (la misma del VSL v3). No existe:
 * los kits y los precios son inventados para la prueba y la página lo dice.
 * El asistente solo puede decir precios que estén en esta tabla (lo revisa asistente.ts).
 */
export const EMPRESA = { nombre: "SolarCaribe Energía", asistente: "Sol", ciudad: "Barranquilla" };

export type Kit = {
  id: "1" | "2" | "3" | "4";
  paneles: number;
  kwp: string;
  /** Hasta cuánto paga de luz al mes la casa o el negocio al que le sirve. */
  desde: number;
  hasta: number;
  precio: number;
  conBateria: number;
};

export const KITS: Kit[] = [
  { id: "1", paneles: 4, kwp: "2,5", desde: 0, hasta: 300_000, precio: 11_900_000, conBateria: 23_500_000 },
  { id: "2", paneles: 6, kwp: "3,7", desde: 300_000, hasta: 550_000, precio: 15_900_000, conBateria: 29_400_000 },
  { id: "3", paneles: 10, kwp: "6,2", desde: 550_000, hasta: 900_000, precio: 23_800_000, conBateria: 41_200_000 },
  { id: "4", paneles: 16, kwp: "9,8", desde: 900_000, hasta: 1_500_000, precio: 35_600_000, conBateria: 58_900_000 },
];

export const pesos = (n: number) =>
  n >= 1_000_000
    ? `$${new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 }).format(n / 1_000_000)} millones`
    : `$${new Intl.NumberFormat("es-CO").format(n)}`;

// ── La agenda de visitas: el código pone los horarios, no la IA ──

const TZ = "America/Bogota";
/** Festivos de Colombia que caen entre lunes y sábado, hasta diciembre de 2027. */
const FESTIVOS = new Set([
  "2027-01-01", "2027-01-11", "2027-03-22", "2027-03-25", "2027-03-26", "2027-05-01", "2027-05-10", "2027-05-31",
  "2027-06-07", "2027-07-05", "2027-07-20", "2027-08-07", "2027-08-16", "2027-10-18", "2027-11-01", "2027-11-15",
  "2027-12-08", "2027-12-25",
]);

export type Horario = { id: "1" | "2" | "3" | "4"; texto: string };

/** Los dos próximos días hábiles, a las 8:30 a. m. y a las 2:00 p. m. */
export function horarios(ahora = Date.now()): Horario[] {
  const salida: Horario[] = [];
  for (let i = 1; salida.length < 4 && i < 12; i++) {
    const d = new Date(ahora + i * 86_400_000);
    const fecha = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
    const corto = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" }).format(d);
    if (corto === "Sun" || corto === "Sat" || FESTIVOS.has(fecha)) continue;
    const dia = new Intl.DateTimeFormat("es-CO", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" })
      .format(d)
      .replace(",", "");
    for (const hora of ["8:30 a. m.", "2:00 p. m."]) {
      salida.push({ id: String(salida.length + 1) as Horario["id"], texto: `${dia} a las ${hora}` });
    }
  }
  return salida;
}

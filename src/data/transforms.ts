import type { Dataset, Nicho, Producto } from "./types";
import type { Kpi } from "../components/KpiCard";

/* ---------- formateadores ---------- */
const nf0 = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmtInt = (n: number | null | undefined) => (n == null ? "—" : nf0.format(n));
export const fmtKg = (n: number | null | undefined) => (n == null ? "—" : nf1.format(n));
export const fmtMoney = (n: number | null | undefined) => (n == null ? "—" : `$ ${nf0.format(n)}`);
export const fmtPct = (n: number | null | undefined, dec: 1 | 2 = 1) =>
  n == null ? "—" : `${dec === 2 ? nf2.format(n) : nf1.format(n)}%`;
export const fmtSignedPct = (n: number | null | undefined, dec: 1 | 2 = 1) => {
  if (n == null) return "—";
  return `${n > 0 ? "+" : ""}${dec === 2 ? nf2.format(n) : nf1.format(n)}%`;
};

export const fmtAxisMoney = (v: number) => {
  const a = Math.abs(v);
  if (a >= 1e9) return `${(v / 1e9).toFixed(1)}MM`;
  if (a >= 1e6) return `${(v / 1e6).toFixed(0)}M`;
  if (a >= 1e3) return `${(v / 1e3).toFixed(0)}k`;
  return `${v}`;
};
export const fmtAxisKg = (v: number) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (a >= 1e3) return `${(v / 1e3).toFixed(0)}k`;
  return `${v}`;
};

/* ---------- series ---------- */
export interface MesSerie {
  mes: string;
  mesCorto: string;
  venta2024: number | null;
  real2025: number | null;
  presupuesto2026: number | null;
  real2026: number | null;
}

export interface KilosSerie extends MesSerie {
  crecimiento2026: number | null;
  proyeccion1_2027: number | null;
  proyeccion2_asesores: number | null;
  totalMes: number | null;
}

export interface ZonaSerie {
  mes: string;
  risaralda: number | null;
  cartago: number | null;
  valle1: number | null;
  valle2: number | null;
  totalMes: number | null;
  proyeccion1: number | null;
  proyeccion2: number | null;
  variacion1: number | null;
  variacion2: number | null;
}

export interface CrecimientoRow {
  mes: string;
  crecimiento: number | null;
}

export interface CumplimientoRow {
  nombre: string;
  presupuesto: number;
  cumplimiento: number;
  color: string;
}

export interface NichoRow {
  nombre: string;
  kilos: number;
  pct: number;
}

export interface CanalMesRow {
  mes: string;
  terrazas2026: number | null;
  comercial2026: number | null;
  terrazas2025: number | null;
  comercial2025: number | null;
  pct2026: number | null;
}

export interface CanalAnualRow {
  year: number;
  terrazas: number;
  comercializadora: number;
  total: number;
}

export interface DashboardData {
  kpis: Kpi[];
  pesosSeries: MesSerie[];
  kilosSeries: KilosSerie[];
  crecimiento: CrecimientoRow[];
  zonas: ZonaSerie[];
  cumplimientos: CumplimientoRow[];
  nichos: NichoRow[];
  productos: Producto[];
  canalMeses: CanalMesRow[];
  canalAnual: CanalAnualRow[];
  canalResumen: {
    terrazas2026: number;
    comercial2026: number;
    participacion2026: number;
    terrazas2025: number;
    comercial2025: number;
  };
}

export function buildDashboard(d: Dataset): DashboardData {
  const pesosSeries: MesSerie[] = d.pesos.meses.map((mes, i) => ({
    mes,
    mesCorto: mes.slice(0, 3),
    venta2024: d.pesos.venta2024[i] ?? null,
    real2025: d.pesos.real2025[i] ?? null,
    presupuesto2026: d.pesos.presupuesto2026[i] ?? null,
    real2026: d.pesos.real2026[i] ?? null,
  }));

  const kilosSeries: KilosSerie[] = d.kilos.meses.map((mes, i) => ({
    mes,
    mesCorto: mes.slice(0, 3),
    venta2024: d.kilos.venta2024[i] ?? null,
    real2025: d.kilos.real2025[i] ?? null,
    presupuesto2026: d.kilos.presupuesto2026[i] ?? null,
    real2026: d.kilos.real2026[i] ?? null,
    crecimiento2026: d.kilos.crecimiento2026[i] ?? null,
    proyeccion1_2027: d.kilos.proyeccion1_2027[i] ?? null,
    proyeccion2_asesores: d.kilos.proyeccion2_asesores[i] ?? null,
    totalMes: d.kilos.totalMes[i] ?? null,
  }));

  const zonas: ZonaSerie[] = d.kilos.meses.map((mes, i) => ({
    mes: mes.slice(0, 3),
    risaralda: d.kilos.zonas.risaralda25[i] ?? null,
    cartago: d.kilos.zonas.cartago30[i] ?? null,
    valle1: d.kilos.zonas.valle1_25[i] ?? null,
    valle2: d.kilos.zonas.valle2_30[i] ?? null,
    totalMes: d.kilos.totalMes[i] ?? null,
    proyeccion1: d.kilos.proyeccion1_2027[i] ?? null,
    proyeccion2: d.kilos.proyeccion2_asesores[i] ?? null,
    variacion1: d.kilos.variacion1[i] ?? null,
    variacion2: d.kilos.variacion2[i] ?? null,
  }));

  const crecimiento: CrecimientoRow[] = kilosSeries
    .filter((s) => s.real2026 != null)
    .map((s) => ({ mes: s.mesCorto, crecimiento: s.crecimiento2026 }));

  const cumplimientos: CumplimientoRow[] = [
    { nombre: "Presupuesto 1", presupuesto: d.cierre.presupuesto1, cumplimiento: d.cierre.cumplimiento1, color: "#10b981" },
    { nombre: "Presupuesto 2", presupuesto: d.cierre.presupuesto2, cumplimiento: d.cierre.cumplimiento2, color: "#f59e0b" },
  ];

  const nichos: NichoRow[] = d.nichos.map((n: Nicho) => ({
    nombre: n.nombre,
    kilos: n.kilos,
    pct: d.nichosTotal ? (n.kilos / d.nichosTotal) * 100 : 0,
  }));

  const canalMeses: CanalMesRow[] = d.canales.meses.map((mes, i) => ({
    mes: mes.length > 3 ? mes.slice(0, 3) : mes,
    terrazas2026: d.canales.terrazas["2026"][i] ?? null,
    comercial2026: d.canales.comercializadora["2026"][i] ?? null,
    terrazas2025: d.canales.terrazas["2025"][i] ?? null,
    comercial2025: d.canales.comercializadora["2025"][i] ?? null,
    pct2026: d.canales.participacion2026[i] ?? null,
  }));

  const canalAnual: CanalAnualRow[] = [2022, 2023, 2024, 2025, 2026].map((y) => {
    const t = d.canales.totales.terrazas[String(y)] ?? 0;
    const c = d.canales.totales.comercializadora[String(y)] ?? 0;
    return { year: y, terrazas: t, comercializadora: c, total: t + c };
  });

  const t26 = d.canales.totales.terrazas["2026"] ?? 0;
  const c26 = d.canales.totales.comercializadora["2026"] ?? 0;
  const canalResumen = {
    terrazas2026: t26,
    comercial2026: c26,
    participacion2026: d.canales.totales.participacion2026 ?? (t26 ? (c26 / t26) * 100 : 0),
    terrazas2025: d.canales.totales.terrazas["2025"] ?? 0,
    comercial2025: d.canales.totales.comercializadora["2025"] ?? 0,
  };

  const c = d.cierre;
  const kpis: Kpi[] = [
    {
      label: "Como cerramos",
      value: fmtKg(c.asiCerramos),
      detail: "Noviembre 2026 · kilos",
      icon: "package",
      positive: true,
      accent: "#2563eb",
      raw: { n: c.asiCerramos, fmt: "kg", suffix: " kg" },
    },
    {
      label: "Cumplimiento Ppto 1",
      value: fmtPct(c.cumplimiento1, 2),
      detail: `Meta ${fmtKg(c.presupuesto1)} kg`,
      icon: "target",
      positive: c.cumplimiento1 >= 100,
      accent: "#10b981",
      raw: { n: c.cumplimiento1, fmt: "pct2" },
    },
    {
      label: "Cumplimiento Ppto 2",
      value: fmtPct(c.cumplimiento2, 2),
      detail: `Meta ${fmtKg(c.presupuesto2)} kg`,
      icon: "target",
      positive: c.cumplimiento2 >= 100,
      accent: "#f59e0b",
      raw: { n: c.cumplimiento2, fmt: "pct2" },
    },
    {
      label: "Crecimiento A/A",
      value: fmtSignedPct(c.crecimientoAA, 2),
      detail: `vs ${fmtKg(c.comparativo2025)} kg en nov 2025`,
      icon: "trending",
      positive: c.crecimientoAA >= 0,
      accent: "#10b981",
      raw: { n: c.crecimientoAA, fmt: "pct2" },
    },
    {
      label: "Crecimiento M/M",
      value: fmtSignedPct(c.crecimientoMM, 2),
      detail: "vs octubre 2026 (calculado)",
      icon: "trending",
      positive: (c.crecimientoMM ?? 0) >= 0,
      accent: "#06b6d4",
      raw: { n: c.crecimientoMM ?? 0, fmt: "pct2" },
    },
    {
      label: "Valor neto local",
      value: fmtMoney(c.valorNeto),
      detail: `Utilidad ${fmtMoney(c.utilidad)} · margen ${fmtPct(c.margen, 2)}`,
      icon: "scale",
      positive: true,
      accent: "#8b5cf6",
      raw: { n: c.valorNeto, fmt: "money" },
    },
  ];

  return {
    kpis,
    pesosSeries,
    kilosSeries,
    crecimiento,
    zonas,
    cumplimientos,
    nichos,
    productos: d.productos,
    canalMeses,
    canalAnual,
    canalResumen,
  };
}

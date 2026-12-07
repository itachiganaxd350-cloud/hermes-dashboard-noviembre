import { useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import type { ZonaSerie } from "../data/transforms";
import { fmtAxisKg, fmtKg } from "../data/transforms";

interface Props {
  zonas: ZonaSerie[];
  totales: { proyeccion1_2027: number; proyeccion2_asesores: number; totalMes: number };
}

type Vista = "zonas" | "proyecciones" | "variacion";

const ZONAS = [
  { key: "risaralda" as const, nombre: "Risaralda 25%", color: "#3b82f6" },
  { key: "cartago" as const, nombre: "Cartago 30%", color: "#8b5cf6" },
  { key: "valle1" as const, nombre: "Valle 1 · 25%", color: "#06b6d4" },
  { key: "valle2" as const, nombre: "Valle 2 · 30%", color: "#10b981" },
];

export function ProyeccionZonas({ zonas, totales }: Props) {
  const [vista, setVista] = useState<Vista>("zonas");
  const [verTabla, setVerTabla] = useState(false);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="seg">
          {(
            [
              ["zonas", "Por zonas"],
              ["proyecciones", "Proyección 1 vs 2"],
              ["variacion", "Variación"],
            ] as [Vista, string][]
          ).map(([v, label]) => (
            <button key={v} className={`seg-btn ${vista === v ? "active" : ""}`} onClick={() => setVista(v)}>
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[hsl(var(--color-muted))]">
          <span className="rounded-full border border-[hsl(var(--color-border))] px-2.5 py-1">
            Proy. 1: <span className="font-mono font-semibold text-[hsl(var(--color-text))]">{fmtKg(totales.proyeccion1_2027)}</span>
          </span>
          <span className="rounded-full border border-[hsl(var(--color-border))] px-2.5 py-1">
            Proy. 2 asesores: <span className="font-mono font-semibold text-[hsl(var(--color-text))]">{fmtKg(totales.proyeccion2_asesores)}</span>
          </span>
          <span className="rounded-full border border-[hsl(var(--color-border))] px-2.5 py-1">
            Total mes: <span className="font-mono font-semibold text-[hsl(var(--color-text))]">{fmtKg(totales.totalMes)}</span>
          </span>
        </div>
      </div>

      {vista === "zonas" && (
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={zonas} margin={{ left: 0, right: 8, top: 8, bottom: 0 }} barCategoryGap="24%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={0} />
            <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} width={52} tickFormatter={(v) => fmtAxisKg(Number(v))} />
            <Tooltip formatter={(v: unknown) => `${fmtKg(Number(v))} kg`} labelStyle={{ fontWeight: 700 }} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            {ZONAS.map((z) => (
              <Bar key={z.key} dataKey={z.key} name={z.nombre} stackId="zonas" fill={z.color} maxBarSize={34} />
            ))}
            <Line type="monotone" dataKey="totalMes" name="Total mes" stroke="#0f172a" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      )}

      {vista === "proyecciones" && (
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={zonas} margin={{ left: 0, right: 8, top: 8, bottom: 0 }} barCategoryGap="26%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={0} />
            <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} width={52} tickFormatter={(v) => fmtAxisKg(Number(v))} />
            <Tooltip formatter={(v: unknown) => `${fmtKg(Number(v))} kg`} labelStyle={{ fontWeight: 700 }} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Bar dataKey="proyeccion1" name="Proyección 1 (2027)" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={22} />
            <Bar dataKey="proyeccion2" name="Proyección 2 asesores" fill="#06b6d4" radius={[4, 4, 0, 0]} maxBarSize={22} />
            <Line type="monotone" dataKey="totalMes" name="Total mes" stroke="#0f172a" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      )}

      {vista === "variacion" && (
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={zonas} margin={{ left: 0, right: 8, top: 8, bottom: 0 }} barCategoryGap="26%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} interval={0} />
            <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} width={52} tickFormatter={(v) => fmtAxisKg(Number(v))} />
            <Tooltip formatter={(v: unknown) => `${fmtKg(Number(v))} kg`} labelStyle={{ fontWeight: 700 }} />
            <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
            <Bar dataKey="variacion1" name="Variación 1" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={22} />
            <Bar dataKey="variacion2" name="Variación 2" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={22} />
          </ComposedChart>
        </ResponsiveContainer>
      )}

      <button
        onClick={() => setVerTabla((p) => !p)}
        className="self-start text-[12px] font-semibold text-[hsl(var(--color-brand))] hover:underline"
      >
        {verTabla ? "Ocultar detalle por mes" : "Ver detalle por mes"}
      </button>

      {verTabla && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[hsl(var(--color-border))]">
                {["Mes", "Risaralda", "Cartago", "Valle 1", "Valle 2", "Total mes", "Proy. 1", "Proy. 2"].map((h, i) => (
                  <th
                    key={h}
                    className={`py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider text-[hsl(var(--color-muted))] ${
                      i === 0 ? "text-left" : "text-right"
                    }`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {zonas.map((z) => (
                <tr key={z.mes} className="border-b border-[hsl(var(--color-border))]/50 hover:bg-[hsl(var(--color-surface))]">
                  <td className="py-1.5 pr-3 font-medium">{z.mes}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{fmtKg(z.risaralda)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{fmtKg(z.cartago)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{fmtKg(z.valle1)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{fmtKg(z.valle2)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono font-semibold tabular-nums">{fmtKg(z.totalMes)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums text-[#8b5cf6]">{fmtKg(z.proyeccion1)}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums text-[#06b6d4]">{fmtKg(z.proyeccion2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[hsl(var(--color-border))] font-bold">
                <td className="py-2 pr-3">TOTAL</td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">
                  {fmtKg(zonas.reduce((a, z) => a + (z.risaralda ?? 0), 0))}
                </td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">
                  {fmtKg(zonas.reduce((a, z) => a + (z.cartago ?? 0), 0))}
                </td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">
                  {fmtKg(zonas.reduce((a, z) => a + (z.valle1 ?? 0), 0))}
                </td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">
                  {fmtKg(zonas.reduce((a, z) => a + (z.valle2 ?? 0), 0))}
                </td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">{fmtKg(totales.totalMes)}</td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">{fmtKg(totales.proyeccion1_2027)}</td>
                <td className="py-2 pr-3 text-right font-mono tabular-nums">{fmtKg(totales.proyeccion2_asesores)}</td>
              </tr>
            </tfoot>
          </table>
          <p className="mt-2 text-[11px] text-[hsl(var(--color-muted))]">
            Zonas según porcentajes del encabezado del archivo (Risaralda 25% · Cartago 30% · Valle 1 25% · Valle 2 30%) ·
            Total mes {fmtKg(totales.totalMes)} kg · Proyección 1 {fmtKg(totales.proyeccion1_2027)} kg · Proyección 2{" "}
            {fmtKg(totales.proyeccion2_asesores)} kg.
          </p>
        </div>
      )}
    </div>
  );
}

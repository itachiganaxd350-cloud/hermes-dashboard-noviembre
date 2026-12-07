export interface CierreNov {
  asiCerramos: number;
  presupuesto1: number;
  cumplimiento1: number;
  presupuesto2: number;
  cumplimiento2: number;
  comparativo2025: number;
  crecimientoAA: number;
  crecimientoMM: number | null;
  utilidad: number;
  valorNeto: number;
  margen: number | null;
}

export interface TotalesPesos {
  venta2024: number;
  real2025: number;
  presupuesto2026: number;
  real2026: number;
}

export interface PesosData {
  meses: string[];
  venta2024: (number | null)[];
  real2025: (number | null)[];
  presupuesto2026: (number | null)[];
  real2026: (number | null)[];
  totales: TotalesPesos;
  ytd: { meses: number; real2026: number; real2025: number; crecimientoPct: number };
}

export interface TotalesKilos {
  venta2024: number;
  real2025: number;
  presupuesto2026: number;
  real2026: number;
  proyeccion1_2027: number;
  proyeccion2_asesores: number;
  totalMes: number;
}

export interface Zonas {
  risaralda25: (number | null)[];
  cartago30: (number | null)[];
  valle1_25: (number | null)[];
  valle2_30: (number | null)[];
}

export interface KilosData {
  meses: string[];
  venta2024: (number | null)[];
  real2025: (number | null)[];
  presupuesto2026: (number | null)[];
  real2026: (number | null)[];
  crecimiento2026: (number | null)[];
  proyeccion1_2027: (number | null)[];
  proyeccion2_asesores: (number | null)[];
  variacionInicial: (number | null)[];
  zonas: Zonas;
  totalMes: (number | null)[];
  variacion1: (number | null)[];
  variacion2: (number | null)[];
  totales: TotalesKilos;
  ytd: {
    meses: number;
    real2026: number;
    real2025: number;
    venta2024: number;
    presupuesto2026: number;
    crecimientoPct: number;
    cumplimientoPct: number;
  };
}

export interface Nicho {
  nombre: string;
  kilos: number;
}

export interface Producto {
  producto: string;
  kilos: number;
  valor: number;
  utilidad: number;
  margen: number;
}

export interface DetalleRow {
  codigo: string;
  producto: string;
  tipoCliente: string;
  margen: number | null;
  utilidad: number | null;
  valor: number | null;
  kilos: number | null;
}

export interface CanalesData {
  terrazas: Record<string, (number | null)[]>;
  comercializadora: Record<string, (number | null)[]>;
  participacion2026: (number | null)[];
  meses: string[];
  totales: {
    terrazas: Record<string, number>;
    comercializadora: Record<string, number>;
    participacion2026: number | null;
  };
  fuente: string;
}

export interface Dataset {
  meta: { titulo: string; periodo: string; fuente: string };
  cierre: CierreNov;
  pesos: PesosData;
  kilos: KilosData;
  nichos: Nicho[];
  nichosTotal: number;
  nichosSuma: number;
  productos: Producto[];
  detalle: DetalleRow[];
  tiposCliente: string[];
  canales: CanalesData;
}

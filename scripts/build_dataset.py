# -*- coding: utf-8 -*-
"""
dataset.json — CIERRE NOVIEMBRE 2026
Fuente: C:\\Users\\ASUS\\Downloads\\CIERRE NOVIEMBRE  2026.xls
Hojas usadas:
  CIERRE NOVIEMBRE          -> cierre + detalle producto x tipo de cliente
  VARIACION EN PESOS AÑO AÑO-> meses -> REAL 2026 en pesos
  VARIACION EN KILOS AÑO AÑO-> cuadro completo + proyección 2027 por zonas
  NICHOS DE MERCADO         -> bloque derecho (noviembre)
  CANALES OCTUBRE           -> terrazas / comercializadora (actualizado a noviembre)
Hojas ignoradas: CIERRE OCTUBRE, CIERRE SEPTIEMBRE, CIERRE SEPTIEMBRE CIUDADES
"""
import json
import os

import xlrd

RUTA = r"C:\Users\ASUS\Downloads\CIERRE NOVIEMBRE  2026.xls"
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "data", "dataset.json")

book = xlrd.open_workbook(RUTA)
sh_c = book.sheet_by_name("CIERRE NOVIEMBRE ")
sh_p = book.sheet_by_name("VARIACION EN PESOS AÑO AÑO ")
sh_k = book.sheet_by_name("VARIACION EN KILOS AÑO AÑO")
sh_n = book.sheet_by_name("NICHOS DE MERCADO ")
sh_ca = book.sheet_by_name("CANALES OCTUBRE ")


def num(sh, r, c):
    v = sh.cell_value(r, c)
    if v == "" or v is None:
        return None
    try:
        f = float(v)
    except (TypeError, ValueError):
        return None
    return int(f) if f.is_integer() else f


def txt(sh, r, c):
    return str(sh.cell_value(r, c)).strip()


def norm(s):
    return " ".join(str(s).upper().split())


def col_index(headers, *needles, exclude=()):
    for i, h in enumerate(headers):
        hh = norm(h)
        if all(n in hh for n in needles) and not any(e in hh for e in exclude):
            return i
    raise KeyError(f"No encuentro columna con {needles} en {headers}")


# ---------------- CIERRE + DETALLE ----------------
detalle = []
fila_resumen = None
for r in range(1, sh_c.nrows):
    tipo = txt(sh_c, r, 6)
    if tipo.upper().startswith("COMO CERRAMOS"):
        fila_resumen = r
        break
    prod = txt(sh_c, r, 2)
    if not prod:
        continue
    tipo_grupo = "EMPLEADOS" if tipo.upper().startswith("EMPLEADO") else tipo
    detalle.append(
        {
            "codigo": txt(sh_c, r, 1),
            "producto": prod,
            "tipoCliente": tipo_grupo,
            "margen": num(sh_c, r, 3),
            "utilidad": num(sh_c, r, 4),
            "valor": num(sh_c, r, 5),
            "kilos": num(sh_c, r, 7),
        }
    )

fr = fila_resumen
utilidad = num(sh_c, fr, 4)
valor_neto = num(sh_c, fr, 5)
cierre = {
    "asiCerramos": num(sh_c, fr, 7),
    "presupuesto1": num(sh_c, fr + 1, 7),
    "cumplimiento1": num(sh_c, fr + 2, 7),
    "presupuesto2": num(sh_c, fr + 3, 7),
    "cumplimiento2": num(sh_c, fr + 4, 7),
    "comparativo2025": num(sh_c, fr + 5, 7),
    "crecimientoAA": num(sh_c, fr + 6, 7),
    "utilidad": utilidad,
    "valorNeto": valor_neto,
    "margen": (utilidad / valor_neto * 100) if valor_neto else None,  # derivado (la celda viene vacía)
}

# ---------------- PRODUCTOS AGREGADOS ----------------
prod = {}
for d in detalle:
    p = prod.setdefault(d["producto"], {"producto": d["producto"], "kilos": 0.0, "valor": 0.0, "utilidad": 0.0})
    p["kilos"] += d["kilos"] or 0
    p["valor"] += d["valor"] or 0
    p["utilidad"] += d["utilidad"] or 0
productos = sorted(prod.values(), key=lambda x: -x["kilos"])
for p in productos:
    p["margen"] = (p["utilidad"] / p["valor"] * 100) if p["valor"] else 0
tipos = sorted({d["tipoCliente"] for d in detalle})

# ---------------- PESOS (meses -> REAL 2026) ----------------
pesos = {
    "meses": [txt(sh_p, r, 0) for r in range(1, 13)],
    "venta2024": [num(sh_p, r, 1) for r in range(1, 13)],
    "real2025": [num(sh_p, r, 2) for r in range(1, 13)],
    "presupuesto2026": [num(sh_p, r, 3) for r in range(1, 13)],
    "real2026": [num(sh_p, r, 4) for r in range(1, 13)],
    "totales": {
        "venta2024": num(sh_p, 13, 1),
        "real2025": num(sh_p, 13, 2),
        "presupuesto2026": num(sh_p, 13, 3),
        "real2026": num(sh_p, 13, 4),
    },
}

# ---------------- KILOS (mapeo dinámico por encabezados) ----------------
hdr_k = [txt(sh_k, 1, c) for c in range(sh_k.ncols)]
idx = {
    "crecimiento": col_index(hdr_k, "CRECIMIENTO"),
    "proyeccion1": col_index(hdr_k, "PROYECCION", "(1)"),
    "proyeccion2": col_index(hdr_k, "PROYECCION", "(2)"),
    "variacionInicial": col_index(hdr_k, "VARIACION", "INICIAL"),
    "risaralda": col_index(hdr_k, "RISARALDA"),
    "cartago": col_index(hdr_k, "CARTAGO"),
    "valle1": col_index(hdr_k, "VALLE", "1"),
    "valle2": col_index(hdr_k, "VALLE", "2", exclude=("VALLE 1",)),
    "totalMes": col_index(hdr_k, "TOTAL MES"),
    "variacion1": col_index(hdr_k, "VARIACION", "1", exclude=("VARIACION INICIAL",)),
    "variacion2": col_index(hdr_k, "VARIACION", "2"),
}


def kilos_col(i):
    return [num(sh_k, r, i) for r in range(2, 14)]


kilos = {
    "meses": [txt(sh_k, r, 0) for r in range(2, 14)],
    "venta2024": kilos_col(1),
    "real2025": kilos_col(2),
    "presupuesto2026": kilos_col(3),
    "real2026": kilos_col(4),
    "crecimiento2026": kilos_col(idx["crecimiento"]),
    "proyeccion1_2027": kilos_col(idx["proyeccion1"]),
    "proyeccion2_asesores": kilos_col(idx["proyeccion2"]),
    "variacionInicial": kilos_col(idx["variacionInicial"]),
    "zonas": {
        "risaralda25": kilos_col(idx["risaralda"]),
        "cartago30": kilos_col(idx["cartago"]),
        "valle1_25": kilos_col(idx["valle1"]),
        "valle2_30": kilos_col(idx["valle2"]),
    },
    "totalMes": kilos_col(idx["totalMes"]),
    "variacion1": kilos_col(idx["variacion1"]),
    "variacion2": kilos_col(idx["variacion2"]),
    "totales": {
        "venta2024": num(sh_k, 14, 1),
        "real2025": num(sh_k, 14, 2),
        "presupuesto2026": num(sh_k, 14, 3),
        "real2026": num(sh_k, 14, 4),
        "proyeccion1_2027": num(sh_k, 14, idx["proyeccion1"]),
        "proyeccion2_asesores": num(sh_k, 14, idx["proyeccion2"]),
        "totalMes": num(sh_k, 14, idx["totalMes"]),
    },
}

n_real = sum(1 for v in kilos["real2026"] if v is not None)
r26 = sum(v for v in kilos["real2026"] if v is not None)
r25 = sum(v for v in kilos["real2025"][:n_real] if v is not None)
r24 = sum(v for v in kilos["venta2024"][:n_real] if v is not None)
b26 = sum(v for v in kilos["presupuesto2026"][:n_real] if v is not None)
kilos["ytd"] = {
    "meses": n_real,
    "real2026": r26,
    "real2025": r25,
    "venta2024": r24,
    "presupuesto2026": b26,
    "crecimientoPct": (r26 - r25) / r25 * 100,
    "cumplimientoPct": r26 / b26 * 100,
}
p26 = sum(v for v in pesos["real2026"] if v is not None)
p25 = sum(v for v in pesos["real2025"][:n_real] if v is not None)
pesos["ytd"] = {
    "meses": n_real,
    "real2026": p26,
    "real2025": p25,
    "crecimientoPct": (p26 - p25) / p25 * 100,
}

# crecimiento mes a mes (derivado: nov vs oct)
meses_k = kilos["meses"]
i_nov = meses_k.index("NOVIEMBRE")
i_oct = meses_k.index("OCTUBRE")
nov, oct_ = kilos["real2026"][i_nov], kilos["real2026"][i_oct]
cierre["crecimientoMM"] = (nov - oct_) / oct_ * 100 if nov and oct_ else None

# ---------------- NICHOS (bloque derecho = noviembre) ----------------
nichos = []
for r in range(1, sh_n.nrows):
    nombre = txt(sh_n, r, 3)
    kilos_n = num(sh_n, r, 4)
    if not nombre or nombre.lower().startswith("total general"):
        continue
    nichos.append({"nombre": nombre, "kilos": kilos_n})
nichos_total = None
for r in range(1, sh_n.nrows):
    if txt(sh_n, r, 3).lower().startswith("total general"):
        nichos_total = num(sh_n, r, 4)
nichos_total = nichos_total or sum(n["kilos"] for n in nichos)

# ---------------- CANALES ----------------
def year_cols(sh, header_row):
    """Mapea año -> columna. Los años pueden venir como número (2022.0) o texto."""
    cols = {}
    for c in range(sh.ncols):
        v = sh.cell_value(header_row, c)
        try:
            n = int(float(v))
        except (TypeError, ValueError, OverflowError):
            continue
        if 2020 <= n <= 2030:
            cols[n] = c
    return cols


COLS_T = year_cols(sh_ca, 1)
COLS_C = year_cols(sh_ca, 19)
col_participacion = col_index([txt(sh_ca, 19, c) for c in range(sh_ca.ncols)], "PARTICIPACION")

canales = {
    "terrazas": {str(y): [num(sh_ca, r, c) for r in range(2, 14)] for y, c in COLS_T.items()},
    "comercializadora": {str(y): [num(sh_ca, r, c) for r in range(20, 32)] for y, c in COLS_C.items()},
    "participacion2026": [num(sh_ca, r, col_participacion) for r in range(20, 32)],
    "meses": [txt(sh_ca, r, 1) for r in range(20, 32)],
    "totales": {
        "terrazas": {str(y): num(sh_ca, 14, c) for y, c in COLS_T.items()},
        "comercializadora": {str(y): num(sh_ca, 32, c) for y, c in COLS_C.items()},
        "participacion2026": num(sh_ca, 32, col_participacion),
    },
    "fuente": "CANALES OCTUBRE (hoja actualizada a noviembre)",
}

dataset = {
    "meta": {
        "titulo": "CIERRE NOVIEMBRE 2026",
        "periodo": "Enero – Noviembre 2026",
        "fuente": "CIERRE NOVIEMBRE 2026.xls",
    },
    "cierre": cierre,
    "pesos": pesos,
    "kilos": kilos,
    "nichos": nichos,
    "nichosTotal": nichos_total,
    "nichosSuma": sum(n["kilos"] for n in nichos),
    "productos": productos,
    "detalle": detalle,
    "tiposCliente": tipos,
    "canales": canales,
}

os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(dataset, f, ensure_ascii=False, indent=2)

print("dataset.json OK")
print("cierre:", {k: (round(v, 4) if isinstance(v, float) else v) for k, v in cierre.items()})
print("detalle filas:", len(detalle), "| productos:", len(productos), "| tipos:", tipos)
print("pesos ytd:", {k: (round(v, 2) if isinstance(v, float) else v) for k, v in pesos["ytd"].items()})
print("kilos ytd:", {k: (round(v, 2) if isinstance(v, float) else v) for k, v in kilos["ytd"].items()})
print("nichos:", [(n["nombre"], n["kilos"]) for n in nichos], "| total:", nichos_total)
print("suma nichos:", sum(n["kilos"] for n in nichos))
print("canales totales:", canales["totales"])
print("columnas kilos:", idx)
print("top3:", [(p["producto"], round(p["kilos"], 1)) for p in productos[:3]])
assert abs(kilos["totales"]["real2026"] - r26) < 1e-3
assert abs(pesos["totales"]["real2026"] - p26) < 1e-3
assert len(canales["totales"]["terrazas"]) == 5, "no se mapearon los años de canales"
dif_nichos = nichos_total - sum(n["kilos"] for n in nichos)
print(f"nichos: Total general ({nichos_total}) - suma filas ({sum(n['kilos'] for n in nichos)}) = {dif_nichos:+.3f} kg  [inconsistencia del origen, se documenta]")
print("autocontroles OK")

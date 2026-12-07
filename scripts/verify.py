# -*- coding: utf-8 -*-
"""Verificación de fidelidad — CIERRE NOVIEMBRE 2026
Relee el .xls y compara celda por celda contra src/data/dataset.json.
Criterio: FALLOS: 0
"""
import json
import os

import xlrd

RUTA = r"C:\Users\ASUS\Downloads\CIERRE NOVIEMBRE  2026.xls"
DS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "data", "dataset.json")

ds = json.load(open(DS, encoding="utf-8"))
book = xlrd.open_workbook(RUTA)
sh_c = book.sheet_by_name("CIERRE NOVIEMBRE ")
sh_p = book.sheet_by_name("VARIACION EN PESOS AÑO AÑO ")
sh_k = book.sheet_by_name("VARIACION EN KILOS AÑO AÑO")
sh_n = book.sheet_by_name("NICHOS DE MERCADO ")
sh_ca = book.sheet_by_name("CANALES OCTUBRE ")

fails = []
checks = 0


def cell(sh, r, c):
    v = sh.cell_value(r, c)
    if v == "":
        return None
    try:
        f = float(v)
        return int(f) if f.is_integer() else f
    except (TypeError, ValueError):
        return str(v).strip()


def cmp(name, excel, valor):
    global checks
    checks += 1
    if isinstance(excel, (int, float)) and isinstance(valor, (int, float)):
        ok = abs(excel - valor) < 1e-6
    else:
        ok = excel == valor
    if not ok:
        fails.append(f"{name}: excel={excel!r} dataset={valor!r}")


def txt(sh, r, c):
    return str(sh.cell_value(r, c)).strip()


# ---- cierre ----
fila = next(r for r in range(sh_c.nrows) if txt(sh_c, r, 6).upper().startswith("COMO CERRAMOS"))
cmp("cierre.asiCerramos", cell(sh_c, fila, 7), ds["cierre"]["asiCerramos"])
cmp("cierre.utilidad", cell(sh_c, fila, 4), ds["cierre"]["utilidad"])
cmp("cierre.valorNeto", cell(sh_c, fila, 5), ds["cierre"]["valorNeto"])
cmp("cierre.presupuesto1", cell(sh_c, fila + 1, 7), ds["cierre"]["presupuesto1"])
cmp("cierre.cumplimiento1", cell(sh_c, fila + 2, 7), ds["cierre"]["cumplimiento1"])
cmp("cierre.presupuesto2", cell(sh_c, fila + 3, 7), ds["cierre"]["presupuesto2"])
cmp("cierre.cumplimiento2", cell(sh_c, fila + 4, 7), ds["cierre"]["cumplimiento2"])
cmp("cierre.comparativo2025", cell(sh_c, fila + 5, 7), ds["cierre"]["comparativo2025"])
cmp("cierre.crecimientoAA", cell(sh_c, fila + 6, 7), ds["cierre"]["crecimientoAA"])

# ---- detalle ----
cmp("detalle.filas", fila - 1, len(ds["detalle"]))
for i, d in enumerate(ds["detalle"]):
    r = i + 1
    cmp(f"detalle[{i}].producto", cell(sh_c, r, 2), d["producto"])
    cmp(f"detalle[{i}].tipo", "EMPLEADOS" if txt(sh_c, r, 6).upper().startswith("EMPLEADO") else txt(sh_c, r, 6), d["tipoCliente"])
    cmp(f"detalle[{i}].margen", cell(sh_c, r, 3), d["margen"])
    cmp(f"detalle[{i}].utilidad", cell(sh_c, r, 4), d["utilidad"])
    cmp(f"detalle[{i}].valor", cell(sh_c, r, 5), d["valor"])
    cmp(f"detalle[{i}].kilos", cell(sh_c, r, 7), d["kilos"])

# ---- pesos ----
for i in range(12):
    for c, key in [(1, "venta2024"), (2, "real2025"), (3, "presupuesto2026"), (4, "real2026")]:
        cmp(f"pesos.{key}[{ds['pesos']['meses'][i]}]", cell(sh_p, i + 1, c), ds["pesos"][key][i])
for c, key in [(1, "venta2024"), (2, "real2025"), (3, "presupuesto2026"), (4, "real2026")]:
    cmp(f"pesos.totales.{key}", cell(sh_p, 13, c), ds["pesos"]["totales"][key])

# ---- kilos (base + columnas extra) ----
for i in range(12):
    for c, key in [(1, "venta2024"), (2, "real2025"), (3, "presupuesto2026"), (4, "real2026"), (5, "crecimiento2026")]:
        cmp(f"kilos.{key}[{ds['kilos']['meses'][i]}]", cell(sh_k, i + 2, c), ds["kilos"][key][i])
    for c, key in [
        (6, "proyeccion1_2027"),
        (7, "proyeccion2_asesores"),
        (8, "variacionInicial"),
        (13, "totalMes"),
        (14, "variacion1"),
        (15, "variacion2"),
    ]:
        cmp(f"kilos.{key}[{ds['kilos']['meses'][i]}]", cell(sh_k, i + 2, c), ds["kilos"][key][i])
    for c, key in [(9, "risaralda25"), (10, "cartago30"), (11, "valle1_25"), (12, "valle2_30")]:
        cmp(f"kilos.zonas.{key}[{ds['kilos']['meses'][i]}]", cell(sh_k, i + 2, c), ds["kilos"]["zonas"][key][i])

# ---- nichos ----
for i, n in enumerate(ds["nichos"]):
    cmp(f"nichos[{i}].nombre", cell(sh_n, i + 1, 3), n["nombre"])
    cmp(f"nichos[{i}].kilos", cell(sh_n, i + 1, 4), n["kilos"])
cmp("nichosTotal", cell(sh_n, 8, 4), ds["nichosTotal"])

# ---- canales ----
COLS = {2022: 4, 2023: 7, 2024: 10, 2025: 11, 2026: 12}
for key, r0 in [("terrazas", 2), ("comercializadora", 20)]:
    for y, c in COLS.items():
        for i in range(12):
            cmp(f"canales.{key}[{y}][{i}]", cell(sh_ca, r0 + i, c), ds["canales"][key][str(y)][i])
for y, c in COLS.items():
    cmp(f"total terrazas {y}", cell(sh_ca, 14, c), ds["canales"]["totales"]["terrazas"][str(y)])
    cmp(f"total comerc {y}", cell(sh_ca, 32, c), ds["canales"]["totales"]["comercializadora"][str(y)])
for i in range(12):
    cmp(f"participacion[{i}]", cell(sh_ca, 20 + i, 13), ds["canales"]["participacion2026"][i])
cmp("participacion total", cell(sh_ca, 32, 13), ds["canales"]["totales"]["participacion2026"])

# ---- sumas internas ----
suma_detalle = round(sum(d["kilos"] or 0 for d in ds["detalle"]), 3)
print(
    f"INFO detalle vs cierre: detalle suma {suma_detalle} kg | cierre 'Como cerramos' {ds['cierre']['asiCerramos']} kg "
    f"| diferencia {ds['cierre']['asiCerramos'] - suma_detalle:+.3f} kg (inconsistencia del archivo, se documenta)"
)
cmp("suma productos == detalle", round(sum(p["kilos"] for p in ds["productos"]), 3), suma_detalle)
cmp("suma pesos real2026 == total", ds["pesos"]["totales"]["real2026"], sum(v for v in ds["pesos"]["real2026"] if v))
cmp("suma kilos real2026 == total", ds["kilos"]["totales"]["real2026"], sum(v for v in ds["kilos"]["real2026"] if v))

print(f"CHECKS: {checks} | FALLOS: {len(fails)}")
print("RESULTADO:", "100% FIEL AL ARCHIVO" if not fails else "REVISAR")
for f in fails[:20]:
    print(" -", f)

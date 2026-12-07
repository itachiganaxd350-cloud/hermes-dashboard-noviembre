# ESTADO DEL PROYECTO — NOVIEMBRE 2026

## Identificación
- **Proyecto:** `C:\Users\ASUS\Documents\cierre-noviembre-2026`
- **Repo:** `https://github.com/itachiganaxd350-cloud/hermes-dashboard-noviembre` (ramas `main` y `gh-pages`)
- **En vivo:** `https://itachiganaxd350-cloud.github.io/hermes-dashboard-noviembre/`
- **Fuente:** `C:\Users\ASUS\Downloads\CIERRE NOVIEMBRE  2026.xls` (8 hojas; se usan 5, se ignoran 3)

## Estado actual
- ✅ Desplegado y verificado
- **Fidelidad:** 1.243 checks · 0 fallos
- Bundle en vivo: `index-Cwo_T47L.js`

## Qué está hecho
- Secciones: Cierre Noviembre, Variación en Pesos, Variación en Kilos, **Proyección 2027 por Zonas**, Nichos y Productos, Canales.
- Extractor con **mapeo dinámico de columnas** (tolera cambios de orden en la hoja de kilos).
- KPIs: como cerramos 86.192 kg · Ppto 1 97,49% · Ppto 2 95,77% · A/A +9,67% · M/M +3,02% · valor neto $936.028.911.
- `README.md`, `scripts/build_dataset.py`, `scripts/verify.py`, `ESTADO.md`.
- **Informe de verificación** en `public/reporte.html` (formato de informe formal, imprimible) publicado en
  `https://itachiganaxd350-cloud.github.io/hermes-dashboard-noviembre/reporte.html` y enlazado desde el pie del dashboard.

## Qué falta / próximos pasos
- Nada pendiente de este mes.
- Cierre de año: dashboard de diciembre (incluye hoja de ciudades si la agregan).
- Posible comparativo histórico consolidado.

## Decisiones tomadas
| Decisión | Motivo |
|---|---|
| Ignorar hojas de octubre y septiembre | Meses ya entregados |
| Nichos desde el **bloque derecho** de la hoja | El izquierdo es de octubre (datos viejos) |
| Kilos: usar todas las columnas nuevas (proyecciones y zonas) | El cliente las agregó y coloreó |
| `EMPLEADOS TERRAZAS` + `EMPLEADOS COMERCIALIZADORA TA` → «EMPLEADOS» en el filtro | Simplificar |
| M/M y margen calculados y etiquetados como tal | No vienen en el archivo |

## Notas de auditoría del archivo
- Detalle (82.893,993 kg) vs cierre (86.192 kg): diferencia +3.298,007 kg; utilidad y valor sí cuadran.
- Nichos: total general 86.192,658 vs suma de filas 86.188,558 (+4,100).
- Diciembre en kilos = presupuesto (probable proyección).

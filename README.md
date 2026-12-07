# CIERRE NOVIEMBRE 2026 — Dashboard

Dashboard interactivo construido a partir de **`CIERRE NOVIEMBRE  2026.xls`**.

🔗 **En vivo:** https://itachiganaxd350-cloud.github.io/hermes-dashboard-noviembre/

## 📑 Alcance por hoja

| Hoja del archivo | Uso | Sección |
|---|---|---|
| `CIERRE NOVIEMBRE ` | bloque «Como cerramos» + presupuestos, cumplimientos, crecimiento A/A + detalle producto × tipo de cliente (140 líneas) | Cierre Noviembre · Nichos y Productos |
| `VARIACION EN PESOS AÑO AÑO ` | Mes → **Real 2026 en pesos** | Variación en Pesos |
| `VARIACION EN KILOS AÑO AÑO` | Cuadro completo: 2024/2025/Ppto/Real/Crecimiento + **Proyección 2027 (1 y asesores) por zonas** | Variación en Kilos · Proyección 2027 |
| `NICHOS DE MERCADO ` | Bloque **derecho** (noviembre): kilos por tipo de cliente | Nichos y Productos |
| `CANALES OCTUBRE ` | Terrazas / Comercializadora 2022–2026 (actualizado a noviembre) | Canales |
| ~~`CIERRE OCTUBRE `~~ · ~~`CIERRE SEPTIEMBRE `~~ · ~~`CIERRE SEPTIEMBRE CIUDADES`~~ | **Ignoradas** (meses ya entregados) | — |

## ✅ Fidelidad de datos

`src/data/dataset.json` se genera leyendo el `.xls` directamente (`scripts/build_dataset.py`, con mapeo **dinámico por encabezados**).
Verificación independiente: **1.243 checks contra las celdas del archivo · 0 diferencias** (`scripts/verify.py`).

## 🔎 Interactividad

- Tema claro / oscuro · navegación por secciones · KPIs con count-up
- Pesos y Kilos: conmutador **Barras / Líneas** + tabla con TOTAL
- **Proyección 2027**: vistas **Por zonas** (barras apiladas: Risaralda 25% · Cartago 30% · Valle 1 25% · Valle 2 30%), **Proyección 1 vs 2**, **Variación** + detalle por mes colapsable
- **Nichos y Productos**: dona de nichos o ranking de productos, filtros por tipo de cliente (incluye «Otros clientes particulares»), Top N, buscador y tabla ordenable
- **Canales**: Mensual / Comparativo anual / Participación + detalle anual

## 📝 Notas de auditoría (del archivo)

- **Detalle vs cierre:** el detalle producto × cliente suma **82.893,993 kg** y el cierre reporta **86.192 kg** (diferencia **+3.298,007 kg**). La utilidad y el valor neto **sí cuadran exactamente**, así que la diferencia está en la columna de kilos del detalle en el origen. Se muestran ambas cifras tal cual.
- **Nichos:** el «Total general» dice **86.192,658 kg** pero la suma de sus filas da **86.188,558 kg** (+4,100 kg en el origen).
- **Diciembre:** en la hoja de kilos trae el mismo valor del presupuesto (95.940 kg) → probable proyección, no cierre.
- **Crecimiento M/M (+3,02%)**: calculado con los kilos de octubre, porque el archivo no lo trae.
- **Margen (15,51%)**: calculado como utilidad ÷ valor neto, porque la celda del resumen viene vacía.

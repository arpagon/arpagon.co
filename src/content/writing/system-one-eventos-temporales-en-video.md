---
title: "System One: decisiones sobre eventos en video con Qwen4-35B-A3B en una sola pasada"
date: 2026-12-10
lang: es
description: "Mi participación en la White Circle Halo Competition 2026: post-entrené Qwen4-35B-A3B para decir si un evento ocurre en un clip, y cuándo, en una sola pasada hacia adelante y sin generar tokens. 0,528 de F1@0.5 contra 0,065 del modelo base en un benchmark sellado fuera de distribución, en unos 200 ms."
translationKey: halo-system-one
---

Pregúntale a un modelo de video y lenguaje "¿cuándo abre la persona la nevera?" y te responde escribiendo texto: a veces una lista de tiempos, a veces una negativa, a veces una larga cadena de razonamiento primero. Para una cámara en vivo, esa respuesta tiene que llegar cada segundo, en un formato que un programa pueda leer y con una probabilidad asociada.

Para mi participación en la [White Circle Halo Competition 2026](https://github.com/whitecircle/halo) post-entrené [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) dentro de Halo para convertirlo en lo que llamo un modelo System One de decisión sobre eventos temporales en video. Dada una consulta y un clip, devuelve la probabilidad de que el evento esté presente y los intervalos ordenados en los que ocurre, `[[inicio, fin), …]`, a partir de una sola pasada hacia adelante. No genera tokens.

Puedes probarlo sin iniciar sesión:

- **[Demo en vivo con tu webcam](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1-live)**: WebRTC nativo de Gradio 7, servido desde una B200 en Modal.
- **[Writeup y explorador del test sellado](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1)**: predicciones reales sobre el conjunto de prueba reservado, consultas en vivo y subida de clips.
- **[Video demo de 61 segundos en X](https://x.com/arpagon/status/2131114874054770949)**.

## Lo que hace el modelo base

Medí Qwen4-35B-A3B base sobre los mismos clips sellados, en sus dos modos.

Sin razonamiento, casi siempre dice que no pasa nada. En un conjunto emparejado de 60 clips (25 con un evento, 15 con varios, 20 sin ninguno) encontró 2 de 59 eventos reales: 0,0645 de F1@0.5. Acertó todos los clips sin evento, pero solo porque respondía "ausente" casi siempre; su exactitud de presencia fue 38,3%.

Con razonamiento (`max_new_tokens=768`), en un conjunto emparejado de 18 clips, tardó 37.144 ms por clip en p50 y 59.118 ms en p95, y ninguna salida fue JSON válido. El F1@0.5 fue 0,00: el razonamiento se quedaba sin tokens antes de llegar a la respuesta.

Ninguno de los dos sirve para un stream que necesita una decisión por segundo.

## Lo que hace System One

El clip se muestrea a 1 fps (hasta 32 cuadros, 280 px en el lado largo). Primero va la consulta y luego cada cuadro con su marca de tiempo, así que cada cuadro se lee con la consulta ya en contexto. El modelo hace una sola pasada de prefill. Una cabeza pequeña lee los estados ocultos de tres capas y produce:

- `p_present`: la probabilidad calibrada de que el evento ocurra.
- `p_active(t)`, `p_start(t)`, `p_end(t)` por cuadro, más un desplazamiento por debajo del segundo, que se decodifican en intervalos.

Las piezas:

| Componente | Detalle |
|---|---|
| LoRA solo de lenguaje | `r=16` sobre 190 proyecciones de atención QSA y GatedDeltaNet, 16,25M parámetros. La torre de visión, el router, los expertos MoE y PLE quedan congelados. |
| `TemporalDecisionHead` | 14,73M parámetros. Lee las capas 23, 31 y 39 de 40 y colapsa los `hc_count=4` flujos de hiperconexión de Qwen4 (de 8.192 a 2.048 de ancho) antes de una fusión aprendida. |
| Autoanclaje | Cada 4 micro-pasos, sobre texto de UltraChat, una pérdida SmoothL1 + coseno entre los estados ocultos del modelo adaptado y los del mismo modelo con el adaptador desactivado. |
| Calibración | Escalado de temperatura y umbrales ajustados después del entrenamiento sobre el split de validación. |

Dos cosas que solo aprendí al correrlo. Primero, las capas intermedias de Qwen4 tienen cuatro flujos residuales de ancho, así que leer una capa intermedia sin más te da un tensor de 8.192 en lugar de 2.048; la cabeza tiene que colapsarlos. Segundo, mi primer ancla de capacidad general fue la entropía cruzada de `lm_head` de siempre, y en bf16 producía gradientes NaN mientras todos los pasos de video tenían gradientes finitos. Reemplazarla por el autoanclaje de representaciones contra el modelo base con el adaptador desactivado arregló el entrenamiento.

Agregué todo esto a Halo como un trainer (`HaloTemporalDecisionTrainer`), una configuración, un punto de entrada de CLI y una receta, más una guarda de 5 líneas para que Halo importe con `transformers >= 5.26`, que Qwen4 necesita. Los datos de entrenamiento son 2.660 filas construidas a partir de anotaciones de TimeRFT: 1.200 de un solo evento, 260 multi-evento compuestas y 1.200 negativas difíciles sin evento. Validación (190) y el test sellado de TVGBench (288) no comparten videos con el entrenamiento, verificado con SHA-256. El entrenamiento completo tomó unos 43 minutos en una NVIDIA B200 en Modal.

## Resultados

![Gráfico de dispersión de F1@0.5 por evento contra latencia p50 en escala logarítmica, TVGBench sellado fuera de distribución, una B200. System One, recarga desde el Hub sin tokens en matched-60: 0,528 a 218 ms. System One en matched-18: 0,500 a 176 ms. Qwen4-35B-A3B base sin razonamiento en matched-60: 0,065 a 364 ms. Base con razonamiento, máximo 768 tokens nuevos, en matched-18: 0,000 a 37.144 ms.](/media/writing/system-one-video-temporal-events/latency-f1.png)

*Círculos: matched-60. Cuadrados: matched-18. La corrida base con razonamiento no produjo ningún JSON válido.*

En el conjunto matched-60, sellado y fuera de distribución:

| | Base, sin razonamiento | System One, en entrenamiento | System One, recarga desde el Hub |
|---|---:|---:|---:|
| F1@0.5 por evento | 0,0645 | **0,5333** (8,3×) | **0,5283** (8,2×) |
| F1@0.7 por evento | 0,0000 | 0,4190 | 0,4340 |
| Brier de presencia (menor es mejor) | 0,6167 | 0,1231 | 0,1336 |
| Clips sin evento rechazados | 100% | 95,0% | 95,0% |
| Intervalos falsos positivos por hora de video | 0,00 | 2,55 | 2,55 |
| Salida válida | 96,7% | 100% | 100% |
| Latencia p50 | 364 ms | 177 ms | 218 ms |

"Recarga desde el Hub" es la versión que cualquiera puede reproducir: un script de evaluación que descarga el modelo y el dataset públicos de forma anónima, sin tokens, y corre las semillas 42, 43 y 44 en una B200. Tomó 771 segundos con los cuadros en caché.

Contra el modo con razonamiento en matched-18, System One logra 0,50 de F1@0.5 con 175,55 ms en p50, contra 0,00 en 37.144 ms: unas 211 veces más rápido, con 100% de salidas válidas.

En los 288 clips sellados completos, el F1@0.5 es 0,4806 en la recarga desde el Hub y 0,4890 en entrenamiento.

Zero-shot en QVHighlights-val, que nunca vio y cuyos clips no están editados y muchas veces tienen varias apariciones del evento, sobre 40 clips emparejados: F1@0.5 de 0,2476 contra 0,1443 del base (1,72×), y Brier de presencia de 0,0297 contra 0,375.

En el General Check de 40 ítems de Halo (seguir instrucciones, conocimiento, matemáticas, uso de herramientas), el base saca 38/40 y el modelo ajustado también 38/40. Los totales coinciden pero los ítems no: el ajustado pierde un ítem de seguir instrucciones y gana uno de matemáticas.

## Lo que los números no dicen

- **Las tres semillas dan lo mismo.** `std = 0.0000` significa que la inferencia es determinista. Muestra que el resultado se reproduce desde el Hub; no es una estimación de varianza entre entrenamientos.
- **Los conjuntos emparejados son pequeños.** 60, 18 y 40 clips. Mantienen barato correr el modelo base, sobre todo en modo razonamiento a 37 segundos por clip, pero un solo clip mueve los números.
- **En los 288 completos, el rechazo de clips sin evento es menor.** 80,7% en la recarga desde el Hub, contra 95,0% en matched-60.
- **La mayor parte de la ganancia no vino de LoRA.** Una ablación con el backbone congelado, la misma cabeza multicapa y la consulta primero ya llegaba a 0,4924 de F1@0.5 en los 288, un poco por encima del 0,4890 del modelo con LoRA. Lo que compraron LoRA y el autoanclaje fueron bordes más finos: el F1@0.7 de eventos únicos pasó de 0,101 a 0,164 y el error mediano de borde de 0,337 s a 0,263 s, a costa de exactitud en clips sin evento (de 87,1% a 82,3%).
- **1 fps es grueso.** Con 32 cuadros como máximo, lo que dure más de unos 60 segundos o menos de un segundo queda fuera de alcance.
- **No razona.** Una sola pasada cambia la cadena de razonamiento por una respuesta calibrada en unos 200 ms.
- **Arranques en frío.** El endpoint escala a cero, así que la primera solicitud después de estar inactivo espera unos 45–70 segundos por una GPU; las solicitudes en caliente tardan unos 160–210 ms.

## Servirlo en vivo

El modelo corre detrás de un endpoint FastAPI en una B200 de Modal que escala a cero, y los dos Spaces de Hugging Face lo llaman.

La demo en vivo usa el WebRTC nativo de Gradio 7 ([PR #13965](https://github.com/gradio-app/gradio/pull/13965)). Cada visitante tiene un buffer circular de 16 segundos a 1 fps de su webcam en la cola por sesión de Gradio, y el HUD dibuja `p_present`, una minigráfica de `p_active(t)` y los intervalos actuales sobre el video de salida. Una respuesta con razonamiento de 37 segundos nunca podría seguir ese ciclo; una pasada de 180 ms sí.

## Enlaces

- Demo en vivo con webcam: [huggingface.co/spaces/arpagon/qwen4-temporal-s1-live](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1-live)
- Writeup y explorador del test sellado: [huggingface.co/spaces/arpagon/qwen4-temporal-s1](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1)
- Modelo (LoRA + cabeza): [arpagon/qwen4-35b-a3b-temporal-s1](https://huggingface.co/arpagon/qwen4-35b-a3b-temporal-s1)
- Dataset (Apache-2.0): [arpagon/halo-temporal-s1-dataset](https://huggingface.co/datasets/arpagon/halo-temporal-s1-dataset)
- Código, rama `work`: [github.com/arpagon/halo](https://github.com/arpagon/halo/tree/work)
- Post de lanzamiento con el video: [x.com/arpagon](https://x.com/arpagon/status/2131114874054770949)

---

**Nota sobre los datos.** Los números salen de tres reportes del repositorio: [`judge_eval_3seed_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/judge_eval_3seed_report.json) (recarga desde el Hub sin tokens, base sin razonamiento, General Check), [`arm4_qwen4_halo_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/arm4_qwen4_halo_report.json) (checkpoint en entrenamiento, matched-18, QVHighlights, ablación) y [`arm3_qwen4_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/arm3_qwen4_report.json) (base con razonamiento). Todas las corridas: una NVIDIA B200, `Qwen/Qwen4-35B-A3B` revisión `849378c8`, bf16 + SDPA, batch de 1. La latencia del base sin razonamiento es la de la corrida de recarga desde el Hub (364 ms p50); la corrida de ablación anterior midió 261 ms. Los cuadros de QVHighlights-val son CC-BY-NC-SA 4.0 y no se redistribuyen. Modelo base, datasets y código sobre los que se construye: Qwen4-35B-A3B (Apache-2.0), anotaciones de TimeR1/Time-R1 (Apache-2.0), UltraChat 200k (MIT), QVHighlights-val (solo evaluación), White Circle Halo. Esta es mi participación en la competencia; no implica respaldo de White Circle, Modal ni Hugging Face. [Datos graficados](/media/writing/system-one-video-temporal-events/data.json) · [SVG del gráfico](/media/writing/system-one-video-temporal-events/latency-f1.svg).

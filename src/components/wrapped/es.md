---
title: "Código y agentes en 2026"
date: 2026-12-31
description: "Del 1 de enero al 30 de diciembre: 9.050 commits locales, 6.800 contribuciones en GitHub y registros de tokens de siete clientes. Comparación con 2024 y 2025."
ogImage: /media/wrapped/2026/es.png
---

_Del 1 de enero al 30 de diciembre de 2026 · Cifras redondeadas_

En noviembre, los repositorios locales registraron **2.300 commits**, el calendario de GitHub sumó **1.250 contribuciones** y Pi contabilizó **14.380 millones de tokens**. Las tres series alcanzaron su máximo mensual. Ese mes concentró cerca del 26 % de los commits del año y también el 26 % de los tokens de Pi.

<figure class="ca" data-view="year">

| Mes | Commits | GitHub | Pi (mill.) |
| --- | --- | --- | --- |
| Ene | 350 | 300 | — |
| Feb | 250 | 400 | — |
| Mar | 450 | 500 | 2.280 |
| Abr | 400 | 550 | 4.410 |
| May | 550 | 800 | 3.640 |
| Jun | 1.150 | 700 | 5.740 |
| Jul | 750 | 550 | 6.010 |
| Ago | 850 | 650 | 6.860 |
| Sep | 900 | 600 | 6.040 |
| Oct | 550 | 350 | 3.330 |
| Nov | 2.300 | 1.250 | 14.380 |
| Dic | 550 | 100 | 2.730 |

</figure>

Cada fila tiene su propia escala. Una raya indica que no hay un dato mensual disponible.

## El 45 % de los commits correspondió a experimentos

En 2026 hubo unos 9.050 commits locales en 475 repositorios, repartidos en 320 días. De esos commits, unos 4.100 correspondieron a 430 repositorios independientes de experimentos. En ese grupo se incluyeron todos los autores, también los procesos automáticos que guardan versiones del trabajo.

Después de noviembre, el mes con más commits fue junio, con unos 1.150. En GitHub, el segundo lugar correspondió a mayo, con unas 800 contribuciones.

El calendario del perfil de GitHub registró unas 6.800 contribuciones en 295 días. La racha más larga duró cerca de 25 días. Un commit local puede aparecer también en el calendario de GitHub, que incluye otras actividades. Los dos recuentos se presentan por separado.

### Del 1 de enero al 30 de diciembre de cada año

<figure class="ca" data-view="years">

| Año | GitHub | Commits | Terminal · días |
| --- | --- | --- | --- |
| 2024 | 900 | 1.000 | `llm` · 80 |
| 2025 | 4.000 | 3.600 | `claude` · 160 |
| 2026 | 6.800 | 9.050 | `pi` · 230 |

</figure>

Entre 2024 y 2026, los commits locales pasaron de unos 1.000 a 9.050. En el mismo período, las contribuciones en GitHub pasaron de unas 900 a 6.800.

La última columna usa el historial de la terminal. Entre siete herramientas de IA, `llm` apareció en más días en 2024, `claude` en 2025 y `pi` en 2026. El recuento incluye una sola aparición diaria por herramienta, aunque el comando se haya ejecutado varias veces.

## Lenguajes por commit: experimentos y `main`

Python fue el lenguaje principal en el **61,6 %** de los commits clasificables de experimentos y en el **45,8 %** de los de `main`. En `main`, Rust ocupó el segundo lugar, por delante de TypeScript (18,6 %).

<img src="/media/wrapped/2026/es-code.webp" alt="Rust fue el lenguaje principal en el 2,6 % de los commits clasificables de experimentos y en el 23,4 % de los de main." width="1080" height="464" loading="lazy" decoding="async" />

Cada commit clasificable cuenta una vez. Se le asigna el lenguaje con más líneas añadidas y eliminadas en conjunto. Los empates van a «Otros». Se pudo asignar una categoría a unos 2.350 de los 4.100 commits de experimentos y a unos 2.000 de los 3.700 de `main`.

Las 52 semanas van de jueves a miércoles. En `main`, Rust encabezó tres semanas consecutivas de noviembre: **57,3 %** del 5 al 11, **63,8 %** del 12 al 18 y **75,8 %** del 19 al 25.

<figure class="ca" data-view="languages">

#### Año

| Lenguaje | Experimentos | main |
| --- | --- | --- |
| Python | 61,6 % | 45,8 % |
| Rust | 2,6 % | 23,4 % |
| TypeScript | 7,1 % | 18,6 % |
| Go | 0,6 % | 2,9 % |
| Shell | 10,2 % | 3,8 % |
| JavaScript | 7,7 % | 2,4 % |
| HTML | 7,1 % | 2,1 % |
| Otros | 3,2 % | 1,0 % |

#### T1

| Lenguaje | Experimentos | main |
| --- | --- | --- |
| Python | — | 48,8 % |
| TypeScript | — | 44,6 % |
| Otros | — | 6,6 % |

#### T2

| Lenguaje | Experimentos | main |
| --- | --- | --- |
| Python | 48,9 % | 77,6 % |
| TypeScript | 13,2 % | 13,6 % |
| Otros | 38,0 % | 8,8 % |

#### T3

| Lenguaje | Experimentos | main |
| --- | --- | --- |
| Python | 74,1 % | 61,6 % |
| TypeScript | 8,1 % | 8,2 % |
| Otros | 17,8 % | 30,2 % |

#### T4

| Lenguaje | Experimentos | main |
| --- | --- | --- |
| Python | 55,2 % | 11,7 % |
| TypeScript | 2,9 % | 14,6 % |
| Otros | 41,9 % | 73,8 % |

</figure>

Cada barra representa el 100 % de los commits clasificables de ese grupo y período. Solo en el desglose trimestral, «Otros» incluye todos los lenguajes salvo Python y TypeScript.

Fuera de los experimentos se contaron en `main` los commits de Sebastián que aparecen en el historial local de `origin/main`, tanto en repositorios públicos como privados. Unos 1.250 commits quedaron fuera de ambos grupos. La fecha es la de autoría, no la de integración. Estar en `main` no confirma un despliegue.

## Siete clientes con registros de tokens

Desde febrero, Pi registró unos 55.740 millones de tokens. Alrededor del 95 % correspondió a lecturas de caché: contexto que el modelo recibió de nuevo y que el contador volvió a registrar.

OpenCode registró 2.200 millones de tokens en unos 35 días y Codex, 1.920 millones en unos 165 días. El orden de los clientes cambia según se cuenten tokens o días con registros.

<figure class="ca" data-view="clients">

| Cliente | Tokens (mill.) | Días con tokens |
| --- | --- | --- |
| Pi | 55.740 | 295 |
| OpenCode | 2.200 | 35 |
| Codex | 1.920 | 165 |
| Antigravity | 683 | 30 |
| Grok Build / Cursor | 599 | 10 |
| Grok CLI | 235 | 65 |
| Claude Code | 124 | 10 |

</figure>

Cada fila usa el contador de un cliente e incluye la caché registrada. Las fechas de cobertura y las reglas de conteo varían.

Antigravity registró unos 683 millones de tokens. Gemini 4 Neon concentró el 75 %. En la cuenta de Grok Build / Cursor, Grok Bot Default representó el 58 % de 599 millones. Grok CLI tiene un historial separado: de sus 235 millones, el 99 % correspondió a Grok 4.7 Build. Ese historial incluye ejecuciones automáticas y subagentes.

Grok Build y Cursor figuran en una sola fila porque comparten un contador de cuenta. Los registros importados por T3 no se vuelven a sumar al historial original. No hay un total conjunto de los siete clientes.

## De Claude Opus 4.6 en marzo a GPT-6.3 Astra en diciembre

En marzo, Claude Opus 4.6 concentró el 92 % de los tokens de Pi. En mayo y junio, el modelo con más tokens fue GPT-5.5. De julio a septiembre fue GPT-5.6 Sol. Claude Opus 5.5 ocupó el primer lugar en octubre y noviembre, con el 77 % y el 60 %, respectivamente.

### Modelo con más tokens de cada mes

<figure class="ca" data-view="months">

#### Pi

| Mes | Millones | Modelo | Porcentaje |
| --- | --- | --- | --- |
| Mar | 2.280 | Claude Opus 4.6 | 92 % |
| Abr | 4.410 | Claude Opus 4.6 | 58 % |
| May | 3.640 | GPT-5.5 | 71 % |
| Jun | 5.740 | GPT-5.5 | 92 % |
| Jul | 6.010 | GPT-5.6 Sol | 58 % |
| Ago | 6.860 | GPT-5.6 Sol | 80 % |
| Sep | 6.040 | GPT-5.6 Sol | 51 % |
| Oct | 3.330 | Claude Opus 5.5 | 77 % |
| Nov | 14.380 | Claude Opus 5.5 | 60 % |
| Dic | 2.730 | GPT-6.3 Astra | 69 % |

#### Codex

| Mes | Millones | Modelo | Porcentaje |
| --- | --- | --- | --- |
| Ago | 337 | GPT-5.6 Sol | 81 % |
| Sep | 262 | GPT-5.6 Sol | 65 % |
| Oct | 617 | GPT-6.1 Sol | 64 % |
| Nov | 346 | GPT-5.6 Luna | 79 % |
| Dic | 237 | GPT-5.6 Luna | 66 % |

#### OpenCode

| Mes | Millones | Modelo | Porcentaje |
| --- | --- | --- | --- |
| Ene | 735 | Claude Opus 4.5 | 97 % |
| Feb | 1.470 | Claude Opus 4.6 | 77 % |

#### Claude Code

| Mes | Millones | Modelo | Porcentaje |
| --- | --- | --- | --- |
| Nov | 124 | — | — |

</figure>

El volumen se expresa en millones de tokens por cliente y mes. El porcentaje indica qué parte de ese volumen correspondió al modelo con más tokens.

Del 1 al 30 de diciembre, GPT-6.3 Astra representó el 69 % de los tokens de Pi. Al limitar el período a los diez últimos días del registro, del 21 al 30 de diciembre, todos los tokens de Pi correspondieron a modelos GPT. En Codex también fueron el 100 % durante esos diez días.

En el acumulado de Pi, Claude Opus 5.5 quedó primero, con 13.750 millones de tokens. Le siguieron GPT-5.6 Sol (12.060 millones), GPT-5.5 (9.900 millones) y Claude Opus 4.6 (6.040 millones). En Codex, el primer lugar fue para GPT-5.6 Luna y en OpenCode, para Claude Opus 4.6.

## Quién desarrolló el modelo y por dónde se usó

Los modelos de OpenAI representaron el 50,6 % de los tokens registrados por Pi y los de Anthropic, el 49,2 %. La ruta OpenAI Codex concentró el 29,1 % del total. Azure OpenAI registró otro 21,5 %.

### Model mix · 2026

<figure class="ca" data-view="mix">

#### Desarrollador

| Desarrollador | Porcentaje |
| --- | --- |
| OpenAI | 50,6 % |
| Anthropic | 49,2 % |
| Otros | 0,2 % |

#### Ruta de acceso

| Ruta de acceso | Porcentaje |
| --- | --- |
| OpenAI Codex | 29,1 % |
| Anthropic | 24,8 % |
| Azure OpenAI | 21,5 % |
| Bedrock | 8,9 % |
| OpenRouter | 7,9 % |
| Vertex AI | 7,6 % |
| Otros | 0,2 % |

</figure>

En Pi, la ruta «Anthropic» identifica el acceso a Claude a través de un proxy. La cifra por desarrollador incluye también el uso de Claude a través de otros servicios.

## El 20 % de las sesiones de Pi reunió el 75 % de las entradas

Los historiales de Pi, Codex, OpenCode y Claude Code registraron unas 38.000 entradas con rol de usuario en cerca de 340 días. En unos 100 días (29 %) hubo entradas en dos o más clientes. El recuento puede incluir automatizaciones.

En Codex hubo unos 95 días con entradas y 165 con tokens. Los dos indicadores proceden de registros distintos: uno requiere una entrada de usuario y el otro, un contador de tokens con actividad.

Pi registró unas 31.000 entradas en 1.950 sesiones desde febrero. Una de cada cinco sesiones tuvo 20 entradas o más. Ese grupo concentró tres de cada cuatro entradas.

<img src="/media/wrapped/2026/es-agents.webp" alt="Las sesiones con 20 entradas o más representan el 20 % de las sesiones de Pi y el 75 % de las entradas." width="1080" height="452" loading="lazy" decoding="async" />

### Solicitudes de herramientas

<figure class="ca" data-view="tools">

| Herramienta | Solicitudes |
| --- | --- |
| Terminal | 63 % |
| Edición o escritura | 12 % |
| Otras | 25 % |

</figure>

De unas 335.000 solicitudes de herramientas en Pi, el 63 % correspondió a la terminal. El registro cuenta solicitudes, independientemente del resultado de la ejecución.

## Guías cargadas e invocaciones explícitas

De las cinco guías que aparecen en la tabla, `issue-workflow` se cargó en más sesiones, unas 390. `planning-mode` tuvo el mayor número de sesiones con una invocación explícita: unas 215 de las 315 sesiones en que se cargó.

<figure class="ca" data-view="skills">

| Guía | Sesiones con carga | Con /skill |
| --- | --- | --- |
| issue-workflow | 390 | 30 |
| writeplan | 380 | 40 |
| experiment-mode | 325 | 80 |
| planning-mode | 315 | 215 |
| thirdparty | 215 | 60 |

</figure>

Cada guía cuenta una vez por sesión. Las invocaciones explícitas con `/skill` ya están incluidas en las cargas.

## Fuentes y método

**Fechas y precisión.** Los tres años cubren del 1 de enero al 30 de diciembre, ambos incluidos. GitHub usa las fechas de su calendario. Los registros locales usan la hora de Bogotá. Los recuentos son aproximados. Los porcentajes se calcularon antes de redondear. Por eso, los valores mensuales pueden no sumar el total del año.

**Código.** El calendario de contribuciones de GitHub corresponde a la cuenta @arpagon. En Git local se excluyeron los commits de fusión y se contó cada hash una vez. Fuera de los experimentos se filtró por las identidades de autor de Sebastián Rojo. El análisis de lenguajes excluyó binarios, archivos de bloqueo y minificados, Markdown, YAML, TOML y cambios de más de 5.000 líneas en un archivo por commit. Puede incluir código generado o importado.

**Agentes.** Pi usa el total de cada respuesta, una vez, en la fecha de la respuesta. Codex usa las diferencias entre contadores acumulados. OpenCode usa su total o la suma de sus componentes. En Claude Code se conserva el último contador por solicitud o mensaje. Antigravity y Grok Build / Cursor usan los registros locales de consumo de T3. Grok CLI usa sus contadores por turno. Los tokens incluyen contexto reutilizado y no equivalen a texto nuevo ni a una factura.

**Cobertura.** El desglose mensual de tokens exige registros en al menos diez días distintos por grupo. Febrero forma parte del total de Pi, pero no alcanza ese mínimo en el desglose mensual. En Claude Code, noviembre sí cumple el mínimo para el volumen del cliente, pero ningún modelo lo cumple por separado. Un mes sin cifra no equivale a cero.

**Terminal y guías.** La comparación de Atuin incluye `llm`, `claude`, `codex`, `opencode`, `gemini`, `pi` y `grok`. En Pi, una carga requiere una lectura exitosa de la guía o la expansión de su comando. Una mención en el catálogo no cuenta.

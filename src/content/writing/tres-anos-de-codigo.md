---
title: "Tres años de código: 2024–2026"
date: 2026-12-04
lang: es
description: "11.532 contribuciones en tres años, casi todas en repositorios privados: cómo mi actividad creció 7,7× de 2024 a 2026, y por qué mi lenguaje principal pasó de Python a Rust."
translationKey: three-years-in-code
---

GitHub Wrapped me dijo que en 2026 hice 6.660 contribuciones. El número es correcto, pero mi perfil público cuenta solo una parte: en 2025, 3.978 de mis 4.002 contribuciones fueron en repositorios privados. Así que saqué los últimos tres años de GitHub y de todos los repositorios git de mi portátil, y los puse en una página: [arpagon.co/es/wrapped](/es/wrapped/).

Estos son los números y lo que creo que dicen.

## La forma de tres años

![Calendario de contribuciones de GitHub de 2024, 2025 y 2026, una fila por año. 2024 está casi vacío hasta agosto y muy lleno en diciembre. 2025 está lleno casi todos los días hábiles. 2026 está lleno casi todos los días, fines de semana incluidos.](/media/writing/three-years-in-code/heatmap.png)

| | 2024 | 2025 | 2026 (al 4 de dic.) |
|---|---:|---:|---:|
| Contribuciones | 870 | 4.002 | 6.660 |
| En repos privados | 88 % | 99 % | 85 % |
| Días con actividad | 129 | 272 | 276 |
| Contribuciones por día activo | 6,7 | 14,7 | 24,1 |
| Racha más larga | 6 días | 20 días | 26 días |
| Mes más activo | diciembre | septiembre | noviembre |
| Lenguaje principal | Python | Python | Rust |

De 2024 a 2026 el total subió 7,7×, pero los días activos apenas se duplicaron. Casi todo el crecimiento está en cuánto pasa en cada día.

## 2024: el año de Python

En 2024 cofundé Emilia AI, y eso es toda la primera fila. El año empieza casi vacío y se llena desde agosto: 59 contribuciones en agosto, 164 en septiembre, 281 en diciembre. Casi todo es la primera versión del pipeline de visión por computadora de Emilia, en Python (89 % de las líneas que cambié ese año).

Una parte fue pública: el repo de una charla en UbuConLA 2024, un taller de ComfyUI sobre Modal para Cumbre AI y mis últimos commits como maintainer de Vocode.

## 2025: el año privado

2025 tiene 4.002 contribuciones y solo 9 commits públicos. Fue el año en que la plataforma de video de Emilia salió a producción: ingesta y grabación, los modelos de visión, la infraestructura y una GUI. Python sigue dominando, pero TypeScript pasa de 9 % a 25 %.

También fue un año constante: actividad en 272 días y una racha de 20 días, del 15 de septiembre al 4 de octubre. Septiembre tuvo 556 contribuciones, más que todo 2024 hasta ese mes.

## 2026: el año de los agentes

![Contribuciones por mes en 2024, 2025 y 2026. De febrero a noviembre, 2026 supera a 2025 todos los meses; noviembre llega a 1.247.](/media/writing/three-years-in-code/months.png)

En 2026 empecé a trabajar con agentes de código todos los días, y la gráfica lo muestra. De febrero a noviembre, cada mes supera al mismo mes de 2025, y noviembre llega a 1.247 contribuciones. El día más activo fue el 14 de noviembre, con 242.

Los agentes cambian lo que es una contribución. Cuando un agente escribe el primer borrador, un commit es más pequeño y más barato, y yo reviso y hago commit más seguido. Por eso no leo 7,7× como 7,7 veces más trabajo. Lo leo como otra forma de trabajar: ciclos más cortos, más checkpoints, más cosas terminadas en paralelo.

También cambian cuándo trabajo. En 2024 los fines de semana eran el 4 % de mis contribuciones; en 2026 son el 18 %. Parte de eso soy yo, y parte son agentes trabajando mientras hago otra cosa.

## De Python a Rust

![Porcentaje de líneas cambiadas por lenguaje. 2024: Python 89 %, TypeScript 9 %. 2025: Python 74 %, TypeScript 25 %. 2026: Rust 31 %, Python 31 %, TypeScript 25 %, HTML 6 %.](/media/writing/three-years-in-code/languages.png)

Durante tres años viví en Python. En 2026 Rust lo empató, apenas por delante en líneas cambiadas (31 % cada uno). Casi todo es [bzz](https://getbzz.dev), un cliente de terminal para Buzz con 769 commits públicos este año, más trabajo en Rust sobre sistemas de video y edge que sigue siendo privado.

Rust es un lenguaje que no habría usado tanto sin agentes. El compilador es estricto, y justo eso lo hace buen compañero de un agente: el agente escribe, el compilador dice que no, el agente corrige, y lo que me llega para revisar ya compila. TypeScript creció por una razón parecida, con las [extensiones de Pi](/pi/) que mantengo.

## Cuándo hago commits

![Commits por hora del día en 2026, hora de Medellín. Dos picos, cerca de las 11:00 y las 16:00, y actividad constante hasta las 23:00.](/media/writing/three-years-in-code/hours.png)

Mi día tiene dos picos, al final de la mañana y al final de la tarde, y una cola larga hasta cerca de las 23:00. Entre las 21:00 y las 05:00 hago como una quinta parte de mis commits. El jueves es mi día más activo, igual que en 2025.

## Cómo lo conté

- Las contribuciones, rachas, meses y días de la semana salen del calendario de contribuciones de GitHub con las contribuciones privadas incluidas. Una contribución es un commit, pull request, review o issue.
- Los lenguajes y las horas salen de `git log` en todos los repositorios de mi portátil: solo mis commits, sin merges, sin duplicados por hash y sin los repos de experimentos desechables donde los agentes guardan checkpoints. Son 9.514 commits en tres años. Los lenguajes se ponderan por líneas cambiadas, sin lockfiles, Markdown ni archivos de configuración.
- Solo se publican totales. La página no muestra nombres de repositorios privados ni mensajes de commit.

Contar commits no mide valor, y un año con agentes no se compara línea por línea con uno sin ellos. Pero la forma es honesta: arrancó una empresa, una plataforma salió a producción, y después cambió la manera en que escribo software.

La versión interactiva, con cada día de los tres años, está en [arpagon.co/es/wrapped](/es/wrapped/).

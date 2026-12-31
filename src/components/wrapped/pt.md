---
title: "Código e agentes de programação em 2026"
date: 2026-12-31
description: "De 1º de janeiro a 30 de dezembro: 9.050 commits locais, 6.800 contribuições no GitHub e contagens de tokens de sete clientes. Comparação com 2024 e 2025."
ogImage: /media/wrapped/2026/pt.png
---

_De 1º de janeiro a 30 de dezembro de 2026 · Valores arredondados · Tradução automática do espanhol_

Em novembro, os repositórios locais registraram **2.300 commits**, o calendário do GitHub somou **1.250 contribuições** e o Pi contabilizou **14,38 bilhões de tokens**. Foi o mês com os maiores valores nas três séries. Novembro concentrou cerca de 26% dos commits locais do ano e 26% dos tokens registrados pelo Pi.

<figure class="ca" data-view="year">

| Mês | Commits | GitHub | Pi (mi) |
| --- | --- | --- | --- |
| Jan | 350 | 300 | — |
| Fev | 250 | 400 | — |
| Mar | 450 | 500 | 2.280 |
| Abr | 400 | 550 | 4.410 |
| Mai | 550 | 800 | 3.640 |
| Jun | 1.150 | 700 | 5.740 |
| Jul | 750 | 550 | 6.010 |
| Ago | 850 | 650 | 6.860 |
| Set | 900 | 600 | 6.040 |
| Out | 550 | 350 | 3.330 |
| Nov | 2.300 | 1.250 | 14.380 |
| Dez | 550 | 100 | 2.730 |

</figure>

Cada linha tem sua própria escala. O traço indica que não há dados mensais disponíveis.

## Os experimentos responderam por 45% dos commits locais

O histórico local do Git registrou cerca de 9.050 commits em 475 repositórios, distribuídos por 320 dias. Desse total, cerca de 4.100 commits vieram de 430 repositórios independentes de experimentos. Nesse grupo, a contagem inclui todos os autores, inclusive os processos automáticos que salvam versões do trabalho.

Junho ficou em segundo lugar em número de commits locais, com cerca de 1.150. No GitHub, maio ocupou a segunda posição, com aproximadamente 800 contribuições.

O calendário do perfil no GitHub registrou cerca de 6.800 contribuições em 295 dias. A sequência mais longa durou cerca de 25 dias. Um commit local também pode aparecer no calendário do GitHub, que inclui outros tipos de atividade. As duas contagens são apresentadas separadamente.

### De 1º de janeiro a 30 de dezembro de cada ano

<figure class="ca" data-view="years">

| Ano | GitHub | Commits | Terminal · dias |
| --- | --- | --- | --- |
| 2024 | 900 | 1.000 | `llm` · 80 |
| 2025 | 4.000 | 3.600 | `claude` · 160 |
| 2026 | 6.800 | 9.050 | `pi` · 230 |

</figure>

De 2024 a 2026, o número de commits locais passou de cerca de 1.000 para 9.050. No mesmo período, as contribuições no GitHub passaram de cerca de 900 para 6.800.

A última coluna usa o histórico do terminal. Entre as sete ferramentas de IA acompanhadas, `llm` apareceu em mais dias em 2024, `claude` em 2025 e `pi` em 2026. Cada ferramenta conta uma vez por dia, mesmo que o comando tenha sido executado várias vezes.

## Linguagens por commit: experimentos e `main`

Python foi a linguagem principal em **61,6%** dos commits classificados nos experimentos e em **45,8%** dos commits classificados na `main`. Na `main`, Rust ficou em segundo lugar, à frente de TypeScript (18,6%).

<img src="/media/wrapped/2026/pt-code.webp" alt="Rust foi a linguagem principal em 2,6% dos commits classificados nos experimentos e em 23,4% na main." width="1080" height="464" loading="lazy" decoding="async" />

Cada commit classificado conta uma vez para a linguagem com a maior soma de linhas adicionadas e removidas. Empates entram em “Outras”. Foi possível classificar cerca de 2.350 dos 4.100 commits dos experimentos e 2.000 dos 3.700 da `main`.

As 52 semanas vão de quinta a quarta-feira. Na `main`, Rust liderou por três semanas consecutivas em novembro: **57,3%** de 5 a 11, **63,8%** de 12 a 18 e **75,8%** de 19 a 25.

<figure class="ca" data-view="languages">

#### Ano

| Linguagem | Experimentos | main |
| --- | --- | --- |
| Python | 61,6% | 45,8% |
| Rust | 2,6% | 23,4% |
| TypeScript | 7,1% | 18,6% |
| Go | 0,6% | 2,9% |
| Shell | 10,2% | 3,8% |
| JavaScript | 7,7% | 2,4% |
| HTML | 7,1% | 2,1% |
| Outras | 3,2% | 1,0% |

#### T1

| Linguagem | Experimentos | main |
| --- | --- | --- |
| Python | — | 48,8% |
| TypeScript | — | 44,6% |
| Outras | — | 6,6% |

#### T2

| Linguagem | Experimentos | main |
| --- | --- | --- |
| Python | 48,9% | 77,6% |
| TypeScript | 13,2% | 13,6% |
| Outras | 38,0% | 8,8% |

#### T3

| Linguagem | Experimentos | main |
| --- | --- | --- |
| Python | 74,1% | 61,6% |
| TypeScript | 8,1% | 8,2% |
| Outras | 17,8% | 30,2% |

#### T4

| Linguagem | Experimentos | main |
| --- | --- | --- |
| Python | 55,2% | 11,7% |
| TypeScript | 2,9% | 14,6% |
| Outras | 41,9% | 73,8% |

</figure>

Cada barra representa 100% dos commits classificados do grupo no período. Apenas no detalhamento trimestral, “Outras” inclui todas as linguagens exceto Python e TypeScript.

Fora dos experimentos, o grupo `main` inclui os commits de Sebastián no histórico local de `origin/main`, tanto em repositórios públicos quanto privados. Cerca de 1.250 commits ficaram fora dos dois grupos. A data é a de autoria, não a de integração. Estar na `main` não confirma a implantação em produção.

## Sete clientes com registros de tokens

A partir de fevereiro, o Pi registrou cerca de 55,74 bilhões de tokens. Aproximadamente 95% desse volume veio de leituras de cache. Cada vez que o modelo reutilizou um contexto armazenado em cache, o contador registrou esses tokens de novo.

O OpenCode registrou 2,20 bilhões de tokens em cerca de 35 dias e o Codex, 1,92 bilhão em cerca de 165 dias. A ordem dos clientes muda conforme o critério: volume de tokens ou número de dias com registros.

<figure class="ca" data-view="clients">

| Cliente | Tokens (mi) | Dias com tokens |
| --- | --- | --- |
| Pi | 55.740 | 295 |
| OpenCode | 2.200 | 35 |
| Codex | 1.920 | 165 |
| Antigravity | 683 | 30 |
| Grok Build / Cursor | 599 | 10 |
| Grok CLI | 235 | 65 |
| Claude Code | 124 | 10 |

</figure>

Cada linha usa o contador de um cliente e inclui o uso de cache registrado. Os períodos de cobertura e as regras de contagem variam de um cliente para outro.

O Antigravity registrou cerca de 683 milhões de tokens. O Gemini 4 Neon respondeu por 75% desse volume. Na conta do Grok Build / Cursor, o Grok Bot Default representou 58% dos 599 milhões de tokens. O Grok CLI tem um histórico separado: dos 235 milhões de tokens, 99% corresponderam ao Grok 4.7 Build. Esse histórico inclui execuções automáticas e subagentes.

Grok Build e Cursor aparecem na mesma linha porque usam um único contador de conta. Os registros importados pelo T3 não são somados novamente ao histórico original. Não há um total combinado dos sete clientes.

## Do Claude Opus 4.6 em março ao GPT-6.3 Astra em dezembro

Em março, o Claude Opus 4.6 concentrou 92% dos tokens do Pi. Em maio e junho, o modelo com mais tokens foi o GPT-5.5. De julho a setembro, foi o GPT-5.6 Sol. O Claude Opus 5.5 ficou em primeiro lugar em outubro e novembro, com 77% e 60%, respectivamente.

### Modelo com mais tokens em cada mês

<figure class="ca" data-view="months">

#### Pi

| Mês | Milhões | Modelo | Parcela |
| --- | --- | --- | --- |
| Mar | 2.280 | Claude Opus 4.6 | 92% |
| Abr | 4.410 | Claude Opus 4.6 | 58% |
| Mai | 3.640 | GPT-5.5 | 71% |
| Jun | 5.740 | GPT-5.5 | 92% |
| Jul | 6.010 | GPT-5.6 Sol | 58% |
| Ago | 6.860 | GPT-5.6 Sol | 80% |
| Set | 6.040 | GPT-5.6 Sol | 51% |
| Out | 3.330 | Claude Opus 5.5 | 77% |
| Nov | 14.380 | Claude Opus 5.5 | 60% |
| Dez | 2.730 | GPT-6.3 Astra | 69% |

#### Codex

| Mês | Milhões | Modelo | Parcela |
| --- | --- | --- | --- |
| Ago | 337 | GPT-5.6 Sol | 81% |
| Set | 262 | GPT-5.6 Sol | 65% |
| Out | 617 | GPT-6.1 Sol | 64% |
| Nov | 346 | GPT-5.6 Luna | 79% |
| Dez | 237 | GPT-5.6 Luna | 66% |

#### OpenCode

| Mês | Milhões | Modelo | Parcela |
| --- | --- | --- | --- |
| Jan | 735 | Claude Opus 4.5 | 97% |
| Fev | 1.470 | Claude Opus 4.6 | 77% |

#### Claude Code

| Mês | Milhões | Modelo | Parcela |
| --- | --- | --- | --- |
| Nov | 124 | — | — |

</figure>

O volume corresponde ao total mensal de cada cliente, em milhões de tokens. O percentual indica a parcela desse total atribuída ao modelo com mais tokens.

De 1º a 30 de dezembro, o GPT-6.3 Astra respondeu por 69% dos tokens do Pi. Nos últimos dez dias do período, de 21 a 30 de dezembro, os modelos GPT responderam por 100% dos tokens registrados no Pi e por 100% dos registrados no Codex.

No acumulado do ano no Pi, o Claude Opus 5.5 ficou em primeiro lugar, com 13,75 bilhões de tokens. Em seguida vieram GPT-5.6 Sol (12,06 bilhões), GPT-5.5 (9,90 bilhões) e Claude Opus 4.6 (6,04 bilhões). No Codex, o modelo com mais tokens foi o GPT-5.6 Luna e, no OpenCode, o Claude Opus 4.6.

## Quem desenvolveu o modelo e por qual serviço ele foi acessado

Os modelos da OpenAI responderam por 50,6% dos tokens registrados pelo Pi e os da Anthropic, por 49,2%. Do total de tokens do Pi, 29,1% passaram pelo OpenAI Codex e 21,5% pelo Azure OpenAI.

### Model mix · 2026

<figure class="ca" data-view="mix">

#### Desenvolvedor

| Desenvolvedor | Parcela |
| --- | --- |
| OpenAI | 50,6% |
| Anthropic | 49,2% |
| Outros | 0,2% |

#### Rota de acesso

| Rota de acesso | Parcela |
| --- | --- |
| OpenAI Codex | 29,1% |
| Anthropic | 24,8% |
| Azure OpenAI | 21,5% |
| Bedrock | 8,9% |
| OpenRouter | 7,9% |
| Vertex AI | 7,6% |
| Outros | 0,2% |

</figure>

No Pi, a rota de acesso “Anthropic” identifica o uso do Claude por meio de um proxy. A contagem por desenvolvedor também inclui o uso do Claude por outros serviços.

## 20% das sessões do Pi concentraram 75% das entradas

Os históricos do Pi, Codex, OpenCode e Claude Code registraram cerca de 38.000 entradas com o papel de usuário em aproximadamente 340 dias. Em cerca de 100 desses dias (29%), houve entradas em dois ou mais clientes. A contagem pode incluir automações.

O Codex registrou entradas em cerca de 95 dias e tokens em 165 dias. Os dois indicadores vêm de registros diferentes. O primeiro exige uma entrada de usuário e o segundo, uma contagem positiva de tokens.

Desde fevereiro, o Pi registrou cerca de 31.000 entradas em 1.950 sessões. Uma em cada cinco sessões teve 20 entradas ou mais. Essas sessões concentraram três em cada quatro entradas.

<img src="/media/wrapped/2026/pt-agents.webp" alt="As sessões com 20 entradas ou mais representam 20% das sessões do Pi e 75% das entradas." width="1080" height="452" loading="lazy" decoding="async" />

### Solicitações de ferramentas

<figure class="ca" data-view="tools">

| Ferramenta | Solicitações |
| --- | --- |
| Terminal | 63% |
| Edição ou escrita | 12% |
| Outras | 25% |

</figure>

Os comandos de terminal representaram 63% das cerca de 335.000 solicitações de ferramentas no Pi. O registro conta as solicitações independentemente do resultado da execução.

## Carregamento de skills e chamadas explícitas

Entre as cinco skills da tabela, `issue-workflow` foi carregada em mais sessões, cerca de 390. A `planning-mode` teve o maior número de sessões com uma chamada explícita: cerca de 215 das 315 sessões em que foi carregada.

<figure class="ca" data-view="skills">

| Skill | Sessões com carga | Via /skill |
| --- | --- | --- |
| issue-workflow | 390 | 30 |
| writeplan | 380 | 40 |
| experiment-mode | 325 | 80 |
| planning-mode | 315 | 215 |
| thirdparty | 215 | 60 |

</figure>

Cada skill conta uma vez por sessão. As chamadas explícitas com `/skill` já estão incluídas no total de carregamentos.

## Fontes e método

**Datas e arredondamento.** Os três anos cobrem o período de 1º de janeiro a 30 de dezembro, inclusive. O GitHub usa as datas do calendário do perfil. Os registros locais seguem o horário de Bogotá. As contagens são aproximadas. Os percentuais foram calculados antes do arredondamento. A soma dos valores mensais arredondados pode diferir do total anual.

**Código.** O calendário de contribuições do GitHub é o da conta @arpagon. A contagem local do Git exclui commits de merge e considera cada hash uma única vez. Fora dos experimentos, só entram os commits com as identidades de autor de Sebastián Rojo. A análise por linguagem exclui binários, arquivos de lock, arquivos minificados, Markdown, YAML, TOML e alterações de mais de 5.000 linhas em um único arquivo por commit. Pode incluir código gerado ou importado.

**Agentes.** O Pi conta o total de cada resposta uma vez, na data da resposta. O Codex usa as diferenças entre contadores acumulados. O OpenCode usa o total informado ou a soma dos componentes. No Claude Code, vale a última contagem por solicitação ou mensagem. Antigravity e Grok Build / Cursor usam os registros locais de consumo do T3. O Grok CLI usa os contadores de cada turno. Os tokens incluem contexto reutilizado e não equivalem a texto novo nem ao valor de uma fatura.

**Cobertura.** O detalhamento mensal de tokens exige registros em pelo menos dez dias distintos por grupo. Fevereiro entra no total anual do Pi, mas não atinge o mínimo para o detalhamento mensal. Em novembro, o Claude Code atingiu o mínimo como cliente, mas nenhum modelo o atingiu individualmente. A ausência de um valor não significa zero.

**Terminal e skills.** A comparação do Atuin inclui `llm`, `claude`, `codex`, `opencode`, `gemini`, `pi` e `grok`. No Pi, o carregamento exige a leitura bem-sucedida do guia ou a expansão do comando da skill. A presença no catálogo não conta.

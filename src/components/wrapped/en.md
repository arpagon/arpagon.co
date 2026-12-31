---
title: "Code and coding agents in 2026"
date: 2026-12-31
description: "January 1 through December 30: 9,050 local commits, 6,800 GitHub contributions and token counts from seven coding clients, with comparisons to 2024 and 2025."
ogImage: /media/wrapped/2026/en.png
---

_January 1 through December 30, 2026 · Rounded figures_

All three monthly counts peaked in November: **2,300 local commits**, **1,250 GitHub contributions** and **14.38 billion tokens** in Pi. November accounted for about 26% of the year’s local commits and 26% of the tokens Pi recorded.

<figure class="ca" data-view="year">

| Month | Commits | GitHub | Pi (M) |
| --- | --- | --- | --- |
| Jan | 350 | 300 | — |
| Feb | 250 | 400 | — |
| Mar | 450 | 500 | 2,280 |
| Apr | 400 | 550 | 4,410 |
| May | 550 | 800 | 3,640 |
| Jun | 1,150 | 700 | 5,740 |
| Jul | 750 | 550 | 6,010 |
| Aug | 850 | 650 | 6,860 |
| Sep | 900 | 600 | 6,040 |
| Oct | 550 | 350 | 3,330 |
| Nov | 2,300 | 1,250 | 14,380 |
| Dec | 550 | 100 | 2,730 |

</figure>

Each row has its own scale. A dash means no monthly figure is available.

## Experiments accounted for 45% of local commits

The local Git history contained about 9,050 commits across 475 repositories on 320 days. About 4,100 of those commits came from 430 independent experiment repositories. The count for experiments includes all authors, including automated processes that save checkpoints.

June ranked second for local commits, with about 1,150. On GitHub, May came second, with about 800 contributions.

The GitHub profile calendar showed about 6,800 contributions on 295 days. The longest streak lasted about 25 days. A local commit can also appear on GitHub’s calendar, which counts other kinds of activity too. The two counts are reported separately.

### January 1 through December 30 of each year

<figure class="ca" data-view="years">

| Year | GitHub | Commits | CLI · days |
| --- | --- | --- | --- |
| 2024 | 900 | 1,000 | `llm` · 80 |
| 2025 | 4,000 | 3,600 | `claude` · 160 |
| 2026 | 6,800 | 9,050 | `pi` · 230 |

</figure>

From 2024 to 2026, local commits rose from about 1,000 to 9,050. GitHub contributions rose from about 900 to 6,800 over the same period.

The last column comes from the terminal history. Of the seven AI tools tracked, `llm` appeared on the most days in 2024, `claude` in 2025 and `pi` in 2026. Running the same command several times in a day counts as one day for that tool.

## Languages by commit: experiments and `main`

Python was the primary language in **61.6%** of classified experiment commits and **45.8%** of classified commits on `main`. Rust ranked second on `main`, ahead of TypeScript (18.6%).

<img src="/media/wrapped/2026/en-code.webp" alt="Rust was the primary language in 2.6% of classified experiment commits and 23.4% of classified commits on main." width="1080" height="464" loading="lazy" decoding="async" />

Each classified commit counts once, toward the language with the most lines added and deleted combined. Ties go to “Other.” About 2,350 of 4,100 experiment commits and 2,000 of 3,700 commits on `main` could be classified.

The 52 weeks run from Thursday to Wednesday. Rust led on `main` for three consecutive weeks in November: **57.3%** on November 5–11, **63.8%** on November 12–18 and **75.8%** on November 19–25.

<figure class="ca" data-view="languages">

#### Year

| Language | Experiments | main |
| --- | --- | --- |
| Python | 61.6% | 45.8% |
| Rust | 2.6% | 23.4% |
| TypeScript | 7.1% | 18.6% |
| Go | 0.6% | 2.9% |
| Shell | 10.2% | 3.8% |
| JavaScript | 7.7% | 2.4% |
| HTML | 7.1% | 2.1% |
| Other | 3.2% | 1.0% |

#### Q1

| Language | Experiments | main |
| --- | --- | --- |
| Python | — | 48.8% |
| TypeScript | — | 44.6% |
| Other | — | 6.6% |

#### Q2

| Language | Experiments | main |
| --- | --- | --- |
| Python | 48.9% | 77.6% |
| TypeScript | 13.2% | 13.6% |
| Other | 38.0% | 8.8% |

#### Q3

| Language | Experiments | main |
| --- | --- | --- |
| Python | 74.1% | 61.6% |
| TypeScript | 8.1% | 8.2% |
| Other | 17.8% | 30.2% |

#### Q4

| Language | Experiments | main |
| --- | --- | --- |
| Python | 55.2% | 11.7% |
| TypeScript | 2.9% | 14.6% |
| Other | 41.9% | 73.8% |

</figure>

Each bar represents 100% of the classified commits for that group and period. In the quarterly breakdown only, “Other” includes all languages except Python and TypeScript.

Outside experiments, the `main` group includes Sebastián’s commits in the locally recorded history of `origin/main` across public and private repositories. About 1,250 commits fell outside both groups. Dates refer to authorship, not integration. Being on `main` does not confirm deployment.

## Seven clients recorded token usage

Pi logged about 55.74 billion tokens from February onward. Cache reads accounted for roughly 95% of that total. When a model reused cached context, the meter counted those tokens again.

OpenCode recorded 2.20 billion tokens on about 35 days. Codex recorded 1.92 billion on about 165 days. The clients rank differently by token volume and by days with recorded usage.

<figure class="ca" data-view="clients">

| Client | Tokens (M) | Days with tokens |
| --- | --- | --- |
| Pi | 55,740 | 295 |
| OpenCode | 2,200 | 35 |
| Codex | 1,920 | 165 |
| Antigravity | 683 | 30 |
| Grok Build / Cursor | 599 | 10 |
| Grok CLI | 235 | 65 |
| Claude Code | 124 | 10 |

</figure>

Each row uses one client’s meter and includes recorded cache usage. Counting rules and coverage periods vary by client.

Antigravity recorded about 683 million tokens. Gemini 4 Neon accounted for 75% of them. On the Grok Build / Cursor account, Grok Bot Default accounted for 58% of 599 million tokens. Grok CLI recorded 235 million tokens separately, 99% of them under Grok 4.7 Build. Its history includes automated runs and subagents.

Grok Build and Cursor share one account meter, so they appear in one row. Records imported into T3 are counted only once, in the original history. There is no combined total for the seven clients.

## From Claude Opus 4.6 in March to GPT-6.3 Astra in December

In March, Claude Opus 4.6 accounted for 92% of Pi’s tokens. GPT-5.5 led by token volume in May and June, followed by GPT-5.6 Sol from July through September. Claude Opus 5.5 led in October and November, with 77% and 60%, respectively.

### Leading model by month

<figure class="ca" data-view="months">

#### Pi

| Month | Millions | Model | Share |
| --- | --- | --- | --- |
| Mar | 2,280 | Claude Opus 4.6 | 92% |
| Apr | 4,410 | Claude Opus 4.6 | 58% |
| May | 3,640 | GPT-5.5 | 71% |
| Jun | 5,740 | GPT-5.5 | 92% |
| Jul | 6,010 | GPT-5.6 Sol | 58% |
| Aug | 6,860 | GPT-5.6 Sol | 80% |
| Sep | 6,040 | GPT-5.6 Sol | 51% |
| Oct | 3,330 | Claude Opus 5.5 | 77% |
| Nov | 14,380 | Claude Opus 5.5 | 60% |
| Dec | 2,730 | GPT-6.3 Astra | 69% |

#### Codex

| Month | Millions | Model | Share |
| --- | --- | --- | --- |
| Aug | 337 | GPT-5.6 Sol | 81% |
| Sep | 262 | GPT-5.6 Sol | 65% |
| Oct | 617 | GPT-6.1 Sol | 64% |
| Nov | 346 | GPT-5.6 Luna | 79% |
| Dec | 237 | GPT-5.6 Luna | 66% |

#### OpenCode

| Month | Millions | Model | Share |
| --- | --- | --- | --- |
| Jan | 735 | Claude Opus 4.5 | 97% |
| Feb | 1,470 | Claude Opus 4.6 | 77% |

#### Claude Code

| Month | Millions | Model | Share |
| --- | --- | --- | --- |
| Nov | 124 | — | — |

</figure>

Volume is the client’s monthly total in millions of tokens. The percentage is the leading model’s share of that total.

From December 1 through 30, GPT-6.3 Astra accounted for 69% of Pi’s tokens. During the last ten days of the reporting period, December 21–30, GPT models accounted for 100% of the tokens recorded in Pi and 100% of those recorded in Codex.

Claude Opus 5.5 led Pi’s annual ranking with 13.75 billion tokens. Next came GPT-5.6 Sol (12.06 billion), GPT-5.5 (9.90 billion) and Claude Opus 4.6 (6.04 billion). GPT-5.6 Luna led in Codex and Claude Opus 4.6 in OpenCode.

## Model developers and access routes

OpenAI models accounted for 50.6% of Pi’s tokens and Anthropic models for 49.2%. Of all tokens recorded by Pi, 29.1% went through OpenAI Codex and 21.5% through Azure OpenAI.

### Model mix · 2026

<figure class="ca" data-view="mix">

#### Developer

| Developer | Share |
| --- | --- |
| OpenAI | 50.6% |
| Anthropic | 49.2% |
| Other | 0.2% |

#### Access route

| Access route | Share |
| --- | --- |
| OpenAI Codex | 29.1% |
| Anthropic | 24.8% |
| Azure OpenAI | 21.5% |
| Bedrock | 8.9% |
| OpenRouter | 7.9% |
| Vertex AI | 7.6% |
| Other | 0.2% |

</figure>

In Pi, the access route labeled “Anthropic” refers to Claude traffic through a proxy. The developer total for Anthropic also includes Claude usage through other services.

## 20% of Pi sessions accounted for 75% of inputs

Pi, Codex, OpenCode and Claude Code logged about 38,000 entries with the user role across roughly 340 days. On about 100 of those days (29%), at least two clients recorded inputs. Some entries may be automated.

Codex recorded inputs on about 95 days and tokens on about 165. The two figures come from different records. The first requires a user entry and the second a positive token count.

From February onward, Pi recorded about 31,000 inputs across 1,950 sessions. One in five sessions had at least 20 inputs. Those sessions accounted for three in four inputs.

<img src="/media/wrapped/2026/en-agents.webp" alt="Sessions with at least 20 inputs accounted for 20% of Pi sessions and 75% of inputs." width="1080" height="452" loading="lazy" decoding="async" />

### Tool requests

<figure class="ca" data-view="tools">

| Tool | Requests |
| --- | --- |
| Shell | 63% |
| Edit or write | 12% |
| Other | 25% |

</figure>

Shell commands accounted for 63% of Pi’s roughly 335,000 tool requests. The log counts requests regardless of whether the tool ran successfully.

## Skill loads and explicit invocations

Of the five skills below, `issue-workflow` loaded in the most sessions, about 390. `planning-mode` had the most sessions with an explicit invocation: about 215 of the 315 sessions in which it loaded.

<figure class="ca" data-view="skills">

| Skill | Sessions with a load | Via /skill |
| --- | --- | --- |
| issue-workflow | 390 | 30 |
| writeplan | 380 | 40 |
| experiment-mode | 325 | 80 |
| planning-mode | 315 | 215 |
| thirdparty | 215 | 60 |

</figure>

Each skill counts once per session. Explicit `/skill` invocations are already included in the load count.

## Sources and methods

**Dates and rounding.** Each year covers January 1 through December 30, inclusive. GitHub uses its calendar dates. Local records use Bogotá time. Counts are approximate. Percentages use unrounded figures. Independently rounded monthly figures may not add up to the annual total.

**Code.** The GitHub contribution calendar belongs to @arpagon. The local Git count excludes merges and counts each commit hash once. Outside experiment repositories, the count includes only Sebastián Rojo’s author identities. The language breakdown excludes binaries, lockfiles, minified files, Markdown, YAML, TOML and changes exceeding 5,000 lines in a single file within a commit. It can include generated and imported code.

**Agents.** Pi counts the total for each response once, on the response date. Codex uses differences between cumulative counters. OpenCode uses its reported total or the sum of its components. Claude Code uses the last recorded count per request or message. Antigravity and Grok Build / Cursor use T3’s local usage records. Grok CLI uses per-turn counts. Tokens include reused context and measure neither new text alone nor billed amounts.

**Coverage.** Monthly token figures require records on at least ten distinct days per group. February counts toward Pi’s annual total but falls below the monthly threshold. In November, Claude Code met the threshold as a client, but no individual model did. A missing figure does not mean zero.

**Terminal and skills.** The Atuin comparison covers `llm`, `claude`, `codex`, `opencode`, `gemini`, `pi` and `grok`. A skill load in Pi requires a successful read of its guide or expansion of the skill command. A listing in the catalog does not count.

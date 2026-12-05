---
title: "Three years in code: 2024–2026"
date: 2026-12-04
lang: en
description: "11,532 contributions in three years, most of them in private repositories: how my output grew 7.7× from 2024 to 2026, and why my top language moved from Python to Rust."
translationKey: three-years-in-code
---

GitHub Wrapped told me I made 6,660 contributions in 2026. The number is right, but my public profile tells a small part of the story: in 2025, 3,978 of my 4,002 contributions were in private repositories. So I pulled the last three years out of GitHub and out of every git repository on my laptop and put them on one page: [arpagon.co/wrapped](/wrapped/).

These are the numbers, and what I think they say.

## The shape of three years

![GitHub contribution calendar for 2024, 2025 and 2026, one row per year. 2024 is mostly empty until August, with a dense December. 2025 is filled almost every weekday. 2026 is filled almost every day, weekends included.](/media/writing/three-years-in-code/heatmap.png)

| | 2024 | 2025 | 2026 (to Dec 4) |
|---|---:|---:|---:|
| Contributions | 870 | 4,002 | 6,660 |
| In private repos | 88% | 99% | 85% |
| Days with activity | 129 | 272 | 276 |
| Contributions per active day | 6.7 | 14.7 | 24.1 |
| Longest streak | 6 days | 20 days | 26 days |
| Busiest month | December | September | November |
| Top language | Python | Python | Rust |

From 2024 to 2026 the total went up 7.7×, but the number of active days only roughly doubled. Most of the growth is in how much happens on each day.

## 2024: the Python year

I co-founded Emilia AI in 2024, and that is the whole first row. The year starts nearly empty and then fills up from August: 59 contributions in August, 164 in September, 281 in December. Almost all of it is the first version of Emilia's computer-vision pipeline, in Python (89% of the lines I changed that year).

Some of it was public: a talk repo for UbuConLA 2024, a ComfyUI-on-Modal workshop for Cumbre AI, and my last commits as a maintainer of Vocode.

## 2025: the private year

2025 has 4,002 contributions and only 9 public commits. It was the year Emilia's video platform went to production: ingestion and recording, the vision models, infrastructure and a GUI. Python still dominates, but TypeScript goes from 9% to 25%.

It was also a steady year: activity on 272 days and a 20-day streak from September 15 to October 4. September had 556 contributions, more than all of 2024 up to that point.

## 2026: the agent year

![Contributions per month for 2024, 2025 and 2026. From February to November, 2026 is above 2025 every month, with November at 1,247.](/media/writing/three-years-in-code/months.png)

In 2026 I started working with coding agents every day, and the chart shows it. Every month from February to November is above the same month of 2025, and November reaches 1,247 contributions. The busiest single day was November 14, with 242.

Agents change what a contribution is. When an agent writes the first draft, a commit is smaller and cheaper, and I review and commit more often. So I don't read 7.7× as 7.7 times more work. I read it as a different way of working: shorter loops, more checkpoints, more things finished in parallel.

They also change when I work. In 2024 weekends were 4% of my contributions; in 2026 they are 18%. Some of that is me, and some of it is agents running while I do something else.

## From Python to Rust

![Share of changed lines by language. 2024: Python 89%, TypeScript 9%. 2025: Python 74%, TypeScript 25%. 2026: Rust 31%, Python 31%, TypeScript 25%, HTML 6%.](/media/writing/three-years-in-code/languages.png)

For three years Python was where I lived. In 2026 Rust tied it, slightly ahead in lines changed (31% each). Most of it is [bzz](https://getbzz.dev), a terminal client for Buzz with 769 public commits this year, plus Rust work on edge and video systems that is still private.

Rust is a language I would not have used this much without agents. The compiler is strict, and that is exactly what makes it a good partner for an agent: the agent writes, the compiler says no, the agent fixes it, and what reaches me to review already builds. TypeScript grew for a similar reason, through the [Pi extensions](/pi/) I maintain.

## When I commit

![Commits per hour of day in 2026, Medellín time. Two peaks, around 11:00 and 16:00, and steady activity until 23:00.](/media/writing/three-years-in-code/hours.png)

My day has two peaks, late morning and late afternoon, and a long tail until about 23:00. Between 21:00 and 05:00 I make about a fifth of my commits. Thursday is my busiest day, as it was in 2025.

## How I counted

- Contributions, streaks, months and weekdays come from GitHub's contribution calendar with private contributions included. A contribution is a commit, pull request, review or issue.
- Languages and hours come from `git log` across every repository on my laptop: my commits only, without merges, deduplicated by hash, and without the throwaway experiment repos where agents checkpoint their work. That is 9,514 commits in three years. Languages are weighted by lines changed, without lockfiles, Markdown and config files.
- Only totals are published. The page shows no private repository names or commit messages.

Commit counts are not a measure of value, and a year with agents is not comparable line for line with a year without them. But the shape is honest: a company started, a platform went to production, and then the way I write software changed.

The interactive version, with every day of the three years, is at [arpagon.co/wrapped](/wrapped/).

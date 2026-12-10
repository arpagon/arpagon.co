---
title: "System One: video event decisions from Qwen4-35B-A3B in one forward pass"
date: 2026-12-10
lang: en
description: "My White Circle Halo Competition 2026 entry: I post-trained Qwen4-35B-A3B to say whether an event happens in a clip, and when, in one forward pass with zero decoding tokens. 0.528 F1@0.5 against 0.065 for the base model on a sealed out-of-distribution benchmark, in about 200 ms."
translationKey: halo-system-one
---

Ask a video-language model "when does the person open the fridge?" and it answers by writing text: maybe a list of timestamps, maybe a refusal, maybe a long chain of thought first. For a live camera that answer has to arrive every second, in a format a program can read, with a probability attached.

For my entry to the [White Circle Halo Competition 2026](https://github.com/whitecircle/halo) I post-trained [`Qwen/Qwen4-35B-A3B`](https://huggingface.co/Qwen/Qwen4-35B-A3B) inside Halo into what I call a System One video temporal event decision model. Given an event query and a clip, it returns the probability that the event is present and the ordered intervals where it happens, `[[start, end), …]`, from a single forward pass. It generates no tokens.

You can try it without signing in:

- **[Live webcam demo](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1-live)**: Gradio 7 native WebRTC, served from a Modal B200.
- **[Writeup and sealed OOD explorer](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1)**: real predictions on the held-out test set, live re-queries and clip upload.
- **[61-second demo video on X](https://x.com/arpagon/status/2131114874054770949)**.

## What the base model does

I measured base Qwen4-35B-A3B on the same sealed test clips, in both modes.

Without thinking, it mostly says nothing happens. On a matched set of 60 clips (25 with one event, 15 with several, 20 with none) it found 2 of 59 ground-truth events: 0.0645 F1@0.5. It got every absent clip right, but only because it answered "absent" almost always; its presence accuracy was 38.3%.

With thinking (`max_new_tokens=768`), on a matched set of 18 clips, it took 37,144 ms per clip at p50 and 59,118 ms at p95, and none of its outputs were valid JSON. F1@0.5 was 0.00: the reasoning ran out of tokens before the answer.

Neither is usable for a stream that needs a decision every second.

## What System One does

The clip is sampled at 1 fps (up to 32 frames, 280 px on the long side). The event query goes first, then each frame with its timestamp, so every frame is read with the query already in context. The model runs one prefill pass. A small head reads hidden states from three layers and outputs:

- `p_present`: the calibrated probability that the event happens at all.
- `p_active(t)`, `p_start(t)`, `p_end(t)` per frame, plus a sub-second offset, which are decoded into intervals.

The parts:

| Component | Detail |
|---|---|
| Language-only LoRA | `r=16` on 190 QSA attention and GatedDeltaNet projections, 16.25M parameters. Vision tower, router, MoE experts and PLE stay frozen. |
| `TemporalDecisionHead` | 14.73M parameters. Taps layers 23, 31 and 39 of 40 and collapses Qwen4's `hc_count=4` hyper-connection streams (8,192 → 2,048 wide) before a learned fusion. |
| Self-anchor | Every 4 micro-steps, on UltraChat text, SmoothL1 + cosine loss between the adapted model's hidden states and the same model with the adapter disabled. |
| Calibration | Post-hoc temperature scaling and thresholds fit on the validation split. |

Two things I only learned by running it. First, Qwen4's intermediate layers are four residual streams wide, so a naive tap on a middle layer gives you an 8,192-wide tensor instead of 2,048; the head has to collapse them. Second, my first general-capability anchor was the usual `lm_head` cross-entropy, and in bf16 it produced NaN gradients while every video step had finite ones. Replacing it with the representation self-anchor against the adapter-disabled base fixed training.

I added this to Halo as a trainer (`HaloTemporalDecisionTrainer`), a config, a CLI entry point and a recipe, plus a 5-line guard so Halo imports under `transformers >= 5.26`, which Qwen4 requires. Training data is 2,660 rows built from TimeRFT annotations: 1,200 single-event, 260 composed multi-event and 1,200 hard-negative absent. Validation (190) and the sealed TVGBench test (288) are video-disjoint from training, checked by SHA-256. The full run took about 43 minutes on one NVIDIA B200 on Modal.

## Results

![Scatter plot of event F1@0.5 against p50 latency on a log scale, sealed out-of-distribution TVGBench, one B200. System One, token-free Hub reload on matched-60: 0.528 at 218 ms. System One on matched-18: 0.500 at 176 ms. Base Qwen4-35B-A3B without thinking on matched-60: 0.065 at 364 ms. Base with thinking, max 768 new tokens, on matched-18: 0.000 at 37,144 ms.](/media/writing/system-one-video-temporal-events/latency-f1.png)

*Circles: matched-60. Squares: matched-18. The base thinking run produced no valid JSON.*

On the matched-60 set, sealed and out of distribution:

| | Base, no thinking | System One, in training | System One, Hub reload |
|---|---:|---:|---:|
| Event F1@0.5 | 0.0645 | **0.5333** (8.3×) | **0.5283** (8.2×) |
| Event F1@0.7 | 0.0000 | 0.4190 | 0.4340 |
| Presence Brier (lower is better) | 0.6167 | 0.1231 | 0.1336 |
| Absent clips rejected | 100% | 95.0% | 95.0% |
| False-positive intervals per video hour | 0.00 | 2.55 | 2.55 |
| Valid output | 96.7% | 100% | 100% |
| p50 latency | 364 ms | 177 ms | 218 ms |

"Hub reload" is the version anyone can reproduce: an evaluation script that downloads the public model and dataset anonymously, with no tokens, and runs seeds 42, 43 and 44 on one B200. It took 771 seconds on cached frames.

Against thinking mode on matched-18, System One scores 0.50 F1@0.5 at 175.55 ms p50, against 0.00 at 37,144 ms: about 211× faster, with 100% valid output.

On the full 288-clip sealed set, F1@0.5 is 0.4806 on the Hub reload and 0.4890 in training.

Zero-shot on QVHighlights-val, which it never saw and whose clips are unedited and often contain several occurrences of the event, on 40 matched clips: F1@0.5 0.2476 against 0.1443 for the base (1.72×), and presence Brier 0.0297 against 0.375.

On Halo's 40-item General Check (instruction following, knowledge, math, tool use), the base scores 38/40 and the tuned model also scores 38/40. The totals match but the items don't: the tuned model loses one instruction-following item and gains one math item.

## What the numbers don't say

- **The three seeds are identical.** `std = 0.0000` means inference is deterministic. It shows the result reproduces from the Hub; it is not a variance estimate across training runs.
- **The matched sets are small.** 60, 18 and 40 clips. They keep the base-model runs affordable, especially thinking mode at 37 seconds a clip, but one clip moves the numbers.
- **On the full 288, absent rejection is lower.** 80.7% on the Hub reload, against 95.0% on matched-60.
- **LoRA is not where most of the gain came from.** A frozen-backbone ablation with the same multi-layer head and query-first layout already reached 0.4924 F1@0.5 on the full 288, slightly above the LoRA model's 0.4890. What LoRA plus the self-anchor bought was finer boundaries: single-event F1@0.7 went from 0.101 to 0.164 and median boundary error from 0.337 s to 0.263 s, at the cost of absent accuracy (87.1% to 82.3%).
- **1 fps is coarse.** With 32 frames at most, anything past about 60 seconds or shorter than a second is out of reach.
- **No reasoning.** One forward pass trades chain of thought for a calibrated answer in about 200 ms.
- **Cold starts.** The endpoint scales to zero, so the first request after idle waits about 45–70 seconds for a GPU; warm requests take about 160–210 ms.

## Serving it live

The model runs behind a scale-to-zero FastAPI endpoint on a Modal B200, and both Hugging Face Spaces call it.

The live demo uses Gradio 7's native WebRTC ([PR #13965](https://github.com/gradio-app/gradio/pull/13965)). Each visitor gets a 16-second, 1-fps ring buffer of their webcam on Gradio's per-session queue, and the HUD draws `p_present`, a `p_active(t)` sparkline and the current intervals back onto the outgoing video. A 37-second thinking answer could never keep up with that loop; a 180 ms forward pass can.

## Links

- Live webcam demo: [huggingface.co/spaces/arpagon/qwen4-temporal-s1-live](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1-live)
- Writeup and sealed OOD explorer: [huggingface.co/spaces/arpagon/qwen4-temporal-s1](https://huggingface.co/spaces/arpagon/qwen4-temporal-s1)
- Model (LoRA + head): [arpagon/qwen4-35b-a3b-temporal-s1](https://huggingface.co/arpagon/qwen4-35b-a3b-temporal-s1)
- Dataset (Apache-2.0): [arpagon/halo-temporal-s1-dataset](https://huggingface.co/datasets/arpagon/halo-temporal-s1-dataset)
- Code, `work` branch: [github.com/arpagon/halo](https://github.com/arpagon/halo/tree/work)
- Launch post with the demo video: [x.com/arpagon](https://x.com/arpagon/status/2131114874054770949)

---

**Data note.** Numbers come from three reports in the repository: [`judge_eval_3seed_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/judge_eval_3seed_report.json) (token-free Hub reload, base no-thinking, General Check), [`arm4_qwen4_halo_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/arm4_qwen4_halo_report.json) (in-training checkpoint, matched-18, QVHighlights, ablation) and [`arm3_qwen4_report.json`](https://github.com/arpagon/halo/blob/work/competition/temporal_s1/arm3_qwen4_report.json) (base thinking). All runs: one NVIDIA B200, `Qwen/Qwen4-35B-A3B` revision `849378c8`, bf16 + SDPA, batch size 1. Base no-thinking latency comes from the Hub-reload run (364 ms p50); the earlier ablation run measured 261 ms. QVHighlights-val frames are CC-BY-NC-SA 4.0 and are not redistributed. Base model, datasets and code they build on: Qwen4-35B-A3B (Apache-2.0), TimeR1/Time-R1 annotations (Apache-2.0), UltraChat 200k (MIT), QVHighlights-val (eval only), White Circle Halo. This is my competition entry; it does not imply endorsement by White Circle, Modal or Hugging Face. [Plotted data](/media/writing/system-one-video-temporal-events/data.json) · [Chart SVG](/media/writing/system-one-video-temporal-events/latency-f1.svg).

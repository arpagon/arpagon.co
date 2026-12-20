---
title: "Why Whisper Holds a Special Place in My Heart"
date: 2026-12-20
lang: en
ogImage: /media/writing/whisper-before-the-api/whisper.png
timeline:
  image: /media/writing/whisper-before-the-api/signal.webp
  events:
    - date: 2022-08-22
      title: Stable Diffusion goes public
      detail: Stability AI releases the weights. A week later people are already running it on M1 Macs.
      url: https://stability.ai/news-updates/stable-diffusion-public-release
    - date: 2022-09-21
      title: OpenAI releases Whisper
      detail: 30 days after Stable Diffusion, anyone can download the speech recognition models and inference code.
      url: https://openai.com/index/whisper/
    - date: 2022-09-25
      title: A weekend project called whisper.cpp
      detail: Georgi Gerganov shares his C/C++ implementation four days after Whisper comes out.
      url: https://github.com/openai/whisper/discussions/130
    - date: 2022-10-24
      title: Whisper on an iPhone 13 Mini
      detail: Georgi posts a demo of the English base model transcribing audio without an internet connection.
      url: https://github.com/openai/whisper/discussions/407
    - date: 2022-11-23
      title: From Hugging Face to C++
      detail: Two names were swapped in the conversion script. Georgi tests the fix with two Whisper models.
      url: https://github.com/ggml-org/whisper.cpp/issues/157#issuecomment-1325665620
    - date: 2022-12-13
      title: My Spanish checkpoint
      detail: I finish fine-tuning Whisper large-v2 during the Hugging Face event, 78 days before the API.
      url: https://huggingface.co/arpagon/whisper-large-v2-es/commit/0fa3e08
    - date: 2023-03-01
      title: The Whisper API
      detail: OpenAI launches its API 161 days after releasing the weights and inference code.
      url: https://openai.com/index/introducing-chatgpt-and-whisper-apis/
    - date: 2023-03-10
      title: Georgi releases llama.cpp
      detail: Nine days later the same tensor library that runs Whisper can run LLaMA on a laptop.
      url: https://simonwillison.net/2023/Mar/11/llama/#llama-cpp
description: "By the time I fine-tuned Whisper for Spanish, Georgi Gerganov already had Whisper running offline on an iPhone. OpenAI was still months away from launching the API."
---

On December 20, 2022, I wrote [a thread in Spanish](https://x.com/arpagon/status/1605248625856372737) about fine-tuning Whisper. Four years later to the day, I was writing about Whisper again.

I had spent [91.62 hours training and testing](https://x.com/arpagon/status/1605248641589202945) on a 40 GB A100. This is what I posted when I got started:

<blockquote class="x-post" cite="https://x.com/arpagon/status/1601244303116095489">
  <header><strong>Seb</strong> @arpagon <time datetime="2022-12-09">Dec 9, 2022</time></header>
  <p>Right now working on the Whisper fine-tuning event. I'm Creating whisper-large-v2-es whit dataset @mozilla dataset common_voice_11_0. Thanks to  @huggingface and @LambdaAPI.</p>
  <a href="https://x.com/arpagon/status/1601244303116095489">View on X ↗</a>
</blockquote>

On December 13, I pushed a commit to Hugging Face with the message [`End of training`](https://huggingface.co/arpagon/whisper-large-v2-es/commit/0fa3e08). You can still download [my Spanish fine-tune of Whisper large-v2](https://huggingface.co/arpagon/whisper-large-v2-es).

I was part of the [Whisper fine-tuning event](https://discuss.huggingface.co/t/open-to-the-community-whisper-fine-tuning-event/26681) that Hugging Face ran from December 5 to 19. In those two weeks we fine-tuned [650+ checkpoints across 112 languages](https://github.com/m-bain/whisperX/issues/25). I even won some Hugging Face swag 🤗

That commit was 78 days *before* OpenAI launched the Whisper API.

What got me writing about it again was a short list of models Niels Rogge posted today. Here's how I started my response:

<blockquote class="x-post" cite="https://x.com/arpagon/status/2134771246290153490">
  <header><strong>Seb</strong> @arpagon <time datetime="2026-12-20">Dec 20, 2026</time></header>
  <p>Of all the models on Niels' list, Whisper holds a special place in my heart.<br><br>For me, it was one of the pivotal moments in the history of open-source AI, right on the heels of Stable Diffusion.</p>
  <blockquote cite="https://x.com/NielsRogge/status/2134748226116858364">
    <header><strong>Niels Rogge</strong> @NielsRogge</header>
    <p>Agree on this, but OpenAI at least has given us:<br><br>- GPT (1, 2)<br>- CLIP<br>- Whisper<br>- GPT-OSS</p>
    <a href="https://x.com/NielsRogge/status/2134748226116858364">View original on X ↗</a>
  </blockquote>
  <a href="https://x.com/arpagon/status/2134771246290153490">Read my full post on X ↗</a>
</blockquote>

## Stable Diffusion, 30 days earlier

<blockquote class="x-post" cite="https://x.com/EMostaque/status/1561777122082824192">
  <header><strong>Emad</strong> @EMostaque <time datetime="2022-08-22">Aug 22, 2022</time></header>
  <p>Delighted to announce the public open source release of #StableDiffusion!</p>
  <a href="https://x.com/EMostaque/status/1561777122082824192">Read the announcement on X ↗</a>
</blockquote>

Go back to the [Stable Diffusion announcement](https://stability.ai/news-updates/stable-diffusion-public-release) on August 22, 2022. There's a line in it that I think explains a lot of what happened over the next few months:

> You can find the weights, model card, and code [here](https://huggingface.co/CompVis/stable-diffusion).

You could type a prompt into DreamStudio and get an image back. Or you could download the weights and decide how to generate the image yourself. That same day Hugging Face published [a notebook](https://huggingface.co/blog/stable_diffusion#writing-your-own-inference-pipeline) showing how to write your own inference pipeline. You could keep the model and change the algorithm that removes the noise at each step.

A week later [Simon Willison collected some of the things people were doing with it](https://simonwillison.net/2022/Aug/29/stable-diffusion/). Look at the first example. Someone drew a few gray rectangles under a semicircle, put a yellow sun in the corner and used `img2img` to turn that sketch into a city under a glass dome in the desert. If you wanted the sun in a particular place, you could just draw it there.

Further down in the same post there's a Photoshop plugin and instructions for running Stable Diffusion on the GPU of an M1 Mac. That's how fast it happened. A week after the release, people were already deciding for themselves how they wanted to interact with the model and where they wanted to run it.

## Four days to whisper.cpp

On September 21, exactly 30 days after Stable Diffusion went public, [OpenAI released Whisper](https://openai.com/index/whisper/), an encoder-decoder Transformer trained on 680,000 hours of multilingual audio. They published the weights and the code to run it.

<blockquote class="x-post" cite="https://x.com/OpenAI/status/1572629923017400326">
  <header><strong>OpenAI</strong> @OpenAI <time datetime="2022-09-21">Sep 21, 2022</time></header>
  <p>We've trained a neural net called Whisper that approaches human-level robustness and accuracy on English speech recognition. It performs well even on diverse accents and technical language. Whisper is open source for all to use.</p>
  <a href="https://x.com/OpenAI/status/1572629923017400326">View on X ↗</a>
</blockquote>

At the time, Georgi Gerganov was working on a hobby project called `ggml`, a tensor library written in C. He was still pretty skeptical about neural networks. He got GPT-2 generating text with `ggml` and shared his implementation online. The response, [in his own words](https://changelog.com/podcast/532#t=457): "But basically no interest."

Then he opened OpenAI's repo and compared it with his. How much of the code he had written to generate text could he reuse to transcribe audio? By his estimate, he already had about 90% of what he needed to run Whisper.

On September 25, four days after the release, Georgi [introduced `whisper.cpp`](https://github.com/openai/whisper/discussions/130) in a GitHub discussion:

> This weekend, as a learning exercise, I decided to implement the inference from scratch in C/C++: [https://github.com/ggerganov/whisper.cpp](https://github.com/ggerganov/whisper.cpp)

On October 24, Georgi [posted a demo on GitHub](https://github.com/openai/whisper/discussions/407) of the `base.en` model running on an iPhone 13 Mini. The next day he shared the video on Twitter.

<blockquote class="x-post" cite="https://x.com/ggerganov/status/1584873909865717761">
  <header><strong>Georgi Gerganov</strong> @ggerganov <time datetime="2022-10-25">Oct 25, 2022</time></header>
  <p>Running #OpenAI's Whisper model on iPhone 13 mini. Fully offline, on-device inference using the "base" model:</p>
  <a href="https://x.com/ggerganov/status/1584873909865717761">Watch the video on X ↗</a>
</blockquote>

## Two lines in a conversion script

On November 18, [jzju opened an issue](https://github.com/ggml-org/whisper.cpp/issues/157) in `whisper.cpp`. Could the conversion script support the Hugging Face format? They wanted to run fine-tuned models in C++.

The script produced a file that `whisper.cpp` could load, but the model didn't transcribe a single word. On November 23, jzju [spotted the mistake](https://github.com/ggml-org/whisper.cpp/issues/157#issuecomment-1325654139). Two names were switched in the script: `self_attn.k_proj` and `encoder_attn.k_proj`. Georgi [committed the fix](https://github.com/ggml-org/whisper.cpp/commit/5698bddbc975a0b9ba7d96ce0ca5b88df8952002) that same day.

Georgi had taken OpenAI's weights and rewritten the code that ran them. At the Hugging Face event we did the opposite: we took a working implementation and changed the weights.

That little fix went in 12 days before our event started. So I could fine-tune Whisper in Python and put the weights on Hugging Face. You could download them, convert them and run the model offline in C++.

## Nine days after the API

OpenAI [launched the Whisper API](https://openai.com/index/introducing-chatgpt-and-whisper-apis/) on March 1, 2023, 161 days after releasing the model.

On March 10, less than six months after `whisper.cpp`, Georgi [released `llama.cpp`](https://simonwillison.net/2023/Mar/11/llama/#llama-cpp). He [adapted his GPT-J implementation](https://changelog.com/podcast/532#transcript-123). The code to compress the weights down to 4 bits was already there in `ggml`, from his work on Whisper.

The next day Simon published [*Large language models are having their Stable Diffusion moment*](https://simonwillison.net/2023/Mar/11/llama/). He had just run LLaMA on his laptop.

I think speech had its Stable Diffusion moment in September. Whisper showed me just how much we could do with Transformers beyond text generation. For me, it poured fuel on the fire of the open-source AI movement.

How differently would the history of local AI have played out if all Georgi had gotten that September was an API key?

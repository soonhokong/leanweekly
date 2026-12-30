---
issue: 95
date: 2026-12-30
window_start: 2026-12-29
window_end: 2026-12-30
---

## Headlines

- **Shenwei Huang and Yidong Zhou give polynomial-time list 3-coloring for P_t-free graphs.** For each fixed t, the deterministic algorithm decides whether a P_t-free graph (with no induced path on t vertices) has a coloring respecting lists drawn from three colors; polynomial algorithms were previously known only up to P_9-free graphs. The proof, developed with ChatGPT, is reported as formally verified in Lean 4, according to paperswithlean.com. ([arXiv:2612.45155](https://arxiv.org/abs/2612.45155), [paperswithlean.com](https://paperswithlean.com/paper/2612.45155.html))
- **Giorgio Dell'Immagine presents VLean, short cryptographic proofs of Lean theorems.** Each proof, a few hundred kilobytes and verifiable in milliseconds, shows that a set of Lean definitions and theorems is well-typed. Generating one for all of Mathlib took 42 minutes on a single RTX PRO 6000 GPU, and reusing it to certify the additional declarations in a Riemann Hypothesis formalization took 25 minutes. ([blog.zksecurity.xyz](https://blog.zksecurity.xyz/posts/vlean/))

## Verification in practice

- **David Berghaus and coauthors prove FastLoop's parallel decoder exact in Lean 4.** FastLoop, an inference library for looped language models (which reuse a block of layers several times per token), decodes more than twice as fast as four-loop decoding on Dory1.0-4B. The Mathlib-based proof, with no admitted lemmas, shows the parallel decoder emits the same tokens as sequential decoding in exact arithmetic, for greedy and top-p sampling. ([arXiv:2612.43564](https://arxiv.org/abs/2612.43564), [David-Berghaus/fastloop](https://github.com/David-Berghaus/fastloop), [paperswithlean.com](https://paperswithlean.com/paper/2612.43564.html))

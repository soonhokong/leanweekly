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
- **Yoichi Hirai publishes tally, a Lean 4 tactic for fast kernel computation.** Inspired by HOL4's cv_compute and built with Opus 5.6, tally proves closed goals such as isPrime n = true without kernel changes or extra axioms. The kernel checks all steps of a loop together, packed into one large natural number: a 1,000,000-step sum loop takes 0.34 s, against 28 s with decide +kernel. ([pirapira/lean-tally](https://github.com/pirapira/lean-tally), [leanprover.zulipchat.com](https://leanprover.zulipchat.com/#narrow/channel/583339-AI-authored-projects/topic/tally.2C.20a.20tactic.20for.20proving.20closed.20goals.20.28sometimes.29.20fast/with/656929169))
- **Lasso, a Lean-verified Linear Temporal Logic model checker, accepted at TACAS'27.** Lasso, by Arbenit Kamberi, Qiyuan Zhao, and Ilya Sergey, ships with Veil, a Lean framework for verifying distributed protocols. It outperforms TLC, TLA+'s explicit-state model checker, on most liveness ("something good eventually happens") benchmarks, and is substantially faster where the cost is dominated by fairness assumptions, which exclude executions that starve a component forever. ([paper (pdf)](https://verse-lab.org/papers/lasso.pdf), [verse-lab/lasso](https://github.com/verse-lab/lasso), [@ilyasergey on X](https://x.com/ilyasergey/status/2135677243108315622))

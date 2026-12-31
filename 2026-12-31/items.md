---
issue: 96
date: 2026-12-31
window_start: 2026-12-30
window_end: 2026-12-31
---

## Headlines

- **Jozsef Solymosi proves an explicit unit-distance bound, formally verified in Lean.** The paper bounds the number of unit circles containing at least k of N points in the plane and deduces an explicit improvement of the 4/3 exponent in Erdős's unit-distance problem, following the key ideas of the 2026 OpenAI proof. Its main results are formalized in Lean 4 with Mathlib, with no placeholders. ([paperswithlean.com](https://paperswithlean.com/paper/2612.46499.html), [arXiv:2612.46499](https://arxiv.org/abs/2612.46499))
- **Silvio Franz, Giorgio Parisi and Federico Ricci-Tersenghi formalize spin-glass proof in Lean.** The paper proves replica symmetry breaking (non-concentration of the overlap of two replicas) at low temperature in two long-range spin glasses, with or without a random field. The whole paper is formalized in Lean 4 and checked with Lake in paranoid mode; a Zenodo artifact contains source files, verification scripts and axiom audits. ([arXiv:2612.47081](https://arxiv.org/abs/2612.47081), [paperswithlean.com](https://paperswithlean.com/paper/2612.47081.html))

## Verification in practice

- **Seunggi KIM shares dxmt9, a Direct3D-to-Metal layer with Lean proofs.** dxmt9, aimed at classic Windows games under Wine on Apple Silicon Macs, uses Lean 4 and TLA+ as a formal backbone behind a C++ runtime. State machines and lookup tables proved in Lean 4 (1,698 core theorems) compile into 19 generated C++ headers, and Lean validators check the output of its C++ shader compiler. ([leanprover.zulipchat.com](https://leanprover.zulipchat.com/#narrow/channel/579630-Project-announcements/topic/dxmt9.3A.20Lean.204.20.2B.20TLA.2B.20verified.20D3D9.20to.20Apple.20Metal4.20Layer/with/657346319), [dfdgsdfg/dxmt9](https://github.com/dfdgsdfg/dxmt9))

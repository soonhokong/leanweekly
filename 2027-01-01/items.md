---
issue: 97
date: 2027-01-01
window_start: 2026-12-31
window_end: 2027-01-01
---

## Headlines

- **Vyacheslav Krushkal gives a geometric proof of the Milnor conjecture.** The conjecture concerns the slice genus of torus knots, and the approach, with Freedman's and Quinn's theorems, also recovers an exotic R^4 without gauge theory or link homology. The main theorem is formalized in Lean 4, building on the Quantum topology in Lean project, with proof scripts generated and revised using ChatGPT and Codex. ([arXiv:2612.49896](https://arxiv.org/abs/2612.49896), [paperswithlean.com](https://paperswithlean.com/paper/2612.49896.html))

## Verification in practice

- **Miles Cranmer's julia2lean translates Julia code into Lean 4, bugs included.** The research prototype for Julia 1.13.3 runs Julia's lowered IR, the form Julia's interpreter executes, in a small-step machine written in Lean. Its `import_julia` command adds a readable Lean function per supported method, proved to match that machine on every input and tested against real Julia; people or agents prove laws that Lean checks. ([MilesCranmer/julia2lean](https://github.com/MilesCranmer/julia2lean))

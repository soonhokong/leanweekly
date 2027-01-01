---
issue: 97
date: 2027-01-01
window_start: 2026-12-31
window_end: 2027-01-01
---

## Headlines

- **Vyacheslav Krushkal gives a geometric proof of the Milnor conjecture.** The conjecture concerns the slice genus of torus knots, and the approach, with Freedman's and Quinn's theorems, also recovers an exotic R^4 without gauge theory or link homology. The main theorem is formalized in Lean 4, building on the Quantum topology in Lean project, with proof scripts generated and revised using ChatGPT and Codex. ([arXiv:2612.49896](https://arxiv.org/abs/2612.49896), [paperswithlean.com](https://paperswithlean.com/paper/2612.49896.html))
- **Alexander J. D. Russell proves Bondy-Erdős cycle Ramsey conjecture in Lean.** The complete Lean 4 proof of Erdős Problem 556, registered in the Palomar registry, shows that the three-colour Ramsey number of a cycle of length n is at most 4n − 3 whenever n is at least 4, with equality when n is odd and at least 5. It avoids Szemerédi's regularity lemma. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2027-01-01-000101&version=1), [AlexxRussell/erdos-556](https://github.com/AlexxRussell/erdos-556))

## Verification in practice

- **Miles Cranmer's julia2lean translates Julia code into Lean 4, bugs included.** The research prototype for Julia 1.13.3 runs Julia's lowered IR, the form Julia's interpreter executes, in a small-step machine written in Lean. Its `import_julia` command adds a readable Lean function per supported method, proved to match that machine on every input and tested against real Julia; people or agents prove laws that Lean checks. ([MilesCranmer/julia2lean](https://github.com/MilesCranmer/julia2lean))
- **Jeffrey Champion, Valerio Cini and Giulio Malavolta formalize compact functional encryption.** The AI-assisted Lean proof covers polynomial-size Boolean circuits under a subexponential decisional Learning with Errors assumption, with a uniform family for each of the selective and adaptive security games. Public key length, ciphertext length and encryption circuit size are bounded independently of the circuits requested and the number of keys issued. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2027-01-01-000227&version=1), [positivesemidefinite/FE_Lean](https://github.com/positivesemidefinite/FE_Lean))

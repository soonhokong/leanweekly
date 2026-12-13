---
issue: 78
date: 2026-12-13
window_start: 2026-12-12
window_end: 2026-12-13
---

## Headlines

- **Beneficial AI Foundation publishes LeanTLS, a TLS 1.3 library with Lean proofs.** LeanTLS, an MIT-licensed TLS 1.3 client and server library written from scratch in Lean 4, compiles to C and underpins LeanBrowse, a terminal web browser. The library's protocol logic, certificate checks and cryptographic primitives come with proofs that lake build checks, and tests are written as proofs; the README calls it unaudited research code. ([Beneficial-AI-Foundation/leantls](https://github.com/Beneficial-AI-Foundation/leantls), [reservoir.lean-lang.org](https://reservoir.lean-lang.org/@Beneficial-AI-Foundation/leantls))

## AI and formalization

- **Wenlan Wei formalizes Jake Brukhman's proof of Thomassé's directed path conjecture.** The Lean 4 formalization, registered on Palomar, covers the preprint's whole argument that every finite nonempty oriented graph (no arcs in both directions) of minimum outdegree at least d contains a directed path of length 2d. It was AI-generated with the GitHub Copilot CLI agent running Claude Opus 5.5 and is not human-refereed. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2026-12-13-000019&version=1), [weiwenlan/thomasse-directed-path-lean](https://github.com/weiwenlan/thomasse-directed-path-lean))

## Verification in practice

- **QEDIT releases Keal for formal verification of Rust in Lean 4.** The experimental tool orchestrates Charon and Aeneas (which translate Rust to Lean), pins the source and toolchain by commit, and rechecks the Lean models in CI on every push. Code outside Aeneas's supported subset surfaces as named holes in a committed gap report, each closed by a patch, hand-written fill or trusted axiom. ([QED-it/keal](https://github.com/QED-it/keal))
- **Verified Systems Engineering Lab's Tamalean verifies Tamarin-modelled security protocols in Lean.** The library, by Linard Arquint, Yueyang Feng and Ilya Sergey, states each lemma of a Tamarin model as a Lean proposition over all protocol traces. Its certify tactic runs an untrusted search, and the Lean kernel checks the result: a proof plan, through a checker proved sound in Lean, or an attack trace. ([verse-lab/tamalean](https://github.com/verse-lab/tamalean), [reservoir.lean-lang.org](https://reservoir.lean-lang.org/@verse-lab/tamalean))
- **Meta Research publishes ProvenChance, a Lean 4 library for randomized algorithms.** ProvenChance proves probability distributions, numerical error bounds and statistical guarantees, many about 64-bit floating-point arithmetic, for count-min sketches, stochastic rounding and LLM watermarks. Recorded runs of its native command-line tool can become Lean proofs that the proved model gives exactly the same result, checked by two independent proof checkers: Lean's kernel and nanoda. ([facebookresearch/ProvenChance](https://github.com/facebookresearch/ProvenChance), [leanprover.zulipchat.com](https://leanprover.zulipchat.com/#narrow/channel/579630-Project-announcements/topic/ProvenChance-.20Randomized.20Algo.20in.20Lean.204/with/649664828))

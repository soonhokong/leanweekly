---
issue: 72
date: 2026-12-03
window_start: 2026-12-02
window_end: 2026-12-03
---

## Headlines

- **AI models prove in Lean that the turnpike problem is in P.** The turnpike problem asks for the positions of points on a line given the multiset of their pairwise distances; earlier exact algorithms take exponential time in the worst case. Prompted by Rares-Darius Buhai, GPT-6.2 Astra found the result and Claude Opus 5.5 formalized it, including the ellipsoid method and LLL reduction. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2026-12-03-000064&version=1), [raresbuhai/ai-papers-lean-turnpike](https://github.com/raresbuhai/ai-papers-lean-turnpike))
- **David Roe formalizes a presentation of the absolute Galois group of Q_2.** The AI-assisted Lean 4 proof shows that the absolute Galois group of Q_2 (the field of 2-adic numbers) is isomorphic to a profinite group with four generators, a tame relation and one wild relation. It builds on Mathlib and on local class field theory from Tau Ceti, using only Lean's three standard axioms. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2026-12-03-000063&version=1), [roed-math/gq2-lean](https://github.com/roed-math/gq2-lean))

## Verification in practice

- **Tripp Lyons publishes Recube, a GameCube recompiler written and proved in Lean.** Recube translates a game's PowerPC code into AArch64 assembly ahead of time, and Lean checks a proof that, in trusted machine models, the emitted code behaves as the guest code does. The Legend of Zelda: The Wind Waker and Super Smash Bros. Melee, the two games tested so far, run natively on macOS. ([tripplyons/recube](https://github.com/tripplyons/recube))
- **François Garillot and Brandon Kase formalize recursive FRI protocol soundness in Lean.** SPLAT, registered in the Palomar registry, formalizes the generalized subspace checks and recursive FRI soundness proof from Alex Evans and Guillermo Angeris's paper "Succinct Proofs and Linear Algebra", covering arbitrary linear challenge codes and basis-aligned subspaces. It includes adaptive prover strategies and a concrete recursive Reed-Solomon instantiation, with five results selected for comparison. ([palomar-registry.org](https://palomar-registry.org/entry?id=PALOMAR-2026-12-03-000050&version=1), [bkase/splat](https://github.com/bkase/splat))

## Papers, events, press

- **Paul-Olivier Dehaye and Marcel Fröhlich explore condensing parts of Lean's GRH proof.** Aided by Lean, the authors study how parts of the proof of the generalized Riemann hypothesis (GRH) for Dirichlet L-functions, formalized in leanprover-community/riemann-hypothesis, can be condensed using a recursion on partitions by Durfee rank and by arms and legs, rather than by rows and columns. The partial, preliminary results are partly formalized in DataDotFoundation/Hook-RH. ([arXiv:2612.04205](https://arxiv.org/abs/2612.04205))
- **Nature publishes a guide to Lean, the software verifying AI-written proofs.** The guide describes how Lean, once obscure, has entered the public sphere as a trusted verifier of mathematical proofs, with many mathematicians depending on it to check AI-written proofs of centuries-old problems. Kevin Buzzard cautions that Lean is still vulnerable to bugs, so Lean code needs several extra verification steps. ([nature.com](https://www.nature.com/articles/d41586-026-03876-5))
- **Will Crichton compares proof-oriented programming in Verus and Lean.** The post calls Verus and Lean the two proof-oriented programming languages (in which a specification can be proven directly about its implementation) that seem poised to catch on. Its case study implements a verified bitset, a data structure for sets of numbers over a small fixed domain, in Rust with Verus and in Lean. ([willcrichton.net](https://willcrichton.net/notes/verus-lean-bitset/))
- **Ahmed Bou-Rabee and William Cooperman answer a question of Bressan on mixing.** The arXiv paper "Superexponential mixing with shears and rotations" constructs an incompressible flow on the torus that mixes superexponentially fast in the L1 norm of the velocity gradient. Bressan had conjectured an exponential bound. ([arXiv:2612.03858](https://arxiv.org/abs/2612.03858))

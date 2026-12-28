---
issue: 92
date: 2026-12-27
window_start: 2026-12-26
window_end: 2026-12-27
---

## Verification in practice

- **peregrine-project publishes Hydropus, a verified compiler for Lean 4.** Hydropus targets the LLVM dialect of VeIR, a formalisation of MLIR in Lean, from which LLVM produces machine code. A Lean theorem states that if a checked program has a value and its run handles fewer than 2³² references, the module returns that value and frees its memory, or the model of the run fails. ([peregrine-project/hydropus](https://github.com/peregrine-project/hydropus))

## Lean core and ecosystem

- **Distillery, from leanprover, automates specification abstraction for Lean.** Distillery turns a concrete program into a simpler abstract program and proves that the concrete program refines it, so properties proved of the abstract program also hold for the concrete one. It builds on Lean's vcgen tactic and generalizes AutoCorres2; a demo chains refinements from x86-64 machine code to a program over arrays. ([leanprover/distillery](https://github.com/leanprover/distillery))
- **Michael Eaton adds Diesis Largo, a C# checker with a consistency proof.** The Lean Kernel Arena entry uses con-leche's rules and their consistency proof, and a Lean proof shows that its compiled code gives only what con-leche's check gives. The export-format reader and the step from compiled C# to the Lean model are tested but unproved, and the proof says nothing about the Diesis kernel. ([arena.lean-lang.org](https://arena.lean-lang.org/checker/diesis-largo/), [lean-kernel-arena#626](https://github.com/leanprover/lean-kernel-arena/pull/626), [michaelreaton/Diesis](https://github.com/michaelreaton/Diesis))

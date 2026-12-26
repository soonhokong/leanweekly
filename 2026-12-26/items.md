---
issue: 91
date: 2026-12-26
window_start: 2026-12-25
window_end: 2026-12-26
---

## Headlines

- **Kim Morrison optimizes graph isomorphism solver nauty, preserving its correctness proof.** Kim Morrison modified the original C code of Brendan McKay's nauty, keeping a proof that, under CompCert's C semantics, it implements the same algorithm as HexGraphIso, a proved-correct Lean implementation. Compiled with unverified gcc, the proved C runs 2.0× faster than gcc-compiled nauty on dense graphs and 1.15× on sparse graphs. ([kim-em.github.io](https://kim-em.github.io/blog/2026-12-22-optimizing-c-libraries-using-lean/))

## Verification in practice

- **eunomia-bpf publishes rupti, a Lean-verified Rust GPU profiler replacing NVIDIA CUPTI.** rupti replaces libcupti via LD_PRELOAD for PyTorch and native CUDA applications, and the project reports 2.2 to 28 times lower profiling overhead than NVIDIA CUPTI. Its dual-layer Lean 4 verification, built on Charon and Hax/Aeneas extraction, has 1,720 theorems across 21,610 audited declarations and covers all 43 Rust files with zero proof holes. ([eunomia-bpf/rupti](https://github.com/eunomia-bpf/rupti))
- **Janaka's anicut compiles formally verified Lean 4 backends to Rust.** Humans lock domain invariants in Lean 4 specs (`Spec.lean`), engineers or AI agents implement stateful machines and discharge the proofs, and the verified core compiles into a generic multi-port Rust TCP runtime, with PostgreSQL, Kafka/Redpanda, Aklivity Zilla, and React as external clients. The Apache-2.0 repository reports zero `sorry` and zero custom axioms. ([janakact/anicut](https://github.com/janakact/anicut), [janakact.github.io](https://janakact.github.io/anicut/))

## Papers, events, press

- **Cryptography firm Symbolic Software says Claude's Lean-proved crypto notes overstate security.** Symbolic Software argues the "proved in Lean" label on the Claude-written cryptography notes Anthropic posted on GitHub often claims more than the proofs deliver, mostly quoting limits the notes state themselves. In a Lean security proof for NIST's ML-DSA signature standard (FIPS 204), the firm says, no theorem bounds the reductions' running time. ([mlq.ai](https://mlq.ai/news/cryptography-firm-says-claudes-lean-proved-crypto-notes-overstate-security/))

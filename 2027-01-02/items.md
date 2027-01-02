---
issue: 98
date: 2027-01-02
window_start: 2027-01-01
window_end: 2027-01-02
---

## Headlines

- **Sebastian Graf replaces Lean's tree interpreter with a bytecode interpreter.** The new interpreter, written in Lean, cuts wall time on the 12 benchmark programs run with `lean --run` to 29% of its previous value (geometric mean), and calls between bytecode functions do not grow the native stack. The merged pull request is marked as generated with Claude Code. ([lean4#17388](https://github.com/leanprover/lean4/pull/17388))

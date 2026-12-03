Modular forms are holomorphic functions on the upper half-plane satisfying a transformation law under a congruence subgroup.

This chapter is part of *Number theory*. Its order of subjects follows J. S. Milne, *Modular Functions and Modular Forms* (author's free notes), chap. 1–4.

Its principal modules describe themselves as follows.

- **The action of the modular group SL(2, ℤ) on the upper half-plane** (`Mathlib.NumberTheory.Modular`): We define the action of `SL(2,ℤ)` on `ℍ` (via restriction of the `SL(2,ℝ)` action in `Analysis.Complex.UpperHalfPlane`).
- **Modular forms** (`Mathlib.NumberTheory.ModularForms.Basic`): This file defines modular forms and proves some basic properties about them.
- **Cusps** (`Mathlib.NumberTheory.ModularForms.Cusps`): We define the cusps of a subgroup of `GL(2, ℝ)` as the fixed points of parabolic elements.
- **q-expansions of functions on the upper half plane** (`Mathlib.NumberTheory.ModularForms.QExpansion`): We show that a function on the upper half plane with strict period `n` can be written as `τ ↦ F (𝕢 n τ)` where `F` is analytic on the open unit disc, and `𝕢 n` is the parameter `τ ↦ exp (2 * I * π * τ / n)`.

The chapter gathers 43 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

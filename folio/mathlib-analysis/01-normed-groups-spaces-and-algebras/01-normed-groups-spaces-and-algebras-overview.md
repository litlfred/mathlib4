A norm measures the size of vectors. Banach spaces are the complete normed spaces, and bounded linear maps between them form a normed space.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007), chap. I.

Its principal modules describe themselves as follows.

- **`L^p` distance on finite products of metric spaces** (`Mathlib.Analysis.Normed.Lp.PiLp`): Given finitely many metric spaces, one can put the max distance on their product, but there is also a whole family of natural distances, indexed by a parameter `p : ℝ≥0∞`, that also induce the product topology.
- **ℓp space** (`Mathlib.Analysis.Normed.Lp.lpSpace`): This file describes properties of elements `f` of a pi-type `∀ i, E i` with finite "norm", defined for `p : ℝ≥0∞` as the size of the support of `f` if `p=0`, `(∑' a, ‖f a‖^p) ^ (1/p)` for `0 < p < ∞` and `⨆ a, ‖f a‖` for `p=∞`.
- **Seminorms** (`Mathlib.Analysis.Normed.Module.Seminorm.Basic`): This file defines seminorms.
- **`RCLike`: a typeclass for ℝ or ℂ** (`Mathlib.Analysis.RCLike.Basic`): This file defines the typeclass `RCLike` intended to have only two instances: ℝ and ℂ.

The chapter gathers 200 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

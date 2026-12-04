An inner product adds angles to lengths. Hilbert spaces, complete inner product spaces, are the setting of quantum mechanics and of Fourier series, and behave almost like Euclidean space: orthogonal projections exist and every continuous functional is an inner product with a fixed vector.

**Key results.** [The Cauchy–Schwarz inequality](#thm:cauchy-schwarz-inner); [Closest points in convex sets](#thm:projection); [The Riesz representation theorem](#thm:riesz).

An inner product gives lengths and angles. Hilbert spaces are the complete inner product spaces; orthogonal projections and the Riesz representation theorem hold there.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007), chap. V.

Its principal modules describe themselves as follows.

- **Adjoint of operators on Hilbert spaces** (`Mathlib.Analysis.InnerProductSpace.Adjoint`): Given an operator `A : E →L[𝕜] F`, where `E` and `F` are Hilbert spaces, its adjoint `adjoint A : F →L[𝕜] E` is the unique operator such that `⟪x, A y⟫ = ⟪adjoint A x, y⟫` for all `x` and `y`.
- **Properties of inner product spaces** (`Mathlib.Analysis.InnerProductSpace.Basic`): This file proves many basic properties of inner product spaces (real or complex).
- **`L²` inner product space structure on finite products of inner product spaces** (`Mathlib.Analysis.InnerProductSpace.PiL2`).
- **Inner product space structure on tensor product spaces** (`Mathlib.Analysis.InnerProductSpace.TensorProduct`): This file provides the inner product space structure on tensor product spaces.

The chapter gathers 56 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

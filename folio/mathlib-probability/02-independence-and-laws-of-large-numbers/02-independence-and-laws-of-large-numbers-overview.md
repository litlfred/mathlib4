Independent events and random variables are defined through product measures. The strong law of large numbers says sample means converge almost surely.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 2.

Its principal modules describe themselves as follows.

- **Independence of sets of sets and measure spaces (σ-algebras)** (`Mathlib.Probability.Independence.Basic`): * A family of sets of sets `π : ι → Set (Set Ω)` is independent with respect to a measure `μ` if for   any finite set of indices `s = {i_1, ..., i_n}`, for any sets `f i_1 ∈ π i_1, ..., f i_n ∈ π i_n`,   `μ (⋂ i in s, f i) = ∏ i ∈ s, μ (f i)`.
- **Conditional Independence** (`Mathlib.Probability.Independence.Conditional`): We define conditional independence of sets/σ-algebras/functions with respect to a σ-algebra.
- **Sub-Gaussian random variables** (`Mathlib.Probability.Moments.SubGaussian`): This presentation of sub-Gaussian random variables is inspired by section 2.5 of [vershynin2018high].
- **The strong law of large numbers** (`Mathlib.Probability.StrongLaw`): We prove the strong law of large numbers, in `ProbabilityTheory.strong_law_ae`: If `X n` is a sequence of independent identically distributed integrable random variables, then `∑ i ∈ range n, X i / n` converges almost surely to `𝔼[X 0]`.

The chapter gathers 26 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

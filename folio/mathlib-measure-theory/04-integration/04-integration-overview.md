The Lebesgue integral of a nonnegative function, and the Bochner integral of a Banach-valued one, satisfy monotone and dominated convergence. Fubini–Tonelli exchanges iterated integrals.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV–V.

Its principal modules describe themselves as follows.

- **Bochner integral** (`Mathlib.MeasureTheory.Integral.Bochner.Basic`): The Bochner integral extends the definition of the Lebesgue integral to functions that map from a measure space into a Banach space (complete normed vector space).
- **Links between an integral and its "improper" version** (`Mathlib.MeasureTheory.Integral.IntegralEqImproper`): In its current state, mathlib only knows how to talk about definite ("proper") integrals, in the sense that it treats integrals over `[x, +∞)` the same as it treats integrals over `[y, z]`.
- **Integral over an interval** (`Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic`): In this file we define `∫ x in a..b, f x ∂μ` to be `∫ x in Ioc a b, f x ∂μ` if `a ≤ b` and `-∫ x in Ioc b a, f x ∂μ` if `b ≤ a`.
- **Fundamental Theorem of Calculus** (`Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus`): We prove various versions of the [fundamental theorem of calculus](https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus) for interval integrals in `ℝ`.

The chapter gathers 88 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

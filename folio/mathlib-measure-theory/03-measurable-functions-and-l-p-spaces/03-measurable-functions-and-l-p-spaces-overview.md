Measurable functions are those whose preimages of measurable sets are measurable. The $L^p$ spaces are the quotients by almost-everywhere equality of functions with $\int|f|^p<\infty$.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV, §3–§6.

Its principal modules describe themselves as follows.

- **Change of variables in higher-dimensional integrals** (`Mathlib.MeasureTheory.Function.Jacobian`): Let `μ` be a Lebesgue measure on a finite-dimensional real vector space `E`.
- **Integrable functions** (`Mathlib.MeasureTheory.Function.L1Space.Integrable`): In this file, the predicate `Integrable` is defined and basic properties of integrable functions are proved.
- **Simple functions** (`Mathlib.MeasureTheory.Function.SimpleFunc`): A function `f` from a measurable space to any type is called *simple*, if every preimage `f ⁻¹' {x}` is measurable, and the range is finite.
- **Strongly measurable and finitely strongly measurable functions** (`Mathlib.MeasureTheory.Function.StronglyMeasurable.Basic`): A function `f` is said to be strongly measurable if `f` is the sequential limit of simple functions.

The chapter gathers 80 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

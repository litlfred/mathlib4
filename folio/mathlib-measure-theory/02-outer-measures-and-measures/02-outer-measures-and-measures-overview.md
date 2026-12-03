A measure assigns a size in $[0,\infty]$ to measurable sets, additively over countable disjoint unions. Carathéodory's construction produces measures from outer measures.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV, §1.

Its principal modules describe themselves as follows.

- **Hausdorff measure and metric (outer) measures** (`Mathlib.MeasureTheory.Measure.Hausdorff`): In this file we define the `d`-dimensional Hausdorff measure on an (extended) metric space `X` and the Hausdorff dimension of a set in an (extended) metric space.
- **The product measure** (`Mathlib.MeasureTheory.Measure.Prod`): In this file we define and prove properties about the binary product measure.
- **Regular measures** (`Mathlib.MeasureTheory.Measure.Regular`): A measure is `OuterRegular` if the measure of any measurable set `A` is the infimum of `μ U` over all open sets `U` containing `A`.
- **Restricting a measure to a subset or a subtype** (`Mathlib.MeasureTheory.Measure.Restrict`): Given a measure `μ` on a type `α` and a subset `s` of `α`, we define a measure `μ.restrict s` as the restriction of `μ` to `s` (still as a measure on `α`).

The chapter gathers 112 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

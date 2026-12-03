Vector and signed measures take values in a vector space. The Radon–Nikodym and Lebesgue decomposition theorems compare measures.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. VI.

Its principal modules describe themselves as follows.

- **Vector valued Stieltjes measure associated to a bounded variation function** (`Mathlib.MeasureTheory.VectorMeasure.BoundedVariation`): Let `α` be a dense linear order with compact segments (e.g.
- **Integral of vector-valued function against vector measure** (`Mathlib.MeasureTheory.VectorMeasure.Integral`): We extend the definition of the Bochner integral (of vector-valued function against `ℝ≥0∞`-valued measure) to vector measures through a bilinear pairing.
- **Operations on vector measures** (`Mathlib.MeasureTheory.VectorMeasure.Operations`): This file defines conversions between ordinary measures and vector measures, together with pushforwards, maps on the range, restrictions, and restriction to a sub-σ-algebra.
- **Set integral** (`Mathlib.MeasureTheory.VectorMeasure.SetIntegral`): In this file we prove properties of `∫ᵛ x in s, f x ∂[B; μ]`.

The chapter gathers 23 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

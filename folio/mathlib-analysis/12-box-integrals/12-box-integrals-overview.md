Box integrals are Riemann-type integrals over rectangular boxes, defined by limits of Riemann sums along filters of tagged partitions. Varying the filter gives the Riemann, McShane and Henstock–Kurzweil integrals at once. The divergence theorem holds for the Henstock–Kurzweil-type integral under very weak hypotheses.

**Key results.** [Lebesgue-integrable functions have a box integral](#thm:box-integrable); [The divergence theorem for boxes](#thm:divergence).

Integrals over boxes defined by Riemann-style sums, with the Henstock–Kurzweil and McShane variants. They give a divergence theorem.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV.

Its principal modules describe themselves as follows.

- **Integrals of Riemann, Henstock-Kurzweil, and McShane** (`Mathlib.Analysis.BoxIntegral.Basic`): In this file we define the integral of a function over a box in `ℝⁿ`.
- **Partitions of rectangular boxes in `ℝⁿ`** (`Mathlib.Analysis.BoxIntegral.Partition.Basic`): In this file we define (pre)partitions of rectangular boxes in `ℝⁿ`.
- **Filters used in box-based integrals** (`Mathlib.Analysis.BoxIntegral.Partition.Filter`): First we define a structure `BoxIntegral.IntegrationParams`.
- **Unit Partition** (`Mathlib.Analysis.BoxIntegral.UnitPartition`): Fix `n` a positive integer.

The chapter gathers 13 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

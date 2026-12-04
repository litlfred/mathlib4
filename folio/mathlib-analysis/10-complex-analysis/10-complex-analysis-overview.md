A complex-differentiable function is automatically analytic, and this makes complex analysis unusually rigid: Cauchy's integral formula recovers a function inside a disc from its values on the boundary circle. From it follow Liouville's theorem and the fundamental theorem of algebra.

**Key results.** [Cauchy's integral formula](#thm:cauchy-integral); [Liouville's theorem](#thm:liouville); [The fundamental theorem of algebra](#thm:fta).

Holomorphic functions on open subsets of $\mathbb C$ satisfy Cauchy's integral formula, and are therefore analytic. Liouville's theorem and the maximum modulus principle follow.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Cauchy integral formula** (`Mathlib.Analysis.Complex.CauchyIntegral`): In this file we prove the Cauchy-Goursat theorem and the Cauchy integral formula for integrals over circles.
- **Exponential Function** (`Mathlib.Analysis.Complex.Exponential`): This file contains the definitions of the real and complex exponential function.
- **Phragmen-Lindelöf principle** (`Mathlib.Analysis.Complex.PhragmenLindelof`): In this file we prove several versions of the Phragmen-Lindelöf principle, a version of the maximum modulus principle for an unbounded domain.
- **Trigonometric and hyperbolic trigonometric functions** (`Mathlib.Analysis.Complex.Trigonometric`): This file contains the definitions of the sine, cosine, tangent, hyperbolic sine, hyperbolic cosine, and hyperbolic tangent functions.

The chapter gathers 73 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

A complex-differentiable function is automatically analytic, and this makes complex analysis unusually rigid: Cauchy's integral formula recovers a function inside a disc from its values on the boundary circle. From it follow Liouville's theorem and the fundamental theorem of algebra.

**Key results.** [Cauchy's integral formula](#thm:cauchy-integral); [Liouville's theorem](#thm:liouville); [The fundamental theorem of algebra](#thm:fta).

Holomorphic functions on open subsets of $\mathbb C$ satisfy Cauchy's integral formula, and are therefore analytic. Liouville's theorem and the maximum modulus principle follow.

This chapter is part of *Complex and harmonic analysis*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 4 threads in turn: [the complex plane as a normed field](#sec:10-complex-analysis-basics), [cauchy's integral formula and its consequences](#sec:10-complex-analysis-cauchy), [the upper half-plane](#sec:10-complex-analysis-uhp) and [value distribution](#sec:10-complex-analysis-nevanlinna). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 73 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

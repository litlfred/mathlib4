:refterm[Measures]{#measure} are made to integrate functions, and the functions one can integrate are the measurable ones, those under which preimages of measurable sets are measurable. Two functions that agree outside a null set have the same integrals, so analysis takes place on classes of functions up to almost-everywhere equality. The spaces $L^p$ of such classes, introduced by Riesz (1910), are complete [normed spaces](../mathlib-analysis/index.html#term-normed-space), and their completeness is what made the Lebesgue integral indispensable: it gives the Riesz–Fischer theorem and Hilbert space $L^2$. Mathlib uses strongly measurable functions, [limits](../mathlib-category-theory/index.html#term-limit) of simple functions, so that values may lie in any Banach space.

**Key results.** [Hölder's inequality](#thm:holder); [Completeness of $L^p$ (Riesz–Fischer)](#thm:lp-complete).

Measurable functions are those whose preimages of measurable sets are measurable. The $L^p$ spaces are the quotients by almost-everywhere equality of functions with $\int|f|^p<\infty$.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows *Intégration* \cite[chap. IV, §3–§6]{bourbaki-int,bourbaki-integration-en}.

It follows 3 threads in turn: [measurable functions and modes of convergence](#sec:03-measurable-functions-and-l-p-spaces-measurable-functions), [the $L^p$ spaces](#sec:03-measurable-functions-and-l-p-spaces-lp-spaces) and [conditional expectation](#sec:03-measurable-functions-and-l-p-spaces-conditional-expectation). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 80 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

Lebesgue (1902) built a length for far more sets than Jordan's content could handle, by covering a set with countably many intervals rather than finitely many. Carathéodory (1914) turned the method into a general construction: any outer :refterm[measure]{#measure}, a [monotone](../mathlib-order/index.html#term-monotone) and countably subadditive function on all subsets, restricts to a countably additive measure on the sets that split every other set additively. Mathlib follows this route, so every measure carries its outer measure, and from it obtains Lebesgue measure, [Hausdorff](../mathlib-topology/index.html#term-hausdorff) measures, :refterm[Haar measures]{#haar-measure} and measures of densities, together with the decomposition and differentiation theorems that relate two measures to each other.

**Key results.** [The Borel–Cantelli lemma](#thm:borel-cantelli); [The Radon–Nikodym theorem](#thm:radon-nikodym); [The Lebesgue differentiation theorem](#thm:lebesgue-differentiation).

A measure assigns a size in $[0,\infty]$ to measurable sets, additively over [countable](../mathlib-logic/index.html#term-countable) disjoint unions. Carathéodory's construction produces measures from outer measures.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows *Intégration* \cite[chap. IV, §1]{bourbaki-int,bourbaki-integration-en}.

It follows 5 threads in turn: [outer measures, measures and their operations](#sec:02-outer-measures-and-measures-measures), [lebesgue, hausdorff and haar measures](#sec:02-outer-measures-and-measures-concrete), [densities and the decomposition of measures](#sec:02-outer-measures-and-measures-decompositions), [covering theorems and differentiation](#sec:02-outer-measures-and-measures-differentiation) and [finite measures and weak convergence](#sec:02-outer-measures-and-measures-weak-convergence). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 112 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

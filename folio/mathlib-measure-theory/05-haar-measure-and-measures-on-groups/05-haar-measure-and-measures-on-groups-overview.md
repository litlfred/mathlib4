Lebesgue :refterm[measure]{#measure} is the one measure on $\mathbb{R}^n$, up to scaling, that is invariant under translation. Haar (1933) showed that every locally compact [group](../mathlib-algebra/index.html#term-group) carrying a reasonable topology has such a measure, and Weil and von Neumann proved it unique up to a constant. :refterm[Haar measure]{#haar-measure} makes harmonic analysis possible on compact Lie groups, on $p$-adic groups and on adelic groups, and it underlies the geometry of numbers, where Minkowski counted [lattice](../mathlib-order/index.html#term-lattice) points by comparing volumes.

**Key results.** [Uniqueness of Haar measure](#thm:haar-unique); [Minkowski's convex body theorem](#thm:minkowski).

Every locally compact group has a left-invariant measure, unique up to scalar. Lebesgue measure on $\mathbb R^n$ is the Haar measure of the additive group.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows *Intégration* \cite[chap. VII]{bourbaki-int,bourbaki-integration-en}.

It follows 2 threads in turn: [invariant measures and integrals on groups](#sec:05-haar-measure-and-measures-on-groups-invariant) and [convolution, fundamental domains and lattice points](#sec:05-haar-measure-and-measures-on-groups-lattices). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 18 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

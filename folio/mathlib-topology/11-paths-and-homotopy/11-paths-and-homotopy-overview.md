Homotopy theory studies :refterm[continuous maps]{#continuous} up to continuous deformation. Poincaré (1895) introduced the fundamental [group](../mathlib-algebra/index.html#term-group), the loops at a point up to homotopy, to distinguish spaces that homology cannot. Covering spaces, such as $\mathbb{R} \to S^1$, $t \mapsto e^{2\pi i t}$, compute it: paths lift uniquely to a covering, and how a loop lifts measures how it winds.

**Key results.** [Path lifting for covering maps](#thm:path-lifting); [Lifting maps from simply connected spaces](#thm:map-lifting).

A path is a continuous map from $[0,1]$. Homotopy of paths gives the [fundamental groupoid](../mathlib-algebraic-topology/index.html#term-fundamental-groupoid).

This chapter is part of *Homotopy and bundles*. Its order of subjects follows *Topologie algébrique* \cite[chap. 1–4 (Springer 2016), chap. 1–4]{bourbaki-ta}.

It follows 2 threads in turn: [paths and homotopies](#sec:11-paths-and-homotopy-homotopy) and [covering spaces](#sec:11-paths-and-homotopy-covering). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 21 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

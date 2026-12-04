Fréchet's thesis (1906) introduced :refterm[metric spaces]{#metric-space}, sets with a distance satisfying the triangle inequality, and with them the abstract study of convergence in spaces of functions. Most spaces in analysis are metric, and the two theorems of this chapter are used constantly there: the Heine–Borel characterisation of :refterm[compact sets]{#compact-set} in $\mathbb{R}^n$ and Banach's contraction principle, which proves existence theorems by iteration.

**Key results.** [The Heine–Borel theorem](#thm:heine-borel); [Banach's fixed point theorem](#thm:banach-fixed-point); [The Urysohn metrisation theorem](#thm:urysohn-metrization).

A metric space [measures](../mathlib-measure-theory/index.html#term-measure) distances between points. Every metric space is uniform, and the completeness of the [reals](../mathlib-data/index.html#term-real) is a property of this structure.

This chapter is part of *Uniform and metric structures (Bourbaki, TG II and IX)*. Its order of subjects follows *Topologie générale* \cite[chap. IX, §2]{bourbaki-tg,bourbaki-topology-en}.

It follows 5 threads in turn: [metric spaces and completeness](#sec:08-metric-spaces-metric), [lipschitz maps, isometries and contractions](#sec:08-metric-spaces-maps), [polish spaces and cantor schemes](#sec:08-metric-spaces-polish), [hausdorff dimension and gromov–hausdorff distance](#sec:08-metric-spaces-geometry) and [metrisability and dimension](#sec:08-metric-spaces-metrizable). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 80 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

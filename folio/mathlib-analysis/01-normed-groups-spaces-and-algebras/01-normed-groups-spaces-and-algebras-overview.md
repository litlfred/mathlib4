Analysis in infinite dimensions began with Hilbert, Riesz and Banach in the early twentieth century, when spaces of functions were treated as geometric spaces with a length, the norm. Three theorems of Banach's school are the foundation: Hahn–Banach (enough [continuous](../mathlib-topology/index.html#term-continuous) linear functionals), the open mapping theorem and the uniform boundedness principle (completeness forces uniformity).

**Key results.** [The Hahn–Banach theorem](#thm:hahn-banach); [The open mapping theorem](#thm:open-mapping); [The uniform boundedness principle](#thm:banach-steinhaus).

A norm measures the size of vectors. Banach spaces are the complete :refterm[normed spaces]{#normed-space}, and bounded linear maps between them form a normed space.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows *Espaces vectoriels topologiques* \cite[chap. I]{bourbaki-evt,bourbaki-tvs-en}.

It follows 9 threads in turn: [normed groups: distance from an algebraic structure](#sec:01-normed-groups-spaces-and-algebras-groups), [normed rings and fields, valuations and absolute values](#sec:01-normed-groups-spaces-and-algebras-fields), [normed spaces, banach spaces and duals](#sec:01-normed-groups-spaces-and-algebras-spaces), [bounded linear operators](#sec:01-normed-groups-spaces-and-algebras-operators), [sequence spaces and $l^p$-type products](#sec:01-normed-groups-spaces-and-algebras-lp), [banach algebras, the spectrum and the exponential](#sec:01-normed-groups-spaces-and-algebras-algebras), [normed affine spaces](#sec:01-normed-groups-spaces-and-algebras-affine), [the scalar fields: $\mathbb R$, $\mathbb C$ and RCLike](#sec:01-normed-groups-spaces-and-algebras-scalars) and [matrices as normed and ordered objects](#sec:01-normed-groups-spaces-and-algebras-matrices). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 200 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

Topology studies the properties of a space that survive :refterm[continuous]{#continuous} deformation. :refterm[Hausdorff]{#hausdorff} (1914) took neighbourhoods as the primitive notion; the modern axioms, with open sets as the primitive, are due to Kuratowski and Alexandrov. Mathlib takes open sets as primitive and defines neighbourhoods as a [filter](../mathlib-order/index.html#term-filter), so that every [limit](../mathlib-category-theory/index.html#term-limit) in the library, of sequences, of functions or along any other filter, is stated with one notion.

A topology on a set specifies its open sets. Closure, interior, neighbourhoods and convergence of filters are defined from them.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows *Topologie générale* \cite[chap. I, §1]{bourbaki-tg,bourbaki-topology-en}.

It follows 4 threads in turn: [open sets, closed sets and bases](#sec:01-topological-spaces-open-and-closed-sets-open-sets), [neighbourhoods, filters and convergence](#sec:01-topological-spaces-open-and-closed-sets-nhds), [specialisation, sober and spectral spaces](#sec:01-topological-spaces-open-and-closed-sets-spectral) and [the order topology](#sec:01-topological-spaces-open-and-closed-sets-order). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 109 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

Continuity was first made precise for [real](../mathlib-data/index.html#term-real) functions by Bolzano and Cauchy, with $\varepsilon$ and $\delta$. In a :refterm[topological space]{#topological-space} there are no distances, and the definition becomes a statement about open sets: preimages of open sets are open. Homeomorphisms, :refterm[continuous]{#continuous} bijections with continuous inverse, are the isomorphisms of topology.

A map is continuous when preimages of open sets are open. Homeomorphisms are the continuous bijections with continuous inverses.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows *Topologie générale* \cite[chap. I, §2]{bourbaki-tg,bourbaki-topology-en}.

It follows 3 threads in turn: [continuous maps](#sec:02-continuous-maps-and-homeomorphisms-continuity), [embeddings, quotient maps and proper maps](#sec:02-continuous-maps-and-homeomorphisms-embeddings) and [homeomorphisms and partial homeomorphisms](#sec:02-continuous-maps-and-homeomorphisms-homeomorphisms). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 32 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

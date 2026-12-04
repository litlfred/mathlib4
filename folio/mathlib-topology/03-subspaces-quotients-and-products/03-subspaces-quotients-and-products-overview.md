New spaces are built from old ones in three ways: by taking a subset with the induced topology, by gluing points together with the quotient topology, and by forming products. Each topology is the coarsest or finest that makes the relevant maps :refterm[continuous]{#continuous}, so each is characterised by a universal property, which is how Mathlib defines them, as induced and coinduced topologies.

Subsets, quotients and products of spaces receive the initial or final topologies for the natural maps. Tychonoff's theorem says products of compact spaces are compact.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows *Topologie générale* \cite[chap. I, §3–§4]{bourbaki-tg,bourbaki-topology-en}.

It follows one thread, [subspaces, quotients, products and sums](#sec:03-subspaces-quotients-and-products-constructions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 5 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

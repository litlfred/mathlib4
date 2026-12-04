The maps between ordered sets that respect the order are the :refterm[monotone]{#monotone} ones, and they come in several strengths: monotone maps preserve $\le$, strictly monotone ones preserve $<$, order embeddings also reflect $\le$, and order isomorphisms are bijective order embeddings. Every order-theoretic notion is invariant under order isomorphism, and many constructions of the volume, from intervals to fixed points, are stated as properties of monotone maps. The chapter also treats relation embeddings and isomorphisms, the generalisation to arbitrary relations used for well-orders, and the classical fact that sequences have monotone subsequences.

**Key results.** [Every sequence has a monotone subsequence](#thm:monotone-subsequence).

A monotone map preserves the order. Embeddings and isomorphisms preserve and reflect it.

This chapter is part of *Ordered sets*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §1, no. 5]{bourbaki-ens,bourbaki-sets-en}.

It follows 2 threads in turn: [order homomorphisms and isomorphisms](#sec:02-monotone-maps-order-embeddings-and-isomorphisms-morphisms) and [monotone functions](#sec:02-monotone-maps-order-embeddings-and-isomorphisms-monotone). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 23 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

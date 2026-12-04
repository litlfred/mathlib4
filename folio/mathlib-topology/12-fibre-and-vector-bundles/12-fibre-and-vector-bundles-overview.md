A fibre bundle is a space that looks locally like a product $U \times F$ but may be twisted globally, as the Möbius band is a twisted cylinder. Vector bundles, whose fibres are vector spaces, carry the tangent spaces of manifolds and the [fields](../mathlib-algebra/index.html#term-field) of gauge theory. Mathlib defines them through local trivialisations and coordinate changes, as in Steenrod's *Topology of Fibre Bundles* (1951).

A fibre bundle is locally a product of a base with a fixed fibre. Vector bundles are those whose fibres are vector spaces.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows *Variétés différentielles et analytiques* \cite[§6–§7]{bourbaki-var}.

It follows 2 threads in turn: [fibre bundles](#sec:12-fibre-and-vector-bundles-fibre) and [vector bundles](#sec:12-fibre-and-vector-bundles-vector). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 10 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

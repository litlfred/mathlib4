A sheaf assigns data to each open set of a space, compatibly with restriction, so that local data that agree on overlaps glue uniquely. Leray (1946) introduced sheaves to study the topology of manifolds, and Grothendieck made them the foundation of algebraic geometry, where [schemes](../mathlib-algebraic-geometry/index.html#term-scheme) are spaces with a sheaf of [rings](../mathlib-algebra/index.html#term-ring).

A sheaf assigns data to open sets compatibly with restriction and gluing. :refterm[Continuous]{#continuous} functions on a space form a sheaf.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows the Stacks Project \cite[Tag 006A (sheaves on spaces)]{stacks}.

It follows 2 threads in turn: [presheaves and stalks](#sec:14-sheaves-on-spaces-presheaves) and [the sheaf condition](#sec:14-sheaves-on-spaces-sheaf-condition). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 31 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

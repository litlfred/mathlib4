:refterm[Topological groups]{#topological-group}, [groups](../mathlib-algebra/index.html#term-group) with compatible topologies, appear wherever symmetry meets continuity: Lie groups, $p$-adic numbers, Galois groups of infinite extensions. The topology near the identity determines it everywhere by translation, which gives every topological group a canonical uniform structure. Bourbaki builds the [real numbers](../mathlib-data/index.html#term-real) this way, as the completion of $\mathbb{Q}$ for its additive uniformity.

A topological group is a group in which the operations are :refterm[continuous]{#continuous}. Topological [rings](../mathlib-algebra/index.html#term-ring), [fields](../mathlib-algebra/index.html#term-field) and modules are defined the same way.

This chapter is part of *Topological algebra (Bourbaki, TG III)*. Its order of subjects follows *Topologie générale* \cite[chap. III]{bourbaki-tg,bourbaki-topology-en}.

It follows 5 threads in turn: [topological groups](#sec:09-topological-groups-rings-and-modules-groups), [infinite sums](#sec:09-topological-groups-rings-and-modules-sums), [topological rings, fields and valuations](#sec:09-topological-groups-rings-and-modules-rings), [topological modules and affine spaces](#sec:09-topological-groups-rings-and-modules-modules) and [the standard spaces](#sec:09-topological-groups-rings-and-modules-instances). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 217 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

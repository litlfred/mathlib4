A :refterm[lattice]{#lattice} is a :refterm[partial order]{#partial-order} in which every pair of elements has a supremum $x \sqcup y$ and an infimum $x \sqcap y$, and lattices can equally be described algebraically by these two operations and the absorption laws. Subsets, [subgroups](../mathlib-group-theory/index.html#term-subgroup), subspaces, [ideals](../mathlib-ring-theory/index.html#term-ideal), topologies and partitions all form lattices, and the identities they satisfy distinguish them: subsets form a distributive lattice, subspaces and [normal subgroups](../mathlib-group-theory/index.html#term-normal-subgroup) a modular one, and arbitrary subgroups neither. The chapter treats distributive and modular lattices, atoms and coatoms, disjointness and independence, partitions, composition series and the Jordan–Hölder theorem, and the extension of partial orders to linear ones.

**Key results.** [Szpilrajn’s extension theorem](#thm:szpilrajn); [The diamond isomorphism](#thm:diamond); [The Jordan–Hölder theorem](#thm:jordan-holder).

A lattice has binary suprema and infima. Distributive and modular lattices are the important subclasses.

This chapter is part of *Lattices*. Its order of subjects follows *Introduction to Lattices and Order* \cite[chap. 2]{davey-priestley}.

It follows 3 threads in turn: [lattices and their elements](#sec:07-lattices-and-semilattices-lattices), [linear extensions and composition series](#sec:07-lattices-and-semilattices-extensions) and [equivalence relations and partitions](#sec:07-lattices-and-semilattices-partitions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 27 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

New [groups](../mathlib-algebra/index.html#term-group) are built from old ones in a handful of ways. Direct and semidirect products assemble a group from a :refterm[normal subgroup]{#normal-subgroup} and a complement, group extensions record the general situation of a normal :refterm[subgroup]{#subgroup} with a given quotient, and wreath products describe symmetries of structured objects. At the other extreme are free constructions, defined by universal properties: the free group on a set, from which every group is a quotient, groups given by generators and relations, free products and amalgamated products, and HNN extensions. Free groups are central in topology, where they are the fundamental groups of graphs, and in combinatorial group theory, where presentations are the way groups are written down. Mathlib constructs free groups by reduced words, proves their universal property and the Nielsen–Schreier theorem, and develops presentations, coproducts, pushouts, HNN extensions, semidirect and wreath products, and residually finite groups.

**Key results.** [The universal property of free groups](#thm:free-lift); [The Nielsen–Schreier theorem](#thm:nielsen-schreier).

Groups can be built from smaller ones by direct and semidirect products, extensions, free products and presentations by generators and relations.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §6–§7]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [free groups and presentations](#sec:07-extensions-products-and-free-constructions-free) and [products, coproducts and extensions](#sec:07-extensions-products-and-free-constructions-products). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 23 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

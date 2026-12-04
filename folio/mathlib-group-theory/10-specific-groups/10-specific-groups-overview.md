The general theory of the earlier chapters is tested on a small number of families that recur everywhere. Cyclic [groups](../mathlib-algebra/index.html#term-group) are the simplest, and a group of prime order is cyclic and simple. Dihedral groups are the symmetries of regular polygons, quaternion groups the smallest groups with a unique involution that are not cyclic, and the Klein four-group the smallest group that is not cyclic. Alternating groups, the even permutations, are the first infinite family of nonabelian finite simple groups, and their simplicity for $n \ge 5$ is what makes the general quintic unsolvable by radicals. Mathlib develops each family with its order, its elements and their orders, its :refterm[subgroups]{#subgroup} and its centre, together with virtually cyclic groups and Z-groups, the groups whose :refterm[Sylow subgroups]{#sylow-subgroup} are all cyclic.

**Key results.** [A group of prime order is simple](#thm:prime-simple); [The order of the dihedral group](#thm:dihedral-card); [The alternating groups are simple](#thm:alternating-simple).

Cyclic, dihedral, quaternion and other named groups are defined concretely, with their orders and subgroup structure.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [cyclic groups](#sec:10-specific-groups-cyclic), [dihedral, quaternion and klein groups](#sec:10-specific-groups-families) and [alternating groups](#sec:10-specific-groups-alternating). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 13 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

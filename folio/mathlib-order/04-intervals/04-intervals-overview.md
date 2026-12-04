Intervals are the simplest subsets of an ordered set: $[a, b]$, $[a, b)$, $(a, b]$, $(a, b)$ and their unbounded versions. They are defined for every preorder, and in a locally finite order such as $\mathbb{N}$ or $\mathbb{Z}$ they are [finite sets](../mathlib-data/index.html#term-finset) that can be counted and summed over. Order-connected sets, which contain every interval between two of their points, generalise intervals, and upper and lower sets, closed upwards or downwards, are the open and closed sets of the order topologies used in topology and the [ideals](../mathlib-ring-theory/index.html#term-ideal) of chapter 10.

**Key results.** [Counting integers in an interval](#thm:nat-card-icc); [Gluing intervals](#thm:icc-union); [Intersections of order-connected sets](#thm:ord-connected-inter).

Intervals are the subsets $[a,b]$, $(a,b)$ and their half-open and unbounded variants. They are the basic sets of an ordered space.

This chapter is part of *Ordered sets*. Its order of subjects follows *Introduction to :refterm[Lattices]{#lattice} and Order* \cite[chap. 1]{davey-priestley}.

It follows 3 threads in turn: [intervals as sets](#sec:04-intervals-set-intervals), [locally finite orders](#sec:04-intervals-finite-intervals) and [upper and lower sets](#sec:04-intervals-upper-lower). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 50 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

Order theory studies sets equipped with a notion of one element being below another. A preorder is a reflexive and transitive relation, a :refterm[partial order]{#partial-order} is an antisymmetric preorder, and a linear order is a partial order in which any two elements are comparable. These axioms are satisfied by inclusion of sets, divisibility of integers, the usual order of numbers, refinement of partitions and specialisation of points of a [topological space](../mathlib-topology/index.html#term-topological-space), and much of mathematics consists of ordered structures. Mathlib sets up the hierarchy of order classes once, with order duals, products, lexicographic orders and sums, and every later chapter refines it.

**Key results.** [The antisymmetrization of a preorder](#thm:antisymmetrization).

A preorder is a reflexive and transitive relation; a partial order is also antisymmetric. Most other structures in the volume are partial orders with extra properties.

This chapter is part of *Ordered sets*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §1]{bourbaki-ens,bourbaki-sets-en}.

It follows 2 threads in turn: [the hierarchy of order classes](#sec:01-preorders-and-partial-orders-hierarchy) and [duals, products, sums and order types](#sec:01-preorders-and-partial-orders-constructions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 40 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

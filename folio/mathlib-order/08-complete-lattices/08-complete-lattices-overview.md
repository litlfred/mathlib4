A :refterm[complete lattice]{#complete-lattice} is a :refterm[partial order]{#partial-order} in which every subset has a supremum and an infimum. Power sets, [subgroups](../mathlib-group-theory/index.html#term-subgroup), closed subsets, topologies and :refterm[filters]{#filter} all form complete lattices, and their completeness is what makes the constructions of mathematics by generation and closure work. The chapter proves the Knaster–Tarski and Kleene fixed point theorems, which underlie inductive definitions and the semantics of recursion, develops Galois connections, the order-theoretic form of [adjunctions](../mathlib-category-theory/index.html#term-adjunction), and closure operators, treats conditionally complete lattices such as the [real numbers](../mathlib-data/index.html#term-real), and proves Cantor's theorem that [countable](../mathlib-logic/index.html#term-countable) dense linear orders without endpoints are all isomorphic to the rationals.

**Key results.** [The Knaster–Tarski fixed point theorem](#thm:knaster-tarski); [Kleene’s fixed point theorem](#thm:kleene); [Left adjoints preserve suprema](#thm:galois-sup); [Cantor’s back-and-forth theorem](#thm:cantor-dense).

In a complete lattice every subset has a supremum and an infimum. Complete lattices have fixed points of :refterm[monotone maps]{#monotone} (Knaster–Tarski).

This chapter is part of *:refterm[Lattices]{#lattice}*. Its order of subjects follows *Introduction to Lattices and Order* \cite[chap. 2 and 7]{davey-priestley}.

It follows 2 threads in turn: [complete and conditionally complete lattices](#sec:08-complete-lattices-complete) and [fixed points, galois connections and closure](#sec:08-complete-lattices-fixed-points). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 37 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

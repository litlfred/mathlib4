A complete lattice is a partial order in which every subset has a supremum and an infimum. Power sets, subgroups, closed subsets, topologies and filters all form complete lattices, and their completeness is what makes the constructions of mathematics by generation and closure work. The chapter proves the Knaster–Tarski and Kleene fixed point theorems, which underlie inductive definitions and the semantics of recursion, develops Galois connections, the order-theoretic form of adjunctions, and closure operators, treats conditionally complete lattices such as the real numbers, and proves Cantor's theorem that countable dense linear orders without endpoints are all isomorphic to the rationals.

**Key results.** [The Knaster–Tarski fixed point theorem](#thm:knaster-tarski); [Kleene’s fixed point theorem](#thm:kleene); [Left adjoints preserve suprema](#thm:galois-sup); [Cantor’s back-and-forth theorem](#thm:cantor-dense).

In a complete lattice every subset has a supremum and an infimum. Complete lattices have fixed points of monotone maps (Knaster–Tarski).

This chapter is part of *Lattices*. Its order of subjects follows B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 2 and 7.

It follows 2 threads in turn: [complete and conditionally complete lattices](#sec:08-complete-lattices-complete) and [fixed points, galois connections and closure](#sec:08-complete-lattices-fixed-points). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 37 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

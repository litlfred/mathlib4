:refterm[Boolean algebras]{#boolean-algebra} are the [algebras](../mathlib-algebra/index.html#term-algebra) of classical logic and of sets: bounded distributive :refterm[lattices]{#lattice} in which every element has a complement. Heyting algebras are their intuitionistic generalisation, where complement is replaced by a relative pseudocomplement $a \Rightarrow b$, the largest element whose meet with $a$ is below $b$; they are the algebras of open sets of a [topological space](../mathlib-topology/index.html#term-topological-space) and of intuitionistic logic. The chapter proves the identities of both kinds of algebra, studies the regular elements of a Heyting algebra, which form a Boolean algebra, and proves Birkhoff's [representation](../mathlib-representation-theory/index.html#term-representation) theorem, which describes every finite distributive lattice by its join-irreducible elements.

**Key results.** [Implication is right adjoint to meet](#thm:heyting-adjunction); [De Morgan’s law](#thm:de-morgan); [Birkhoff’s representation theorem](#thm:birkhoff).

A Heyting algebra is a lattice with an implication; a Boolean algebra is one in which every element has a complement. Subsets of a set form a Boolean algebra.

This chapter is part of *Lattices*. Its order of subjects follows *Introduction to Lattices and Order* \cite[chap. 4]{davey-priestley}.

It follows 2 threads in turn: [boolean algebras and birkhoff duality](#sec:09-boolean-and-heyting-algebras-boolean) and [heyting algebras](#sec:09-boolean-and-heyting-algebras-heyting). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 12 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

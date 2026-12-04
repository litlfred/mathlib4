A coalgebra is the formal dual of an algebra: instead of a multiplication $A \otimes A \to A$ it has a comultiplication $\Delta : C \to C \otimes C$, coassociative and with a counit $\varepsilon : C \to R$. A bialgebra carries both structures compatibly, and a Hopf algebra adds an antipode $S$, a linear map that plays the role of inversion. These structures arise whenever a [ring](../mathlib-algebra/index.html#term-ring) of functions sits on a [group](../mathlib-algebra/index.html#term-group): the group algebra $R[G]$ of a group is a Hopf algebra with $\Delta g = g \otimes g$ and $S g = g^{-1}$, and dually the coordinate ring of an algebraic group is a Hopf algebra whose comultiplication encodes the group law. Hopf algebras are the algebraic setting of algebraic groups, quantum groups and formal groups, and of the convolution product on linear maps $C \to A$ in combinatorics. Mathlib develops coalgebras, bialgebras and Hopf algebras with their homomorphisms and equivalences, [tensor products](../mathlib-linear-algebra/index.html#term-tensor-product), quotients, convolution algebras, group-like and primitive elements, [monoid](../mathlib-algebra/index.html#term-monoid) algebras and the symmetric algebra, and the beginnings of formal groups.

**Key results.** [Group-like elements are linearly independent](#thm:grouplike-independent); [Group-like elements of a Hopf algebra are units](#thm:grouplike-units).

A coalgebra is the dual notion to an algebra, with a comultiplication and a counit. A Hopf algebra combines both structures with an antipode.

This chapter is part of *Algebras over a ring*. Its order of subjects follows *Algèbre* \cite[chap. III, §11]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [coalgebras](#sec:05-coalgebras-bialgebras-and-hopf-algebras-coalgebras) and [bialgebras and hopf algebras](#sec:05-coalgebras-bialgebras-and-hopf-algebras-bialgebras). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 30 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

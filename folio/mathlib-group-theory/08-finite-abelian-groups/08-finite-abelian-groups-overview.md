Finite [commutative groups](../mathlib-algebra/index.html#term-commutative-group) are completely classified: each is a product of cyclic [groups](../mathlib-algebra/index.html#term-group) of prime-power order, and the list of these orders is determined by the group. This is the first great classification theorem of algebra, due in essence to Frobenius and Stickelberger, and it is used everywhere: the unit group of $\mathbb{Z}/n$, the torsion of an elliptic curve and the class group of a [number field](../mathlib-number-theory/index.html#term-number-field) are all finite abelian groups whose structure is described by it. A second structural fact is duality. The characters of a finite abelian group, its homomorphisms to the roots of unity, form a group isomorphic to the original one, and they are the [basis](../mathlib-linear-algebra/index.html#term-basis) of Fourier analysis on finite groups, as in Dirichlet's proof of primes in arithmetic progressions. Mathlib proves the structure theorem for finite and finitely generated commutative groups and the duality, with characters in any commutative [monoid](../mathlib-algebra/index.html#term-monoid) with enough roots of unity.

**Key results.** [The structure of finite abelian groups](#thm:structure); [Finite abelian groups are self-dual](#thm:duality).

Every finite abelian group is a direct product of cyclic groups of prime-power order. The chapter proves this structure theorem and related facts on exponents.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. VII, §4]{bourbaki-alg,bourbaki-algebra-en}.

It follows one thread, [structure and duality](#sec:08-finite-abelian-groups-finite-abelian). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 2 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

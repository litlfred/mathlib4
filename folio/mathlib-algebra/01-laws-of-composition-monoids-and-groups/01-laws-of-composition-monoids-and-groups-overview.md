:refterm[Groups]{#group} were isolated in the nineteenth century from three sources at once: permutations of the roots of an equation (Lagrange, Galois), the composition of [quadratic forms](../mathlib-linear-algebra/index.html#term-quadratic-form) (Gauss), and transformations of geometric figures (Klein). What they share is a single associative operation with a neutral element and inverses. The two facts below are the first things one proves from those axioms, and every later computation in the volume uses them silently.

**Key results.** [Inverse of a product](#thm:mul-inv-rev); [Cancellation](#thm:mul-left-cancel).

A law of composition on a set is a map from pairs of its elements back into the set. Requiring associativity and a neutral element gives :refterm[monoids]{#monoid}, and requiring inverses gives groups. Everything later in the volume is built on these structures, written multiplicatively or, when the law is commutative, additively.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §1–§4]{bourbaki-alg,bourbaki-algebra-en}.

It follows 6 threads in turn: [the algebraic hierarchy: semigroups to groups](#sec:01-laws-of-composition-monoids-and-groups-hier), [submonoids, subgroups and their lattices](#sec:01-laws-of-composition-monoids-and-groups-sub), [divisibility, primes and gcd monoids](#sec:01-laws-of-composition-monoids-and-groups-div), [free and presented monoids and groups](#sec:01-laws-of-composition-monoids-and-groups-free), [torsors and translation-equivariant maps](#sec:01-laws-of-composition-monoids-and-groups-torsor) and [tropical semirings, quandles and symmetrisation](#sec:01-laws-of-composition-monoids-and-groups-exotic). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 195 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

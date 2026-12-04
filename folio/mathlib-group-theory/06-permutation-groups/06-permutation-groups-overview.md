The symmetric [group](../mathlib-algebra/index.html#term-group) $S_n$ of all permutations of $n$ objects is the universal finite group: by Cayley's theorem every group of order $n$ embeds in it, and every action of a group on $n$ points is a homomorphism into it. Its structure is combinatorial. Every permutation is a product of disjoint cycles, and its cycle type, the multiset of cycle lengths, determines its conjugacy class. Every permutation is also a product of transpositions, and the parity of the number of transpositions is well defined; it is the sign, the homomorphism to $\{\pm 1\}$ whose [kernel](../mathlib-probability/index.html#term-kernel) is the alternating group of chapter 10. Mathlib develops permutations of arbitrary types, their supports, cycles and cycle factors, cycle types and the centraliser of a permutation, signs, generation by transpositions and by cycles, and the maximal :refterm[subgroups]{#subgroup} of $S_n$.

**Key results.** [A transposition has sign $-1$](#thm:sign-swap); [Transpositions generate the symmetric group](#thm:swaps-generate); [Conjugacy classes are determined by cycle type](#thm:conj-cycle-type).

The permutations of a set form its symmetric group. Each permutation of a [finite set](../mathlib-data/index.html#term-finset) factors into disjoint cycles, and the sign is a homomorphism to $\{\pm 1\}$ whose kernel is the alternating group.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §5, no. 7]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [permutations, supports and signs](#sec:06-permutation-groups-sign) and [cycles and cycle types](#sec:06-permutation-groups-cycles). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 20 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

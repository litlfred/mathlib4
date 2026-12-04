Lagrange's theorem says that the order of a :refterm[subgroup]{#subgroup} divides the order of the [group](../mathlib-algebra/index.html#term-group), but not that every divisor occurs. Sylow's theorems give the best general answer: for every prime power $p^n$ dividing $|G|$ there is a subgroup of that order, the subgroups of the maximal such order are all conjugate, and their number is $1$ modulo $p$. They turn the order of a group into strong information about its structure, and with them one classifies groups of small order and shows, for example, that no group of order $15$ or $200$ is simple. Groups of prime-power order, $p$-groups, are the building blocks, and they have nontrivial centres. Mathlib proves Cauchy's and Sylow's theorems, develops $p$-groups, the transfer homomorphism and Burnside's normal complement theorem, Schreier's lemma on generators of subgroups and the Schur–Zassenhaus theorem on complements of normal Hall subgroups.

**Key results.** [Cauchy’s theorem](#thm:cauchy); [Sylow’s first theorem](#thm:sylow-exists); [Sylow’s second theorem](#thm:sylow-conjugate); [Sylow’s third theorem](#thm:sylow-count); [A nontrivial $p$-group has a nontrivial centre](#thm:p-group-center); [The Schur–Zassenhaus theorem](#thm:schur-zassenhaus).

For a prime $p$ dividing the order of a finite group, Sylow's theorems give the existence, conjugacy and number of maximal $p$-subgroups. The chapter also treats $p$-groups and the transfer homomorphism.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §6, no. 6]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [sylow theorems and p-groups](#sec:05-sylow-theory-and-p-groups-sylow) and [transfer, schreier and schur–zassenhaus](#sec:05-sylow-theory-and-p-groups-transfer). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 5 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

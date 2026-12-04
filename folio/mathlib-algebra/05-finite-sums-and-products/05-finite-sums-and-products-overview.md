Finite sums and products over [finite sets](../mathlib-data/index.html#term-finset), $\sum_{i \in s} f(i)$ and $\prod_{i \in s} f(i)$, are used throughout mathematics. Mathlib defines them once, for any commutative :refterm[monoid]{#monoid}, so that the same lemmas serve for numbers, matrices and :refterm[polynomials]{#polynomial}. Two classical formulas show the style.

**Key results.** [Gauss's summation formula](#thm:gauss-sum); [Geometric sums](#thm:geom-sum).

A finite family of elements of a commutative monoid has a well-defined product, [independent](../mathlib-probability/index.html#term-independent) of order and grouping. This chapter defines the notation $\sum_{i\in s} f(i)$ and $\prod_{i\in s} f(i)$ over finite sets and proves its rules of manipulation.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §1, no. 2]{bourbaki-alg,bourbaki-algebra-en}.

It follows 3 threads in turn: [finite sums and products](#sec:05-finite-sums-and-products-bigops), [sums and products in rings and fields](#sec:05-finite-sums-and-products-ring) and [finitely supported sums](#sec:05-finite-sums-and-products-finsupp). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 41 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

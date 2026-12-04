A :refterm[matroid]{#matroid} abstracts [linear independence](../mathlib-linear-algebra/index.html#term-linear-independence). Whitney noticed in 1935 that the [independent](../mathlib-probability/index.html#term-independent) sets of columns of a [matrix](../mathlib-data/index.html#term-matrix) and the forests of a graph satisfy the same axioms, and matroid theory studies everything that follows from them: bases of equal size, rank functions, circuits, closure and duality. Matroids are exactly the structures on which the greedy algorithm finds optimal independent sets. Mathlib's `Matroid` allows infinite ground sets, with the axioms of Bruhn, Diestel, Kriesell, Pendavingh and Wollan, and develops bases, independence, circuits, closure, rank with values in $\mathbb{N}_\infty$, duality, restriction, deletion, contraction and minors, direct sums and maps between ground sets.

**Key results.** [All bases of a matroid have the same size](#thm:bases-equicardinal); [The dual matroid](#thm:dual-matroid); [Strong circuit elimination](#thm:circuit-elimination); [The rank function is submodular](#thm:rank-submodular).

This chapter is part of *Combinatorics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 2 threads in turn: [matroids and their axioms](#sec:05-matroids-axioms) and [minors and rank](#sec:05-matroids-minors-rank). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 17 modules of `Mathlib.Combinatorics`, listed with links to their Lean documentation at the end of the chapter.

Lists are the basic inductive data type of functional programming, and in Mathlib they are also the concrete material from which multisets and finite sets are built. A list is either empty or an element followed by a list, so every statement about lists is proved by structural induction, and the central relation is that of being a permutation, which forgets order. This chapter characterises permutations by counting occurrences, identifies multisets with lists up to permutation, counts the permutations of a list, and proves that insertion sort produces a sorted permutation. It then introduces possibly infinite sequences, which carry the coinductive side of the library: lazily computed streams, sequences that may terminate, and the polynomial functors behind inductive and coinductive types.

**Key results.** [Permutation by counting](#thm:perm-count); [Multisets are lists up to permutation](#thm:multiset-coe); [The permutations of a list](#thm:length-permutations); [Insertion sort sorts](#thm:insertion-sort).

This chapter is part of *Sets and functions*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [lists and permutations](#sec:03-lists-vectors-and-sequences-lists), [vectors, trees, strings and machine types](#sec:03-lists-vectors-and-sequences-vectors) and [infinite sequences and polynomial functors](#sec:03-lists-vectors-and-sequences-sequences). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 118 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

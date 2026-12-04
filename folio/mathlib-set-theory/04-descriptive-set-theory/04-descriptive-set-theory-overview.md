Descriptive set theory classifies definable sets of [reals](../mathlib-data/index.html#term-real) and of other Polish spaces, through the Borel and projective hierarchies, by how complicated it is to describe them. Its basic combinatorial tool is the tree: a set of finite sequences closed under taking initial segments, whose infinite branches form a closed subset of the Baire space $\mathbb{N}^{\mathbb{N}}$. Mathlib's descriptive set theory begins with trees, together with the Polish spaces and Borel sets of the topology and measure theory libraries.

This chapter is part of *:refterm[Cardinals]{#cardinal} and :refterm[ordinals]{#ordinal}*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows one thread, [trees](#sec:04-descriptive-set-theory-trees). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers one module of `Mathlib.SetTheory`, listed with links to their Lean documentation at the end of the chapter.

:refterm[Groups]{#group} are met in practice as groups of transformations: symmetries of a polygon, invertible matrices acting on vectors, permutations acting on positions. An *action* records this: each $g$ moves each point $x$ to $g \cdot x$, compatibly with the group law. The compatibility law below is what makes a group a group of transformations.

**Key results.** [Compatibility of an action](#lem:smul-smul).

A :refterm[monoid]{#monoid} acts on a set when each of its elements moves the points of the set, compatibly with the law of composition. Scalar multiplication on a :refterm[module]{#module} and the action of a group on its own subsets are both actions in this sense.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §5]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [group and monoid actions](#sec:03-actions-actions) and [pointwise operations on sets](#sec:03-actions-pointwise). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 36 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

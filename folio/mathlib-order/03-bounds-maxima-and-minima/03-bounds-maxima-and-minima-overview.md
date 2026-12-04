An upper bound of a set is an element above all of its elements, and a least upper bound, or supremum, is an upper bound below every other one. Suprema and infima are the basic operations of order theory: :refterm[lattices]{#lattice} are the orders in which [finite sets](../mathlib-data/index.html#term-finset) have them, :refterm[complete lattices]{#complete-lattice} those in which all sets do, and the completeness axiom of the [real numbers](../mathlib-data/index.html#term-real) asks for suprema of bounded sets. Alongside them stand maximal and minimal elements, which are not above or below any other element, greatest and least elements, which are comparable with everything, and directed sets, in which every pair has an upper bound in the set, the indexing sets of [limits](../mathlib-category-theory/index.html#term-limit) and colimits.

**Key results.** [Least upper bounds are unique](#thm:lub-unique).

Upper and lower bounds, suprema and infima, and greatest and least elements are defined for arbitrary subsets.

This chapter is part of *Ordered sets*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §1, nos. 7–9]{bourbaki-ens,bourbaki-sets-en}.

It follows 2 threads in turn: [bounds, suprema, maxima and minima](#sec:03-bounds-maxima-and-minima-bounds) and [directed and cofinal sets](#sec:03-bounds-maxima-and-minima-directed). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 16 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

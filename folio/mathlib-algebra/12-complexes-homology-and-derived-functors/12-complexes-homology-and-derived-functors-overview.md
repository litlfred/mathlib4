Homological algebra grew from the homology of [topological spaces](../mathlib-topology/index.html#term-topological-space) (Poincaré, Noether) into a general method for measuring the failure of exactness. Its basic tool is the long exact sequence: a short exact sequence of complexes produces a long exact sequence in homology, linked by connecting maps built with the snake lemma.

**Key results.** [The snake lemma](#thm:snake); [Exactness in homology](#thm:homology-exact).

A chain complex is a sequence of maps whose consecutive composites vanish; its homology measures the failure of exactness. Derived [functors](../mathlib-category-theory/index.html#term-functor) measure how far a functor is from being exact.

This chapter is part of *Homological algebra (Bourbaki, Algèbre X)*. Its order of subjects follows *Algèbre* \cite[chap. X]{bourbaki-alg,bourbaki-algebra-en}.

It follows 5 threads in turn: [chain complexes and complex shapes](#sec:12-complexes-homology-and-derived-functors-complexes), [short complexes and homology](#sec:12-complexes-homology-and-derived-functors-short), [chain homotopies and the homotopy category](#sec:12-complexes-homology-and-derived-functors-homotopy), [the derived category and Ext](#sec:12-complexes-homology-and-derived-functors-derived) and [spectral objects and spectral sequences](#sec:12-complexes-homology-and-derived-functors-spectral). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 160 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

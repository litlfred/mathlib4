A charge in electrostatics can be positive or negative, and the difference of two :refterm[measures]{#measure} is not a measure. Vector measures are countably additive set functions with values in an additive [group](../mathlib-algebra/index.html#term-group): signed measures with [real](../mathlib-data/index.html#term-real) values, complex measures, and measures with values in a Banach space. Hahn and Jordan showed that a signed measure splits the space into a positive and a negative part, and so is the difference of two ordinary measures; this reduction is how Mathlib carries the Radon–Nikodym and Lebesgue decomposition theorems over to signed measures.

**Key results.** [The Hahn decomposition theorem](#thm:hahn).

Vector and signed measures take values in a vector space. The Radon–Nikodym and Lebesgue decomposition theorems compare measures.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows *Intégration* \cite[chap. VI]{bourbaki-int,bourbaki-integration-en}.

It follows 2 threads in turn: [signed measures and their decompositions](#sec:06-vector-measures-signed) and [variation and integration against vector measures](#sec:06-vector-measures-variation). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 23 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

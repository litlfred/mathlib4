Analysis needs a complete ordered field, and Mathlib constructs it as the quotient of Cauchy sequences of rational numbers. Its defining property is completeness: every nonempty set of reals that is bounded above has a least upper bound. From completeness follow the archimedean property, the uniqueness of $\mathbb R$ as a complete ordered field, and the rigidity of its algebra: the only ring endomorphism of $\mathbb R$ is the identity. Measure theory and analysis also need the nonnegative reals and two extensions by infinity: $[0, \infty]$, the natural home of measures and integrals of nonnegative functions, and $[-\infty, \infty]$, the home of limits superior and inferior. This chapter states completeness, the rigidity of ring endomorphisms, the cardinality of the continuum, and the arithmetic conventions of the extended nonnegative reals.

**Key results.** [Completeness of the real numbers](#thm:real-complete); [The real numbers have no nontrivial ring endomorphisms](#thm:real-ring-hom); [The cardinality of the continuum](#thm:card-real); [Multiplication by infinity](#thm:ennreal-mul-top).

This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IV.

It follows 2 threads in turn: [the real numbers](#sec:08-real-and-extended-real-numbers-reals) and [nonnegative and extended reals](#sec:08-real-and-extended-real-numbers-extended). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 28 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

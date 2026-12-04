Big-O notation, introduced by Bachmann (1894) and popularised by Landau, says that one function is eventually bounded by a constant multiple of another. Mathlib defines it along any filter, so one definition covers $n \to \infty$, $x \to 0$ and convergence along sequences.

Big-O and little-o compare functions along a filter, which covers limits at a point, at infinity and along sequences.

This chapter is part of *Functions of a real variable (Bourbaki, FVR)*. Its order of subjects follows Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007), chap. V.

It follows 2 threads in turn: [landau notation](#sec:05-asymptotic-comparison-landau) and [specific limits and series](#sec:05-asymptotic-comparison-limits). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 27 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

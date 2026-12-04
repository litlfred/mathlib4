A module $M$ is flat when tensoring with it preserves injective maps, and hence exact sequences. Flatness is the algebraic formulation of continuity in families: a family of varieties is flat over its base when the fibres vary without jumps, and base change along a flat map preserves kernels, so it commutes with taking solutions of linear equations. Free and projective modules are flat, and so are localisations, which makes flatness the natural hypothesis for passing statements from a ring to its localisations and back. A flat module is faithfully flat when tensoring also detects exactness; faithfully flat maps are the ones along which properties can be descended, which is the basis of descent theory in algebraic geometry. Mathlib proves the ideal criterion and the equational criterion for flatness, the stability of flatness under base change, composition and localisation, the flatness of torsion-free modules over Dedekind domains, and the characterisation of finitely presented flat modules over local rings as free ones.

**Key results.** [The ideal criterion for flatness](#thm:flat-ideal-criterion); [Localisations are flat](#thm:localization-flat).

A module is flat when tensoring with it preserves injective maps. Flatness is the algebraic expression of a family varying continuously.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. I.

It follows 2 threads in turn: [flat modules](#sec:07-flat-modules-flatness) and [faithful flatness](#sec:07-flat-modules-faithful). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 15 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

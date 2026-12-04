A module $M$ is flat when tensoring with it preserves [injective](../mathlib-logic/index.html#term-injective) maps, and hence exact sequences. Flatness is the algebraic formulation of continuity in families: a family of varieties is flat over its base when the fibres vary without jumps, and base change along a flat map preserves [kernels](../mathlib-probability/index.html#term-kernel), so it commutes with taking solutions of linear equations. Free and projective modules are flat, and so are :refterm[localisations]{#localization}, which makes flatness the natural hypothesis for passing statements from a [ring](../mathlib-algebra/index.html#term-ring) to its localisations and back. A flat module is faithfully flat when tensoring also detects exactness; faithfully flat maps are the ones along which properties can be descended, which is the [basis](../mathlib-linear-algebra/index.html#term-basis) of descent theory in algebraic geometry. Mathlib proves the :refterm[ideal]{#ideal} criterion and the equational criterion for flatness, the stability of flatness under base change, composition and localisation, the flatness of torsion-free modules over :refterm[Dedekind domains]{#dedekind-domain}, and the characterisation of finitely presented flat modules over local rings as free ones.

**Key results.** [The ideal criterion for flatness](#thm:flat-ideal-criterion); [Localisations are flat](#thm:localization-flat).

A module is flat when tensoring with it preserves injective maps. Flatness is the algebraic expression of a family varying continuously.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows *Algèbre commutative* \cite[chap. I]{bourbaki-ac,bourbaki-ca-en}.

It follows 2 threads in turn: [flat modules](#sec:07-flat-modules-flatness) and [faithful flatness](#sec:07-flat-modules-faithful). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 15 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

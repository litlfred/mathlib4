Big-O notation, introduced by Bachmann (1894) and popularised by Landau, says that one function is eventually bounded by a constant multiple of another. Mathlib defines it along any filter, so one definition covers $n \to \infty$, $x \to 0$ and convergence along sequences.

Big-O and little-o compare functions along a filter, which covers limits at a point, at infinity and along sequences.

This chapter is part of *Functions of a real variable (Bourbaki, FVR)*. Its order of subjects follows Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007), chap. V.

Its principal modules describe themselves as follows.

- **Further basic lemmas about asymptotics** (`Mathlib.Analysis.Asymptotics.Lemmas`).
- **Asymptotics in a Topological Vector Space** (`Mathlib.Analysis.Asymptotics.TVS`): This file defines `Asymptotics.IsLittleOTVS`, `Asymptotics.IsBigOTVS`, and `Asymptotics.IsThetaTVS` as generalizations of `Asymptotics.IsLittleO`, `Asymptotics.IsBigO`, and `Asymptotics.IsTheta` from normed spaces to topological vector spaces.
- **A collection of specific limit computations** (`Mathlib.Analysis.SpecificLimits.Basic`): This file, by design, is independent of `NormedSpace` in the import hierarchy.
- **A collection of specific limit computations** (`Mathlib.Analysis.SpecificLimits.Normed`): This file contains important specific limit computations in (semi-)normed groups/rings/spaces, as well as such computations in `ℝ` when the natural proof passes through a fact about normed spaces.

The chapter gathers 27 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

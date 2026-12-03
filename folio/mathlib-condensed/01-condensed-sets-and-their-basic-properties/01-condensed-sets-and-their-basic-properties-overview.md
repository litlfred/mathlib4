This chapter is part of *Condensed mathematics*. Its order of subjects follows P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019), Lectures I–II.

Its principal modules describe themselves as follows.

- **Characterizing discrete condensed sets and `R`-modules.** (`Mathlib.Condensed.Discrete.Characterization`): This file proves a characterization of discrete condensed sets, discrete condensed `R`-modules over a ring `R`, discrete light condensed sets, and discrete light condensed `R`-modules over a ring `R`.
- **The condensed set given by left Kan extension from `FintypeCat` to `Profinite`.** (`Mathlib.Condensed.Discrete.Colimit`): This file provides the necessary API to prove that a condensed set `X` is discrete if and only if for every profinite set `S = limᵢSᵢ`, `X(S) ≅ colimᵢX(Sᵢ)`, and the analogous result for light condensed sets.
- **The sheaf of locally constant maps on `CompHausLike P`** (`Mathlib.Condensed.Discrete.LocallyConstant`): This file proves that under suitable conditions, the functor from the category of sets to the category of sheaves for the coherent topology on `CompHausLike P`, given by mapping a set to the sheaf of locally constant maps to it, is left adjoint to the "underlying set" functor (evaluation at the poin
- **Discrete condensed `R`-modules** (`Mathlib.Condensed.Discrete.Module`): This file provides the necessary API to prove that a condensed `R`-module is discrete if and only if the underlying condensed set is (both for light condensed and condensed).

The chapter gathers 15 modules of `Mathlib.Condensed`, listed with links to their Lean documentation at the end of the chapter.

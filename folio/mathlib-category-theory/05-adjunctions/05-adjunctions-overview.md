Kan (1958) introduced adjoint functors, and Mac Lane later wrote that adjoint functors arise everywhere. An adjunction $F \dashv G$ is a bijection between arrows $F(X) \to Y$ and arrows $X \to G(Y)$, natural in both. Free constructions, tensor–hom, quantifiers and sheafification are all adjunctions.

**Key results.** [Right adjoints preserve limits](#thm:rapl); [Adjoints are unique](#thm:adjoint-unique).

An adjunction is a pair of functors with a natural bijection of hom-sets. Left adjoints preserve colimits and right adjoints preserve limits.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 4.

Its principal modules describe themselves as follows.

- **Adjunctions between functors** (`Mathlib.CategoryTheory.Adjunction.Basic`): `F ⊣ G` represents the data of an adjunction between two functors `F : C ⥤ D` and `G : D ⥤ C`.
- **Mate of natural transformations** (`Mathlib.CategoryTheory.Adjunction.Mates`): This file establishes the bijection between the 2-cells ```          L₁                  R₁       C --→ D             C ←-- D     G ↓  ↗  ↓ H         G ↓  ↘  ↓ H       E --→ F             E ←-- F          L₂                  R₂ ``` where `L₁ ⊣ R₁` and `L₂ ⊣ R₂`.
- **Chosen pullbacks along a morphism** (`Mathlib.CategoryTheory.LocallyCartesianClosed.ChosenPullbacksAlong`): - `ChosenPullbacksAlong` : For a morphism `f : Y ⟶ X` in `C`, the type class   `ChosenPullbacksAlong f` provides the data of a pullback functor `Over X ⥤ Over Y`   as a right adjoint to `Over.map f`.
- **Cartesian monoidal structure on slices induced by chosen pullbacks** (`Mathlib.CategoryTheory.LocallyCartesianClosed.Over`): - `cartesianMonoidalCategoryOver` provides a cartesian monoidal structure on the slice categories   `Over X` for all objects `X : C`, induced by chosen pullbacks in the base category `C`.

The chapter gathers 26 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

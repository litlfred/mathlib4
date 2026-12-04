A functor maps one category to another, preserving composition and identities. A natural transformation compares two functors, by a family of arrows that commute with every map. Eilenberg and Mac Lane's motivating example was that a finite-dimensional vector space is naturally isomorphic to its double dual but not naturally to its dual.

Functors map one category to another; natural transformations compare functors. Equivalences of categories are functors invertible up to natural isomorphism.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 1, §1.3–§1.7.

Its principal modules describe themselves as follows.

- **Over and under categories** (`Mathlib.CategoryTheory.Comma.Over.Basic`): Over (and under) categories are special cases of comma categories.
- **The category of "structured arrows"** (`Mathlib.CategoryTheory.Comma.StructuredArrow.Basic`): For `T : C ⥤ D`, a `T`-structured arrow with source `S : D` is just a morphism `S ⟶ T.obj Y`, for some `Y : C`.
- **Composable arrows** (`Mathlib.CategoryTheory.ComposableArrows.Basic`): If `C` is a category, the type of `n`-simplices in the nerve of `C` identifies to the type of functors `Fin (n + 1) ⥤ C`, which can be thought of as families of `n` composable arrows in `C`.
- **Kan extensions** (`Mathlib.CategoryTheory.Functor.KanExtension.Basic`): The basic definitions for Kan extensions of functors are introduced in this file.

The chapter gathers 114 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

Category theory began with Eilenberg and Mac Lane (1945), who needed a precise meaning for "natural" in algebraic topology. A category is a collection of objects and of arrows between them, with an associative composition and identities. The point is to study mathematical objects through the maps between them rather than through their elements.

A category has objects and morphisms with an associative composition and identities. Isomorphisms, monomorphisms and epimorphisms are defined in this generality.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 1.

Its principal modules describe themselves as follows.

- **Subgroupoid** (`Mathlib.CategoryTheory.Groupoid.Subgroupoid`): This file defines subgroupoids as `structure`s containing the subsets of arrows and their stability under composition and inversion.
- **Joins of categories** (`Mathlib.CategoryTheory.Join.Basic`): Given categories `C, D`, this file constructs a category `C ⋆ D`.
- **Opposite categories** (`Mathlib.CategoryTheory.Opposites`): We provide a category instance on `Cᵒᵖ`.
- **`WithInitial` and `WithTerminal`** (`Mathlib.CategoryTheory.WithTerminal.Basic`): Given a category `C`, this file constructs two objects: 1.

The chapter gathers 148 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

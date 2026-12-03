Topological spaces and continuous maps form a category with all limits and colimits.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), §1.1.

Its principal modules describe themselves as follows.

- **Compacta and Compact Hausdorff Spaces** (`Mathlib.Topology.Category.Compactum`): Recall that, given a monad `M` on `Type*`, an *algebra* for `M` consists of the following data: - A type `X : Type*` - A "structure" map `M X → X`.
- **Preliminaries for Nöbeling's theorem** (`Mathlib.Topology.Category.Profinite.Nobeling.Basic`): This file constructs basic objects and results concerning them that are needed in the proof of Nöbeling's theorem, which is in `Mathlib/Topology/Category/Profinite/Nobeling/Induction.lean`.
- **The successor case in the induction for Nöbeling's theorem** (`Mathlib.Topology.Category.Profinite.Nobeling.Successor`): Here we assume that `o` is an ordinal such that `contained C (o+1)` and `o < I`.
- **The category of open sets in a topological space.** (`Mathlib.Topology.Category.TopCat.Opens`): We define `toTopCat : Opens X ⥤ TopCat` and `map (f : X ⟶ Y) : Opens Y ⥤ Opens X`, given by taking preimages of open sets.

The chapter gathers 63 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

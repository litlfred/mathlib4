Groups, rings and modules each form a category: objects together with the structure-preserving maps between them. Viewing them so makes constructions such as kernels, products and free objects instances of general limits and adjunctions (Riehl, *Category Theory in Context*, chap. 3–4), and lets the homological algebra of the previous chapter apply to modules over any ring.

Groups, rings, modules and algebras each form a category. Placing them in this setting gives limits, colimits and adjunctions such as the free–forgetful pair.

This chapter is part of *Homological algebra (Bourbaki, Algèbre X)*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), §1.1 (examples).

Its principal modules describe themselves as follows.

- **Category instances for Group, AddGroup, CommGroup, and AddCommGroup.** (`Mathlib.Algebra.Category.Grp.Basic`): We introduce the bundled categories: * `GrpCat` * `AddGrpCat` * `CommGrpCat` * `AddCommGrpCat` along with the relevant forgetful functors between them, and to the bundled monoid categories.
- **The category of `R`-modules** (`Mathlib.Algebra.Category.ModuleCat.Basic`): `ModuleCat.{v} R` is the category of bundled `R`-modules with carrier in the universe `v`.
- **Change Of Rings** (`Mathlib.Algebra.Category.ModuleCat.ChangeOfRings`): * `ModuleCat.restrictScalars`: given rings `R, S` and a ring homomorphism `R ⟶ S`,   then `restrictScalars : ModuleCat S ⥤ ModuleCat R` is defined by `M ↦ M` where an `S`-module `M`   is seen as an `R`-module by `r • m := f r • m` and `S`-linear map `l : M ⟶ M'` is `R`-linear as   well.
- **Category instances for `Semiring`, `Ring`, `CommSemiring`, and `CommRing`.** (`Mathlib.Algebra.Category.Ring.Basic`): We introduce the bundled categories: * `SemiRingCat` * `RingCat` * `CommSemiRingCat` * `CommRingCat` along with the relevant forgetful functors between them.

The chapter gathers 154 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

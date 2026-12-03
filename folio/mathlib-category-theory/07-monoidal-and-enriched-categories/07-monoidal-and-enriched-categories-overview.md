This chapter is part of *Additional structure*. Its order of subjects follows T. Leinster, *Basic Category Theory* (CUP 2014; arXiv:1612.09375, CC BY), Appendix; Riehl §3.7.

Its principal modules describe themselves as follows.

- **Monoidal categories** (`Mathlib.CategoryTheory.Monoidal.Category`): A monoidal category is a category equipped with a tensor product, unitors, and an associator.
- **Day convolution monoidal structure** (`Mathlib.CategoryTheory.Monoidal.DayConvolution`): Given functors `F G : C ⥤ V` between two monoidal categories, this file defines a typeclass `DayConvolution` on functors `F` `G` that contains a functor `F ⊛ G`, as well as the required data to exhibit `F ⊛ G` as a pointwise left Kan extension of `F ⊠ G` (see `Mathlib/CategoryTheory/Monoidal/Externa
- **(Lax) monoidal functors** (`Mathlib.CategoryTheory.Monoidal.Functor`): A lax monoidal functor `F` between monoidal categories `C` and `D` is a functor between the underlying categories equipped with morphisms * `ε : 𝟙_ D ⟶ F.obj (𝟙_ C)` (called the unit morphism) * `μ X Y : (F.obj X) ⊗ (F.obj Y) ⟶ F.obj (X ⊗ Y)` (called the tensorator, or strength).
- **The category of monoids in a monoidal category.** (`Mathlib.CategoryTheory.Monoidal.Mon`): We define monoids in a monoidal category `C` and show that the category of monoids is equivalent to the category of lax monoidal functors from the unit monoidal category to `C`.

The chapter gathers 161 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

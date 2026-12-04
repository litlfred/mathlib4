Abelian categories, introduced by Buchsbaum and by Grothendieck in his Tôhoku paper (1957), are the setting in which homological algebra works: every map has a kernel and a cokernel, and the image computed both ways agrees. The Freyd–Mitchell theorem explains why diagram chases with elements are valid in them.

**Key results.** [The Freyd–Mitchell embedding theorem](#thm:freyd-mitchell).

Additive categories have hom-groups and biproducts. Abelian categories add kernels and cokernels, and are the setting for homological algebra.

This chapter is part of *Additional structure*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. X, §1.

Its principal modules describe themselves as follows.

- **Abelian categories** (`Mathlib.CategoryTheory.Abelian.Basic`): This file contains the definition and basic properties of abelian categories.
- **Calculus of fractions** (`Mathlib.CategoryTheory.Localization.CalculusOfFractions`): Following the definitions by [Gabriel and Zisman][gabriel-zisman-1967], given a morphism property `W : MorphismProperty C` on a category `C`, we introduce the class `W.HasLeftCalculusOfFractions`.
- **Basic facts about biproducts in preadditive categories.** (`Mathlib.CategoryTheory.Preadditive.Biproducts`): In (or between) preadditive categories, * Any biproduct satisfies the equality   `total : ∑ j : J, biproduct.π f j ≫ biproduct.ι f j = 𝟙 (⨁ f)`,   or, in the binary case, `total : fst ≫ inl + snd ≫ inr = 𝟙 X`.
- **Truncations for a t-structure** (`Mathlib.CategoryTheory.Triangulated.TStructure.TruncLTGE`): Let `t` be a t-structure on a (pre)triangulated category `C`.

The chapter gathers 201 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

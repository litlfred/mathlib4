This chapter is part of *Sets and functions*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II, §1–§4.

Its principal modules describe themselves as follows.

- **Basic properties of sets** (`Mathlib.Data.Set.Basic`): Sets in Lean are homogeneous; all their elements have the same type.
- **Noncomputable Set Cardinality** (`Mathlib.Data.Set.Card`): We define the cardinality of set `s` as a term `Set.encard s : ℕ∞` and a term `Set.ncard s : ℕ`.
- **Functions over sets** (`Mathlib.Data.Set.Function`): This file contains basic results on the following predicates of functions and sets: * `Set.EqOn f₁ f₂ s` : functions `f₁` and `f₂` are equal at every point of `s`; * `Set.MapsTo f s t` : `f` sends every point of `s` to a point of `t`; * `Set.InjOn f s` : restriction of `f` to `s` is injective; * `Se
- **Images and preimages of sets** (`Mathlib.Data.Set.Image`): * `preimage f t : Set α` : the preimage f⁻¹(t) (written `f ⁻¹' t` in Lean) of a subset of β.

The chapter gathers 125 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

This chapter is part of *Linear algebra over a ring (Bourbaki, Algèbre II–III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §1–§2.

Its principal modules describe themselves as follows.

- **(Semi)linear maps** (`Mathlib.Algebra.Module.LinearMap.Defs`): In this file we define * `LinearMap σ M M₂`, `M →ₛₗ[σ] M₂` : a semilinear map between two `Module`s.
- **Localized Module** (`Mathlib.Algebra.Module.LocalizedModule.Basic`): Given a commutative semiring `R`, a multiplicative subset `S ⊆ R` and an `R`-module `M`, we can localize `M` by `S`.
- **Torsion submodules** (`Mathlib.Algebra.Module.Torsion.Basic`): * `torsionOf R M x` : the torsion ideal of `x`, containing all `a` such that `a • x = 0`.

The chapter gathers 112 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

The tensor product of two modules turns bilinear maps into linear ones. It is associative, commutative and distributes over direct sums, up to natural isomorphism.

This chapter is part of *Multilinear algebra (Bourbaki, Algèbre III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §3.

Its principal modules describe themselves as follows.

- **Multilinear maps** (`Mathlib.LinearAlgebra.Multilinear.Basic`): We define multilinear maps as maps from `Π (i : ι), M i` to `N` which are `σ`-semilinear in each coordinate.
- **Tensor product of an indexed family of modules over commutative semirings** (`Mathlib.LinearAlgebra.PiTensorProduct.Basic`): We define the tensor product of an indexed family `s : ι → Type*` of modules over commutative semirings.
- **Tensor products and linear maps** (`Mathlib.LinearAlgebra.TensorProduct.Map`): This file defines `TensorProduct.map`, the `R`-linear map from `M ⊗ N` to `M₂ ⊗ N₂` defined by a pair of linear (or more generally semilinear) maps `f : M → M₂` and `g : N → N₂`.
- **The `A`-module structure on `M ⊗[R] N`** (`Mathlib.LinearAlgebra.TensorProduct.Tower`): When `M` is both an `R`-module and an `A`-module, and `Algebra R A`, then many of the morphisms preserve the actions by `A`.

The chapter gathers 45 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

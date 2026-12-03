This chapter is part of *Algebras over a ring*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §1.

Its principal modules describe themselves as follows.

- **Adjoining roots of polynomials** (`Mathlib.RingTheory.AdjoinRoot`): This file defines the commutative ring `AdjoinRoot f`, the ring R[X]/(f) obtained from a commutative ring `R` and a polynomial `f : R[X]`.
- **The characteristic predicate of tensor product** (`Mathlib.RingTheory.IsTensorProduct`): - `IsTensorProduct`: A predicate on `f : M₁ →ₗ[R] M₂ →ₗ[R] M` expressing that `f` realizes `M` as   the tensor product of `M₁ ⊗[R] M₂`.
- **Linearly disjoint subalgebras** (`Mathlib.RingTheory.LinearDisjoint`): This file contains basics about linearly disjoint subalgebras.
- **Maps between tensor products of R-algebras** (`Mathlib.RingTheory.TensorProduct.Maps`): This file provides results about maps between tensor products of `R`-algebras.

The chapter gathers 55 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

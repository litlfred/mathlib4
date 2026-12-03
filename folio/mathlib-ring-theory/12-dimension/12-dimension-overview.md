The Krull dimension of a ring is the supremum of the lengths of chains of prime ideals. It agrees with the geometric dimension of the corresponding variety.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VIII.

Its principal modules describe themselves as follows.

- **Krull dimensions of (commutative) rings** (`Mathlib.RingTheory.KrullDimension.Basic`): Given a commutative ring, its ring-theoretic Krull dimension is the order-theoretic Krull dimension of its prime spectrum.
- **Krull dimension of polynomial ring** (`Mathlib.RingTheory.KrullDimension.Polynomial`): This file proves properties of the Krull dimension of the polynomial ring over a commutative ring * `Polynomial.ringKrullDim_le`: the Krull dimension of the polynomial ring over a commutative ring   `R` is less than `2 * (ringKrullDim R) + 1`.
- **Krull Dimension of quotient regular sequence** (`Mathlib.RingTheory.KrullDimension.Regular`): - `Module.supportDim_add_length_eq_supportDim_of_isRegular`: If `M` is a finite module over a   Noetherian local ring `R`, `r₁, …, rₙ` is an `M`-sequence, then   `dim M/(r₁, …, rₙ)M + n = dim M`.
- **Zero-dimensional rings** (`Mathlib.RingTheory.KrullDimension.Zero`): We provide further API for zero-dimensional rings.

The chapter gathers 9 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

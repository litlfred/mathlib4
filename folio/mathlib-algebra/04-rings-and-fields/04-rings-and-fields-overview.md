A ring has two operations linked by the distributive law. Much of school algebra, such as the rule of signs, is a consequence of that law alone and holds in every ring, including rings of matrices, of polynomials and of functions.

**Key results.** [The rule of signs](#thm:neg-mul-neg).

A ring carries two laws, addition and multiplication, linked by distributivity. A field is a commutative ring in which every nonzero element is invertible. The chapter also treats characteristic, Euclidean domains and rings with an involution.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §8–§9.

Its principal modules describe themselves as follows.

- **Quaternions** (`Mathlib.Algebra.Quaternion`): In this file we define quaternions `ℍ[R]` over a commutative ring `R`, and define some algebraic structures on `ℍ[R]`.
- **Subrings** (`Mathlib.Algebra.Ring.Subring.Basic`): We prove that subrings are a complete lattice, and that you can `map` (pushforward) and `comap` (pull back) them along ring homomorphisms.
- **Non-unital Star Subalgebras** (`Mathlib.Algebra.Star.NonUnitalSubalgebra`): In this file we define `NonUnitalStarSubalgebra`s and the usual operations on them (`map`, `comap`).
- **Trivial Square-Zero Extension** (`Mathlib.Algebra.TrivSqZeroExt.Basic`): Given a ring `R` together with an `(R, R)`-bimodule `M`, the trivial square-zero extension of `M` over `R` is defined to be the `R`-algebra `R ⊕ M` with multiplication given by `(r₁ + m₁) * (r₂ + m₂) = r₁ r₂ + r₁ m₂ + m₁ r₂`.

The chapter gathers 197 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

A number field is a finite extension of $\mathbb Q$. Its ring of integers is a Dedekind domain, with a finite class group.

This chapter is part of *Number theory*. Its order of subjects follows J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 2–8.

Its principal modules describe themselves as follows.

- **Cyclotomic extensions** (`Mathlib.NumberTheory.Cyclotomic.Basic`): Let `A` and `B` be commutative rings with `Algebra A B`.
- **Canonical embedding of a number field** (`Mathlib.NumberTheory.NumberField.CanonicalEmbedding.Basic`): The canonical embedding of a number field `K` of degree `n` is the ring homomorphism `K →+* ℂ^n` that sends `x ∈ K` to `(φ_₁(x),...,φ_n(x))` where the `φ_i`'s are the complex embeddings of `K`.
- **Fundamental Cone: set of elements of norm ≤ 1** (`Mathlib.NumberTheory.NumberField.CanonicalEmbedding.NormLeOne`): In this file, we study the subset `NormLeOne` of the `fundamentalCone` of elements `x` with `mixedEmbedding.norm x ≤ 1`.
- **Ring of integers of cyclotomic fields** (`Mathlib.NumberTheory.NumberField.Cyclotomic.Basic`): We gather results about cyclotomic extensions of `ℚ`.

The chapter gathers 66 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

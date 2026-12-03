For a finite Galois extension, intermediate fields correspond bijectively to subgroups of the Galois group. This is the fundamental theorem of Galois theory.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §10.

Its principal modules describe themselves as follows.

- **Galois Extensions** (`Mathlib.FieldTheory.Galois.Basic`): In this file we define Galois extensions as extensions which are both separable and normal.
- **Galois Groups of Fields** (`Mathlib.FieldTheory.Galois.IsGaloisGroup`): Given an action of a group `G` on an extension of fields `L/K`, the predicate `IsGaloisGroup G K L` states that `G` acts faithfully on `L` with fixed field `K`.
- **Kummer Extensions** (`Mathlib.FieldTheory.KummerExtension`): Let `K` be a field, `n` be an integer such that `K` contains a primitive `n`-th root of unity.
- **Galois Groups of Polynomials** (`Mathlib.FieldTheory.PolynomialGaloisGroup`): In this file, we introduce the Galois group of a polynomial `p` over a field `F`, defined as the automorphism group of its splitting field.

The chapter gathers 19 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.

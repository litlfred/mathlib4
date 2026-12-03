A polynomial is separable when it has no repeated roots. Every algebraic extension of a perfect field, such as a field of characteristic zero or a finite field, is separable.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §7–§8.

Its principal modules describe themselves as follows.

- **`IsPerfectClosure` predicate** (`Mathlib.FieldTheory.IsPerfectClosure`): This file contains `IsPerfectClosure` which asserts that `L` is a perfect closure of `K` under a ring homomorphism `i : K →+* L`, as well as its basic properties.
- **Basic results about purely inseparable extensions** (`Mathlib.FieldTheory.PurelyInseparable.Basic`): This file contains basic definitions and results about purely inseparable extensions.
- **Separable polynomials** (`Mathlib.FieldTheory.Separable`): We define a polynomial to be separable if it is coprime with its derivative.
- **Separable degree** (`Mathlib.FieldTheory.SeparableDegree`): This file contains basics about the separable degree of a field extension.

The chapter gathers 14 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.

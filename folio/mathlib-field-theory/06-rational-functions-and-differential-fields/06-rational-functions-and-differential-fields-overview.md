The field of rational functions $K(X)$ is the fraction field of $K[X]$. Differential fields carry a derivation, which is the setting for questions of elementary integration.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV, §3.

Its principal modules describe themselves as follows.

- **Generalities on the polynomial structure of rational functions** (`Mathlib.FieldTheory.RatFunc.AsPolynomial`).
- **The field structure of rational functions** (`Mathlib.FieldTheory.RatFunc.Basic`).
- **The field of rational functions** (`Mathlib.FieldTheory.RatFunc.Defs`): Files in this folder define the field `K⟮X⟯` of rational functions over a field `K`, show it is the field of fractions of `K[X]` and provide the main results concerning it.
- **Lüroth's theorem** (`Mathlib.FieldTheory.RatFunc.Luroth`): This file proves Lüroth's theorem, which says that for every field `K`, every intermediate field between `K` and the rational function field `K⟮X⟯` is either `K` or isomorphic to `K(X)` as an K-algebra, see `Luroth.algEquiv`.

The chapter gathers 11 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.

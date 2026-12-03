An element is algebraic over $K$ when it is a root of a nonzero polynomial over $K$. Its minimal polynomial is the monic generator of the ideal of such polynomials.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. V, §3–§4.

Its principal modules describe themselves as follows.

- **Algebraically Closed Field** (`Mathlib.FieldTheory.IsAlgClosed.Basic`): In this file we define the typeclass for algebraically closed fields and algebraic closures, and prove some of their properties.
- **Minimal polynomials on an algebra over a field** (`Mathlib.FieldTheory.Minpoly.Field`): This file specializes the theory of minpoly to the setting of field extensions and derives some well-known properties, amongst which the fact that minimal polynomials are irreducible, and uniquely determined by their defining property.
- **Conjugate roots** (`Mathlib.FieldTheory.Minpoly.IsConjRoot`): Given two elements `x` and `y` of some `K`-algebra, these two elements are *conjugate roots* over `K` if they have the same minimal polynomial over `K`.
- **Primitive Element Theorem** (`Mathlib.FieldTheory.PrimitiveElement`): In this file we prove the primitive element theorem.

The chapter gathers 18 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.

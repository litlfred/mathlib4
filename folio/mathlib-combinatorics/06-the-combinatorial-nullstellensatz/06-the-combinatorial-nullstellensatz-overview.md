Alon's Combinatorial Nullstellensatz turns combinatorial problems into statements about [polynomials](../mathlib-algebra/index.html#term-polynomial). A polynomial in several variables that vanishes on a large grid must have a structured form, and a polynomial with a suitable nonzero top coefficient must be nonzero somewhere on any large enough grid. Encoding a combinatorial configuration as a polynomial that vanishes exactly when the configuration fails to exist then proves existence. Mathlib proves both forms of the theorem for multivariate polynomials over an integral domain; applications include the Cauchy–Davenport theorem of chapter 3, the Chevalley–Warning theorem of the [field theory volume](../mathlib-field-theory/index.html), and problems on covering and colouring.

**Key results.** [Polynomials vanishing on a grid](#thm:grid-vanishing); [Alon’s Combinatorial Nullstellensatz](#thm:combinatorial-nullstellensatz).

This chapter is part of *Combinatorics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows one thread, [the polynomial method](#sec:06-the-combinatorial-nullstellensatz-nullstellensatz). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers one module of `Mathlib.Combinatorics`, listed with links to their Lean documentation at the end of the chapter.

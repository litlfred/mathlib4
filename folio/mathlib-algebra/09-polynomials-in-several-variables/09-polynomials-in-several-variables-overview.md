Polynomials in several variables describe curves, surfaces and algebraic varieties. Their defining property is a universal one: a polynomial ring is the free commutative algebra on its variables, so a polynomial can be evaluated anywhere once values are chosen for the variables, and evaluation is the only algebra map.

**Key results.** [Universal property of polynomial rings](#thm:mv-universal).

Polynomials in a family of variables form the free commutative algebra on that family. The chapter treats degrees, homogeneous components, renaming of variables and symmetric polynomials.

This chapter is part of *Polynomials (Bourbaki, Algèbre IV)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV, §1.

Its principal modules describe themselves as follows.

- **Multivariate polynomials** (`Mathlib.Algebra.MvPolynomial.Basic`): This file defines polynomial rings over a base ring (or even semiring), with variables from a general type `σ` (which could be infinite).
- **Degrees of polynomials** (`Mathlib.Algebra.MvPolynomial.Degrees`): This file establishes many results about the degree of a multivariate polynomial.
- **Equivalences between polynomial rings** (`Mathlib.Algebra.MvPolynomial.Equiv`): This file establishes a number of equivalences between polynomial rings, based on equivalences between the underlying types.
- **Multivariate polynomials** (`Mathlib.Algebra.MvPolynomial.Eval`): This file defines functions for evaluating multivariate polynomials.

The chapter gathers 23 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

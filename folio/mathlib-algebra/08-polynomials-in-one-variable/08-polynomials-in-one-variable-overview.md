Polynomials in $X$ with coefficients in a ring $R$ form the free commutative $R$-algebra on one generator. The chapter develops degree, division with remainder, roots, derivatives and evaluation.

This chapter is part of *Polynomials (Bourbaki, Algèbre IV)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV, §1.

Its principal modules describe themselves as follows.

- **Theory of univariate polynomials** (`Mathlib.Algebra.Polynomial.Basic`): This file defines `Polynomial R`, the type of univariate polynomials over the semiring `R`, builds a semiring structure on it, and gives basic definitions that are expanded in other files in this directory.
- **Lemmas for calculating the degree of univariate polynomials** (`Mathlib.Algebra.Polynomial.Degree.Operations`): - `degree_mul` : The degree of the product is the sum of degrees - `leadingCoeff_add_of_degree_eq` and `leadingCoeff_add_of_degree_lt` :     The leading coefficient of a sum is determined by the leading coefficients and degrees
- **Division of univariate polynomials** (`Mathlib.Algebra.Polynomial.Div`): The main defs are `divByMonic` and `modByMonic`.
- **Theory of univariate polynomials** (`Mathlib.Algebra.Polynomial.Roots`): We define the multiset of roots of a polynomial, and prove basic results about it.

The chapter gathers 65 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

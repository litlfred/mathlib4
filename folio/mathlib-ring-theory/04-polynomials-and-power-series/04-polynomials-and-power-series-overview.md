Polynomial rings and formal power series rings are studied as rings: Hilbert's basis theorem, irreducibility criteria and Gauss's lemma.

This chapter is part of *Algebras over a ring*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IV.

Its principal modules describe themselves as follows.

- **Laurent Series** (`Mathlib.RingTheory.LaurentSeries`): In this file we define `LaurentSeries R`, the formal Laurent series over `R`, here an *arbitrary* type with a zero.
- **Degree, leading coefficient and leading term of polynomials with respect to a monomial order** (`Mathlib.RingTheory.MvPolynomial.MonomialOrder`): We consider a type `σ` of indeterminates and a commutative semiring `R` and a monomial order `m : MonomialOrder σ`.
- **Chebyshev polynomials** (`Mathlib.RingTheory.Polynomial.Chebyshev`): The Chebyshev polynomials are families of polynomials indexed by `ℤ`, with integral coefficients.
- **Resultant of two polynomials** (`Mathlib.RingTheory.Polynomial.Resultant.Basic`): This file contains basic facts about resultant of two polynomials over commutative rings.

The chapter gathers 144 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

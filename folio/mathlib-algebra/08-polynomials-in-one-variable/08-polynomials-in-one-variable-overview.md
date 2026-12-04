:refterm[Polynomials]{#polynomial} are where :refterm[algebra]{#algebra} began: solving equations. Over a :refterm[field]{#field}, or any integral domain, a polynomial behaves like a number. It has a degree that adds under multiplication, it can be divided with remainder, and its roots correspond to its linear factors. The results below are the algebraic core of the theory of equations from Descartes to Galois.

**Key results.** [Degree of a product](#lem:degree-mul); [Division with remainder](#thm:division-monic); [The factor theorem](#thm:factor-theorem); [A polynomial has at most as many roots as its degree](#thm:card-roots).

Polynomials in $X$ with coefficients in a :refterm[ring]{#ring} $R$ form the free commutative $R$-algebra on one generator. The chapter develops degree, division with remainder, roots, derivatives and evaluation.

This chapter is part of *Polynomials (Bourbaki, Algèbre IV)*. Its order of subjects follows *Algèbre* \cite[chap. IV, §1]{bourbaki-alg,bourbaki-algebra-en}.

It follows 6 threads in turn: [polynomials in one variable](#sec:08-polynomials-in-one-variable-poly), [degree and leading coefficients](#sec:08-polynomials-in-one-variable-degree), [evaluation and algebra maps](#sec:08-polynomials-in-one-variable-eval), [division, roots and splitting](#sec:08-polynomials-in-one-variable-roots), [derivatives and taylor expansion](#sec:08-polynomials-in-one-variable-deriv) and [polynomials and modules](#sec:08-polynomials-in-one-variable-module). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 65 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

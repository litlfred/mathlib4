Diophantine approximation asks how well [real numbers](../mathlib-data/index.html#term-real) can be approximated by rationals, measured against the size of the denominator. Every irrational number has infinitely many approximations $p/q$ within $1/q^2$, and continued fractions produce the best ones. Numbers that are approximable much better than this cannot be algebraic, which is Liouville's construction of the first explicit transcendental numbers; quantifying the approximation exponent of algebraic numbers leads to Roth's theorem. Mathlib also develops heights, Siegel's lemma on small integer solutions of linear systems, the Mahler [measure](../mathlib-measure-theory/index.html#term-measure), and the transcendence of $e$, $\pi$ and values of the exponential function through the Lindemann–Weierstrass theorem.

**Key results.** [Dirichlet’s approximation theorem](#thm:dirichlet-approximation); [Legendre’s theorem on continued fractions](#thm:legendre-convergent); [Liouville numbers are transcendental](#thm:liouville); [Siegel’s lemma](#thm:siegel).

How well real numbers are approximated by rationals, and Liouville's construction of transcendental numbers.

This chapter is part of *Number theory*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [rational approximation](#sec:04-diophantine-approximation-and-transcendence-approximation), [transcendental numbers](#sec:04-diophantine-approximation-and-transcendence-transcendence) and [heights](#sec:04-diophantine-approximation-and-transcendence-heights). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 20 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

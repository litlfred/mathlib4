The derivative is the best linear approximation. Fréchet's definition, a [continuous](../mathlib-topology/index.html#term-continuous) linear map $f'(x)$ with $f(x+h) = f(x) + f'(x)h + o(h)$, works in any :refterm[normed space]{#normed-space} and gives the chain rule, the mean value theorem and the inverse function theorem in one framework.

**Key results.** [The chain rule](#thm:chain-rule); [The mean value theorem](#thm:mvt); [Taylor's theorem with Lagrange remainder](#thm:taylor-lagrange); [The inverse function theorem](#thm:inverse-function).

The derivative of a map between normed spaces is the continuous linear map that approximates it to first order. The chain rule, mean value theorem and inverse function theorem follow.

This chapter is part of *Functions of a [real](../mathlib-data/index.html#term-real) variable (Bourbaki, FVR)*. Its order of subjects follows *Fonctions d'une variable réelle* \cite[chap. I]{bourbaki-fvr,bourbaki-frv-en}.

It follows 4 threads in turn: [the Fréchet derivative](#sec:06-differential-calculus-fderiv), [mean value theorems and their consequences](#sec:06-differential-calculus-meanvalue), [higher derivatives and smoothness](#sec:06-differential-calculus-contdiff) and [inverse and implicit functions](#sec:06-differential-calculus-inverse). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 132 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

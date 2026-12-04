An :refterm[analytic function]{#analytic-at} is locally the sum of a convergent power series. Analytic functions are rigid: their values on any small open set determine them on a whole connected domain. This rigidity, absent for merely smooth functions, is what makes analytic continuation possible.

**Key results.** [The identity theorem](#thm:identity).

A function is analytic when it is locally the sum of a convergent power series. Analytic functions are smooth and determined by their germ on a connected domain.

This chapter is part of *Functions of a [real](../mathlib-data/index.html#term-real) variable (Bourbaki, FVR)*. Its order of subjects follows *Variétés différentielles et analytiques* \cite[§2–§3]{bourbaki-var}.

It follows 3 threads in turn: [power series and analytic functions](#sec:07-analytic-functions-and-power-series-series), [meromorphic functions and divisors](#sec:07-analytic-functions-and-power-series-meromorphic) and [polynomials as functions](#sec:07-analytic-functions-and-power-series-polynomials). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 38 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

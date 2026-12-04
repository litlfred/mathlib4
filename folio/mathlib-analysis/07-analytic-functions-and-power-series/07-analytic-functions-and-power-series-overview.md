An analytic function is locally the sum of a convergent power series. Analytic functions are rigid: their values on any small open set determine them on a whole connected domain. This rigidity, absent for merely smooth functions, is what makes analytic continuation possible.

**Key results.** [The identity theorem](#thm:identity).

A function is analytic when it is locally the sum of a convergent power series. Analytic functions are smooth and determined by their germ on a connected domain.

This chapter is part of *Functions of a real variable (Bourbaki, FVR)*. Its order of subjects follows Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71), §2–§3.

Its principal modules describe themselves as follows.

- **Analytic functions** (`Mathlib.Analysis.Analytic.Basic`): A function is analytic in one dimension around `0` if it can be written as a converging power series `Σ pₙ zⁿ`.
- **Composition of analytic functions** (`Mathlib.Analysis.Analytic.Composition`): In this file we prove that the composition of analytic functions is analytic.
- **Various ways to combine analytic functions** (`Mathlib.Analysis.Analytic.Constructions`): We show that the following are analytic: 1.
- **Orders of Meromorphic Functions** (`Mathlib.Analysis.Meromorphic.Order`): This file defines the order of a meromorphic function `f` at a point `z₀`, as an element of `ℤ ∪ {∞}`.

The chapter gathers 38 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

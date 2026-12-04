The derivative is the best linear approximation. Fréchet's definition, a continuous linear map $f'(x)$ with $f(x+h) = f(x) + f'(x)h + o(h)$, works in any normed space and gives the chain rule, the mean value theorem and the inverse function theorem in one framework.

**Key results.** [The chain rule](#thm:chain-rule); [The mean value theorem](#thm:mvt); [Taylor's theorem with Lagrange remainder](#thm:taylor-lagrange); [The inverse function theorem](#thm:inverse-function).

The derivative of a map between normed spaces is the continuous linear map that approximates it to first order. The chain rule, mean value theorem and inverse function theorem follow.

This chapter is part of *Functions of a real variable (Bourbaki, FVR)*. Its order of subjects follows Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007), chap. I.

Its principal modules describe themselves as follows.

- **Higher differentiability** (`Mathlib.Analysis.Calculus.ContDiff.Defs`): A function is `C^1` on a domain if it is differentiable there, and its derivative is continuous.
- **Iterated derivatives of a function** (`Mathlib.Analysis.Calculus.ContDiff.FTaylorSeries`): In this file, we define iteratively the `n+1`-th derivative of a function as the derivative of the `n`-th derivative.
- **Faa di Bruno formula** (`Mathlib.Analysis.Calculus.ContDiff.FaaDiBruno`): The Faa di Bruno formula gives the iterated derivative of `g ∘ f` in terms of those of `g` and `f`.
- **Higher differentiability of usual operations** (`Mathlib.Analysis.Calculus.ContDiff.Operations`): We prove that the usual operations (addition, multiplication, difference, and so on) preserve `C^n` functions.

The chapter gathers 132 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

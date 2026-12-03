This chapter is part of *Number theory*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Diophantine Approximation** (`Mathlib.NumberTheory.DiophantineApproximation.Basic`): The first part of this file gives proofs of various versions of **Dirichlet's approximation theorem** and its important consequence that when $\xi$ is an irrational real number, then there are infinitely many rationals $x/y$ (in lowest terms) such that $$\left|\xi - \frac{x}{y}\right| < \frac{1}{y^2
- **Basic theory of heights** (`Mathlib.NumberTheory.Height.Basic`): This is an attempt at formalizing some basic properties of height functions.
- **Height bounds for linear and polynomial maps** (`Mathlib.NumberTheory.Height.MvPolynomial`): We prove an upper bound for the height of the image of a tuple under a linear map.
- **Heights over number fields** (`Mathlib.NumberTheory.Height.NumberField`): We provide an instance of `Height.AdmissibleAbsValues` for algebraic number fields and set up some API.

The chapter gathers 20 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

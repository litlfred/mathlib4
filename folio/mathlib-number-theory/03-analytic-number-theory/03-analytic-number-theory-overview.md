Dirichlet series and $L$-functions encode arithmetic information; their analytic properties give results such as Dirichlet's theorem on primes in progressions.

This chapter is part of *Number theory*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Arithmetic Functions and Dirichlet Convolution** (`Mathlib.NumberTheory.ArithmeticFunction.Defs`): This file defines arithmetic functions, which are functions from `ℕ` to a specified type that map 0 to 0.
- **Chebyshev functions** (`Mathlib.NumberTheory.Chebyshev`): This file defines the Chebyshev functions `theta` and `psi`.
- **Even Hurwitz zeta functions** (`Mathlib.NumberTheory.LSeries.HurwitzZetaEven`): In this file we study the functions on `ℂ` which are the meromorphic continuation of the following series (convergent for `1 < re s`), where `a ∈ ℝ` is a parameter: `hurwitzZetaEven a s = 1 / 2 * ∑' n : ℤ, 1 / |n + a| ^ s` and `cosZeta a s = ∑' n : ℕ, cos (2 * π * a * n) / |n| ^ s`.
- **The Wiener-Ikehara Tauberian theorem** (`Mathlib.NumberTheory.LSeries.WienerIkehara`): Let `f : ℕ → ℝ` be non-negative with `∑ n ≤ x, f n ≪ x`, whose `L`-series `F` extends continuously to `Re s ≥ 1` after subtracting `A / (s - 1)`.

The chapter gathers 42 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

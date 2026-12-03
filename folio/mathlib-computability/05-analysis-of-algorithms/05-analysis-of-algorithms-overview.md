This chapter is part of *Computability*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Divide-and-conquer recurrences and the Akra-Bazzi theorem** (`Mathlib.Computability.AkraBazzi.AkraBazzi`): A divide-and-conquer recurrence is a function `T : ℕ → ℝ` that satisfies a recurrence relation of the form `T(n) = ∑_{i=0}^{k-1} a_i T(r_i(n)) + g(n)` for sufficiently large `n`, where `r_i(n)` is a function such that `‖r_i(n) - b_i n‖ ∈ o(n / (log n)^2)` for every `i`, the coefficients `a_i` are po
- **Akra-Bazzi theorem: the polynomial growth condition** (`Mathlib.Computability.AkraBazzi.GrowsPolynomially`): This file defines and develops an API for the polynomial growth condition that appears in the statement of the Akra-Bazzi theorem: for the theorem to hold, the function `g` must satisfy the condition that `c₁ g(n) ≤ g(u) ≤ c₂ g(n)`, for `u` between `b*n` and `n` for any constant `b ∈ (0,1)`.
- **Akra-Bazzi theorem: the sum transform** (`Mathlib.Computability.AkraBazzi.SumTransform`): We develop further preliminaries required for the theorem, up to the sum transform.

The chapter gathers 3 modules of `Mathlib.Computability`, listed with links to their Lean documentation at the end of the chapter.

Let $k$ be an algebraically closed [field](../mathlib-algebra/index.html#term-field) and $I$ an :refterm[ideal]{#ideal} of $k[X_1, \dots, X_n]$. A [polynomial](../mathlib-algebra/index.html#term-polynomial) vanishes at every common zero of $I$ in $k^n$ if and only if some power of it lies in $I$: the ideal of the zero locus of $I$ is the radical of $I$.

*Lean:* `MvPolynomial.vanishingIdeal_zeroLocus_eq_radical`.

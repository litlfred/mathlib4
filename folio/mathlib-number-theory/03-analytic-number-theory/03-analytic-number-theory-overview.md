Analytic number theory studies the integers through functions of a complex variable. Arithmetic functions such as the Möbius function and Euler's totient form a [ring](../mathlib-algebra/index.html#term-ring) under Dirichlet convolution, and their generating functions are Dirichlet series $\sum a_n n^{-s}$. The Riemann zeta function is the simplest, and Euler's product formula over the primes turns analytic information about it into information about primes: the divergence of $\sum 1/p$, the special value $\zeta(2) = \pi^2/6$, and the non-vanishing of $\zeta$ on the line $\mathrm{Re}\, s = 1$, which is the analytic input of the [prime number](../mathlib-data/index.html#term-nat-prime) theorem. Replacing $\zeta$ by Dirichlet $L$-functions gives Dirichlet's theorem that every admissible arithmetic progression contains infinitely many primes.

**Key results.** [Möbius inversion](#thm:moebius-inversion); [The Euler product](#thm:euler-product); [The sum of prime reciprocals diverges](#thm:prime-reciprocals); [The Basel problem](#thm:zeta-two); [Non-vanishing of zeta on the line $\mathrm{Re}\, s = 1$](#thm:zeta-nonvanishing); [Dirichlet’s theorem on primes in arithmetic progressions](#thm:dirichlet-primes).

Dirichlet series and $L$-functions encode arithmetic information; their analytic properties give results such as Dirichlet's theorem on primes in progressions.

This chapter is part of *Number theory*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 2 threads in turn: [arithmetic functions and elementary estimates](#sec:03-analytic-number-theory-arithmetic-functions) and [l-series, the zeta function and primes in progressions](#sec:03-analytic-number-theory-l-series). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 42 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

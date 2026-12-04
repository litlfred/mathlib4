Whether an integer $a$ is a square modulo a prime $p$ is recorded by the :refterm[Legendre symbol]{#legendre-symbol}, and quadratic reciprocity relates the answers for $a = q$ modulo $p$ and $a = p$ modulo $q$. It was conjectured by Euler and Legendre and first proved by Gauss, who gave several proofs; the one formalised in Mathlib goes through Gauss's lemma, and Gauss sums give another. The chapter places the Legendre symbol inside the general theory of characters: multiplicative characters of finite [rings](../mathlib-algebra/index.html#term-ring), additive characters, Dirichlet characters, which are the input to Dirichlet's theorem on primes in arithmetic progressions in chapter 3, and the Gauss and Jacobi sums that combine the two kinds.

**Key results.** [Euler’s criterion](#thm:euler-criterion); [Quadratic reciprocity](#thm:quadratic-reciprocity); [The second supplementary law](#thm:two-supplement); [The square of a quadratic Gauss sum](#thm:gauss-sum-square).

Quadratic reciprocity relates whether $p$ is a square modulo $q$ to whether $q$ is a square modulo $p$. Dirichlet characters generalise the Legendre symbol.

This chapter is part of *Number theory*. Its order of subjects follows *Algebraic Number Theory* \cite[chap. 1 (background)]{milne-ant}.

It follows 2 threads in turn: [the Legendre symbol and quadratic reciprocity](#sec:02-quadratic-reciprocity-and-characters-reciprocity) and [characters and gauss sums](#sec:02-quadratic-reciprocity-and-characters-characters). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 19 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

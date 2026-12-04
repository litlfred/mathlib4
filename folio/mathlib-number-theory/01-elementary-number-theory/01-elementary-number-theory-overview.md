Elementary number theory studies the integers with the tools of algebra: divisibility, congruences and the multiplicative [group](../mathlib-algebra/index.html#term-group) of $\mathbb{Z}/n$. Its first theorems describe that group for a prime modulus, through Fermat's little theorem and Wilson's theorem, and its classical questions ask which integers are sums of squares, which equations such as $x^2 - d y^2 = 1$ or $x^n + y^n = z^n$ have integer solutions, and how the primes are distributed. Mathlib proves Fermat's two-square theorem, Lagrange's four-square theorem, the classification of Pythagorean triples, the solvability of Pell's equation, Fermat's last theorem for the exponents three and four, Bertrand's postulate, and the Lucas–Lehmer test for Mersenne primes, together with arithmetic functions, Bernoulli numbers and harmonic numbers.

**Key results.** [Fermat’s little theorem](#thm:fermat-little); [Wilson’s theorem](#thm:wilson); [Fermat’s two-square theorem](#thm:two-squares); [Lagrange’s four-square theorem](#thm:four-squares); [Pythagorean triples](#thm:pythagorean); [Pell’s equation has a nontrivial solution](#thm:pell); [Fermat’s last theorem for exponent four](#thm:flt-four); [Fermat’s last theorem for exponent three](#thm:flt-three); [Bertrand’s postulate](#thm:bertrand); [Infinitely many primes congruent to one](#thm:primes-one-mod-n); [The Lucas–Lehmer test](#thm:lucas-lehmer).

Divisibility, primes, congruences and arithmetic functions on the integers.

This chapter is part of *Number theory*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [congruences, primes and primality](#sec:01-elementary-number-theory-congruences), [diophantine equations](#sec:01-elementary-number-theory-diophantine) and [bernoulli numbers and harmonic numbers](#sec:01-elementary-number-theory-special-numbers). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 46 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

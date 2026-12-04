In the ring of integers of a number field, factorisation of elements may fail, as in $\mathbb{Z}[\sqrt{-5}]$ in chapter 2, but Kummer and Dedekind discovered that factorisation of ideals survives: every nonzero ideal is a product of prime ideals in a unique way. The rings with this property are the Dedekind domains, the Noetherian integrally closed domains of dimension at most one, and they include rings of integers of number fields and coordinate rings of smooth affine curves. Ideal factorisation is made possible by fractional ideals, the finitely generated submodules of the fraction field, which form a group in a Dedekind domain. The class group measures the failure of unique factorisation of elements: it is the group of fractional ideals modulo principal ones, and it is trivial exactly when the domain is a principal ideal domain. Extending a prime $\mathfrak p$ to a finite extension factors it into primes with ramification indices $e_i$ and residue degrees $f_i$, and $\sum_i e_i f_i$ is the degree of the extension. Mathlib also treats adic valuations and completions, the finite adele ring, the different ideal and Selmer groups.

**Key results.** [Dedekind domains are those with invertible ideals](#thm:dedekind-invertible); [Unique factorisation of ideals](#thm:ideal-factorisation); [The fundamental identity $\sum e_i f_i = n$](#thm:sum-ef).

In a Dedekind domain the nonzero ideals factor uniquely into primes, even when elements do not. Rings of integers of number fields are the main examples.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows *Algèbre commutative* \cite[chap. VII]{bourbaki-ac,bourbaki-ca-en}.

It follows 2 threads in turn: [dedekind domains and fractional ideals](#sec:11-divisors-and-dedekind-domains-dedekind) and [ramification and inertia](#sec:11-divisors-and-dedekind-domains-ramification). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 29 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

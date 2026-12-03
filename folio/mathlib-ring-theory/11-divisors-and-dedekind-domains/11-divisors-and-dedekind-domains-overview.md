In a Dedekind domain the nonzero ideals factor uniquely into primes, even when elements do not. Rings of integers of number fields are the main examples.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VII.

Its principal modules describe themselves as follows.

- **The different ideal** (`Mathlib.RingTheory.DedekindDomain.Different`): - `Submodule.traceDual`: The dual `L`-sub `B`-module under the trace form.
- **Factorization of ideals and fractional ideals of Dedekind domains** (`Mathlib.RingTheory.DedekindDomain.Factorization`): Every nonzero ideal `I` of a Dedekind domain `R` can be factored as a product `∏_v v^{n_v}` over the maximal ideals of `R`, where the exponents `n_v` are natural numbers.
- **Dedekind domains and ideals** (`Mathlib.RingTheory.DedekindDomain.Ideal.Lemmas`): In this file, we prove some results on the unique factorization monoid structure of the ideals.
- **More operations on fractional ideals** (`Mathlib.RingTheory.FractionalIdeal.Operations`): * `map` is the pushforward of a fractional ideal along an algebra morphism Let `K` be the localization of `R` at `R⁰ = R \ {0}` (i.e.

The chapter gathers 29 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

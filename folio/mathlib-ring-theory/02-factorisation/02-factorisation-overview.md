In a unique factorisation domain every nonzero non-unit is a product of irreducibles, unique up to order and units. Principal ideal domains are unique factorisation domains, and Noetherian rings are those whose ideals are finitely generated.

This chapter is part of *Rings and ideals*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VII, §1; AC chap. VII, §3.

Its principal modules describe themselves as follows.

- **Principal ideal rings, principal ideal domains, and Bézout rings** (`Mathlib.RingTheory.PrincipalIdealDomain`): A principal ideal ring (PIR) is a ring in which all left ideals are principal.
- **Basic results on unique factorization monoids** (`Mathlib.RingTheory.UniqueFactorizationDomain.Basic`): * `prime_factors_unique`: the prime factors of an element in a cancellative   commutative monoid with zero (e.g.
- **Set of factors** (`Mathlib.RingTheory.UniqueFactorizationDomain.FactorSet`): * `Associates.FactorSet`: multiset of factors of an element, unique up to propositional equality.
- **Unique factorization and normalization** (`Mathlib.RingTheory.UniqueFactorizationDomain.NormalizedFactors`): * `UniqueFactorizationMonoid.normalizedFactors`: choose a multiset of prime factors that are unique   by normalizing them.

The chapter gathers 19 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

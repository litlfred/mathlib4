This chapter is part of *Representation theory*. Its order of subjects follows P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827), chap. 4–5.

Its principal modules describe themselves as follows.

- **Coinduced representations** (`Mathlib.RepresentationTheory.Coinduced`): Given a commutative ring `k`, a monoid homomorphism `φ : G →* H`, and a `k`-linear `G`-representation `A`, this file introduces the coinduced representation $Coind_G^H(A)$ of `A` as an `H`-representation.
- **Coinvariants of a group representation** (`Mathlib.RepresentationTheory.Coinvariants`): Given a commutative ring `k` and a monoid `G`, this file introduces the coinvariants of a `k`-linear `G`-representation `(V, ρ)`.
- **(Co)induced representations of a finite index subgroup** (`Mathlib.RepresentationTheory.FiniteIndex`): Given a commutative ring `k`, a finite index subgroup `S ≤ G`, and a `k`-linear `S`-representation `A`, this file defines an isomorphism $Ind_S^G(A) ≅ Coind_S^G(A)$.
- **Subspace of invariants a group representation** (`Mathlib.RepresentationTheory.Invariants`): This file introduces the subspace of invariants of a group representation and proves basic results about it.

The chapter gathers 6 modules of `Mathlib.RepresentationTheory`, listed with links to their Lean documentation at the end of the chapter.

This chapter is part of *Algebras over a ring*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §11.

Its principal modules describe themselves as follows.

- **Homomorphisms of `R`-bialgebras** (`Mathlib.RingTheory.Bialgebra.Hom`): This file defines bundled homomorphisms of `R`-bialgebras.
- **The bialgebra structure on monoid algebras** (`Mathlib.RingTheory.Bialgebra.MonoidAlgebra`): Given a monoid `M`, a commutative semiring `R` and an `R`-bialgebra `A`, this file collects results about the `R`-bialgebra instance on `A[M]` inherited from the corresponding structure on its coefficients, building upon results in `Mathlib/RingTheory/Coalgebra/MonoidAlgebra.lean` about the coalgebr
- **Coalgebras** (`Mathlib.RingTheory.Coalgebra.Basic`): In this file we define `Coalgebra`, and provide instances for: * Commutative semirings: `CommSemiring.toCoalgebra` * Binary products: `Prod.instCoalgebra` * Finitely supported functions: `DFinsupp.instCoalgebra`, `Finsupp.instCoalgebra` * Finite pi functions: `Pi.instCoalgebra` * <https://en.wikiped
- **Tactic to reassociate comultiplication in a coalgebra** (`Mathlib.RingTheory.Coalgebra.CoassocSimps`): `coassoc_simps` is a simp set useful to prove tautologies on coalgebras.

The chapter gathers 30 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

This chapter is part of *Representation theory*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. X, §8.

Its principal modules describe themselves as follows.

- **Functoriality of group cohomology** (`Mathlib.RepresentationTheory.Homological.GroupCohomology.Functoriality`): Given a commutative ring `k`, a group homomorphism `f : G →* H`, a `k`-linear `H`-representation `A`, a `k`-linear `G`-representation `B`, and a representation morphism `Res(f)(A) ⟶ B`, we get a cochain map `inhomogeneousCochains A ⟶ inhomogeneousCochains B` and hence maps on cohomology `Hⁿ(H, A) ⟶ 
- **The low-degree cohomology of a `k`-linear `G`-representation** (`Mathlib.RepresentationTheory.Homological.GroupCohomology.LowDegree`): Let `k` be a commutative ring and `G` a group.
- **Functoriality of group homology** (`Mathlib.RepresentationTheory.Homological.GroupHomology.Functoriality`): Given a commutative ring `k`, a group homomorphism `f : G →* H`, a `k`-linear `G`-representation `A`, a `k`-linear `H`-representation `B`, and a representation morphism `A ⟶ Res(f)(B)`, we get a chain map `inhomogeneousChains A ⟶ inhomogeneousChains B` and hence maps on homology `Hₙ(G, A) ⟶ Hₙ(H, B)
- **The low-degree homology of a `k`-linear `G`-representation** (`Mathlib.RepresentationTheory.Homological.GroupHomology.LowDegree`): Let `k` be a commutative ring and `G` a group.

The chapter gathers 20 modules of `Mathlib.RepresentationTheory`, listed with links to their Lean documentation at the end of the chapter.

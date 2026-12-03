A group action lets a group move the points of a set. Orbits, stabilisers and the orbit–stabiliser relation are the basic counting tools, and the class equation follows from them.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §5.

Its principal modules describe themselves as follows.

- **Blocks** (`Mathlib.GroupTheory.GroupAction.Blocks`): Given `SMul G X`, an action of a type `G` on a type `X`, we define - the predicate `MulAction.IsBlock G B` states that `B : Set X` is a block,   which means that the sets `g • B`, for `g ∈ G`, are equal or disjoint.
- **Equivariant homomorphisms** (`Mathlib.GroupTheory.GroupAction.Hom`): * `MulActionHom φ X Y`, the type of equivariant functions from `X` to `Y`,   where `φ : M → N` is a map, `M` acting on the type `X` and `N` acting on the type of `Y`.
- **Multiple transitivity** (`Mathlib.GroupTheory.GroupAction.MultipleTransitivity`): * `MulAction.IsMultiplyPretransitive`:   A multiplicative action of a group `G` on a type `α` is n-transitive   if the action of `G` on `Fin n ↪ α` is pretransitive.
- **Sets invariant to a `MulAction`** (`Mathlib.GroupTheory.GroupAction.SubMulAction`): In this file we define `SubMulAction R M`; a subset of a `MulAction R M` which is closed with respect to scalar multiplication.

The chapter gathers 32 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

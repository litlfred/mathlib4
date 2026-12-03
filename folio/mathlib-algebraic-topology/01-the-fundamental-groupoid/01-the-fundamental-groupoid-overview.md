This chapter is part of *Algebraic topology*. Its order of subjects follows Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016), chap. 2–3.

Its principal modules describe themselves as follows.

- **Fundamental groupoid of a space** (`Mathlib.AlgebraicTopology.FundamentalGroupoid.Basic`): Given a topological space `X`, we can define the fundamental groupoid of `X` to be the category with objects being points of `X`, and morphisms `x ⟶ y` being paths from `x` to `y`, quotiented by homotopy equivalence.
- **Homotopic maps induce naturally isomorphic functors** (`Mathlib.AlgebraicTopology.FundamentalGroupoid.InducedMaps`): - `FundamentalGroupoidFunctor.homotopicMapsNatIso H` The natural isomorphism   between the induced functors `f : π(X) ⥤ π(Y)` and `g : π(X) ⥤ π(Y)`, given a homotopy   `H : f ∼ g` - `FundamentalGroupoidFunctor.equivOfHomotopyEquiv hequiv` The equivalence of the categories   `π(X)` and `π(Y)` given a
- **Fundamental groupoid preserves products** (`Mathlib.AlgebraicTopology.FundamentalGroupoid.Product`): In this file, we give the following definitions/theorems:   - `FundamentalGroupoidFunctor.piIso` An isomorphism between Π i, (π Xᵢ) and π (Πi, Xᵢ), whose     inverse is precisely the product of the maps π (Π i, Xᵢ) → π (Xᵢ), each induced by     the projection in `Top` Π i, Xᵢ → Xᵢ.
- **Simply connected spaces** (`Mathlib.AlgebraicTopology.FundamentalGroupoid.SimplyConnected`): This file defines simply connected spaces.

The chapter gathers 6 modules of `Mathlib.AlgebraicTopology`, listed with links to their Lean documentation at the end of the chapter.

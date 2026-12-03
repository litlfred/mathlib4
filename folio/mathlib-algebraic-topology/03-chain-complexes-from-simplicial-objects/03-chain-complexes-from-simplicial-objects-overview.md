This chapter is part of *Algebraic topology*. Its order of subjects follows P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. III.

Its principal modules describe themselves as follows.

- **The alternating face map complex of a simplicial object in a preadditive category** (`Mathlib.AlgebraicTopology.AlternatingFaceMapComplex`): We construct the alternating face map complex, as a functor `alternatingFaceMapComplex : SimplicialObject C ⥤ ChainComplex C ℕ` for any preadditive category `C`.
- **Construction of the inverse functor of the Dold-Kan equivalence** (`Mathlib.AlgebraicTopology.DoldKan.FunctorGamma`): In this file, we construct the functor `Γ₀ : ChainComplex C ℕ ⥤ SimplicialObject C` which shall be the inverse functor of the Dold-Kan equivalence in the case of abelian categories, and more generally pseudoabelian categories.
- **Split simplicial objects in preadditive categories** (`Mathlib.AlgebraicTopology.DoldKan.SplitSimplicialObject`): In this file we define a functor `nondegComplex : SimplicialObject.Split C ⥤ ChainComplex C ℕ` when `C` is a preadditive category with finite coproducts, and get an isomorphism `toKaroubiNondegComplexFunctorIsoN₁ : nondegComplex ⋙ toKaroubi _ ≅ forget C ⋙ DoldKan.N₁`.
- **Eilenberg-Steenrod homology theories** (`Mathlib.AlgebraicTopology.EilenbergSteenrod`): In this file we introduce the Eilenberg-Steenrod axioms for homology theories.

The chapter gathers 25 modules of `Mathlib.AlgebraicTopology`, listed with links to their Lean documentation at the end of the chapter.

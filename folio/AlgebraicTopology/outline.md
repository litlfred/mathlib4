# Algebraic Topology — narrative outline

> Linearised from the import graph of `Mathlib/AlgebraicTopology` at revision `c3e54ab` by `lean-library-ingest`. 167 modules, 3726 declarations (1411 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Abstract Simplicial complexes

### 1.1 Abstract Simplicial complexes

*Source:* `Mathlib.AlgebraicTopology.SimplicialComplex.Basic` (312 lines; 33 definitions/instances, 4 results; Bolton Bailey)

## 2. Fundamental Groupoid

### 2.1 Fundamental groupoid of a space

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.Basic` (368 lines; 21 definitions/instances, 33 results; Shing Tak Lam)

### 2.2 Fundamental groupoid of punit

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.PUnit` (51 lines; 3 definitions/instances, 0 results; Praneeth Kolichala)

### 2.3 Fundamental group of a space

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.FundamentalGroup` (94 lines; 9 definitions/instances, 4 results; Mark Lavrentyev)

### 2.4 Fundamental groupoid preserves products

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.Product` (197 lines; 10 definitions/instances, 6 results; Praneeth Kolichala)

### 2.5 Homotopic maps induce naturally isomorphic functors

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.InducedMaps` (271 lines; 10 definitions/instances, 11 results; Praneeth Kolichala, Yury Kudryashov)

- 2.5.1 Old proof

### 2.6 Simply connected spaces

*Source:* `Mathlib.AlgebraicTopology.FundamentalGroupoid.SimplyConnected` (201 lines; 6 definitions/instances, 16 results; Praneeth Kolichala)

- 2.6.1 Simply connected sets

## 3. Eilenberg-Steenrod homology theories

### 3.1 Eilenberg-Steenrod homology theories

*Source:* `Mathlib.AlgebraicTopology.EilenbergSteenrod` (383 lines; 32 definitions/instances, 13 results; Jakob Scharmberg)

## 4. Model Category

### 4.1 Categories with classes of fibrations, cofibrations, weak equivalences

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.CategoryWithCofibrations` (297 lines; 26 definitions/instances, 28 results; Joël Riou)

### 4.2 A trick by Joyal

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.JoyalTrick` (96 lines; 0 definitions/instances, 2 results; Joël Riou) · *cites* [jardine-1987]

### 4.3 Consequences of model category axioms

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Instances` (399 lines; 43 definitions/instances, 10 results; Joël Riou)

### 4.4 Model categories

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Basic` (156 lines; 4 definitions/instances, 1 results; Joël Riou) · *cites* [Quillen1967], [goerss-jardine-2009]

### 4.5 Fibrant and cofibrant objects in a model category

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.IsCofibrant` (127 lines; 7 definitions/instances, 6 results; Joël Riou)

### 4.6 Bifibrant objects

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Bifibrant` (237 lines; 27 definitions/instances, 17 results; Joël Riou)

### 4.7 The opposite of a model category structure

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Opposite` (62 lines; 7 definitions/instances, 0 results; Joël Riou)

### 4.8 Transport a model category via an equivalence

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Transport` (76 lines; 1 definitions/instances, 0 results; Joël Riou)

### 4.9 The factorization lemma by K. S. Brown

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.BrownLemma` (137 lines; 10 definitions/instances, 0 results; Joël Riou) · *cites* [brown-1973]

### 4.10 Cylinders

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Cylinder` (295 lines; 24 definitions/instances, 6 results; Joël Riou) · *cites* [Quillen1967]

### 4.11 Path objects

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.PathObject` (340 lines; 28 definitions/instances, 6 results; Joël Riou) · *cites* [Quillen1967]

### 4.12 Left homotopies in model categories

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.LeftHomotopy` (324 lines; 15 definitions/instances, 17 results; Joël Riou) · *cites* [Quillen1967]

### 4.13 Right homotopies in model categories

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.RightHomotopy` (363 lines; 19 definitions/instances, 17 results; Joël Riou) · *cites* [Quillen1967]

### 4.14 Homotopies in model categories

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Homotopy` (261 lines; 5 definitions/instances, 12 results; Joël Riou) · *cites* [Quillen1967]

### 4.15 The homotopy category of cofibrant objects

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.CofibrantObjectHomotopy` (332 lines; 31 definitions/instances, 12 results; Joël Riou) · *cites* [Quillen1967]

### 4.16 The homotopy category of fibrant objects

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.FibrantObjectHomotopy` (332 lines; 31 definitions/instances, 12 results; Joël Riou) · *cites* [Quillen1967]

### 4.17 The homotopy category of bifibrant objects

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.BifibrantObjectHomotopy` (554 lines; 48 definitions/instances, 25 results; Joël Riou)

### 4.18 The fundamental lemma of homotopical algebra

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.FundamentalLemma` (139 lines; 2 definitions/instances, 9 results; Joël Riou) · *cites* [Quillen1967]

### 4.19 The left derivability structure attached to a model category

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.DerivabilityStructureCofibrant` (65 lines; 4 definitions/instances, 0 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 4.20 The right derivability structure attached to a model category

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.DerivabilityStructureFibrant` (65 lines; 4 definitions/instances, 0 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 4.21 The model category structure on Over categories

*Source:* `Mathlib.AlgebraicTopology.ModelCategory.Over` (151 lines; 13 definitions/instances, 8 results; Joël Riou)

## 5. Relative Cell Complex

### 5.1 Attaching cells

*Source:* `Mathlib.AlgebraicTopology.RelativeCellComplex.AttachCells` (201 lines; 5 definitions/instances, 4 results; Joël Riou)

### 5.2 Relative cell complexes

*Source:* `Mathlib.AlgebraicTopology.RelativeCellComplex.Basic` (133 lines; 6 definitions/instances, 1 results; Joël Riou)

## 6. Reedy

### 6.1 Reedy categories

*Source:* `Mathlib.AlgebraicTopology.Reedy.Basic` (228 lines; 4 definitions/instances, 22 results; Joël Riou, Nima Rasekh, Aras Ergus) · *cites* [RiehlVerity2022]

### 6.2 The Reedy structure on the simplex category

*Source:* `Mathlib.AlgebraicTopology.Reedy.SimplexCategory` (60 lines; 2 definitions/instances, 0 results; Joël Riou, Julian Kuelshammer) · *cites* [RiehlVerity2022]

## 7. The Čech Nerve

### 7.1 The Čech Nerve

*Source:* `Mathlib.AlgebraicTopology.CechNerve` (409 lines; 29 definitions/instances, 2 results; Adam Topaz)

## 8. Simplex Category

### 8.1 The simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Defs` (224 lines; 16 definitions/instances, 13 results; Johan Commelin, Kim Morrison, Adam Topaz)

- 8.1.1 Remarks

### 8.2 Basic properties of the simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Basic` (927 lines; 36 definitions/instances, 84 results; Johan Commelin, Kim Morrison, Adam Topaz, Joël Riou)

- 8.2.1 Generating maps for the simplex category

### 8.3 Iterations of `δ 0` and `σ 0`

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.DeltaZeroIter` (288 lines; 4 definitions/instances, 21 results; Joël Riou)

### 8.4 The covariant involution of the simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Rev` (79 lines; 4 definitions/instances, 4 results; Joël Riou)

### 8.5 The semi-simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.SemiSimplexCategory` (113 lines; 9 definitions/instances, 5 results; Joël Riou)

### 8.6 Morphisms to `⦋1⦌`

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.ToMkOne` (161 lines; 2 definitions/instances, 12 results; Joël Riou)

### 8.7 Presentation of the simplex category by generators and relations.

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.Basic` (282 lines; 18 definitions/instances, 19 results; Robin Carlier)

### 8.8 Epi-mono factorization in the simplex category presented by generators and relations

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.EpiMono` (210 lines; 7 definitions/instances, 12 results; Robin Carlier)

### 8.9 Normal forms for morphisms in `SimplexCategoryGenRel`.

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.NormalForms` (351 lines; 6 definitions/instances, 28 results; Robin Carlier)

### 8.10 Properties of the truncated simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Truncated` (166 lines; 11 definitions/instances, 12 results; Jakob von Raumer)

### 8.11 Properties of morphisms in the simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.MorphismProperty` (133 lines; 0 definitions/instances, 6 results; Joël Riou)

### 8.12 The Augmented simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Augmented.Basic` (129 lines; 13 definitions/instances, 0 results; Robin Carlier)

### 8.13 Monoidal structure on the augmented simplex category

*Source:* `Mathlib.AlgebraicTopology.SimplexCategory.Augmented.Monoidal` (361 lines; 14 definitions/instances, 15 results; Robin Carlier)

## 9. Topological simplices

### 9.1 Topological simplices

*Source:* `Mathlib.AlgebraicTopology.TopologicalSimplex` (64 lines; 8 definitions/instances, 0 results; Johan Commelin, Adam Topaz, Joël Riou)

## 10. Moore complex

### 10.1 Moore complex

*Source:* `Mathlib.AlgebraicTopology.MooreComplex` (170 lines; 5 definitions/instances, 4 results; Kim Morrison)

## 11. The alternating face map complex of a simplicial object in a preadditive category

### 11.1 The alternating face map complex of a simplicial object in a preadditive category

*Source:* `Mathlib.AlgebraicTopology.AlternatingFaceMapComplex` (346 lines; 14 definitions/instances, 14 results; Joël Riou, Adam Topaz, Johan Commelin)

- 11.1.1 Construction of the alternating face map complex
- 11.1.2 The chain complex relation `d ≫ d`
- 11.1.3 Construction of the alternating face map complex functor
- 11.1.4 Construction of the natural inclusion of the normalized Moore complex

## 12. Simplicial Object

### 12.1 Simplicial objects in a category.

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.Basic` (982 lines; 82 definitions/instances, 45 results; Johan Commelin, Kim Morrison, Adam Topaz)

### 12.2 Coskeletal simplicial objects

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.Coskeletal` (94 lines; 5 definitions/instances, 1 results; Mario Carneiro, Emily Riehl, Joël Riou)

### 12.3 Simplicial homotopies of simplicial objects

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.Homotopy` (170 lines; 5 definitions/instances, 0 results; Fabian Odermatt)

### 12.4 A construction by Gabriel and Zisman

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.II` (248 lines; 3 definitions/instances, 15 results; Joël Riou) · *cites* [gabriel-zisman-1967]

### 12.5 Iterations of `δ 0` and `σ 0`

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.DeltaZeroIter` (171 lines; 4 definitions/instances, 19 results; Joël Riou)

### 12.6 The covariant involution of the category of simplicial objects

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.Op` (96 lines; 4 definitions/instances, 6 results; Joël Riou)

### 12.7 Split simplicial objects

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.Split` (438 lines; 26 definitions/instances, 23 results; Joël Riou)

### 12.8 Simplicial homotopies induce chain homotopies

*Source:* `Mathlib.AlgebraicTopology.SimplicialObject.ChainHomotopy` (178 lines; 2 definitions/instances, 5 results; Fabian Odermatt)

## 13. Dold Kan

### 13.1 Tools for compatibilities between Dold-Kan equivalences

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Compatibility` (282 lines; 13 definitions/instances, 9 results; Joël Riou)

### 13.2 Notations for the Dold-Kan equivalence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Notations` (31 lines; 0 definitions/instances, 0 results; Joël Riou)

### 13.3 Construction of homotopies for the Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Homotopies` (187 lines; 6 definitions/instances, 9 results; Joël Riou) · *cites* [dold1958], [goerss-jardine-2009]

### 13.4 Study of face maps for the Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Faces` (211 lines; 1 definitions/instances, 6 results; Joël Riou)

### 13.5 Construction of projections for the Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Projections` (207 lines; 4 definitions/instances, 19 results; Joël Riou)

### 13.6 Construction of the projection `PInfty` for the Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.PInfty` (214 lines; 4 definitions/instances, 21 results; Joël Riou)

### 13.7 Decomposition of the Q endomorphisms

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Decomposition` (151 lines; 5 definitions/instances, 4 results; Joël Riou)

### 13.8 Construction of functors N for the Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.FunctorN` (80 lines; 3 definitions/instances, 2 results; Joël Riou)

### 13.9 Behaviour of `P_infty` with respect to degeneracies

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Degeneracies` (197 lines; 1 definitions/instances, 10 results; Joël Riou)

### 13.10 Construction of the inverse functor of the Dold-Kan equivalence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.FunctorGamma` (354 lines; 11 definitions/instances, 16 results; Joël Riou)

### 13.11 Comparison with the normalized Moore complex functor

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Normalized` (151 lines; 4 definitions/instances, 6 results; Joël Riou)

### 13.12 The normalized Moore complex and the alternating face map complex are homotopy equivalent

*Source:* `Mathlib.AlgebraicTopology.DoldKan.HomotopyEquivalence` (95 lines; 4 definitions/instances, 1 results; Joël Riou)

### 13.13 N₁ and N₂ reflect isomorphisms

*Source:* `Mathlib.AlgebraicTopology.DoldKan.NReflectsIso` (126 lines; 2 definitions/instances, 1 results; Joël Riou)

### 13.14 Split simplicial objects in preadditive categories

*Source:* `Mathlib.AlgebraicTopology.DoldKan.SplitSimplicialObject` (354 lines; 11 definitions/instances, 16 results; Joël Riou)

### 13.15 The counit isomorphism of the Dold-Kan equivalence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.GammaCompN` (195 lines; 5 definitions/instances, 10 results; Joël Riou)

### 13.16 The unit isomorphism of the Dold-Kan equivalence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.NCompGamma` (257 lines; 7 definitions/instances, 6 results; Joël Riou)

### 13.17 The Dold-Kan equivalence for additive categories.

*Source:* `Mathlib.AlgebraicTopology.DoldKan.EquivalenceAdditive` (70 lines; 3 definitions/instances, 0 results; Joël Riou)

### 13.18 The Dold-Kan correspondence for pseudoabelian categories

*Source:* `Mathlib.AlgebraicTopology.DoldKan.EquivalencePseudoabelian` (160 lines; 7 definitions/instances, 8 results; Joël Riou)

### 13.19 The Dold-Kan correspondence

*Source:* `Mathlib.AlgebraicTopology.DoldKan.Equivalence` (177 lines; 4 definitions/instances, 1 results; Joël Riou) · *cites* [goerss-jardine-2009], [dold1958]

- 13.19.1 Overall strategy of the proof of the correspondence

## 14. The singular simplicial set of a topological space and geometric realization of a simplicial set

### 14.1 The singular simplicial set of a topological space and geometric realization of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SingularSet` (115 lines; 10 definitions/instances, 1 results; Johan Commelin, Kim Morrison, Adam Topaz)

- 14.1.1 TODO (@joelriou)

## 15. The simplicial nerve of a simplicial category

### 15.1 The simplicial nerve of a simplicial category

*Source:* `Mathlib.AlgebraicTopology.SimplicialNerve` (208 lines; 11 definitions/instances, 4 results; Dagur Asgeirsson)

- 15.1.1 Projects

## 16. Simplicial Category

### 16.1 Simplicial categories

*Source:* `Mathlib.AlgebraicTopology.SimplicialCategory.Basic` (75 lines; 5 definitions/instances, 0 results; Joël Riou) · *cites* [Quillen1967]

### 16.2 The category of simplicial objects is simplicial

*Source:* `Mathlib.AlgebraicTopology.SimplicialCategory.SimplicialObject` (48 lines; 3 definitions/instances, 0 results; Joël Riou)

## 17. Augmented simplicial objects with an extra degeneracy

### 17.1 Augmented simplicial objects with an extra degeneracy

*Source:* `Mathlib.AlgebraicTopology.ExtraDegeneracy` (443 lines; 15 definitions/instances, 10 results; Joël Riou) · *cites* [goerss-jardine-2009], [barr-kennison-robert-2019]

## 18. Quasicategory

### 18.1 2-truncated quasicategories and homotopy relations

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.TwoTruncated` (459 lines; 27 definitions/instances, 22 results; Julian Komaromy, Joël Riou)

### 18.2 Quasicategories

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.Basic` (91 lines; 2 definitions/instances, 5 results; Johan Commelin)

### 18.3 Inner fibrations

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.InnerFibration` (123 lines; 4 definitions/instances, 10 results; Jack McKoen)

### 18.4 The truncation of a quasicategory

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.TwoTruncatedQuasicategory` (94 lines; 1 definitions/instances, 0 results; Joël Riou)

### 18.5 Composition of edges in quasicategories

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.CompStruct` (120 lines; 10 definitions/instances, 0 results; Joël Riou)

### 18.6 Strict Segal simplicial sets are quasicategories

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.StrictSegal` (109 lines; 1 definitions/instances, 1 results; Johan Commelin, Emily Riehl, Nick Ward)

### 18.7 The nerve of a category is a quasicategory

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.Nerve` (38 lines; 1 definitions/instances, 0 results; Johan Commelin, Emily Riehl, Nick Ward)

### 18.8 The strict bicategory of quasicategories

*Source:* `Mathlib.AlgebraicTopology.Quasicategory.StrictBicategory` (73 lines; 5 definitions/instances, 0 results; Emily Riehl) · *cites* [RiehlVerity2022], [RiehlVerity2015]

## 19. Simplicial Set

### 19.1 Simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Basic` (269 lines; 27 definitions/instances, 23 results; Johan Commelin, Kim Morrison, Adam Topaz)

### 19.2 The covariant involution of the category of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Op` (96 lines; 5 definitions/instances, 6 results; Joël Riou)

### 19.3 The category of simplicial sets is a regular epi category

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.RegularEpi` (31 lines; 1 definitions/instances, 0 results; Joël Riou)

### 19.4 Subcomplexes of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Subcomplex` (400 lines; 27 definitions/instances, 47 results; Joël Riou)

### 19.5 Edges and "triangles" in truncated simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.CompStructTruncated` (163 lines; 10 definitions/instances, 3 results; Joël Riou)

### 19.6 Pairs of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.SSetPair` (71 lines; 9 definitions/instances, 0 results; Joël Riou, Andrew Yang)

### 19.7 Degenerate simplices

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Degenerate` (388 lines; 4 definitions/instances, 34 results; Joël Riou)

### 19.8 The preordered type of simplices of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Simplices` (189 lines; 8 definitions/instances, 14 results; Joël Riou)

- 19.8.1 TODO (@joelriou)

### 19.9 The opposite of a subcomplex

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexOp` (35 lines; 1 definitions/instances, 1 results; Joël Riou)

### 19.10 Simplices that are uniquely codimensional one faces

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.IsUniquelyCodimOneFace` (145 lines; 2 definitions/instances, 12 results; Joël Riou) · *cites* [moss-2020]

### 19.11 Dimension of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Dimension` (136 lines; 6 definitions/instances, 13 results; Joël Riou)

### 19.12 The partially ordered type of non degenerate simplices of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplices` (312 lines; 12 definitions/instances, 24 results; Joël Riou)

### 19.13 The evaluation functor on subcomplexes

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexEvaluation` (51 lines; 2 definitions/instances, 0 results; Joël Riou)

### 19.14 Finite simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Finite` (146 lines; 5 definitions/instances, 8 results; Joël Riou)

### 19.15 The type of nondegenerate simplices not in a subcomplex

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplicesSubcomplex` (149 lines; 6 definitions/instances, 9 results; Joël Riou)

### 19.16 Colimits involving subcomplexes of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexColimits` (107 lines; 4 definitions/instances, 1 results; Joël Riou)

### 19.17 Pairings

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Pairing` (221 lines; 9 definitions/instances, 11 results; Joël Riou) · *cites* [moss-2020]

### 19.18 Edges, "triangles" and isos in simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.CompStruct` (421 lines; 30 definitions/instances, 33 results; Joël Riou, Arnoud van der Leer)

### 19.19 Finite colimits of finite simplicial sets are finite

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.FiniteColimits` (92 lines; 3 definitions/instances, 5 results; Joël Riou)

### 19.20 The splitting of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Splitting` (52 lines; 1 definitions/instances, 0 results; Joël Riou)

### 19.21 The opposite of a pairing

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Op` (62 lines; 3 definitions/instances, 2 results; Joël Riou)

### 19.22 The nerve of a category

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Nerve` (274 lines; 9 definitions/instances, 24 results; Joël Riou) · *cites* [goerss-jardine-2009]

### 19.23 The Coherent Isomorphism

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.CoherentIso` (200 lines; 18 definitions/instances, 10 results; Johns Hopkins Category Theory Seminar, Arnoud van der Leer)

### 19.24 The Nerve of a Codiscrete Category

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NerveCodiscrete` (46 lines; 2 definitions/instances, 0 results; Arnoud van der Leer)

### 19.25 The nondegenerate simplices in the nerve of a partially ordered type

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NerveNondegenerate` (108 lines; 0 definitions/instances, 5 results; Joël Riou)

### 19.26 Any simplicial set is the colimit of its monogenous subcomplexes

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplicesColimit` (107 lines; 4 definitions/instances, 2 results; Joël Riou)

### 19.27 The standard simplex

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.StdSimplex` (976 lines; 41 definitions/instances, 95 results; Johan Commelin, Kim Morrison, Adam Topaz, Joël Riou)

### 19.28 Nonempty simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Nonempty` (73 lines; 7 definitions/instances, 3 results; Joël Riou)

### 19.29 The boundary of the standard simplex

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Boundary` (215 lines; 7 definitions/instances, 16 results; Johan Commelin, Kim Morrison, Adam Topaz)

### 19.30 Simplices in `Δ[1]`

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.StdSimplexOne` (95 lines; 1 definitions/instances, 12 results; Joël Riou)

### 19.31 Horns

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Horn` (342 lines; 10 definitions/instances, 18 results; Johan Commelin, Kim Morrison, Adam Topaz, Joël Riou)

### 19.32 Paths in simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Path` (392 lines; 17 definitions/instances, 34 results; Mario Carneiro, Emily Riehl, Joël Riou)

### 19.33 Connected components of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.PiZero` (183 lines; 14 definitions/instances, 11 results; Joël Riou)

### 19.34 Strict Segal simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.StrictSegal` (538 lines; 18 definitions/instances, 38 results; Mario Carneiro, Emily Riehl, Joël Riou, Johan Commelin, Nick Ward)

### 19.35 Coskeletal simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Coskeletal` (276 lines; 10 definitions/instances, 5 results; Mario Carneiro, Emily Riehl, Joël Riou)

### 19.36 The subdivision functors

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Subdivision` (78 lines; 8 definitions/instances, 0 results; Joël Riou) · *cites* [jardine-2004]

- 19.36.1 TODO (@joelriou)

### 19.37 Horns as colimits

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.HornColimits` (429 lines; 20 definitions/instances, 28 results; Joël Riou, Nick Ward)

### 19.38 The monoidal category structure on simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Monoidal` (362 lines; 15 definitions/instances, 46 results; Joël Riou, Jack McKoen)

### 19.39 Relative morphisms of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.RelativeMorphism` (197 lines; 13 definitions/instances, 8 results; Joël Riou)

### 19.40 Binary product of standard simplices

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.ProdStdSimplex` (280 lines; 5 definitions/instances, 21 results; Joël Riou)

### 19.41 A binary product of finite simplicial sets is finite

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.FiniteProd` (99 lines; 4 definitions/instances, 5 results; Joël Riou)

### 19.42 Nonsingular simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Nonsingular` (185 lines; 8 definitions/instances, 13 results; Joël Riou, Robin Carlier, Christian Merten) · *cites* [fjellbo-rognes-2022], [jardine-2004]

### 19.43 Binary products `Δ[n] ⊗ Δ[1]`

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.ProdStdSimplexOne` (333 lines; 5 definitions/instances, 16 results; Joël Riou)

### 19.44 Helper structure in order to construct pairings

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.PairingCore` (268 lines; 17 definitions/instances, 13 results; Joël Riou)

### 19.45 Nonsingular simplicial sets, as colimits of standard simplices

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NonsingularColimit` (80 lines; 5 definitions/instances, 0 results; Joël Riou)

### 19.46 Rank functions for pairings

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Rank` (181 lines; 7 definitions/instances, 6 results; Joël Riou) · *cites* [moss-2020]

### 19.47 Existence of a rank function to natural numbers

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.RankNat` (123 lines; 6 definitions/instances, 7 results; Joël Riou)

### 19.48 Simplicial homotopies

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homotopy` (153 lines; 3 definitions/instances, 2 results; Joël Riou)

### 19.49 Pushout-products of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.PushoutProduct` (61 lines; 2 definitions/instances, 0 results; Jack McKoen)

### 19.50 A pairing for the pushout-product of a horn inclusion and a boundary inclusion

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.UnionProd` (695 lines; 18 definitions/instances, 37 results; Joël Riou) · *cites* [moss-2020]

### 19.51 The homotopy category of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.HomotopyCat` (664 lines; 51 definitions/instances, 33 results; Mario Carneiro, Emily Riehl, Joël Riou)

### 19.52 The homotopy category functor is monoidal

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.HoFunctorMonoidal` (422 lines; 20 definitions/instances, 31 results; Joël Riou)

### 19.53 The fundamental groupoid of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.FundamentalGroupoid.Basic` (387 lines; 21 definitions/instances, 24 results; Joël Riou)

### 19.54 Monomorphisms of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Monomorphisms` (51 lines; 3 definitions/instances, 0 results; Joël Riou)

### 19.55 Homotopic maps induce isomorphic functors on the fundamental groupoid

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.FundamentalGroupoid.Homotopy` (163 lines; 6 definitions/instances, 6 results; Joël Riou)

### 19.56 The adjunction between the nerve and the homotopy category functor

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.NerveAdjunction` (483 lines; 28 definitions/instances, 20 results; Mario Carneiro, Emily Riehl, Joël Riou)

### 19.57 Properties of the geometric realization

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.TopAdj` (241 lines; 8 definitions/instances, 20 results; Joël Riou)

### 19.58 Simplicial homology

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Basic` (151 lines; 11 definitions/instances, 6 results; Joël Riou, Andrew Yang)

### 19.59 Extension of scalars

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.MapHomologicalComplex` (75 lines; 1 definitions/instances, 1 results; Joël Riou)

### 19.60 Homology of simplicial sets in degree 0

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.HomologyZero` (136 lines; 6 definitions/instances, 7 results; Joël Riou)

### 19.61 The skeleton of a simplicial set

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Skeleton` (464 lines; 15 definitions/instances, 27 results; Joël Riou)

### 19.62 Relative simplicial homology

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Relative` (389 lines; 43 definitions/instances, 13 results; Joël Riou, Andrew Yang)

### 19.63 Computing homology using nondegenerate simplices

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Nondegenerate` (263 lines; 14 definitions/instances, 19 results; Joël Riou)

### 19.64 Cofibrations and fibrations in the category of simplicial sets

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.CategoryWithFibrations` (176 lines; 10 definitions/instances, 13 results; Joël Riou)

### 19.65 The relative cell complex attached to a rank function for a pairing

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.RelativeCellComplex` (625 lines; 23 definitions/instances, 36 results; Joël Riou) · *cites* [moss-2020]

### 19.66 Kan complexes

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex` (122 lines; 3 definitions/instances, 4 results; Johan Commelin, Joël Riou)

### 19.67 Pointed simplices

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex.MulStruct` (567 lines; 28 definitions/instances, 11 results; Joël Riou)

### 19.68 Homotopy invariance of simplicial homology

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Homology.HomotopyInvariance` (106 lines; 2 definitions/instances, 2 results; Fabian Odermatt, Joël Riou)

### 19.69 The fundamental groupoid of a Kan complex

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex.FundamentalGroupoid` (182 lines; 9 definitions/instances, 9 results; Joël Riou)

### 19.70 Finite simplicial sets are presentable

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.Presentable` (68 lines; 2 definitions/instances, 1 results; Joël Riou)

### 19.71 Anodyne extensions

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Basic` (184 lines; 7 definitions/instances, 10 results; Joël Riou) · *cites* [gabriel-zisman-1967], [moss-2020]

### 19.72 Inner anodyne extensions

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Inner.Basic` (163 lines; 6 definitions/instances, 12 results; Jack McKoen, Joël Riou)

### 19.73 Anodyne extensions and pushout-products, fibrations and pullbacks

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.PushoutProduct` (162 lines; 4 definitions/instances, 9 results; Joël Riou, Jack McKoen)

### 19.74 Inner anodyne extensions and pushout-products, inner fibrations and pullbacks

*Source:* `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Inner.PushoutProduct` (160 lines; 4 definitions/instances, 8 results; Jack McKoen, Joël Riou) · *cites* [mckoen2026]

- 19.74.1 Note

## 20. Singular Homology

### 20.1 Singular homology

*Source:* `Mathlib.AlgebraicTopology.SingularHomology.Basic` (145 lines; 7 definitions/instances, 4 results; Andrew Yang)

### 20.2 Singular homology in degree 0

*Source:* `Mathlib.AlgebraicTopology.SingularHomology.HomologyZero` (59 lines; 3 definitions/instances, 1 results; Joël Riou)

### 20.3 Homotopy invariance of singular homology

*Source:* `Mathlib.AlgebraicTopology.SingularHomology.HomotopyInvariance` (67 lines; 1 definitions/instances, 1 results; Joël Riou, Fabian Odermatt)


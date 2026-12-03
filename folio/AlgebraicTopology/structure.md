# AlgebraicTopology — volume structure

> Mathlib library `Mathlib.AlgebraicTopology` at revision `22d79a1`. 167 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **GJ**: P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents
- **TA**: Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Algebraic topology

## 1. The fundamental groupoid

*Source:* Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016), chap. 2–3 · 6 modules

- `Mathlib.AlgebraicTopology.FundamentalGroupoid.Basic` — Fundamental groupoid of a space
- `Mathlib.AlgebraicTopology.FundamentalGroupoid.FundamentalGroup` — Fundamental group of a space
- `Mathlib.AlgebraicTopology.FundamentalGroupoid.InducedMaps` — Homotopic maps induce naturally isomorphic functors
- `Mathlib.AlgebraicTopology.FundamentalGroupoid.PUnit` — Fundamental groupoid of punit
- `Mathlib.AlgebraicTopology.FundamentalGroupoid.Product` — Fundamental groupoid preserves products
- `Mathlib.AlgebraicTopology.FundamentalGroupoid.SimplyConnected` — Simply connected spaces

## 2. Simplicial objects

*Source:* P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. I · 111 modules

- `Mathlib.AlgebraicTopology.CechNerve` — The Čech Nerve
- `Mathlib.AlgebraicTopology.ExtraDegeneracy` — Augmented simplicial objects with an extra degeneracy
- `Mathlib.AlgebraicTopology.Quasicategory.Basic` — Quasicategories
- `Mathlib.AlgebraicTopology.Quasicategory.CompStruct` — Composition of edges in quasicategories
- `Mathlib.AlgebraicTopology.Quasicategory.InnerFibration` — Inner fibrations
- `Mathlib.AlgebraicTopology.Quasicategory.Nerve` — The nerve of a category is a quasicategory
- `Mathlib.AlgebraicTopology.Quasicategory.StrictBicategory` — The strict bicategory of quasicategories
- `Mathlib.AlgebraicTopology.Quasicategory.StrictSegal` — Strict Segal simplicial sets are quasicategories
- `Mathlib.AlgebraicTopology.Quasicategory.TwoTruncated` — 2-truncated quasicategories and homotopy relations
- `Mathlib.AlgebraicTopology.Quasicategory.TwoTruncatedQuasicategory` — The truncation of a quasicategory
- `Mathlib.AlgebraicTopology.SimplexCategory.Augmented.Basic` — The Augmented simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.Augmented.Monoidal` — Monoidal structure on the augmented simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.Basic` — Basic properties of the simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.Defs` — The simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.DeltaZeroIter` — Iterations of `δ 0` and `σ 0`
- `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.Basic` — Presentation of the simplex category by generators and relations.
- `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.EpiMono` — Epi-mono factorization in the simplex category presented by generators and relations
- `Mathlib.AlgebraicTopology.SimplexCategory.GeneratorsRelations.NormalForms` — Normal forms for morphisms in `SimplexCategoryGenRel`.
- `Mathlib.AlgebraicTopology.SimplexCategory.MorphismProperty` — Properties of morphisms in the simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.Rev` — The covariant involution of the simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.SemiSimplexCategory` — The semi-simplex category
- `Mathlib.AlgebraicTopology.SimplexCategory.ToMkOne` — Morphisms to `⦋1⦌`
- `Mathlib.AlgebraicTopology.SimplexCategory.Truncated` — Properties of the truncated simplex category
- `Mathlib.AlgebraicTopology.SimplicialCategory.Basic` — Simplicial categories
- `Mathlib.AlgebraicTopology.SimplicialCategory.SimplicialObject` — The category of simplicial objects is simplicial
- `Mathlib.AlgebraicTopology.SimplicialComplex.Basic` — Abstract Simplicial complexes
- `Mathlib.AlgebraicTopology.SimplicialNerve` — The simplicial nerve of a simplicial category
- `Mathlib.AlgebraicTopology.SimplicialObject.Basic` — Simplicial objects in a category.
- `Mathlib.AlgebraicTopology.SimplicialObject.ChainHomotopy` — Simplicial homotopies induce chain homotopies
- `Mathlib.AlgebraicTopology.SimplicialObject.Coskeletal` — Coskeletal simplicial objects
- `Mathlib.AlgebraicTopology.SimplicialObject.DeltaZeroIter` — Iterations of `δ 0` and `σ 0`
- `Mathlib.AlgebraicTopology.SimplicialObject.Homotopy` — Simplicial homotopies of simplicial objects
- `Mathlib.AlgebraicTopology.SimplicialObject.II` — A construction by Gabriel and Zisman
- `Mathlib.AlgebraicTopology.SimplicialObject.Op` — The covariant involution of the category of simplicial objects
- `Mathlib.AlgebraicTopology.SimplicialObject.Split` — Split simplicial objects
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Basic` — Anodyne extensions
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Inner.Basic` — Inner anodyne extensions
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Inner.PushoutProduct` — Inner anodyne extensions and pushout-products, inner fibrations and pullbacks
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.IsUniquelyCodimOneFace` — Simplices that are uniquely codimensional one faces
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Op` — The opposite of a pairing
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Pairing` — Pairings
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.PairingCore` — Helper structure in order to construct pairings
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.PushoutProduct` — Anodyne extensions and pushout-products, fibrations and pullbacks
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.Rank` — Rank functions for pairings
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.RankNat` — Existence of a rank function to natural numbers
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.RelativeCellComplex` — The relative cell complex attached to a rank function for a pairing
- `Mathlib.AlgebraicTopology.SimplicialSet.AnodyneExtensions.UnionProd` — A pairing for the pushout-product of a horn inclusion and a boundary inclusion
- `Mathlib.AlgebraicTopology.SimplicialSet.Basic` — Simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Boundary` — The boundary of the standard simplex
- `Mathlib.AlgebraicTopology.SimplicialSet.CategoryWithFibrations` — Cofibrations and fibrations in the category of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.CoherentIso` — The Coherent Isomorphism
- `Mathlib.AlgebraicTopology.SimplicialSet.CompStruct` — Edges, "triangles" and isos in simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.CompStructTruncated` — Edges and "triangles" in truncated simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Coskeletal` — Coskeletal simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Degenerate` — Degenerate simplices
- `Mathlib.AlgebraicTopology.SimplicialSet.Dimension` — Dimension of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.Finite` — Finite simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.FiniteColimits` — Finite colimits of finite simplicial sets are finite
- `Mathlib.AlgebraicTopology.SimplicialSet.FiniteProd` — A binary product of finite simplicial sets is finite
- `Mathlib.AlgebraicTopology.SimplicialSet.FundamentalGroupoid.Basic` — The fundamental groupoid of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.FundamentalGroupoid.Homotopy` — Homotopic maps induce isomorphic functors on the fundamental groupoid
- `Mathlib.AlgebraicTopology.SimplicialSet.HoFunctorMonoidal` — The homotopy category functor is monoidal
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Basic` — Simplicial homology
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.HomologyZero` — Homology of simplicial sets in degree 0
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.HomotopyInvariance` — Homotopy invariance of simplicial homology
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.MapHomologicalComplex` — Extension of scalars
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Nondegenerate` — Computing homology using nondegenerate simplices
- `Mathlib.AlgebraicTopology.SimplicialSet.Homology.Relative` — Relative simplicial homology
- `Mathlib.AlgebraicTopology.SimplicialSet.Homotopy` — Simplicial homotopies
- `Mathlib.AlgebraicTopology.SimplicialSet.HomotopyCat` — The homotopy category of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.Horn` — Horns
- `Mathlib.AlgebraicTopology.SimplicialSet.HornColimits` — Horns as colimits
- `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex` — Kan complexes
- `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex.FundamentalGroupoid` — The fundamental groupoid of a Kan complex
- `Mathlib.AlgebraicTopology.SimplicialSet.KanComplex.MulStruct` — Pointed simplices
- `Mathlib.AlgebraicTopology.SimplicialSet.Monoidal` — The monoidal category structure on simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Monomorphisms` — Monomorphisms of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Nerve` — The nerve of a category
- `Mathlib.AlgebraicTopology.SimplicialSet.NerveAdjunction` — The adjunction between the nerve and the homotopy category functor
- `Mathlib.AlgebraicTopology.SimplicialSet.NerveCodiscrete` — The Nerve of a Codiscrete Category
- `Mathlib.AlgebraicTopology.SimplicialSet.NerveNondegenerate` — The nondegenerate simplices in the nerve of a partially ordered type
- `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplices` — The partially ordered type of non degenerate simplices of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplicesColimit` — Any simplicial set is the colimit of its monogenous subcomplexes
- `Mathlib.AlgebraicTopology.SimplicialSet.NonDegenerateSimplicesSubcomplex` — The type of nondegenerate simplices not in a subcomplex
- `Mathlib.AlgebraicTopology.SimplicialSet.Nonempty` — Nonempty simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Nonsingular` — Nonsingular simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.NonsingularColimit` — Nonsingular simplicial sets, as colimits of standard simplices
- `Mathlib.AlgebraicTopology.SimplicialSet.Op` — The covariant involution of the category of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Path` — Paths in simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.PiZero` — Connected components of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Presentable` — Finite simplicial sets are presentable
- `Mathlib.AlgebraicTopology.SimplicialSet.ProdStdSimplex` — Binary product of standard simplices
- `Mathlib.AlgebraicTopology.SimplicialSet.ProdStdSimplexOne` — Binary products `Δ[n] ⊗ Δ[1]`
- `Mathlib.AlgebraicTopology.SimplicialSet.PushoutProduct` — Pushout-products of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.RegularEpi` — The category of simplicial sets is a regular epi category
- `Mathlib.AlgebraicTopology.SimplicialSet.RelativeMorphism` — Relative morphisms of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.SSetPair` — Pairs of simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Simplices` — The preordered type of simplices of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.Skeleton` — The skeleton of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.Splitting` — The splitting of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.StdSimplex` — The standard simplex
- `Mathlib.AlgebraicTopology.SimplicialSet.StdSimplexOne` — Simplices in `Δ[1]`
- `Mathlib.AlgebraicTopology.SimplicialSet.StrictSegal` — Strict Segal simplicial sets
- `Mathlib.AlgebraicTopology.SimplicialSet.Subcomplex` — Subcomplexes of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexColimits` — Colimits involving subcomplexes of a simplicial set
- `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexEvaluation` — The evaluation functor on subcomplexes
- `Mathlib.AlgebraicTopology.SimplicialSet.SubcomplexOp` — The opposite of a subcomplex
- `Mathlib.AlgebraicTopology.SimplicialSet.Subdivision` — The subdivision functors
- `Mathlib.AlgebraicTopology.SimplicialSet.TopAdj` — Properties of the geometric realization
- `Mathlib.AlgebraicTopology.SingularSet` — The singular simplicial set of a topological space and geometric realization of a simplicial set
- `Mathlib.AlgebraicTopology.TopologicalSimplex` — Topological simplices

## 3. Chain complexes from simplicial objects

*Source:* P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. III · 25 modules

- `Mathlib.AlgebraicTopology.AlternatingFaceMapComplex` — The alternating face map complex of a simplicial object in a preadditive category
- `Mathlib.AlgebraicTopology.DoldKan.Compatibility` — Tools for compatibilities between Dold-Kan equivalences
- `Mathlib.AlgebraicTopology.DoldKan.Decomposition` — Decomposition of the Q endomorphisms
- `Mathlib.AlgebraicTopology.DoldKan.Degeneracies` — Behaviour of `P_infty` with respect to degeneracies
- `Mathlib.AlgebraicTopology.DoldKan.Equivalence` — The Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.EquivalenceAdditive` — The Dold-Kan equivalence for additive categories.
- `Mathlib.AlgebraicTopology.DoldKan.EquivalencePseudoabelian` — The Dold-Kan correspondence for pseudoabelian categories
- `Mathlib.AlgebraicTopology.DoldKan.Faces` — Study of face maps for the Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.FunctorGamma` — Construction of the inverse functor of the Dold-Kan equivalence
- `Mathlib.AlgebraicTopology.DoldKan.FunctorN` — Construction of functors N for the Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.GammaCompN` — The counit isomorphism of the Dold-Kan equivalence
- `Mathlib.AlgebraicTopology.DoldKan.Homotopies` — Construction of homotopies for the Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.HomotopyEquivalence` — The normalized Moore complex and the alternating face map complex are homotopy equivalent
- `Mathlib.AlgebraicTopology.DoldKan.NCompGamma` — The unit isomorphism of the Dold-Kan equivalence
- `Mathlib.AlgebraicTopology.DoldKan.NReflectsIso` — N₁ and N₂ reflect isomorphisms
- `Mathlib.AlgebraicTopology.DoldKan.Normalized` — Comparison with the normalized Moore complex functor
- `Mathlib.AlgebraicTopology.DoldKan.Notations` — Notations for the Dold-Kan equivalence
- `Mathlib.AlgebraicTopology.DoldKan.PInfty` — Construction of the projection `PInfty` for the Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.Projections` — Construction of projections for the Dold-Kan correspondence
- `Mathlib.AlgebraicTopology.DoldKan.SplitSimplicialObject` — Split simplicial objects in preadditive categories
- `Mathlib.AlgebraicTopology.EilenbergSteenrod` — Eilenberg-Steenrod homology theories
- `Mathlib.AlgebraicTopology.MooreComplex` — Moore complex
- `Mathlib.AlgebraicTopology.SingularHomology.Basic` — Singular homology
- `Mathlib.AlgebraicTopology.SingularHomology.HomologyZero` — Singular homology in degree 0
- `Mathlib.AlgebraicTopology.SingularHomology.HomotopyInvariance` — Homotopy invariance of singular homology

## 4. Model categories

*Source:* P. Goerss, J. Jardine, *Simplicial Homotopy Theory* (Birkhäuser 1999), table of contents, chap. II · 25 modules

- `Mathlib.AlgebraicTopology.ModelCategory.Basic` — Model categories
- `Mathlib.AlgebraicTopology.ModelCategory.Bifibrant` — Bifibrant objects
- `Mathlib.AlgebraicTopology.ModelCategory.BifibrantObjectHomotopy` — The homotopy category of bifibrant objects
- `Mathlib.AlgebraicTopology.ModelCategory.BrownLemma` — The factorization lemma by K. S. Brown
- `Mathlib.AlgebraicTopology.ModelCategory.CategoryWithCofibrations` — Categories with classes of fibrations, cofibrations, weak equivalences
- `Mathlib.AlgebraicTopology.ModelCategory.CofibrantObjectHomotopy` — The homotopy category of cofibrant objects
- `Mathlib.AlgebraicTopology.ModelCategory.Cylinder` — Cylinders
- `Mathlib.AlgebraicTopology.ModelCategory.DerivabilityStructureCofibrant` — The left derivability structure attached to a model category
- `Mathlib.AlgebraicTopology.ModelCategory.DerivabilityStructureFibrant` — The right derivability structure attached to a model category
- `Mathlib.AlgebraicTopology.ModelCategory.FibrantObjectHomotopy` — The homotopy category of fibrant objects
- `Mathlib.AlgebraicTopology.ModelCategory.FundamentalLemma` — The fundamental lemma of homotopical algebra
- `Mathlib.AlgebraicTopology.ModelCategory.Homotopy` — Homotopies in model categories
- `Mathlib.AlgebraicTopology.ModelCategory.Instances` — Consequences of model category axioms
- `Mathlib.AlgebraicTopology.ModelCategory.IsCofibrant` — Fibrant and cofibrant objects in a model category
- `Mathlib.AlgebraicTopology.ModelCategory.JoyalTrick` — A trick by Joyal
- `Mathlib.AlgebraicTopology.ModelCategory.LeftHomotopy` — Left homotopies in model categories
- `Mathlib.AlgebraicTopology.ModelCategory.Opposite` — The opposite of a model category structure
- `Mathlib.AlgebraicTopology.ModelCategory.Over` — The model category structure on Over categories
- `Mathlib.AlgebraicTopology.ModelCategory.PathObject` — Path objects
- `Mathlib.AlgebraicTopology.ModelCategory.RightHomotopy` — Right homotopies in model categories
- `Mathlib.AlgebraicTopology.ModelCategory.Transport` — Transport a model category via an equivalence
- `Mathlib.AlgebraicTopology.Reedy.Basic` — Reedy categories
- `Mathlib.AlgebraicTopology.Reedy.SimplexCategory` — The Reedy structure on the simplex category
- `Mathlib.AlgebraicTopology.RelativeCellComplex.AttachCells` — Attaching cells
- `Mathlib.AlgebraicTopology.RelativeCellComplex.Basic` — Relative cell complexes

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


The modules of this chapter, in import order; the section [How the modules fit together](#sec:02-functors-and-natural-transformations-guide) explains what they are for and how they depend on one another. Each links to its page in the Lean documentation of Mathlib.

| Module | Subject | Lean |
|---|---|---|
| `Mathlib.CategoryTheory.Action` | Actions as functors and as categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action.html) |
| `Mathlib.CategoryTheory.Action.Basic` | `Action V G`, the category of actions of a monoid `G` inside some category `V`. | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action/Basic.html) |
| `Mathlib.CategoryTheory.Action.Concrete` | Constructors for `Action V G` for some concrete categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action/Concrete.html) |
| `Mathlib.CategoryTheory.Action.Continuous` | Topological subcategories of `Action V G` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action/Continuous.html) |
| `Mathlib.CategoryTheory.Action.Limits` | Categorical properties of `Action V G` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action/Limits.html) |
| `Mathlib.CategoryTheory.Action.Monoidal` | Induced monoidal structure on `Action V G` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Action/Monoidal.html) |
| `Mathlib.CategoryTheory.CatCommSq` | 2-commutative squares of functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/CatCommSq.html) |
| `Mathlib.CategoryTheory.Center.Basic` | The center of a category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Center/Basic.html) |
| `Mathlib.CategoryTheory.Center.Linear` | Center of a linear category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Center/Linear.html) |
| `Mathlib.CategoryTheory.Center.Localization` | Localization of the center of a category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Center/Localization.html) |
| `Mathlib.CategoryTheory.Center.NegOnePow` | Powers of `-1` in the center of a preadditive category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Center/NegOnePow.html) |
| `Mathlib.CategoryTheory.Center.Preadditive` | The center of an additive category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Center/Preadditive.html) |
| `Mathlib.CategoryTheory.CofilteredSystem` | Cofiltered systems | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/CofilteredSystem.html) |
| `Mathlib.CategoryTheory.CommSq` | Commutative squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/CommSq.html) |
| `Mathlib.CategoryTheory.Comma.Arrow` | The category of arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Arrow.html) |
| `Mathlib.CategoryTheory.Comma.Basic` | Comma categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Basic.html) |
| `Mathlib.CategoryTheory.Comma.CardinalArrow` | Cardinal of Arrow | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/CardinalArrow.html) |
| `Mathlib.CategoryTheory.Comma.CatCommSq` | 2-commutative squares of categories of arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/CatCommSq.html) |
| `Mathlib.CategoryTheory.Comma.Final` | Finality of Projections in Comma Categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Final.html) |
| `Mathlib.CategoryTheory.Comma.LocallySmall` | Comma categories are locally small | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/LocallySmall.html) |
| `Mathlib.CategoryTheory.Comma.Over.Basic` | Over and under categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Over/Basic.html) |
| `Mathlib.CategoryTheory.Comma.Over.OverClass` | Typeclasses for `S`-objects and `S`-morphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Over/OverClass.html) |
| `Mathlib.CategoryTheory.Comma.Over.Pullback` | Adjunctions related to the over category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Over/Pullback.html) |
| `Mathlib.CategoryTheory.Comma.Over.StrictInitial` | `Over X` when `C` has strict initial objects | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Over/StrictInitial.html) |
| `Mathlib.CategoryTheory.Comma.Presheaf.Basic` | Computation of `Over A` for a presheaf `A` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Presheaf/Basic.html) |
| `Mathlib.CategoryTheory.Comma.Presheaf.Colimit` | Relative Yoneda preserves certain colimits | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/Presheaf/Colimit.html) |
| `Mathlib.CategoryTheory.Comma.StructuredArrow.Basic` | The category of "structured arrows" | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/StructuredArrow/Basic.html) |
| `Mathlib.CategoryTheory.Comma.StructuredArrow.CommaMap` | Structured arrow categories on `Comma.map` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/StructuredArrow/CommaMap.html) |
| `Mathlib.CategoryTheory.Comma.StructuredArrow.Final` | Finality on Costructured Arrow categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/StructuredArrow/Final.html) |
| `Mathlib.CategoryTheory.Comma.StructuredArrow.Functor` | Structured Arrow Categories as strict functor to Cat | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/StructuredArrow/Functor.html) |
| `Mathlib.CategoryTheory.Comma.StructuredArrow.Small` | Small sets in the category of structured arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Comma/StructuredArrow/Small.html) |
| `Mathlib.CategoryTheory.ComposableArrows.Basic` | Composable arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ComposableArrows/Basic.html) |
| `Mathlib.CategoryTheory.ComposableArrows.Four` | API for compositions of four arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ComposableArrows/Four.html) |
| `Mathlib.CategoryTheory.ComposableArrows.One` | Functors to `ComposableArrows C 1` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ComposableArrows/One.html) |
| `Mathlib.CategoryTheory.ComposableArrows.Three` | API for compositions of three arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ComposableArrows/Three.html) |
| `Mathlib.CategoryTheory.ComposableArrows.Two` | API for compositions of two arrows | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ComposableArrows/Two.html) |
| `Mathlib.CategoryTheory.ConnectedComponents` | Connected components of a category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/ConnectedComponents.html) |
| `Mathlib.CategoryTheory.Dialectica.Basic` | Dialectica category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Dialectica/Basic.html) |
| `Mathlib.CategoryTheory.Dialectica.Monoidal` | The Dialectica category is symmetric monoidal | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Dialectica/Monoidal.html) |
| `Mathlib.CategoryTheory.DifferentialObject` | Differential objects in a category. | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/DifferentialObject.html) |
| `Mathlib.CategoryTheory.DinatTrans` | Dinatural transformations | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/DinatTrans.html) |
| `Mathlib.CategoryTheory.Elements` | The category of elements | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Elements.html) |
| `Mathlib.CategoryTheory.Endofunctor.Algebra` | Algebras of endofunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Endofunctor/Algebra.html) |
| `Mathlib.CategoryTheory.Equivalence` | Equivalence of categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Equivalence.html) |
| `Mathlib.CategoryTheory.Equivalence.Symmetry` | Functoriality of the symmetry of equivalences | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Equivalence/Symmetry.html) |
| `Mathlib.CategoryTheory.EssentialImage` | Essential image of a functor | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/EssentialImage.html) |
| `Mathlib.CategoryTheory.Functor.Basic` | Functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Basic.html) |
| `Mathlib.CategoryTheory.Functor.Category` | The category of functors and natural transformations between two fixed categories. | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Category.html) |
| `Mathlib.CategoryTheory.Functor.Const` | The constant functor | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Const.html) |
| `Mathlib.CategoryTheory.Functor.Currying` | Curry and uncurry, as functors. | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Currying.html) |
| `Mathlib.CategoryTheory.Functor.CurryingFour` | Currying of functors in four variables | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/CurryingFour.html) |
| `Mathlib.CategoryTheory.Functor.CurryingThree` | Currying of functors in three variables | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/CurryingThree.html) |
| `Mathlib.CategoryTheory.Functor.Derived.Adjunction` | Derived adjunction | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/Adjunction.html) |
| `Mathlib.CategoryTheory.Functor.Derived.LeftDerived` | Left derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/LeftDerived.html) |
| `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTriangulated` | Left derived functors are triangulated | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/LeftDerivedTriangulated.html) |
| `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTwo` | Left derived bifunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/LeftDerivedTwo.html) |
| `Mathlib.CategoryTheory.Functor.Derived.PointwiseLeftDerived` | Pointwise left derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/PointwiseLeftDerived.html) |
| `Mathlib.CategoryTheory.Functor.Derived.PointwiseRightDerived` | Pointwise right derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/PointwiseRightDerived.html) |
| `Mathlib.CategoryTheory.Functor.Derived.RightDerived` | Right derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/RightDerived.html) |
| `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCommShift` | The right derived functor commutes with the shift | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/RightDerivedCommShift.html) |
| `Mathlib.CategoryTheory.Functor.Derived.RightDerivedComposition` | Comparison morphism for the composition of right derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/RightDerivedComposition.html) |
| `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCompositionCommShift` | Compatibility with shifts of the comparison morphism for the composition of right derived functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/RightDerivedCompositionCommShift.html) |
| `Mathlib.CategoryTheory.Functor.Derived.RightDerivedTriangulated` | Right derived functors are triangulated | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Derived/RightDerivedTriangulated.html) |
| `Mathlib.CategoryTheory.Functor.EpiMono` | Preservation and reflection of monomorphisms and epimorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/EpiMono.html) |
| `Mathlib.CategoryTheory.Functor.Flat` | Representably flat functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Flat.html) |
| `Mathlib.CategoryTheory.Functor.FullyFaithful` | Full and faithful functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/FullyFaithful.html) |
| `Mathlib.CategoryTheory.Functor.FunctorHom` | Internal hom in functor categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/FunctorHom.html) |
| `Mathlib.CategoryTheory.Functor.Functorial` | Unbundled functors, as a typeclass decorating the object-level function. | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Functorial.html) |
| `Mathlib.CategoryTheory.Functor.Hom` | The hom functor | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Hom.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Adjunction` | The Kan extension functor | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Adjunction.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.AdjunctionPreserves` | Adjoint functors preserve Kan extensions | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/AdjunctionPreserves.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Basic` | Kan extensions | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Basic.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Dense` | Dense functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Dense.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.DenseAt` | Canonical colimits, or functors that are dense at an object | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/DenseAt.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtCoyoneda` | The co-Yoneda embedding is dense | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/DenseAtCoyoneda.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtYoneda` | The Yoneda embedding is dense | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/DenseAtYoneda.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.DenseIff` | Characterization of dense functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/DenseIff.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Pointwise` | Pointwise Kan extensions | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Pointwise.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Preserves` | Preservation of Kan extensions | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Preserves.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.RestrictedYoneda` | Pointwise left Kan extension along the Yoneda embedding | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/RestrictedYoneda.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.StrongGenerator` | The range of a dense functor is a strong generator | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/StrongGenerator.html) |
| `Mathlib.CategoryTheory.Functor.KanExtension.Yoneda` | `F.op.lan` is a pointwise left Kan extension | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/KanExtension/Yoneda.html) |
| `Mathlib.CategoryTheory.Functor.OfSequence` | Functors from the category of the ordered set `ℕ` | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/OfSequence.html) |
| `Mathlib.CategoryTheory.Functor.Quadrifunctor` | Quadrifunctors obtained by composition of multifunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Quadrifunctor.html) |
| `Mathlib.CategoryTheory.Functor.ReflectsIso.Balanced` | Balanced categories and functors reflecting isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/ReflectsIso/Balanced.html) |
| `Mathlib.CategoryTheory.Functor.ReflectsIso.Basic` | Functors which reflect isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/ReflectsIso/Basic.html) |
| `Mathlib.CategoryTheory.Functor.ReflectsIso.Exact` | Exactness properties of functors which jointly reflect isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/ReflectsIso/Exact.html) |
| `Mathlib.CategoryTheory.Functor.ReflectsIso.Jointly` | Families of functors which jointly reflect isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/ReflectsIso/Jointly.html) |
| `Mathlib.CategoryTheory.Functor.ReflectsIso.Limits` | Exactness of families of functors which jointly reflect isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/ReflectsIso/Limits.html) |
| `Mathlib.CategoryTheory.Functor.RegularEpi` | The category of type-valued sheaves is a regular epi category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/RegularEpi.html) |
| `Mathlib.CategoryTheory.Functor.Trifunctor` | Trifunctors obtained by composition of bifunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/Trifunctor.html) |
| `Mathlib.CategoryTheory.Functor.TwoSquare` | 2-squares of functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/TwoSquare.html) |
| `Mathlib.CategoryTheory.Functor.TypeValuedFlat` | Type-valued flat functors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Functor/TypeValuedFlat.html) |
| `Mathlib.CategoryTheory.Grothendieck` | The Grothendieck construction | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Grothendieck.html) |
| `Mathlib.CategoryTheory.GuitartExact.Basic` | Guitart exact squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/Basic.html) |
| `Mathlib.CategoryTheory.GuitartExact.HorizontalComposition` | Horizontal composition of Guitart exact squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/HorizontalComposition.html) |
| `Mathlib.CategoryTheory.GuitartExact.KanExtension` | Guitart exact squares and Kan extensions | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/KanExtension.html) |
| `Mathlib.CategoryTheory.GuitartExact.Opposite` | The opposite of a Guitart exact square | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/Opposite.html) |
| `Mathlib.CategoryTheory.GuitartExact.Over` | Guitart exact squares involving `Over` categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/Over.html) |
| `Mathlib.CategoryTheory.GuitartExact.Prod` | External products of Guitart exact squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/Prod.html) |
| `Mathlib.CategoryTheory.GuitartExact.Quotient` | Guitart exact squares and quotient categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/Quotient.html) |
| `Mathlib.CategoryTheory.GuitartExact.VerticalComposition` | Vertical composition of Guitart exact squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/GuitartExact/VerticalComposition.html) |
| `Mathlib.CategoryTheory.Inserter.Accessible` | Inserter categories are accessible | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Inserter/Accessible.html) |
| `Mathlib.CategoryTheory.Inserter.Basic` | Inserter categories | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Inserter/Basic.html) |
| `Mathlib.CategoryTheory.Inserter.Limits` | (Co)limits of inserters | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Inserter/Limits.html) |
| `Mathlib.CategoryTheory.IsConnected` | Connected category | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/IsConnected.html) |
| `Mathlib.CategoryTheory.LocallyDirected` | Locally directed gluing | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/LocallyDirected.html) |
| `Mathlib.CategoryTheory.NatIso` | Natural isomorphisms | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/NatIso.html) |
| `Mathlib.CategoryTheory.NatTrans` | Natural transformations | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/NatTrans.html) |
| `Mathlib.CategoryTheory.Profunctor.Basic` | Profunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Profunctor/Basic.html) |
| `Mathlib.CategoryTheory.Profunctor.Bicategory` | The Profunctor Bicategory | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Profunctor/Bicategory.html) |
| `Mathlib.CategoryTheory.Profunctor.Comp` | Composition of Profunctors | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Profunctor/Comp.html) |
| `Mathlib.CategoryTheory.Square` | The category of commutative squares | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Square.html) |
| `Mathlib.CategoryTheory.Whiskering` | Whiskering | [docs](https://leanprover-community.github.io/mathlib4_docs/Mathlib/CategoryTheory/Whiskering.html) |

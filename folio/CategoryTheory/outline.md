# Category Theory — narrative outline

> Linearised from the import graph of `Mathlib/CategoryTheory` at revision `c3e54ab` by `lean-library-ingest`. 1142 modules, 26906 declarations (10923 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Isomorphisms

### 1.1 Isomorphisms

*Source:* `Mathlib.CategoryTheory.Iso` (532 lines; 17 definitions/instances, 63 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

## 2. Natural transformations

### 2.1 Natural transformations

*Source:* `Mathlib.CategoryTheory.NatTrans` (124 lines; 4 definitions/instances, 3 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

## 3. Conjugate morphisms by isomorphisms

### 3.1 Conjugate morphisms by isomorphisms

*Source:* `Mathlib.CategoryTheory.HomCongr` (105 lines; 4 definitions/instances, 6 results; Yury Kudryashov)

## 4. Use the `elementwise` attribute to create applied versions of lemmas.

### 4.1 Use the `elementwise` attribute to create applied versions of lemmas.

*Source:* `Mathlib.CategoryTheory.Elementwise` (33 lines; 0 definitions/instances, 0 results; Kim Morrison)

## 5. Cofiltered systems

### 5.1 Cofiltered systems

*Source:* `Mathlib.CategoryTheory.CofilteredSystem` (339 lines; 7 definitions/instances, 21 results; Kyle Miller, Adam Topaz, Rémi Bottinelli, Junyan Xu)

## 6. Natural isomorphisms

### 6.1 Natural isomorphisms

*Source:* `Mathlib.CategoryTheory.NatIso` (255 lines; 7 definitions/instances, 24 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

- 6.1.1 Implementation

## 7. Thin categories

### 7.1 Thin categories

*Source:* `Mathlib.CategoryTheory.Thin` (70 lines; 4 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

## 8. Induced categories and full subcategories

### 8.1 Induced categories and full subcategories

*Source:* `Mathlib.CategoryTheory.InducedCategory` (117 lines; 11 definitions/instances, 1 results; Kim Morrison, Reid Barton, Joël Riou)

## 9. Whiskering

### 9.1 Whiskering

*Source:* `Mathlib.CategoryTheory.Whiskering` (558 lines; 35 definitions/instances, 38 results; Kim Morrison)

## 10. Disjoint union of categories

### 10.1 Disjoint union of categories

*Source:* `Mathlib.CategoryTheory.Sigma.Basic` (253 lines; 21 definitions/instances, 13 results; Bhavik Mehta)

## 11. Essential image of a functor

### 11.1 Essential image of a functor

*Source:* `Mathlib.CategoryTheory.EssentialImage` (236 lines; 17 definitions/instances, 15 results; Bhavik Mehta)

## 12. 2-commutative squares of functors

### 12.1 2-commutative squares of functors

*Source:* `Mathlib.CategoryTheory.CatCommSq` (184 lines; 11 definitions/instances, 4 results; Joël Riou)

## 13. Opposite categories

### 13.1 Opposite categories

*Source:* `Mathlib.CategoryTheory.Opposites` (908 lines; 69 definitions/instances, 67 results; Stephen Morgan, Kim Morrison)

## 14. Dinatural transformations

### 14.1 Dinatural transformations

*Source:* `Mathlib.CategoryTheory.DinatTrans` (71 lines; 3 definitions/instances, 0 results; Andrea Laretto, Fernando Chu)

## 15. Morphisms from equations between objects.

### 15.1 Morphisms from equations between objects.

*Source:* `Mathlib.CategoryTheory.EqToHom` (398 lines; 4 definitions/instances, 50 results; Reid Barton, Kim Morrison)

## 16. Isomorphisms of categories

### 16.1 Isomorphisms of categories

*Source:* `Mathlib.CategoryTheory.IsoCat` (229 lines; 19 definitions/instances, 5 results; Fernando Chu)

## 17. The empty category

### 17.1 The empty category

*Source:* `Mathlib.CategoryTheory.PEmpty` (79 lines; 8 definitions/instances, 1 results; Kim Morrison, Bhavik Mehta)

## 18. Products

### 18.1 Cartesian products of categories

*Source:* `Mathlib.CategoryTheory.Products.Basic` (452 lines; 37 definitions/instances, 15 results; Stephen Morgan, Kim Morrison)

### 18.2 The associator equivalence for products of categories

*Source:* `Mathlib.CategoryTheory.Products.Associator` (96 lines; 8 definitions/instances, 0 results; Stephen Morgan, Kim Morrison)

### 18.3 Lemmas about functors out of product categories.

*Source:* `Mathlib.CategoryTheory.Products.Bifunctor` (57 lines; 0 definitions/instances, 5 results; Stephen Morgan, Kim Morrison)

### 18.4 The left/right unitor equivalences `1 × C ≌ C` and `C × 1 ≌ C`.

*Source:* `Mathlib.CategoryTheory.Products.Unitor` (78 lines; 8 definitions/instances, 0 results; Shanghe Chen)

## 19. The category `Discrete PUnit`

### 19.1 The category `Discrete PUnit`

*Source:* `Mathlib.CategoryTheory.PUnit` (96 lines; 4 definitions/instances, 2 results; Kim Morrison, Bhavik Mehta)

## 20. Sums

### 20.1 Binary disjoint unions of categories

*Source:* `Mathlib.CategoryTheory.Sums.Basic` (385 lines; 18 definitions/instances, 28 results; Kim Morrison, Robin Carlier)

### 20.2 Associator for binary disjoint union of categories.

*Source:* `Mathlib.CategoryTheory.Sums.Associator` (203 lines; 13 definitions/instances, 12 results; Kim Morrison, Robin Carlier)

### 20.3 Functors out of sums of categories.

*Source:* `Mathlib.CategoryTheory.Sums.Products` (205 lines; 9 definitions/instances, 7 results; Robin Carlier)

## 21. Fin Category

### 21.1 Finite categories

*Source:* `Mathlib.CategoryTheory.FinCategory.Basic` (74 lines; 8 definitions/instances, 0 results; Kim Morrison)

### 21.2 Finite categories are equivalent to categories in `Type 0`.

*Source:* `Mathlib.CategoryTheory.FinCategory.AsType` (85 lines; 10 definitions/instances, 0 results; Kim Morrison)

## 22. Commutative squares

### 22.1 Commutative squares

*Source:* `Mathlib.CategoryTheory.CommSq` (284 lines; 9 definitions/instances, 16 results; Kim Morrison, Joël Riou)

## 23. The category of commutative squares

### 23.1 The category of commutative squares

*Source:* `Mathlib.CategoryTheory.Square` (385 lines; 28 definitions/instances, 2 results; Joël Riou)

## 24. Wide subcategories

### 24.1 Wide subcategories

*Source:* `Mathlib.CategoryTheory.Widesubcategory` (152 lines; 11 definitions/instances, 5 results; Sina Hazratpour)

## 25. Composable Arrows

### 25.1 Composable arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Basic` (1098 lines; 52 definitions/instances, 100 results; Joël Riou)

### 25.2 API for compositions of four arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Four` (163 lines; 8 definitions/instances, 16 results; Joël Riou)

### 25.3 Functors to `ComposableArrows C 1`

*Source:* `Mathlib.CategoryTheory.ComposableArrows.One` (50 lines; 2 definitions/instances, 0 results; Joël Riou)

### 25.4 API for compositions of three arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Three` (123 lines; 6 definitions/instances, 9 results; Joël Riou)

### 25.5 API for compositions of two arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Two` (89 lines; 6 definitions/instances, 4 results; Joël Riou)

## 26. Facts about epimorphisms and monomorphisms.

### 26.1 Facts about epimorphisms and monomorphisms.

*Source:* `Mathlib.CategoryTheory.EpiMono` (292 lines; 22 definitions/instances, 15 results; Reid Barton, Kim Morrison)

## 27. Balanced categories

### 27.1 Balanced categories

*Source:* `Mathlib.CategoryTheory.Balanced` (60 lines; 2 definitions/instances, 2 results; Markus Himmel)

## 28. Retracts

### 28.1 Retracts

*Source:* `Mathlib.CategoryTheory.Retract` (208 lines; 18 definitions/instances, 4 results; Jack McKoen)

## 29. Connected category

### 29.1 Connected category

*Source:* `Mathlib.CategoryTheory.IsConnected` (508 lines; 23 definitions/instances, 47 results; Bhavik Mehta, Jakob von Raumer)

## 30. Connected components of a category

### 30.1 Connected components of a category

*Source:* `Mathlib.CategoryTheory.ConnectedComponents` (186 lines; 21 definitions/instances, 2 results; Bhavik Mehta)

## 31. Path Category

### 31.1 The category paths on a quiver.

*Source:* `Mathlib.CategoryTheory.PathCategory.Basic` (305 lines; 12 definitions/instances, 17 results; Kim Morrison, Robin Carlier)

- 31.1.1 When the quiver is itself a category

### 31.2 Properties of morphisms in a path category.

*Source:* `Mathlib.CategoryTheory.PathCategory.MorphismProperty` (188 lines; 5 definitions/instances, 16 results; Robin Carlier)

## 32. Endomorphisms

### 32.1 Endomorphisms

*Source:* `Mathlib.CategoryTheory.Endomorphism` (241 lines; 26 definitions/instances, 3 results; Yury Kudryashov, Kim Morrison, Simon Hudon)

## 33. Conjugate morphisms by isomorphisms

### 33.1 Conjugate morphisms by isomorphisms

*Source:* `Mathlib.CategoryTheory.Conj` (124 lines; 2 definitions/instances, 16 results; Yury Kudryashov)

## 34. The core of a category

### 34.1 The core of a category

*Source:* `Mathlib.CategoryTheory.Core` (269 lines; 20 definitions/instances, 14 results; Kim Morrison, Robin Carlier)

## 35. Universe inequalities and essential surjectivity of `uliftFunctor`.

### 35.1 Universe inequalities and essential surjectivity of `uliftFunctor`.

*Source:* `Mathlib.CategoryTheory.UnivLE` (54 lines; 5 definitions/instances, 2 results; Kim Morrison)

## 36. The Yoneda embedding

### 36.1 The Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Yoneda` (1322 lines; 96 definitions/instances, 76 results; Kim Morrison)

## 37. `IsRepresentedBy` predicate

### 37.1 `IsRepresentedBy` predicate

*Source:* `Mathlib.CategoryTheory.RepresentedBy` (131 lines; 3 definitions/instances, 10 results; Christian Merten)

## 38. Equivalence

### 38.1 Equivalence of categories

*Source:* `Mathlib.CategoryTheory.Equivalence` (766 lines; 52 definitions/instances, 51 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

### 38.2 Functoriality of the symmetry of equivalences

*Source:* `Mathlib.CategoryTheory.Equivalence.Symmetry` (118 lines; 7 definitions/instances, 1 results; Robin Carlier)

## 39. Objects of a category up to an isomorphism

### 39.1 Objects of a category up to an isomorphism

*Source:* `Mathlib.CategoryTheory.IsomorphismClasses` (63 lines; 3 definitions/instances, 1 results; Yury Kudryashov)

## 40. Representatives of small categories

### 40.1 Representatives of small categories

*Source:* `Mathlib.CategoryTheory.SmallRepresentatives` (217 lines; 13 definitions/instances, 3 results; Joël Riou)

## 41. Codiscrete categories

### 41.1 Codiscrete categories

*Source:* `Mathlib.CategoryTheory.CodiscreteCategory` (179 lines; 19 definitions/instances, 8 results; Alvaro Belmonte, Joël Riou)

## 42. Single-object category

### 42.1 Single-object category

*Source:* `Mathlib.CategoryTheory.SingleObj` (247 lines; 17 definitions/instances, 8 results; Yury Kudryashov)

## 43. Skeleton of a category

### 43.1 Skeleton of a category

*Source:* `Mathlib.CategoryTheory.Skeletal` (506 lines; 44 definitions/instances, 21 results; Bhavik Mehta)

## 44. Algebras of endofunctors

### 44.1 Algebras of endofunctors

*Source:* `Mathlib.CategoryTheory.Endofunctor.Algebra` (505 lines; 42 definitions/instances, 26 results; Kim Morrison, Bhavik Mehta, Johan Commelin, Reid Barton, Robert Y. Lewis, Joseph Hua)

## 45. Essentially small categories.

### 45.1 Essentially small categories.

*Source:* `Mathlib.CategoryTheory.EssentiallySmall` (319 lines; 35 definitions/instances, 12 results; Kim Morrison)

## 46. The Yoneda functor for locally small categories

### 46.1 The Yoneda functor for locally small categories

*Source:* `Mathlib.CategoryTheory.ShrinkYoneda` (591 lines; 37 definitions/instances, 41 results; Joël Riou)

## 47. Countable categories

### 47.1 Countable categories

*Source:* `Mathlib.CategoryTheory.Countable` (106 lines; 20 definitions/instances, 0 results; Dagur Asgeirsson)

## 48. The restricted Yoneda functor

### 48.1 The restricted Yoneda functor

*Source:* `Mathlib.CategoryTheory.RestrictedYoneda` (80 lines; 5 definitions/instances, 1 results; Joël Riou)

## 49. Discrete

### 49.1 Discrete categories

*Source:* `Mathlib.CategoryTheory.Discrete.Basic` (395 lines; 31 definitions/instances, 16 results; Stephen Morgan, Kim Morrison, Floris van Doorn)

### 49.2 Sums and products of discrete categories.

*Source:* `Mathlib.CategoryTheory.Discrete.SumsProducts` (90 lines; 4 definitions/instances, 0 results; Robin Carlier)

### 49.3 Structured arrows when the target category is discrete

*Source:* `Mathlib.CategoryTheory.Discrete.StructuredArrow` (59 lines; 2 definitions/instances, 0 results; Joël Riou)

## 50. The category of finite types.

### 50.1 The category of finite types.

*Source:* `Mathlib.CategoryTheory.FintypeCat` (326 lines; 30 definitions/instances, 19 results; Bhavik Mehta, Adam Topaz)

## 51. Locally directed gluing

### 51.1 Locally directed gluing

*Source:* `Mathlib.CategoryTheory.LocallyDirected` (72 lines; 3 definitions/instances, 0 results; Andrew Yang)

## 52. Fibered Category

### 52.1 HomLift

*Source:* `Mathlib.CategoryTheory.FiberedCategory.HomLift` (287 lines; 21 definitions/instances, 24 results; Paul Lezeau, Calle Sönne)

### 52.2 Cartesian morphisms

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Cartesian` (403 lines; 18 definitions/instances, 12 results; Paul Lezeau, Calle Sönne)

- 52.2.1 Implementation

### 52.3 Co-Cartesian morphisms

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Cocartesian` (371 lines; 14 definitions/instances, 12 results; Calle Sönne)

- 52.3.1 Implementation

### 52.4 Fibers of functors

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Fiber` (138 lines; 10 definitions/instances, 10 results; Calle Sönne, Paul Lezeau)

### 52.5 Fibered categories

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Fibered` (187 lines; 8 definitions/instances, 4 results; Paul Lezeau, Calle Sönne)

- 52.5.1 Implementation

### 52.6 The bicategory of based categories

*Source:* `Mathlib.CategoryTheory.FiberedCategory.BasedCategory` (300 lines; 23 definitions/instances, 10 results; Paul Lezeau, Calle Sönne)

### 52.7 Fibers of functors

*Source:* `Mathlib.CategoryTheory.FiberedCategory.HasFibers` (245 lines; 17 definitions/instances, 6 results; Calle Sönne, Paul Lezeau)

- 52.7.1 Main definitions and statements

### 52.8 The Grothendieck construction gives a fibered category

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Grothendieck` (144 lines; 13 definitions/instances, 2 results; Calle Sönne, Fernando Chu, Christian Merten) · *cites* [vistoli2004]

## 53. The category of elements

### 53.1 The category of elements

*Source:* `Mathlib.CategoryTheory.Elements` (525 lines; 45 definitions/instances, 10 results; Kim Morrison, Joël Riou) · *cites* [riehl2017]

## 54. The Grothendieck construction

### 54.1 The Grothendieck construction

*Source:* `Mathlib.CategoryTheory.Grothendieck` (591 lines; 34 definitions/instances, 18 results; Kim Morrison, Sina Hazratpour)

- 54.1.1 Notable constructions

## 55. Groupoid

### 55.1 Groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid` (213 lines; 22 definitions/instances, 4 results; Reid Barton, Kim Morrison, David Wärn)

- 55.1.1 See also

### 55.2 Basic properties of groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Basic` (51 lines; 1 definitions/instances, 1 results; Rémi Bottinelli)

### 55.3 Discrete categories are groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Discrete` (28 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson)

### 55.4 Free groupoid on a quiver

*Source:* `Mathlib.CategoryTheory.Groupoid.FreeGroupoid` (228 lines; 11 definitions/instances, 9 results; Rémi Bottinelli)

### 55.5 Vertex group

*Source:* `Mathlib.CategoryTheory.Groupoid.VertexGroup` (95 lines; 4 definitions/instances, 1 results; Rémi Bottinelli)

### 55.6 Subgroupoid

*Source:* `Mathlib.CategoryTheory.Groupoid.Subgroupoid` (624 lines; 31 definitions/instances, 70 results; Rémi Bottinelli, Junyan Xu)

### 55.7 Category of groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Grpd.Basic` (146 lines; 15 definitions/instances, 4 results; Yury Kudryashov)

### 55.8 Free groupoid on a category

*Source:* `Mathlib.CategoryTheory.Groupoid.FreeGroupoidOfCategory` (338 lines; 20 definitions/instances, 30 results; Joseph Hua)

## 56. With Terminal

### 56.1 `WithInitial` and `WithTerminal`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Basic` (563 lines; 39 definitions/instances, 5 results; Joseph Tooby-Smith, Adam Topaz)

### 56.2 `WithTerminal C` and `WithInitial C` are finite whenever `C` is

*Source:* `Mathlib.CategoryTheory.WithTerminal.FinCategory` (84 lines; 6 definitions/instances, 0 results; Moisés Herradón Cueto)

### 56.3 Relations between `Cone`, `WithTerminal` and `Over`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Cone` (264 lines; 18 definitions/instances, 6 results; Moisés Herradón Cueto)

### 56.4 Further lemmas on `WithTerminal`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Lemmas` (52 lines; 2 definitions/instances, 0 results; Christian Merten)

## 57. Pi

### 57.1 Categories of indexed families of objects.

*Source:* `Mathlib.CategoryTheory.Pi.Basic` (362 lines; 25 definitions/instances, 10 results; Simon Hudon, Kim Morrison)

### 57.2 The pointwise monoidal structure on the product of families of monoidal categories

*Source:* `Mathlib.CategoryTheory.Pi.Monoidal` (276 lines; 22 definitions/instances, 12 results; Sina Hazratpour)

## 58. Profunctor

### 58.1 Profunctors

*Source:* `Mathlib.CategoryTheory.Profunctor.Basic` (151 lines; 13 definitions/instances, 4 results; Dagur Asgeirsson, Adam Topaz, Adrian Marti)

### 58.2 Composition of Profunctors

*Source:* `Mathlib.CategoryTheory.Profunctor.Comp` (423 lines; 14 definitions/instances, 18 results; Dagur Asgeirsson)

### 58.3 The Profunctor Bicategory

*Source:* `Mathlib.CategoryTheory.Profunctor.Bicategory` (120 lines; 3 definitions/instances, 5 results; Dagur Asgeirsson)

## 59. Markov Category

### 59.1 Markov Categories

*Source:* `Mathlib.CategoryTheory.MarkovCategory.Basic` (80 lines; 3 definitions/instances, 1 results; Jacob Reinhold) · *cites* [cho_jacobs_2019], [fritz2020]

### 59.2 Positive Categories

*Source:* `Mathlib.CategoryTheory.MarkovCategory.Positive` (86 lines; 2 definitions/instances, 0 results; Gaëtan Serré) · *cites* [fritz2020], [moss2023]

## 60. Differential objects in a category.

### 60.1 Differential objects in a category.

*Source:* `Mathlib.CategoryTheory.DifferentialObject` (336 lines; 21 definitions/instances, 8 results; Kim Morrison)

## 61. Concrete Category

### 61.1 Notation for bundling a type into a concrete category

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Notation` (122 lines; 3 definitions/instances, 0 results; Yaël Dillies)

### 61.2 Bundled types

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Bundled` (74 lines; 4 definitions/instances, 1 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather)

### 61.3 Concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Basic` (210 lines; 7 definitions/instances, 16 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather, Yury Kudryashov, Anne Baanen,) · *cites* [ahrens2017]

### 61.4 Forgetful functors

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Forget` (151 lines; 10 definitions/instances, 6 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather, Yury Kudryashov, Anne Baanen,) · *cites* [ahrens2017]

### 61.5 Forgetful functors that reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.ReflectsIso` (47 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 61.6 Representable functors in concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Representable` (37 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 61.7 Elementwise lemmas for concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Elementwise` (29 lines; 0 definitions/instances, 0 results; Andrew Yang)

### 61.8 Epi and mono in concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.EpiMono` (197 lines; 6 definitions/instances, 14 results; Joël Riou)

## 62. Gluing data

### 62.1 Gluing data

*Source:* `Mathlib.CategoryTheory.GlueData` (477 lines; 22 definitions/instances, 24 results; Andrew Yang)

## 63. Graded Object

### 63.1 The category of graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject` (501 lines; 32 definitions/instances, 29 results; Kim Morrison, Joël Riou)

### 63.2 The action of bifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Bifunctor` (165 lines; 8 definitions/instances, 3 results; Joël Riou)

### 63.3 The graded object in a single degree

*Source:* `Mathlib.CategoryTheory.GradedObject.Single` (91 lines; 6 definitions/instances, 4 results; Joël Riou)

### 63.4 The action of trifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Trifunctor` (630 lines; 24 definitions/instances, 14 results; Joël Riou)

### 63.5 The associator for actions of bifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Associator` (93 lines; 1 definitions/instances, 2 results; Joël Riou)

### 63.6 The left and right unitors

*Source:* `Mathlib.CategoryTheory.GradedObject.Unitor` (371 lines; 13 definitions/instances, 14 results; Joël Riou)

### 63.7 The monoidal category structures on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Monoidal` (631 lines; 32 definitions/instances, 26 results; Joël Riou, Kim Morrison)

### 63.8 The braided and symmetric category structures on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Braiding` (188 lines; 4 definitions/instances, 5 results; Joël Riou)

## 64. Join

### 64.1 Joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Basic` (652 lines; 34 definitions/instances, 36 results; Robin Carlier)

- 64.1.1 Main constructions

### 64.2 Opposites of joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Opposites` (159 lines; 5 definitions/instances, 14 results; Robin Carlier)

### 64.3 Embedding of `C ⊕ D` into `C ⋆ D`

*Source:* `Mathlib.CategoryTheory.Join.Sum` (66 lines; 5 definitions/instances, 2 results; Robin Carlier)

### 64.4 Pseudofunctoriality of categorical joins

*Source:* `Mathlib.CategoryTheory.Join.Pseudofunctor` (197 lines; 4 definitions/instances, 10 results; Robin Carlier)

### 64.5 (Co)Finality of the inclusions in joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Final` (58 lines; 4 definitions/instances, 0 results; Robin Carlier)

## 65. Equivalence relations

### 65.1 Equivalence relations

*Source:* `Mathlib.CategoryTheory.EquivalenceRelation` (304 lines; 26 definitions/instances, 6 results; Benoît Guillemet, Christian Merten)

## 66. Extensive categories

### 66.1 Extensive categories

*Source:* `Mathlib.CategoryTheory.Extensive` (611 lines; 25 definitions/instances, 18 results; Andrew Yang) · *cites* [CARBONI1993145]

## 67. Monad

### 67.1 Monads

*Source:* `Mathlib.CategoryTheory.Monad.Basic` (295 lines; 18 definitions/instances, 11 results; Kim Morrison, Bhavik Mehta, Adam Topaz)

### 67.2 Kleisli category on a (co)monad

*Source:* `Mathlib.CategoryTheory.Monad.Kleisli` (144 lines; 11 definitions/instances, 3 results; Wojciech Nawrocki, Bhavik Mehta) · *cites* [riehl2017]

### 67.3 Convert from `Monad` (i.e. Lean's `Type`-based monads) to `CategoryTheory.Monad`

*Source:* `Mathlib.CategoryTheory.Monad.Types` (77 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Bhavik Mehta)

### 67.4 Eilenberg-Moore (co)algebras for a (co)monad

*Source:* `Mathlib.CategoryTheory.Monad.Algebra` (334 lines; 24 definitions/instances, 9 results; Kim Morrison, Bhavik Mehta) · *cites* [riehl2017]

### 67.5 Adjunctions and (co)monads

*Source:* `Mathlib.CategoryTheory.Monad.Adjunction` (416 lines; 38 definitions/instances, 6 results; Kim Morrison, Bhavik Mehta) · *cites* [riehl2017]

### 67.6 Limits and colimits in the category of (co)algebras

*Source:* `Mathlib.CategoryTheory.Monad.Limits` (723 lines; 42 definitions/instances, 18 results; Kim Morrison, Bhavik Mehta, Jack McKoen) · *cites* [riehl2017]

### 67.7 Algebras for the coproduct monad

*Source:* `Mathlib.CategoryTheory.Monad.Products` (135 lines; 8 definitions/instances, 0 results; Bhavik Mehta)

### 67.8 The equivalence between `Monad C` and `Mon (C ⥤ C)`.

*Source:* `Mathlib.CategoryTheory.Monad.EquivMon` (112 lines; 6 definitions/instances, 1 results; Adam Topaz)

- 67.8.1 Definitions/Theorems

### 67.9 Special coequalizers associated to a monad

*Source:* `Mathlib.CategoryTheory.Monad.Coequalizer` (133 lines; 9 definitions/instances, 3 results; Bhavik Mehta)

### 67.10 Special equalizers associated to a comonad

*Source:* `Mathlib.CategoryTheory.Monad.Equalizer` (138 lines; 9 definitions/instances, 3 results; Jack McKoen)

### 67.11 Comonadicity theorems

*Source:* `Mathlib.CategoryTheory.Monad.Comonadicity` (418 lines; 30 definitions/instances, 4 results; Jack McKoen)

### 67.12 Monadicity theorems

*Source:* `Mathlib.CategoryTheory.Monad.Monadicity` (433 lines; 30 definitions/instances, 4 results; Bhavik Mehta)

## 68. Types

### 68.1 The category `Type`.

*Source:* `Mathlib.CategoryTheory.Types.Basic` (470 lines; 28 definitions/instances, 34 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Dagur Asgeirsson)

- 68.1.1 Implementation

### 68.2 The functor from `Set X` to types

*Source:* `Mathlib.CategoryTheory.Types.Set` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

### 68.3 Stability properties of epimorphisms in `Type`

*Source:* `Mathlib.CategoryTheory.Types.Epimorphisms` (39 lines; 1 definitions/instances, 0 results; Joël Riou)

### 68.4 Stability properties of monomorphisms in `Type`

*Source:* `Mathlib.CategoryTheory.Types.Monomorphisms` (84 lines; 4 definitions/instances, 0 results; Joël Riou)

## 69. Effective Epi

### 69.1 Effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Basic` (287 lines; 19 definitions/instances, 7 results; Adam Topaz)

### 69.2 Composition of effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Comp` (146 lines; 7 definitions/instances, 3 results; Dagur Asgeirsson)

### 69.3 Effectively enough objects in the image of a functor

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Enough` (77 lines; 7 definitions/instances, 0 results; Dagur Asgeirsson)

### 69.4 Effective epimorphic families and coproducts

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Coproduct` (120 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

### 69.5 Functors preserving effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Preserves` (298 lines; 25 definitions/instances, 4 results; Dagur Asgeirsson)

### 69.6 Preserving and reflecting effective epis on extensive categories

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Extensive` (56 lines; 2 definitions/instances, 1 results; Dagur Asgeirsson)

## 70. Subterminal objects

### 70.1 Subterminal objects

*Source:* `Mathlib.CategoryTheory.Subterminal` (172 lines; 10 definitions/instances, 11 results; Bhavik Mehta)

## 71. Quotient

### 71.1 Quotient category

*Source:* `Mathlib.CategoryTheory.Quotient` (378 lines; 33 definitions/instances, 22 results; David Wärn)

### 71.2 Quotient categories are locally small

*Source:* `Mathlib.CategoryTheory.Quotient.LocallySmall` (29 lines; 1 definitions/instances, 0 results; Joël Riou)

### 71.3 The quotient category is preadditive

*Source:* `Mathlib.CategoryTheory.Quotient.Preadditive` (98 lines; 3 definitions/instances, 1 results; Joël Riou)

### 71.4 The quotient category is linear

*Source:* `Mathlib.CategoryTheory.Quotient.Linear` (125 lines; 5 definitions/instances, 1 results; Joël Riou)

## 72. Filtrations

### 72.1 Filtrations

*Source:* `Mathlib.CategoryTheory.Filtration.Basic` (176 lines; 17 definitions/instances, 1 results; Simone M. Chiarello, Matteo Cipollina)

## 73. Center

### 73.1 The center of a category

*Source:* `Mathlib.CategoryTheory.Center.Basic` (109 lines; 5 definitions/instances, 11 results; Joël Riou)

### 73.2 The center of an additive category

*Source:* `Mathlib.CategoryTheory.Center.Preadditive` (47 lines; 0 definitions/instances, 4 results; Joël Riou)

### 73.3 Powers of `-1` in the center of a preadditive category

*Source:* `Mathlib.CategoryTheory.Center.NegOnePow` (36 lines; 0 definitions/instances, 1 results; Joël Riou)

### 73.4 Center of a linear category

*Source:* `Mathlib.CategoryTheory.Center.Linear` (102 lines; 4 definitions/instances, 2 results; Joël Riou)

### 73.5 Localization of the center of a category

*Source:* `Mathlib.CategoryTheory.Center.Localization` (86 lines; 2 definitions/instances, 6 results; Joël Riou)

## 74. Bicategory

### 74.1 Bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Basic` (529 lines; 14 definitions/instances, 53 results; Yuma Mizuno)

- 74.1.1 Simp-normal form for 2-morphisms

### 74.2 Opposite bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Opposites` (224 lines; 10 definitions/instances, 20 results; Calle Sönne)

- 74.2.1 Remarks

### 74.3 `eqToHom` in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.EqToHom` (141 lines; 2 definitions/instances, 13 results; Robin Carlier)

### 74.4 Prelax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Prelax` (214 lines; 13 definitions/instances, 9 results; Yuma Mizuno, Calle Sönne)

### 74.5 Strict bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Strict.Basic` (86 lines; 2 definitions/instances, 2 results; Yuma Mizuno)

### 74.6 Endomorphisms of an object in a bicategory, as a monoidal category.

*Source:* `Mathlib.CategoryTheory.Bicategory.End` (58 lines; 4 definitions/instances, 0 results; Kim Morrison)

### 74.7 Locally discrete bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.LocallyDiscrete` (169 lines; 13 definitions/instances, 8 results; Yuma Mizuno, Calle Sönne)

### 74.8 Lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Lax` (225 lines; 7 definitions/instances, 6 results; Calle Sönne)

### 74.9 Oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Oplax` (227 lines; 7 definitions/instances, 6 results; Yuma Mizuno)

### 74.10 Promoting a monoidal category to a single object bicategory.

*Source:* `Mathlib.CategoryTheory.Bicategory.SingleObj` (106 lines; 7 definitions/instances, 0 results; Kim Morrison)

### 74.11 Pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Pseudofunctor` (388 lines; 14 definitions/instances, 22 results; Yuma Mizuno, Calle Sönne)

### 74.12 Free bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Free` (357 lines; 15 definitions/instances, 15 results; Yuma Mizuno)

### 74.13 Pseudofunctors to Cat

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Cat` (105 lines; 0 definitions/instances, 6 results; Joël Riou, Christian Merten)

### 74.14 Strictly unitary lax functors and pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.StrictlyUnitary` (371 lines; 13 definitions/instances, 8 results; Robin Carlier)

### 74.15 Pseudofunctors from strict bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Strict.Pseudofunctor` (294 lines; 1 definitions/instances, 23 results; Joël Riou, Christian Merten)

### 74.16 Pseudofunctors from locally discrete bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.LocallyDiscrete` (190 lines; 7 definitions/instances, 0 results; Joël Riou)

### 74.17 Strict pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.StrictPseudofunctor` (185 lines; 8 definitions/instances, 0 results; Calle Sönne)

### 74.18 Induced bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.InducedBicategory` (151 lines; 12 definitions/instances, 4 results; Calle Sönne)

### 74.19 Cartesian products of bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Product` (108 lines; 8 definitions/instances, 0 results; Calle Sönne)

### 74.20 The coherence theorem for bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Coherence` (267 lines; 12 definitions/instances, 11 results; Yuma Mizuno, Junyan Xu) · *cites* [beylin1996]

### 74.21 Extensions and lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Extension` (840 lines; 76 definitions/instances, 32 results; Yuma Mizuno)

### 74.22 Transformations between lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Lax` (417 lines; 20 definitions/instances, 7 results; Yuma Mizuno, Calle Sönne, Robin Carlier)

### 74.23 Transformations between oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Oplax` (472 lines; 18 definitions/instances, 16 results; Yuma Mizuno, Calle Sönne)

### 74.24 Modifications between transformations of lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Lax` (224 lines; 14 definitions/instances, 2 results; Yuma Mizuno)

### 74.25 Modifications between transformations of oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Oplax` (391 lines; 25 definitions/instances, 9 results; Yuma Mizuno, Calle Sönne)

### 74.26 Bicategories of lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Lax` (191 lines; 10 definitions/instances, 0 results; Yuma Mizuno)

### 74.27 Bicategories of oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Oplax` (170 lines; 10 definitions/instances, 0 results; Yuma Mizuno)

### 74.28 Strong transformations of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Pseudo` (271 lines; 7 definitions/instances, 17 results; Calle Sönne)

### 74.29 Adjunctions in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Basic` (406 lines; 30 definitions/instances, 20 results; Yuma Mizuno, Fernando Chu)

### 74.30 Properties of objects in target categories of a pseudofunctor to `Cat`

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Cat.ObjectProperty` (151 lines; 10 definitions/instances, 4 results; Joël Riou)

- 74.30.1 TODO (@joelriou)

### 74.31 The Grothendieck and CoGrothendieck constructions

*Source:* `Mathlib.CategoryTheory.Bicategory.Grothendieck` (396 lines; 18 definitions/instances, 14 results; Calle Sönne, Joseph Hua) · *cites* [vistoli2004]

- 74.31.1 The Grothendieck construction
- 74.31.2 The CoGrothendieck construction
- 74.31.3 Naming conventions

### 74.32 (2,1)-categories

*Source:* `Mathlib.CategoryTheory.Bicategory.LocallyGroupoid` (179 lines; 12 definitions/instances, 8 results; Robin Carlier)

### 74.33 Modifications between transformations of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Pseudo` (168 lines; 11 definitions/instances, 3 results; Calle Sönne)

### 74.34 Mates in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Mate` (743 lines; 17 definitions/instances, 36 results; Yuma Mizuno, Joël Riou)

- 74.34.1 Implementation
- 74.34.2 Remarks

### 74.35 The bicategory of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Pseudo` (97 lines; 5 definitions/instances, 0 results; Calle Sönne)

### 74.36 The bicategory of adjunctions in a bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Adj` (222 lines; 16 definitions/instances, 3 results; Joël Riou)

### 74.37 Retracts of 1-morphisms in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.RetractArrow` (155 lines; 4 definitions/instances, 1 results; Joël Riou)

### 74.38 2-Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Bicategory.Yoneda` (129 lines; 11 definitions/instances, 0 results; Calle Sönne)

### 74.39 Adjunctions in `Cat`

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Cat` (147 lines; 2 definitions/instances, 11 results; Joël Riou)

### 74.40 Kan extensions and Kan lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.IsKan` (760 lines; 80 definitions/instances, 24 results; Yuma Mizuno)

### 74.41 Existence of Kan extensions and Kan lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.HasKan` (343 lines; 30 definitions/instances, 22 results; Yuma Mizuno) · *cites* [Kashiwara2006]

### 74.42 Adjunctions as Kan extensions

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.Adjunction` (278 lines; 8 definitions/instances, 2 results; Yuma Mizuno) · *cites* [riehl2017]

### 74.43 Comonads in a bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Monad.Basic` (170 lines; 14 definitions/instances, 7 results; Yuma Mizuno)

### 74.44 Bicategories of spans in a category

*Source:* `Mathlib.CategoryTheory.Bicategory.Span.Basic` (514 lines; 31 definitions/instances, 38 results; Robin Carlier)

### 74.45 The strict bicategory associated to a Cat-enriched category

*Source:* `Mathlib.CategoryTheory.Bicategory.CatEnriched` (344 lines; 25 definitions/instances, 32 results; Mario Carneiro, Emily Riehl)

## 75. Copy Discard Category

### 75.1 Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Basic` (71 lines; 1 definitions/instances, 0 results; Jacob Reinhold) · *cites* [cho_jacobs_2019], [fritz2020]

- 75.1.1 Notations

### 75.2 Deterministic Morphisms in Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Deterministic` (65 lines; 1 definitions/instances, 2 results; Jacob Reinhold)

### 75.3 Copy-discard structures on wide subcategories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Widesubcategory` (55 lines; 4 definitions/instances, 0 results; Gaëtan Serré)

### 75.4 Cartesian Categories as Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Cartesian` (60 lines; 4 definitions/instances, 0 results; Jacob Reinhold)

## 76. Subfunctor

### 76.1 Subfunctor of types

*Source:* `Mathlib.CategoryTheory.Subfunctor.Basic` (194 lines; 11 definitions/instances, 14 results; Andrew Yang, Joël Riou)

### 76.2 The image of a subfunctor

*Source:* `Mathlib.CategoryTheory.Subfunctor.Image` (199 lines; 8 definitions/instances, 19 results; Andrew Yang, Joël Riou)

### 76.3 The equalizer of two morphisms of functors, as a subfunctor

*Source:* `Mathlib.CategoryTheory.Subfunctor.Equalizer` (132 lines; 6 definitions/instances, 10 results; Joël Riou)

### 76.4 The subpresheaf generated by a section

*Source:* `Mathlib.CategoryTheory.Subfunctor.OfSection` (112 lines; 1 definitions/instances, 7 results; Joël Riou)

### 76.5 Subpresheaves that are generated by finitely many sections

*Source:* `Mathlib.CategoryTheory.Subfunctor.Finite` (172 lines; 10 definitions/instances, 15 results; Joël Riou)

### 76.6 Functors of submonoids

*Source:* `Mathlib.CategoryTheory.Subfunctor.SubmonoidFunctor` (185 lines; 11 definitions/instances, 7 results; John Rozmarynowycz)

### 76.7 Sieves attached to subpresheaves

*Source:* `Mathlib.CategoryTheory.Subfunctor.Sieves` (52 lines; 2 definitions/instances, 1 results; Andrew Yang)

### 76.8 Comparison between `Subfunctor`, `MonoOver` and `Subobject`

*Source:* `Mathlib.CategoryTheory.Subfunctor.Subobject` (82 lines; 2 definitions/instances, 2 results; Joël Riou)

## 77. Extremal epimorphisms

### 77.1 Extremal epimorphisms

*Source:* `Mathlib.CategoryTheory.ExtremalEpi` (80 lines; 2 definitions/instances, 3 results; Joël Riou)

## 78. Linear

### 78.1 Linear categories

*Source:* `Mathlib.CategoryTheory.Linear.Basic` (237 lines; 16 definitions/instances, 7 results; Kim Morrison)

- 78.1.1 Implementation

### 78.2 Linear structure on functor categories

*Source:* `Mathlib.CategoryTheory.Linear.FunctorCategory` (90 lines; 2 definitions/instances, 1 results; Kim Morrison)

### 78.3 Linear Functors

*Source:* `Mathlib.CategoryTheory.Linear.LinearFunctor` (149 lines; 10 definitions/instances, 7 results; Kim Morrison)

### 78.4 The Yoneda embedding for `R`-linear categories

*Source:* `Mathlib.CategoryTheory.Linear.Yoneda` (118 lines; 10 definitions/instances, 4 results; Kim Morrison)

## 79. Enriched

### 79.1 Enriched categories

*Source:* `Mathlib.CategoryTheory.Enriched.Basic` (548 lines; 28 definitions/instances, 16 results; Kim Morrison)

### 79.2 The bicategory of `V`-enriched categories

*Source:* `Mathlib.CategoryTheory.Enriched.EnrichedCat` (130 lines; 10 definitions/instances, 2 results; Jakob von Raumer)

### 79.3 Enriched ordinary categories

*Source:* `Mathlib.CategoryTheory.Enriched.Ordinary.Basic` (354 lines; 17 definitions/instances, 11 results; Joël Riou)

### 79.4 Congruence of enriched homs

*Source:* `Mathlib.CategoryTheory.Enriched.HomCongr` (103 lines; 1 definitions/instances, 5 results; Nick Ward)

### 79.5 Existence of conical limits

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalLimits` (137 lines; 7 definitions/instances, 3 results; Jon Eugster, Dagur Asgeirsson, Emily Riehl) · *cites* [kelly2005]

### 79.6 The opposite category of an enriched category

*Source:* `Mathlib.CategoryTheory.Enriched.Opposite` (137 lines; 5 definitions/instances, 2 results; Daniel Carranza)

### 79.7 Existence of conical products

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalProducts` (46 lines; 3 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

### 79.8 Existence of conical pullbacks

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalPullbacks` (49 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

### 79.9 Existence of conical terminal objects

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalTerminal` (39 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

### 79.10 Functor categories are enriched

*Source:* `Mathlib.CategoryTheory.Enriched.FunctorCategory` (492 lines; 21 definitions/instances, 16 results; Joël Riou)

## 80. Locally Cartesian Closed

### 80.1 Chosen pullbacks along a morphism

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.ChosenPullbacksAlong` (371 lines; 25 definitions/instances, 22 results; Sina Hazratpour)

### 80.2 Exponentiable morphisms

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.ExponentiableMorphism` (222 lines; 13 definitions/instances, 16 results; Sina Hazratpour)

### 80.3 Cartesian monoidal structure on slices induced by chosen pullbacks

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.Over` (362 lines; 11 definitions/instances, 32 results; Sina Hazratpour)

### 80.4 The section functor as a right adjoint to the toOver functor

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.Sections` (163 lines; 6 definitions/instances, 3 results; Sina Hazratpour)

## 81. Guitart Exact

### 81.1 Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.Basic` (301 lines; 17 definitions/instances, 9 results; Joël Riou) · *cites* [KahnMaltsiniotis2008], [Guitart1980]

### 81.2 External products of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.Prod` (105 lines; 6 definitions/instances, 0 results; Joël Riou)

### 81.3 Vertical composition of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.VerticalComposition` (191 lines; 6 definitions/instances, 8 results; Joël Riou)

### 81.4 The opposite of a Guitart exact square

*Source:* `Mathlib.CategoryTheory.GuitartExact.Opposite` (119 lines; 6 definitions/instances, 1 results; Joël Riou)

### 81.5 Guitart exact squares involving `Over` categories

*Source:* `Mathlib.CategoryTheory.GuitartExact.Over` (75 lines; 2 definitions/instances, 0 results; Joël Riou)

### 81.6 Horizontal composition of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.HorizontalComposition` (158 lines; 6 definitions/instances, 8 results; Joël Riou)

### 81.7 Guitart exact squares and Kan extensions

*Source:* `Mathlib.CategoryTheory.GuitartExact.KanExtension` (339 lines; 16 definitions/instances, 12 results; Joël Riou)

### 81.8 Guitart exact squares and quotient categories

*Source:* `Mathlib.CategoryTheory.GuitartExact.Quotient` (97 lines; 0 definitions/instances, 2 results; Joël Riou)

## 82. Lifting Properties

### 82.1 Lifting properties

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Basic` (163 lines; 6 definitions/instances, 8 results; Jakob Scholbach, Joël Riou)

### 82.2 Lifting properties and adjunction

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Adjunction` (107 lines; 2 definitions/instances, 3 results; Joël Riou)

### 82.3 Lifting properties in Over categories

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Over` (58 lines; 0 definitions/instances, 2 results; Joël Riou)

### 82.4 Lifting properties and (co)limits

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Limits` (86 lines; 6 definitions/instances, 2 results; Jack McKoen)

### 82.5 Lifting properties and parametrized adjunctions

*Source:* `Mathlib.CategoryTheory.LiftingProperties.ParametrizedAdjunction` (174 lines; 2 definitions/instances, 5 results; Joël Riou)

### 82.6 Lifting properties and pushout-products / pullback-homs

*Source:* `Mathlib.CategoryTheory.LiftingProperties.PushoutProduct` (132 lines; 0 definitions/instances, 9 results; Jack McKoen) · *cites* [Rezk2022]

## 83. Adjunction

### 83.1 Adjunctions between functors

*Source:* `Mathlib.CategoryTheory.Adjunction.Basic` (808 lines; 35 definitions/instances, 44 results; Reid Barton, Johan Commelin, Bhavik Mehta)

- 83.1.1 Overview of the directory `CategoryTheory.Adjunction`
- 83.1.2 Other files related to adjunctions

### 83.2 Adjoints of fully faithful functors

*Source:* `Mathlib.CategoryTheory.Adjunction.FullyFaithful` (273 lines; 26 definitions/instances, 15 results; Kim Morrison, Dagur Asgeirsson) · *cites* [riehl2017]

### 83.3 Opposite adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Opposites` (112 lines; 10 definitions/instances, 2 results; Bhavik Mehta, Thomas Read, Andrew Yang)

### 83.4 Adjunctions with a parameter

*Source:* `Mathlib.CategoryTheory.Adjunction.Parametrized` (151 lines; 3 definitions/instances, 8 results; Joël Riou)

### 83.5 Whiskering of adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Whiskering` (59 lines; 2 definitions/instances, 0 results; Adam Topaz)

### 83.6 Restricting adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Restrict` (89 lines; 1 definitions/instances, 3 results; Kim Morrison)

### 83.7 Mate of natural transformations

*Source:* `Mathlib.CategoryTheory.Adjunction.Mates` (545 lines; 5 definitions/instances, 30 results; Bhavik Mehta, Emily Riehl, Joël Riou)

### 83.8 Compatibilities for left adjoints from compatibilities satisfied by right adjoints

*Source:* `Mathlib.CategoryTheory.Adjunction.CompositionIso` (188 lines; 3 definitions/instances, 9 results; Joël Riou)

### 83.9 Uniqueness of adjoints

*Source:* `Mathlib.CategoryTheory.Adjunction.Unique` (162 lines; 2 definitions/instances, 18 results; Bhavik Mehta, Thomas Read, Andrew Yang, Dagur Asgeirsson, Joël Riou)

### 83.10 Reflective functors

*Source:* `Mathlib.CategoryTheory.Adjunction.Reflective` (236 lines; 18 definitions/instances, 10 results; Bhavik Mehta)

### 83.11 Adjoint triples

*Source:* `Mathlib.CategoryTheory.Adjunction.Triple` (293 lines; 5 definitions/instances, 21 results; Dagur Asgeirsson, Ben Eltschig)

### 83.12 Domain of definition of the partial left adjoint

*Source:* `Mathlib.CategoryTheory.Adjunction.PartialAdjoint` (350 lines; 16 definitions/instances, 22 results; Joël Riou)

### 83.13 Adjunctions involving evaluation

*Source:* `Mathlib.CategoryTheory.Adjunction.Evaluation` (131 lines; 6 definitions/instances, 2 results; Adam Topaz)

### 83.14 Adjunctions and limits

*Source:* `Mathlib.CategoryTheory.Adjunction.Limits` (354 lines; 26 definitions/instances, 10 results; Reid Barton, Johan Commelin)

### 83.15 Preservation of colimits and reflective adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.FullyFaithfulLimits` (66 lines; 0 definitions/instances, 2 results; Joël Riou)

### 83.16 Properties of comma categories relating to adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Comma` (167 lines; 8 definitions/instances, 4 results; Bhavik Mehta)

### 83.17 Parametrized adjunctions and limits

*Source:* `Mathlib.CategoryTheory.Adjunction.ParametrizedLimits` (69 lines; 0 definitions/instances, 2 results; Joël Riou)

### 83.18 Adjoint quadruples

*Source:* `Mathlib.CategoryTheory.Adjunction.Quadruple` (141 lines; 4 definitions/instances, 6 results; Ben Eltschig)

### 83.19 Adjoint lifting

*Source:* `Mathlib.CategoryTheory.Adjunction.Lifting.Left` (272 lines; 7 definitions/instances, 4 results; Bhavik Mehta)

- 83.19.1 Implementation

### 83.20 Adjoint lifting

*Source:* `Mathlib.CategoryTheory.Adjunction.Lifting.Right` (261 lines; 7 definitions/instances, 4 results; Dagur Asgeirsson)

- 83.20.1 Implementation

### 83.21 Adjunctions between additive functors.

*Source:* `Mathlib.CategoryTheory.Adjunction.Additive` (136 lines; 2 definitions/instances, 14 results; Sophie Morel, Joël Riou)

### 83.22 Adjoint functor theorem

*Source:* `Mathlib.CategoryTheory.Adjunction.AdjointFunctorTheorems` (170 lines; 1 definitions/instances, 8 results; Bhavik Mehta)

## 84. Dialectica

### 84.1 Dialectica category

*Source:* `Mathlib.CategoryTheory.Dialectica.Basic` (130 lines; 4 definitions/instances, 2 results; Mario Carneiro) · *cites* [dialectica1989]

- 84.1.1 Background

### 84.2 The Dialectica category is symmetric monoidal

*Source:* `Mathlib.CategoryTheory.Dialectica.Monoidal` (212 lines; 10 definitions/instances, 12 results; Mario Carneiro)

## 85. Simple objects

### 85.1 Simple objects

*Source:* `Mathlib.CategoryTheory.Simple` (280 lines; 4 definitions/instances, 21 results; Markus Himmel, Kim Morrison)

## 86. Comma

### 86.1 Comma categories

*Source:* `Mathlib.CategoryTheory.Comma.Basic` (540 lines; 44 definitions/instances, 11 results; Kim Morrison, Johan Commelin, Bhavik Mehta)

### 86.2 The category of arrows

*Source:* `Mathlib.CategoryTheory.Comma.Arrow` (420 lines; 25 definitions/instances, 33 results; Markus Himmel)

### 86.3 2-commutative squares of categories of arrows

*Source:* `Mathlib.CategoryTheory.Comma.CatCommSq` (30 lines; 1 definitions/instances, 0 results; Joël Riou)

### 86.4 The category of "structured arrows"

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Basic` (1014 lines; 78 definitions/instances, 39 results; Adam Topaz, Kim Morrison)

### 86.5 Structured arrow categories on `Comma.map`

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.CommaMap` (87 lines; 5 definitions/instances, 0 results; Jakob von Raumer)

### 86.6 Over and under categories

*Source:* `Mathlib.CategoryTheory.Comma.Over.Basic` (1396 lines; 132 definitions/instances, 69 results; Johan Commelin, Bhavik Mehta)

### 86.7 Typeclasses for `S`-objects and `S`-morphisms

*Source:* `Mathlib.CategoryTheory.Comma.Over.OverClass` (183 lines; 28 definitions/instances, 5 results; Andrew Yang)

### 86.8 Computation of `Over A` for a presheaf `A`

*Source:* `Mathlib.CategoryTheory.Comma.Presheaf.Basic` (690 lines; 38 definitions/instances, 44 results; Markus Himmel) · *cites* [Kashiwara2006]

- 86.8.1 Construction of the forward functor `Over A ⥤ (CostructuredArrow yoneda A)ᵒᵖ ⥤ Type v`
- 86.8.2 Construction of the backward functor
- 86.8.3 Construction of the unit
- 86.8.4 Construction of the counit

### 86.9 Comma categories are locally small

*Source:* `Mathlib.CategoryTheory.Comma.LocallySmall` (57 lines; 5 definitions/instances, 0 results; Joël Riou)

### 86.10 Small sets in the category of structured arrows

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Small` (98 lines; 6 definitions/instances, 1 results; Markus Himmel)

### 86.11 Structured Arrow Categories as strict functor to Cat

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Functor` (139 lines; 10 definitions/instances, 0 results; Jakob von Raumer)

### 86.12 `Over X` when `C` has strict initial objects

*Source:* `Mathlib.CategoryTheory.Comma.Over.StrictInitial` (91 lines; 4 definitions/instances, 0 results; Christian Merten)

### 86.13 Cardinal of Arrow

*Source:* `Mathlib.CategoryTheory.Comma.CardinalArrow` (127 lines; 5 definitions/instances, 9 results; Joël Riou)

### 86.14 Adjunctions related to the over category

*Source:* `Mathlib.CategoryTheory.Comma.Over.Pullback` (303 lines; 29 definitions/instances, 2 results; Bhavik Mehta, Andrew Yang)

### 86.15 Relative Yoneda preserves certain colimits

*Source:* `Mathlib.CategoryTheory.Comma.Presheaf.Colimit` (66 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 86.16 Finality on Costructured Arrow categories

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Final` (101 lines; 0 definitions/instances, 2 results; Jakob von Raumer) · *cites* [Kashiwara2006]

### 86.17 Finality of Projections in Comma Categories

*Source:* `Mathlib.CategoryTheory.Comma.Final` (208 lines; 7 definitions/instances, 8 results; Jakob von Raumer) · *cites* [Kashiwara2006]

## 87. Filtered

### 87.1 Filtered categories

*Source:* `Mathlib.CategoryTheory.Filtered.Basic` (1056 lines; 56 definitions/instances, 53 results; Reid Barton, Kim Morrison)

- 87.1.1 See also

### 87.2 A functor from a small category to a filtered category factors through a small filtered category

*Source:* `Mathlib.CategoryTheory.Filtered.Small` (346 lines; 34 definitions/instances, 2 results; Markus Himmel) · *cites* [Kashiwara2006]

### 87.3 Filtered categories are connected

*Source:* `Mathlib.CategoryTheory.Filtered.Connected` (45 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 87.4 Filteredness of Grothendieck construction

*Source:* `Mathlib.CategoryTheory.Filtered.Grothendieck` (57 lines; 2 definitions/instances, 0 results; Markus Himmel)

### 87.5 If colimits of shape `K` commute with finite limits, then `K` is filtered.

*Source:* `Mathlib.CategoryTheory.Filtered.OfColimitCommutesFiniteLimit` (43 lines; 0 definitions/instances, 1 results; Markus Himmel)

### 87.6 Inferring Filteredness from Filteredness of Costructured Arrow Categories

*Source:* `Mathlib.CategoryTheory.Filtered.CostructuredArrow` (77 lines; 0 definitions/instances, 2 results; Jakob von Raumer) · *cites* [Kashiwara2006]

### 87.7 Pulling back filteredness along representably flat functors

*Source:* `Mathlib.CategoryTheory.Filtered.Flat` (43 lines; 0 definitions/instances, 2 results; Jakob von Raumer)

### 87.8 Final functors with filtered (co)domain

*Source:* `Mathlib.CategoryTheory.Filtered.Final` (504 lines; 21 definitions/instances, 30 results; Markus Himmel) · *cites* [Kashiwara2006]

### 87.9 Finally small filtered categories

*Source:* `Mathlib.CategoryTheory.Filtered.FinallySmall` (148 lines; 10 definitions/instances, 3 results; Joël Riou)

## 88. Distributive

### 88.1 Distributive monoidal categories

*Source:* `Mathlib.CategoryTheory.Distributive.Monoidal` (276 lines; 9 definitions/instances, 17 results; Sina Hazratpour) · *cites* [MR1268290]

### 88.2 Distributive categories

*Source:* `Mathlib.CategoryTheory.Distributive.Cartesian` (82 lines; 2 definitions/instances, 1 results; Sina Hazratpour) · *cites* [cockett1993], [CARBONI1993145]

## 89. Idempotents

### 89.1 Idempotent complete categories

*Source:* `Mathlib.CategoryTheory.Idempotents.Basic` (195 lines; 3 definitions/instances, 9 results; Joël Riou)

### 89.2 The Karoubi envelope of a category

*Source:* `Mathlib.CategoryTheory.Idempotents.Karoubi` (306 lines; 26 definitions/instances, 21 results; Joël Riou)

- 89.2.1 Main constructions and definitions

### 89.3 Biproducts in the idempotent completion of a preadditive category

*Source:* `Mathlib.CategoryTheory.Idempotents.Biproducts` (150 lines; 4 definitions/instances, 1 results; Joël Riou)

### 89.4 Idempotent completeness and functor categories

*Source:* `Mathlib.CategoryTheory.Idempotents.FunctorCategories` (165 lines; 6 definitions/instances, 5 results; Joël Riou)

### 89.5 Extension of functors to the idempotent completion

*Source:* `Mathlib.CategoryTheory.Idempotents.FunctorExtension` (281 lines; 16 definitions/instances, 4 results; Joël Riou)

### 89.6 Idempotence of the Karoubi envelope

*Source:* `Mathlib.CategoryTheory.Idempotents.KaroubiKaroubi` (85 lines; 7 definitions/instances, 2 results; Joël Riou)

### 89.7 Idempotent completeness of categories of simplicial objects

*Source:* `Mathlib.CategoryTheory.Idempotents.SimplicialObject` (40 lines; 2 definitions/instances, 0 results; Joël Riou)

### 89.8 Idempotent completeness and homological complexes

*Source:* `Mathlib.CategoryTheory.Idempotents.HomologicalComplex` (219 lines; 12 definitions/instances, 4 results; Joël Riou)

## 90. Subobject

### 90.1 Monomorphisms over a fixed object

*Source:* `Mathlib.CategoryTheory.Subobject.MonoOver` (551 lines; 57 definitions/instances, 15 results; Bhavik Mehta, Kim Morrison)

- 90.1.1 Notes

### 90.2 Subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Basic` (813 lines; 46 definitions/instances, 65 results; Bhavik Mehta, Kim Morrison)

- 90.2.1 Notes
- 90.2.2 Relation to pseudoelements

### 90.3 Subobjects presheaf

*Source:* `Mathlib.CategoryTheory.Subobject.Presheaf` (55 lines; 1 definitions/instances, 0 results; Pablo Donato)

### 90.4 Well-powered categories

*Source:* `Mathlib.CategoryTheory.Subobject.WellPowered` (101 lines; 5 definitions/instances, 4 results; Kim Morrison)

### 90.5 `Type u` is well-powered

*Source:* `Mathlib.CategoryTheory.Subobject.Types` (71 lines; 3 definitions/instances, 1 results; Kim Morrison)

### 90.6 Factoring through subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.FactorThru` (216 lines; 5 definitions/instances, 24 results; Bhavik Mehta, Kim Morrison)

### 90.7 The lattice of subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Lattice` (777 lines; 48 definitions/instances, 57 results; Bhavik Mehta, Kim Morrison)

### 90.8 Specific subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Limits` (513 lines; 18 definitions/instances, 52 results; Bhavik Mehta, Kim Morrison)

### 90.9 Subobject Classifier

*Source:* `Mathlib.CategoryTheory.Subobject.Classifier.Defs` (538 lines; 31 definitions/instances, 19 results; Charlie Conneen, Pablo Donato, Klaus Gy)

- 90.9.1 The representability theorem of subobject classifiers

### 90.10 Subobjects in the category of structured arrows

*Source:* `Mathlib.CategoryTheory.Subobject.Comma` (246 lines; 8 definitions/instances, 8 results; Markus Himmel)

### 90.11 Cardinality of Subobject

*Source:* `Mathlib.CategoryTheory.Subobject.HasCardinalLT` (35 lines; 0 definitions/instances, 1 results; Joël Riou)

### 90.12 Noetherian objects

*Source:* `Mathlib.CategoryTheory.Subobject.NoetherianObject` (135 lines; 5 definitions/instances, 8 results; Joël Riou)

- 90.12.1 Future works

### 90.13 Artinian objects

*Source:* `Mathlib.CategoryTheory.Subobject.ArtinianObject` (167 lines; 9 definitions/instances, 9 results; Joël Riou, Kim Morrison)

## 91. Artinian and Noetherian categories

### 91.1 Artinian and Noetherian categories

*Source:* `Mathlib.CategoryTheory.Noetherian` (50 lines; 2 definitions/instances, 0 results; Kim Morrison)

## 92. Shift

### 92.1 Shift

*Source:* `Mathlib.CategoryTheory.Shift.Basic` (787 lines; 24 definitions/instances, 57 results; Kim Morrison, Johan Commelin, Andrew Yang, Joël Riou)

### 92.2 Functors which commute with shifts

*Source:* `Mathlib.CategoryTheory.Shift.CommShift` (645 lines; 23 definitions/instances, 32 results; Joël Riou) · *cites* [verdier1996]

### 92.3 Shift induced from a category to another

*Source:* `Mathlib.CategoryTheory.Shift.Induced` (242 lines; 4 definitions/instances, 10 results; Joël Riou)

### 92.4 Functors from a category to a category with a shift

*Source:* `Mathlib.CategoryTheory.Shift.SingleFunctors` (263 lines; 12 definitions/instances, 14 results; Joël Riou)

### 92.5 The shift on a quotient category

*Source:* `Mathlib.CategoryTheory.Shift.Quotient` (151 lines; 6 definitions/instances, 3 results; Joël Riou)

### 92.6 Twisting a shift

*Source:* `Mathlib.CategoryTheory.Shift.Twist` (149 lines; 6 definitions/instances, 8 results; Joël Riou)

### 92.7 Adjoints commute with shifts

*Source:* `Mathlib.CategoryTheory.Shift.Adjunction` (611 lines; 26 definitions/instances, 26 results; Sophie Morel, Joël Riou)

### 92.8 The shift induced on a localized category

*Source:* `Mathlib.CategoryTheory.Shift.Localization` (357 lines; 17 definitions/instances, 10 results; Joël Riou)

### 92.9 Sequences of functors from a category equipped with a shift

*Source:* `Mathlib.CategoryTheory.Shift.ShiftSequence` (311 lines; 11 definitions/instances, 19 results; Joël Riou)

### 92.10 Induced shift sequences

*Source:* `Mathlib.CategoryTheory.Shift.InducedShiftSequence` (145 lines; 3 definitions/instances, 5 results; Joël Riou)

### 92.11 Lift of a "single functor" to a full subcategory

*Source:* `Mathlib.CategoryTheory.Shift.SingleFunctorsLift` (112 lines; 4 definitions/instances, 2 results; Joël Riou)

### 92.12 The pullback of a shift by a monoid morphism

*Source:* `Mathlib.CategoryTheory.Shift.Pullback` (310 lines; 16 definitions/instances, 7 results; Joël Riou)

### 92.13 Shifted morphisms

*Source:* `Mathlib.CategoryTheory.Shift.ShiftedHom` (288 lines; 7 definitions/instances, 29 results; Joël Riou)

### 92.14 The (naive) shift on the opposite category

*Source:* `Mathlib.CategoryTheory.Shift.Opposite` (318 lines; 18 definitions/instances, 7 results; Joël Riou)

### 92.15 Localization of the linearity of the shift functors

*Source:* `Mathlib.CategoryTheory.Shift.Linear` (54 lines; 2 definitions/instances, 1 results; Joël Riou)

### 92.16 Shifted morphisms in the opposite category

*Source:* `Mathlib.CategoryTheory.Shift.ShiftedHomOpposite` (155 lines; 2 definitions/instances, 11 results; Joël Riou)

### 92.17 Commutation with shifts of functors in two variables

*Source:* `Mathlib.CategoryTheory.Shift.CommShiftTwo` (207 lines; 10 definitions/instances, 0 results; Joël Riou)

- 92.17.1 TODO (@joelriou)

## 93. Regular categories

### 93.1 Regular categories

*Source:* `Mathlib.CategoryTheory.RegularCategory.Basic` (245 lines; 13 definitions/instances, 2 results; Fernando Chu) · *cites* [Gran2021]

## 94. Adhesive

### 94.1 Adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Basic` (532 lines; 7 definitions/instances, 20 results; Andrew Yang, Jack McKoen) · *cites* [adhesive2004]

### 94.2 Subobjects in adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Subobject` (48 lines; 2 definitions/instances, 0 results; Jack McKoen)

### 94.3 Pushout-products in adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.PushoutProduct` (77 lines; 1 definitions/instances, 1 results; Jack McKoen)

### 94.4 Adhesive structure on slice categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Over` (37 lines; 2 definitions/instances, 0 results; Dénes Pápai) · *cites* [adhesive2004]

## 95. Functor

### 95.1 Functors

*Source:* `Mathlib.CategoryTheory.Functor.Basic` (160 lines; 5 definitions/instances, 10 results; Tim Baumann, Stephen Morgan, Kim Morrison)

### 95.2 Unbundled functors, as a typeclass decorating the object-level function.

*Source:* `Mathlib.CategoryTheory.Functor.Functorial` (79 lines; 5 definitions/instances, 1 results; Kim Morrison)

### 95.3 The category of functors and natural transformations between two fixed categories.

*Source:* `Mathlib.CategoryTheory.Functor.Category` (233 lines; 8 definitions/instances, 20 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

- 95.3.1 Universes

### 95.4 Trifunctors obtained by composition of bifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Trifunctor` (165 lines; 10 definitions/instances, 0 results; Joël Riou)

### 95.5 Full and faithful functors

*Source:* `Mathlib.CategoryTheory.Functor.FullyFaithful` (395 lines; 21 definitions/instances, 30 results; Kim Morrison)

- 95.5.1 Main definitions and results

### 95.6 Functors which reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Basic` (101 lines; 4 definitions/instances, 6 results; Bhavik Mehta)

### 95.7 Quadrifunctors obtained by composition of multifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Quadrifunctor` (113 lines; 8 definitions/instances, 0 results; Dagur Asgeirsson)

### 95.8 The constant functor

*Source:* `Mathlib.CategoryTheory.Functor.Const` (117 lines; 7 definitions/instances, 3 results; Kim Morrison, Bhavik Mehta)

### 95.9 Functors from the category of the ordered set `ℕ`

*Source:* `Mathlib.CategoryTheory.Functor.OfSequence` (191 lines; 5 definitions/instances, 6 results; Joël Riou)

### 95.10 Curry and uncurry, as functors.

*Source:* `Mathlib.CategoryTheory.Functor.Currying` (264 lines; 21 definitions/instances, 10 results; Kim Morrison)

### 95.11 2-squares of functors

*Source:* `Mathlib.CategoryTheory.Functor.TwoSquare` (181 lines; 14 definitions/instances, 3 results; Joël Riou, Jakob von Raumer)

### 95.12 Currying of functors in three variables

*Source:* `Mathlib.CategoryTheory.Functor.CurryingThree` (161 lines; 16 definitions/instances, 2 results; Joël Riou)

### 95.13 Currying of functors in four variables

*Source:* `Mathlib.CategoryTheory.Functor.CurryingFour` (109 lines; 10 definitions/instances, 2 results; Dagur Asgeirsson)

### 95.14 The hom functor

*Source:* `Mathlib.CategoryTheory.Functor.Hom` (40 lines; 1 definitions/instances, 0 results; Reid Barton, Kim Morrison)

### 95.15 Preservation and reflection of monomorphisms and epimorphisms

*Source:* `Mathlib.CategoryTheory.Functor.EpiMono` (272 lines; 13 definitions/instances, 15 results; Markus Himmel)

### 95.16 Balanced categories and functors reflecting isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Balanced` (47 lines; 1 definitions/instances, 1 results; Bhavik Mehta, Robin Carlier)

### 95.17 Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Basic` (1012 lines; 70 definitions/instances, 37 results; Joël Riou)

### 95.18 Pointwise Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Pointwise` (777 lines; 48 definitions/instances, 39 results; Joël Riou)

### 95.19 The Kan extension functor

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Adjunction` (433 lines; 29 definitions/instances, 21 results; Joël Riou)

### 95.20 Preservation of Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Preserves` (541 lines; 30 definitions/instances, 24 results; Robin Carlier)

### 95.21 Adjoint functors preserve Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.AdjunctionPreserves` (116 lines; 6 definitions/instances, 2 results; Joël Riou)

### 95.22 Left derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerived` (246 lines; 10 definitions/instances, 15 results; Joël Riou)

### 95.23 Right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerived` (246 lines; 10 definitions/instances, 15 results; Joël Riou)

### 95.24 Comparison morphism for the composition of right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedComposition` (85 lines; 1 definitions/instances, 3 results; Joël Riou)

### 95.25 Derived adjunction

*Source:* `Mathlib.CategoryTheory.Functor.Derived.Adjunction` (150 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [Maltsiniotis2007]

### 95.26 Left derived bifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTwo` (161 lines; 8 definitions/instances, 5 results; Joël Riou)

### 95.27 Pointwise left derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.PointwiseLeftDerived` (206 lines; 7 definitions/instances, 9 results; Joël Riou)

### 95.28 Pointwise right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.PointwiseRightDerived` (205 lines; 7 definitions/instances, 9 results; Joël Riou)

### 95.29 Families of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Jointly` (143 lines; 4 definitions/instances, 12 results; Joël Riou, Christian Merten)

### 95.30 Exactness of families of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Limits` (80 lines; 2 definitions/instances, 0 results; Joël Riou)

### 95.31 The category of type-valued sheaves is a regular epi category

*Source:* `Mathlib.CategoryTheory.Functor.RegularEpi` (53 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 95.32 Canonical colimits, or functors that are dense at an object

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAt` (141 lines; 9 definitions/instances, 6 results; Joël Riou)

### 95.33 Dense functors

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Dense` (125 lines; 7 definitions/instances, 7 results; Joël Riou)

### 95.34 Characterization of dense functors

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseIff` (148 lines; 6 definitions/instances, 9 results; Joël Riou)

### 95.35 The right derived functor commutes with the shift

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCommShift` (187 lines; 8 definitions/instances, 2 results; Joël Riou)

### 95.36 Compatibility with shifts of the comparison morphism for the composition of right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCompositionCommShift` (68 lines; 1 definitions/instances, 0 results; Joël Riou)

### 95.37 The Yoneda embedding is dense

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtYoneda` (221 lines; 15 definitions/instances, 1 results; Joël Riou, Bhavik Mehta) · *cites* [Kashiwara2006]

### 95.38 The co-Yoneda embedding is dense

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtCoyoneda` (140 lines; 8 definitions/instances, 2 results; Joël Riou, Bhavik Mehta)

### 95.39 Pointwise left Kan extension along the Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.RestrictedYoneda` (347 lines; 11 definitions/instances, 17 results; Joël Riou, Bhavik Mehta)

### 95.40 `F.op.lan` is a pointwise left Kan extension

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Yoneda` (190 lines; 9 definitions/instances, 5 results; Joël Riou, Bhavik Mehta)

### 95.41 Representably flat functors

*Source:* `Mathlib.CategoryTheory.Functor.Flat` (419 lines; 18 definitions/instances, 18 results; Andrew Yang)

### 95.42 Internal hom in functor categories

*Source:* `Mathlib.CategoryTheory.Functor.FunctorHom` (211 lines; 11 definitions/instances, 9 results; Jack McKoen, Joël Riou)

### 95.43 The range of a dense functor is a strong generator

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.StrongGenerator` (44 lines; 0 definitions/instances, 1 results; Joël Riou)

### 95.44 Type-valued flat functors

*Source:* `Mathlib.CategoryTheory.Functor.TypeValuedFlat` (107 lines; 4 definitions/instances, 2 results; Joël Riou)

### 95.45 Left derived functors are triangulated

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTriangulated` (61 lines; 0 definitions/instances, 1 results; Joël Riou)

### 95.46 Right derived functors are triangulated

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedTriangulated` (61 lines; 0 definitions/instances, 1 results; Joël Riou)

### 95.47 Exactness properties of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Exact` (126 lines; 0 definitions/instances, 7 results; Joël Riou)

## 96. Action

### 96.1 `Action V G`, the category of actions of a monoid `G` inside some category `V`.

*Source:* `Mathlib.CategoryTheory.Action.Basic` (480 lines; 45 definitions/instances, 9 results; Kim Morrison)

### 96.2 Topological subcategories of `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Continuous` (234 lines; 21 definitions/instances, 1 results; Christian Merten)

### 96.3 Constructors for `Action V G` for some concrete categories

*Source:* `Mathlib.CategoryTheory.Action.Concrete` (237 lines; 14 definitions/instances, 9 results; Kim Morrison)

### 96.4 Actions as functors and as categories

*Source:* `Mathlib.CategoryTheory.Action` (215 lines; 16 definitions/instances, 9 results; David Wärn)

### 96.5 Categorical properties of `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Limits` (416 lines; 52 definitions/instances, 16 results; Kim Morrison)

### 96.6 Induced monoidal structure on `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Monoidal` (348 lines; 24 definitions/instances, 22 results; Kim Morrison)

## 97. Monoidal

### 97.1 Monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Category` (1015 lines; 30 definitions/instances, 107 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta, Jakob von Raumer)

- 97.1.1 Simp-normal form for morphisms

### 97.2 Actions from a monoidal category on a category

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.Basic` (698 lines; 22 definitions/instances, 44 results; Robin Carlier) · *cites* [JanelidzeKelly2001]

### 97.3 Functors that are linear with respect to an action

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.LinearFunctor` (364 lines; 12 definitions/instances, 12 results; Robin Carlier)

### 97.4 Lemmas which are consequences of monoidal coherence

*Source:* `Mathlib.CategoryTheory.Monoidal.CoherenceLemmas` (78 lines; 0 definitions/instances, 10 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta, Jakob von Raumer)

### 97.5 (Lax) monoidal functors

*Source:* `Mathlib.CategoryTheory.Monoidal.Functor` (1416 lines; 65 definitions/instances, 91 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta)

### 97.6 Endofunctors as a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.End` (315 lines; 4 definitions/instances, 41 results; Kim Morrison, Andrew Yang)

### 97.7 The free monoidal category over a type

*Source:* `Mathlib.CategoryTheory.Monoidal.Free.Basic` (389 lines; 12 definitions/instances, 15 results; Markus Himmel)

### 97.8 Monoidal natural transformations

*Source:* `Mathlib.CategoryTheory.Monoidal.NaturalTransformation` (240 lines; 20 definitions/instances, 4 results; Kim Morrison)

### 97.9 Monoids as discrete monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Discrete` (108 lines; 5 definitions/instances, 6 results; Kim Morrison)

### 97.10 The monoidal coherence theorem

*Source:* `Mathlib.CategoryTheory.Monoidal.Free.Coherence` (349 lines; 19 definitions/instances, 14 results; Markus Himmel) · *cites* [beylin1996]

### 97.11 Transport a monoidal structure along an equivalence.

*Source:* `Mathlib.CategoryTheory.Monoidal.Transport` (223 lines; 19 definitions/instances, 0 results; Kim Morrison)

### 97.12 Constructing monoidal categories and monoidal functors from multifunctors

*Source:* `Mathlib.CategoryTheory.Monoidal.Multifunctor` (695 lines; 56 definitions/instances, 0 results; Dagur Asgeirsson)

- 97.12.1 Lax monoidal functors
- 97.12.2 Associativity hexagon
- 97.12.3 Left unitality square
- 97.12.4 Right unitality square
- 97.12.5 Oplax monoidal functors
- 97.12.6 Oplax associativity hexagon
- 97.12.7 Oplax left unitality square
- 97.12.8 Oplax right unitality square

### 97.13 Monoidal opposites

*Source:* `Mathlib.CategoryTheory.Monoidal.Opposite` (450 lines; 30 definitions/instances, 75 results; Kim Morrison)

### 97.14 Actions from the monoidal opposite of a category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.Opposites` (467 lines; 8 definitions/instances, 30 results; Robin Carlier)

### 97.15 Actions as monoidal functors to endofunctor categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.End` (225 lines; 7 definitions/instances, 1 results; Robin Carlier)

### 97.16 Braided and symmetric monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Basic` (828 lines; 33 definitions/instances, 53 results; Kim Morrison)

### 97.17 Braided category structures on opposite categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Opposite` (115 lines; 6 definitions/instances, 22 results; Kim Morrison)

### 97.18 Half braidings and the Drinfeld center of a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Center` (412 lines; 24 definitions/instances, 25 results; Kim Morrison)

### 97.19 Monoidal structure on `C ⥤ D` when `D` is monoidal.

*Source:* `Mathlib.CategoryTheory.Monoidal.FunctorCategory` (249 lines; 15 definitions/instances, 13 results; Kim Morrison)

### 97.20 Transport a symmetric monoidal structure along an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Transport` (86 lines; 6 definitions/instances, 0 results; Dagur Asgeirsson)

### 97.21 External product of diagrams in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.ExternalProduct.Basic` (108 lines; 7 definitions/instances, 0 results; Robin Carlier)

### 97.22 Constructing braided categories from natural transformations between multifunctors

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Multifunctor` (264 lines; 22 definitions/instances, 0 results; Dagur Asgeirsson)

- 97.22.1 The forward hexagon identity
- 97.22.2 The reverse hexagon identity

### 97.23 Compatibility lemmas for limits and colimits in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.HasLimits` (71 lines; 1 definitions/instances, 4 results; Jack McKoen)

### 97.24 The monoid on the skeleton of a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Skeleton` (132 lines; 15 definitions/instances, 3 results; Bhavik Mehta)

### 97.25 Closed monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Basic` (535 lines; 26 definitions/instances, 50 results; Kim Morrison, Bhavik Mehta, Daniel Carranza, Joël Riou)

### 97.26 The currying-uncurrying isomorphism between internal homs of a closed monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.InternalCurrying` (92 lines; 3 definitions/instances, 5 results; Daniel Carranza)

### 97.27 `lim : (J ⥤ C) ⥤ C` is lax monoidal when `C` is a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Basic` (109 lines; 1 definitions/instances, 2 results; Kim Morrison)

### 97.28 Transporting a closed monoidal structure along an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Transport` (30 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 97.29 Miscellany about preservation of (co)limits in monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Preserves` (77 lines; 2 definitions/instances, 4 results; Robin Carlier)

### 97.30 Pullbacks and pushouts in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Shapes.Pullback` (170 lines; 1 definitions/instances, 22 results; Jack McKoen)

### 97.31 The category of monoids in a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Mon` (1263 lines; 80 definitions/instances, 65 results; Kim Morrison)

- 97.31.1 Simp set for monoid object tautologies

### 97.32 The category of commutative monoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.CommMon_` (385 lines; 37 definitions/instances, 15 results; Kim Morrison)

### 97.33 Monoid objects internal to monoidal opposites

*Source:* `Mathlib.CategoryTheory.Monoidal.Opposite.Mon` (120 lines; 6 definitions/instances, 0 results; Robin Carlier)

### 97.34 Rigid (autonomous) monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Basic` (736 lines; 31 definitions/instances, 34 results; Jakob von Raumer)

- 97.34.1 Notes

### 97.35 The category of module objects over a monoid object.

*Source:* `Mathlib.CategoryTheory.Monoidal.Mod` (411 lines; 25 definitions/instances, 11 results; Kim Morrison, Paul Lezeau, Robin Carlier)

### 97.36 Transport rigid structures over a monoidal equivalence.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.OfEquivalence` (99 lines; 7 definitions/instances, 0 results; Kim Morrison)

### 97.37 The category of comonoids in a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Comon_` (464 lines; 39 definitions/instances, 16 results; Kim Morrison)

### 97.38 Limits of monoid objects.

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Limits` (125 lines; 11 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 97.39 The category of bimonoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Bimon_` (315 lines; 29 definitions/instances, 16 results; Kim Morrison)

- 97.39.1 The trivial bimonoid
- 97.39.2 Additional lemmas

### 97.40 The category of commutative comonoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.CommComon_` (108 lines; 8 definitions/instances, 3 results; Jacob Reinhold)

### 97.41 The convolution monoid.

*Source:* `Mathlib.CategoryTheory.Monoidal.Conv` (63 lines; 4 definitions/instances, 2 results; Kim Morrison)

### 97.42 Dual Functors for Rigid Categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Functor` (69 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 97.43 The natural monoidal structure on any category with finite (co)products.

*Source:* `Mathlib.CategoryTheory.Monoidal.OfHasFiniteProducts` (144 lines; 2 definitions/instances, 10 results; Kim Morrison, Simon Hudon)

### 97.44 The category of Hopf monoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Hopf_` (465 lines; 4 definitions/instances, 10 results; Kim Morrison)

- 97.44.1 The antipode is an antihomomorphism with respect to both the monoid and comonoid structures.

### 97.45 `Mon (C ⥤ D) ≌ C ⥤ Mon D`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.FunctorCategory` (322 lines; 21 definitions/instances, 0 results; Kim Morrison)

### 97.46 Deriving `RigidCategory` instance for braided and left/right rigid categories.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Braided` (125 lines; 7 definitions/instances, 2 results; Gareth Ma)

### 97.47 Functors from a groupoid into a monoidal closed category form a monoidal closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Groupoid` (97 lines; 5 definitions/instances, 3 results; Antoine Labelle)

### 97.48 Functors from a groupoid into a right/left rigid category form a right/left rigid category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.FunctorCategory` (78 lines; 5 definitions/instances, 0 results; Kim Morrison)

### 97.49 Day's reflection theorem

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Reflection` (245 lines; 6 definitions/instances, 2 results; Dagur Asgeirsson) · *cites* [day1972]

### 97.50 The category of bimodule objects over a pair of monoid objects.

*Source:* `Mathlib.CategoryTheory.Monoidal.Bimod` (1003 lines; 28 definitions/instances, 38 results; Kim Morrison, Oleksandr Manzyuk)

### 97.51 Monoidal structures on wide subcategories

*Source:* `Mathlib.CategoryTheory.Monoidal.Widesubcategory` (111 lines; 8 definitions/instances, 1 results; Gaëtan Serré)

### 97.52 Closed braided monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Braided` (43 lines; 2 definitions/instances, 0 results; Jack McKoen)

### 97.53 Pushout-tensor-products and the braiding

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.PushoutObjObj` (42 lines; 1 definitions/instances, 0 results; Joël Riou)

### 97.54 Preservation of pointwise left Kan extensions by external products

*Source:* `Mathlib.CategoryTheory.Monoidal.ExternalProduct.KanExtension` (151 lines; 6 definitions/instances, 0 results; Robin Carlier)

### 97.55 Day convolution monoidal structure

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution` (1355 lines; 34 definitions/instances, 26 results; Robin Carlier)

- 97.55.1 TODO (@robin-carlier)

### 97.56 Braidings for Day convolution

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.Braided` (211 lines; 3 definitions/instances, 7 results; Robin Carlier)

### 97.57 Day functors

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.DayFunctor` (247 lines; 14 definitions/instances, 10 results; Robin Carlier)

### 97.58 Preadditive monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Preadditive` (384 lines; 13 definitions/instances, 32 results; Kim Morrison)

### 97.59 Categories with chosen finite products

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Basic` (1012 lines; 46 definitions/instances, 100 results; Kim Morrison, Simon Hudon, Adam Topaz, Robin Carlier)

- 97.59.1 Projects

### 97.60 Chosen finite products in `Cat`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Cat` (125 lines; 7 definitions/instances, 15 results; Nicolas Rolland)

### 97.61 Tensor products of cokernels

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Cokernels` (61 lines; 2 definitions/instances, 0 results; Joël Riou)

### 97.62 The category of types is a (symmetric) monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Types.Basic` (134 lines; 3 definitions/instances, 20 results; Michael Jendrusch, Kim Morrison)

### 97.63 The preorder category of a meet-semilattice with a greatest element is Cartesian monoidal

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.InfSemilattice` (51 lines; 1 definitions/instances, 2 results; Sina Hazratpour)

### 97.64 Convert from `Applicative` to `CategoryTheory.Functor.LaxMonoidal`

*Source:* `Mathlib.CategoryTheory.Monoidal.Functor.Types` (41 lines; 1 definitions/instances, 0 results; Vilim Lendvaj)

### 97.65 Functor categories have chosen finite products

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.FunctorCategory` (151 lines; 4 definitions/instances, 16 results; Joël Riou)

### 97.66 `(𝟙_ C ⟶ -)` is a lax monoidal functor to `Type`

*Source:* `Mathlib.CategoryTheory.Monoidal.Types.Coyoneda` (46 lines; 1 definitions/instances, 0 results; Michael Jendrusch, Kim Morrison)

### 97.67 Internal homs for day convolution

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.Closed` (289 lines; 5 definitions/instances, 7 results; Robin Carlier)

### 97.68 Linear monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Linear` (72 lines; 5 definitions/instances, 1 results; Kim Morrison)

### 97.69 Comonoid objects in a Cartesian monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Comon_` (78 lines; 3 definitions/instances, 2 results; Kim Morrison)

### 97.70 `Mon Type u ≌ MonCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.Basic` (139 lines; 10 definitions/instances, 0 results; Kim Morrison)

### 97.71 Yoneda embedding of `Mon C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Mon` (483 lines; 28 definitions/instances, 31 results; Markus Himmel, Andrew Yang)

- 97.71.1 Comm monoid objects are internal monoid objects

### 97.72 Cartesian closed categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Cartesian` (144 lines; 8 definitions/instances, 2 results; Bhavik Mehta, Edward Ayers, Thomas Read)

### 97.73 Cartesian closed functors

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Functor` (190 lines; 4 definitions/instances, 8 results; Bhavik Mehta)

### 97.74 Yoneda embedding of `CommMon C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.CommMon_` (40 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 97.75 A Cartesian closed category with zero object is trivial

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Zero` (76 lines; 3 definitions/instances, 0 results; Bhavik Mehta)

### 97.76 Module objects in cartesian monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Mod` (134 lines; 6 definitions/instances, 7 results; Paul Lezeau, Christian Merten)

### 97.77 A closed monoidal category is enriched in itself

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Enrichment` (87 lines; 0 definitions/instances, 7 results; Daniel Carranza, Joël Riou)

### 97.78 Functors to Type are closed.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorToTypes` (77 lines; 5 definitions/instances, 0 results; Jack McKoen)

### 97.79 The category of groups in a Cartesian monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Grp` (769 lines; 52 definitions/instances, 54 results; Markus Himmel)

- 97.79.1 `Grp C` is cartesian-monoidal

### 97.80 Leibniz constructions associated to monoidal categories.

*Source:* `Mathlib.CategoryTheory.Monoidal.PushoutProduct` (335 lines; 14 definitions/instances, 0 results; Jack McKoen)

### 97.81 The category of commutative groups in a Cartesian monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.CommGrp_` (308 lines; 34 definitions/instances, 17 results; Markus Himmel)

### 97.82 Functor categories are monoidal closed

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Basic` (155 lines; 3 definitions/instances, 2 results; Joël Riou)

### 97.83 Monoidal structure on the arrow category of a cartesian closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Arrow` (171 lines; 0 definitions/instances, 8 results; Jack McKoen)

### 97.84 `Grp (Type u) ≌ GrpCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.Grp` (76 lines; 5 definitions/instances, 0 results; Markus Himmel)

### 97.85 `CommGrp (Type u) ≌ CommGrpCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.CommGrp_` (95 lines; 6 definitions/instances, 4 results; Markus Himmel)

### 97.86 Full monoidal subcategories

*Source:* `Mathlib.CategoryTheory.Monoidal.Subcategory` (205 lines; 16 definitions/instances, 13 results; Antoine Labelle)

### 97.87 Yoneda embedding of `Grp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Grp` (339 lines; 18 definitions/instances, 27 results; Andrew Yang)

### 97.88 Exponential ideals

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Ideal` (334 lines; 9 definitions/instances, 8 results; Bhavik Mehta)

### 97.89 Ring objects in cartesian monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Ring` (259 lines; 23 definitions/instances, 6 results; Joël Riou)

### 97.90 `CartesianMonoidalCategory` for `Over X`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Over` (322 lines; 7 definitions/instances, 45 results; Andrew Yang)

### 97.91 Cartesian closure of Type

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Types` (84 lines; 5 definitions/instances, 0 results; Bhavik Mehta)

### 97.92 Yoneda embedding of `RingCatObj C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Ring` (90 lines; 4 definitions/instances, 3 results; Joël Riou)

### 97.93 The Yoneda embedding for monoid objects for locally small categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.ShrinkYoneda` (115 lines; 6 definitions/instances, 6 results; Christian Merten)

### 97.94 Yoneda embedding of `CommGrp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.CommGrp_` (68 lines; 4 definitions/instances, 0 results; Yaël Dillies)

### 97.95 Normal subgroup objects

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Normal` (120 lines; 5 definitions/instances, 3 results; Thomas Browning, Christian Merten)

### 97.96 Functors into a complete monoidal closed category form a monoidal closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Complete` (96 lines; 7 definitions/instances, 0 results; Dagur Asgeirsson)

### 97.97 Tensor product of colimits

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Colimits` (88 lines; 4 definitions/instances, 0 results; Joël Riou)

### 97.98 Limits in `Grp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.GrpLimits` (60 lines; 5 definitions/instances, 0 results; Thomas Browning, Christian Merten)

### 97.99 `Mon (ModuleCat R) ≌ AlgCat R`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Module` (240 lines; 6 definitions/instances, 1 results; Kim Morrison)

### 97.100 Tor, the left-derived functor of tensor product

*Source:* `Mathlib.CategoryTheory.Monoidal.Tor` (68 lines; 2 definitions/instances, 2 results; Kim Morrison)

## 98. Localization

### 98.1 Construction of the localized category

*Source:* `Mathlib.CategoryTheory.Localization.Construction` (379 lines; 21 definitions/instances, 9 results; Joël Riou) · *cites* [gabriel-zisman-1967]

### 98.2 Predicate for localized categories

*Source:* `Mathlib.CategoryTheory.Localization.Predicate` (551 lines; 40 definitions/instances, 27 results; Joël Riou)

### 98.3 Morphism properties equipped with a localized category

*Source:* `Mathlib.CategoryTheory.Localization.HasLocalization` (86 lines; 6 definitions/instances, 0 results; Joël Riou)

### 98.4 Localization functors are preserved through equivalences

*Source:* `Mathlib.CategoryTheory.Localization.Equivalence` (141 lines; 3 definitions/instances, 4 results; Joël Riou)

### 98.5 Localization of product categories

*Source:* `Mathlib.CategoryTheory.Localization.Prod` (152 lines; 4 definitions/instances, 5 results; Joël Riou)

### 98.6 Lifting of bifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Bifunctor` (201 lines; 13 definitions/instances, 4 results; Joël Riou)

### 98.7 Localization of the opposite category

*Source:* `Mathlib.CategoryTheory.Localization.Opposite` (95 lines; 4 definitions/instances, 3 results; Joël Riou)

### 98.8 Calculus of fractions

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions` (1010 lines; 40 definitions/instances, 60 results; Joël Riou) · *cites* [gabriel-zisman-1967]

### 98.9 Morphisms of localizers

*Source:* `Mathlib.CategoryTheory.Localization.LocalizerMorphism` (442 lines; 34 definitions/instances, 14 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.10 Lemmas on fractions

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.Fractions` (343 lines; 18 definitions/instances, 7 results; Joël Riou)

### 98.11 Composition of localization functors

*Source:* `Mathlib.CategoryTheory.Localization.Composition` (134 lines; 1 definitions/instances, 2 results; Joël Riou)

### 98.12 Localization of product categories

*Source:* `Mathlib.CategoryTheory.Localization.Pi` (106 lines; 2 definitions/instances, 0 results; Joël Riou)

### 98.13 Localization of quotient categories

*Source:* `Mathlib.CategoryTheory.Localization.Quotient` (99 lines; 3 definitions/instances, 1 results; Joël Riou)

### 98.14 Localization of adjunctions

*Source:* `Mathlib.CategoryTheory.Localization.Adjunction` (164 lines; 3 definitions/instances, 6 results; Joël Riou)

### 98.15 Bijections between morphisms in two localized categories

*Source:* `Mathlib.CategoryTheory.Localization.HomEquiv` (176 lines; 3 definitions/instances, 14 results; Joël Riou)

### 98.16 Resolutions for a morphism of localizers

*Source:* `Mathlib.CategoryTheory.Localization.Resolution` (449 lines; 26 definitions/instances, 26 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.17 The calculus of fractions deduced from an adjunction

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.OfAdjunction` (133 lines; 0 definitions/instances, 10 results; Joël Riou)

### 98.18 Shrinking morphisms in localized categories

*Source:* `Mathlib.CategoryTheory.Localization.SmallHom` (385 lines; 9 definitions/instances, 24 results; Joël Riou)

### 98.19 Lifting of trifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Trifunctor` (232 lines; 10 definitions/instances, 3 results; Joël Riou)

### 98.20 Essential surjectivity of the functor induced on composable arrows

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.ComposableArrows` (60 lines; 0 definitions/instances, 2 results; Joël Riou, Andrew Yang)

### 98.21 Locally small localizations

*Source:* `Mathlib.CategoryTheory.Localization.LocallySmall` (83 lines; 2 definitions/instances, 1 results; Joël Riou)

### 98.22 Lifting of quadrifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Quadrifunctor` (183 lines; 7 definitions/instances, 2 results; Dagur Asgeirsson)

### 98.23 Localization of monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Basic` (464 lines; 20 definitions/instances, 33 results; Joël Riou, Dagur Asgeirsson)

### 98.24 Induction principles for structured and costructured arrows

*Source:* `Mathlib.CategoryTheory.Localization.StructuredArrow` (144 lines; 1 definitions/instances, 3 results; Joël Riou)

### 98.25 Universal property of localized monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Functor` (162 lines; 6 definitions/instances, 4 results; Dagur Asgeirsson)

### 98.26 Localization of symmetric monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Braided` (154 lines; 6 definitions/instances, 6 results; Dagur Asgeirsson)

### 98.27 Localization of natural transformations to preadditive categories

*Source:* `Mathlib.CategoryTheory.Localization.Preadditive` (48 lines; 0 definitions/instances, 2 results; Joël Riou)

### 98.28 Derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Basic` (215 lines; 12 definitions/instances, 4 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.29 Constructor for derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Constructor` (142 lines; 1 definitions/instances, 3 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.30 Functorial resolutions give derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.OfFunctorialResolutions` (135 lines; 2 definitions/instances, 6 results; Joël Riou)

### 98.31 Derivability structures deduced from localized equivalences

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.OfLocalizedEquivalences` (185 lines; 0 definitions/instances, 8 results; Joël Riou)

### 98.32 Product of derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Product` (75 lines; 2 definitions/instances, 0 results; Joël Riou) · *cites* [KahnMaltsiniotis2008], [riou-2025]

### 98.33 Bousfield localization

*Source:* `Mathlib.CategoryTheory.Localization.Bousfield` (298 lines; 10 definitions/instances, 22 results; Joël Riou)

- 98.33.1 Left Bousfield localization
- 98.33.2 Right Bousfield localization
- 98.33.3 Bousfield localization and adjunctions

### 98.34 Existence of pointwise left derived functors via derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.PointwiseLeftDerived` (132 lines; 2 definitions/instances, 5 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.35 Existence of pointwise right derived functors via derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.PointwiseRightDerived` (133 lines; 2 definitions/instances, 5 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 98.36 Deriving functors using a derivability structure

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Derives` (158 lines; 1 definitions/instances, 8 results; Joël Riou)

### 98.37 The preadditive category structure on the localized category

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.Preadditive` (370 lines; 16 definitions/instances, 20 results; Joël Riou)

### 98.38 The localized category has finite products

*Source:* `Mathlib.CategoryTheory.Localization.FiniteProducts` (139 lines; 10 definitions/instances, 6 results; Joël Riou)

### 98.39 Localization of linear categories

*Source:* `Mathlib.CategoryTheory.Localization.Linear` (101 lines; 6 definitions/instances, 2 results; Joël Riou)

### 98.40 Certain quotient categories are localizations

*Source:* `Mathlib.CategoryTheory.Localization.OfQuotient` (114 lines; 1 definitions/instances, 4 results; Joël Riou)

### 98.41 Shrinking morphisms in localized categories equipped with shifts

*Source:* `Mathlib.CategoryTheory.Localization.SmallShiftedHom` (478 lines; 17 definitions/instances, 22 results; Joël Riou)

### 98.42 Localization of triangulated categories

*Source:* `Mathlib.CategoryTheory.Localization.Triangulated` (266 lines; 10 definitions/instances, 8 results; Joël Riou) · *cites* [verdier1996]

### 98.43 ObjectProperty.isLocal is stable under transfinite compositions

*Source:* `Mathlib.CategoryTheory.Localization.BousfieldTransfiniteComposition` (77 lines; 2 definitions/instances, 0 results; Joël Riou)

### 98.44 Triangulated derived functors using derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.DerivesTriangulated` (91 lines; 0 definitions/instances, 2 results; Joël Riou)

## 99. Galois

### 99.1 Definition and basic properties of Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.Basic` (454 lines; 27 definitions/instances, 23 results; Christian Merten)

### 99.2 Galois objects in Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.GaloisObjects` (216 lines; 10 definitions/instances, 15 results; Christian Merten)

### 99.3 Decomposition of objects into connected components and applications

*Source:* `Mathlib.CategoryTheory.Galois.Decomposition` (329 lines; 6 definitions/instances, 16 results; Christian Merten)

- 99.3.1 Decomposition in connected components
- 99.3.2 Galois representative of fiber

### 99.4 Pro-Representability of fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.Prorepresentability` (472 lines; 22 definitions/instances, 19 results; Christian Merten)

- 99.4.1 Isomorphism between `Aut F` and `AutGalois F`

### 99.5 Topology of fundamental group

*Source:* `Mathlib.CategoryTheory.Galois.Topology` (226 lines; 12 definitions/instances, 10 results; Christian Merten)

### 99.6 Universal property of fundamental group

*Source:* `Mathlib.CategoryTheory.Galois.IsFundamentalgroup` (294 lines; 8 definitions/instances, 14 results; Christian Merten)

### 99.7 Full subcategories of Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.FullSubcategory` (109 lines; 5 definitions/instances, 0 results; Joël Riou)

### 99.8 Examples of Galois categories and fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.Examples` (180 lines; 12 definitions/instances, 3 results; Christian Merten)

### 99.9 Induced functor to finite `Aut F`-sets

*Source:* `Mathlib.CategoryTheory.Galois.Action` (95 lines; 11 definitions/instances, 2 results; Christian Merten)

### 99.10 Fiber functors are (faithfully) full

*Source:* `Mathlib.CategoryTheory.Galois.Full` (120 lines; 1 definitions/instances, 2 results; Christian Merten)

### 99.11 The Galois category of finite sets with a continuous action of a topological group

*Source:* `Mathlib.CategoryTheory.Galois.ContAction` (160 lines; 11 definitions/instances, 4 results; Joël Riou)

### 99.12 Essential surjectivity of fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.EssSurj` (276 lines; 6 definitions/instances, 4 results; Christian Merten)

- 99.12.1 Strategy

### 99.13 Fiber functors induce an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Galois.Equivalence` (100 lines; 6 definitions/instances, 0 results; Christian Merten)

## 100. Category

### 100.1 Category Theory Rule Set

*Source:* `Mathlib.CategoryTheory.Category.Init` (45 lines; 0 definitions/instances, 0 results; Jannis Limperg)

### 100.2 Categories

*Source:* `Mathlib.CategoryTheory.Category.Basic` (406 lines; 10 definitions/instances, 14 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

### 100.3 The Kleisli construction on the Type category

*Source:* `Mathlib.CategoryTheory.Category.KleisliCat` (75 lines; 6 definitions/instances, 3 results; Simon Hudon)

### 100.4 Preorders as categories

*Source:* `Mathlib.CategoryTheory.Category.Preorder` (276 lines; 15 definitions/instances, 18 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

### 100.5 Basic API for ULift

*Source:* `Mathlib.CategoryTheory.Category.ULift` (209 lines; 22 definitions/instances, 4 results; Adam Topaz)

- 100.5.1 ULiftHom
- 100.5.2 AsSmall

### 100.6 Basics on the category of relations

*Source:* `Mathlib.CategoryTheory.Category.RelCat` (160 lines; 11 definitions/instances, 8 results; Kim Morrison, Uni Marx)

### 100.7 Galois connections between preorders are adjunctions.

*Source:* `Mathlib.CategoryTheory.Category.GaloisConnection` (53 lines; 1 definitions/instances, 1 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

### 100.8 The category of pointed types

*Source:* `Mathlib.CategoryTheory.Category.Pointed` (135 lines; 14 definitions/instances, 3 results; Yaël Dillies)

### 100.9 The category of bipointed types

*Source:* `Mathlib.CategoryTheory.Category.Bipointed` (233 lines; 23 definitions/instances, 8 results; Yaël Dillies)

### 100.10 Category of categories

*Source:* `Mathlib.CategoryTheory.Category.Cat` (434 lines; 28 definitions/instances, 45 results; Yury Kudryashov)

### 100.11 The dualizing functor on `Cat`

*Source:* `Mathlib.CategoryTheory.Category.Cat.Op` (52 lines; 3 definitions/instances, 0 results; Jakob von Raumer)

### 100.12 Functorially embedding `Cat` into the category of small categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.AsSmall` (42 lines; 1 definitions/instances, 0 results; Jakob von Raumer)

- 100.12.1 Future Work

### 100.13 The category of types with partial functions

*Source:* `Mathlib.CategoryTheory.Category.PartialFun` (187 lines; 12 definitions/instances, 0 results; Yaël Dillies)

### 100.14 The category of two-pointed types

*Source:* `Mathlib.CategoryTheory.Category.TwoP` (171 lines; 14 definitions/instances, 9 results; Yaël Dillies)

### 100.15 The category of "pairwise intersections".

*Source:* `Mathlib.CategoryTheory.Category.Pairwise` (189 lines; 16 definitions/instances, 0 results; Kim Morrison)

### 100.16 The category of quivers

*Source:* `Mathlib.CategoryTheory.Category.Quiv` (299 lines; 21 definitions/instances, 16 results; Kim Morrison, Emily Riehl, Joël Riou)

### 100.17 Adjunctions related to Cat, the category of categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.Adjunction` (95 lines; 5 definitions/instances, 0 results; Nicolas Rolland)

- 100.17.1 Notes

### 100.18 The category of refl quivers

*Source:* `Mathlib.CategoryTheory.Category.ReflQuiv` (457 lines; 34 definitions/instances, 35 results; Mario Carneiro, Emily Riehl)

### 100.19 Terminal categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.Terminal` (63 lines; 5 definitions/instances, 0 results; Robin Carlier, Emily Riehl)

### 100.20 The Factorisation Category of a Category

*Source:* `Mathlib.CategoryTheory.Category.Factorisation` (139 lines; 15 definitions/instances, 0 results; Jakob von Raumer)

### 100.21 The category of small categories has all small limits.

*Source:* `Mathlib.CategoryTheory.Category.Cat.Limit` (175 lines; 9 definitions/instances, 1 results; Kim Morrison)

### 100.22 Cartesian closed structure on `Cat`

*Source:* `Mathlib.CategoryTheory.Category.Cat.CartesianClosed` (95 lines; 5 definitions/instances, 2 results; Emily Riehl)

### 100.23 The category of small categories has all small colimits.

*Source:* `Mathlib.CategoryTheory.Category.Cat.Colimit` (47 lines; 1 definitions/instances, 0 results; Mario Carneiro, Emily Riehl)

## 101. Small Object

### 101.1 Transfinite iterations of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.Basic` (471 lines; 18 definitions/instances, 27 results; Joël Riou)

- 101.1.1 Note

### 101.2 Extension of a functor from `Set.Iic j` to `Set.Iic (Order.succ j)`

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.ExtendToSucc` (209 lines; 8 definitions/instances, 14 results; Joël Riou)

### 101.3 The functor from `Set.Iic j` deduced from a cocone

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.FunctorOfCocone` (174 lines; 9 definitions/instances, 9 results; Joël Riou)

### 101.4 Existence of the iteration of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.Nonempty` (166 lines; 6 definitions/instances, 3 results; Joël Riou)

### 101.5 Construction for the small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.Construction` (342 lines; 20 definitions/instances, 14 results; Joël Riou)

### 101.6 Limits of inverse systems indexed by well-ordered types

*Source:* `Mathlib.CategoryTheory.SmallObject.WellOrderInductionData` (346 lines; 12 definitions/instances, 5 results; Joël Riou)

### 101.7 The transfinite iteration of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.TransfiniteIteration` (152 lines; 11 definitions/instances, 5 results; Joël Riou)

### 101.8 The left lifting property is stable under transfinite composition

*Source:* `Mathlib.CategoryTheory.SmallObject.TransfiniteCompositionLifting` (303 lines; 8 definitions/instances, 13 results; Joël Riou)

### 101.9 Cardinals that are suitable for the small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.IsCardinalForSmallObjectArgument` (538 lines; 21 definitions/instances, 29 results; Joël Riou)

### 101.10 The small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.Basic` (134 lines; 5 definitions/instances, 2 results; Joël Riou) · *cites* [cartan-eilenberg-1956], [grothendieck-1957], [Quillen1967]

- 101.10.1 Structure of the proof

## 102. Inserter

### 102.1 Inserter categories

*Source:* `Mathlib.CategoryTheory.Inserter.Basic` (130 lines; 9 definitions/instances, 5 results; Robin Carlier)

- 102.1.1 Main constructions

### 102.2 (Co)limits of inserters

*Source:* `Mathlib.CategoryTheory.Inserter.Limits` (175 lines; 12 definitions/instances, 2 results; Robin Carlier)

### 102.3 Inserter categories are accessible

*Source:* `Mathlib.CategoryTheory.Inserter.Accessible` (487 lines; 7 definitions/instances, 13 results; Robin Carlier) · *cites* [positselski2024]

- 102.3.1 TODOs

## 103. Limits

### 103.1 Morphisms of categorical cospans.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Categorical.CatCospanTransform` (464 lines; 19 definitions/instances, 21 results; Robin Carlier)

### 103.2 Categorical pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Categorical.Basic` (857 lines; 29 definitions/instances, 27 results; Robin Carlier)

- 103.2.1 Implementations note:

### 103.3 Walking pairs

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.WalkingPair` (179 lines; 9 definitions/instances, 14 results; Kim Morrison, Bhavik Mehta)

### 103.4 Strong epimorphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.StrongEpi` (163 lines; 7 definitions/instances, 6 results; Markus Himmel)

### 103.5 The colimit type of a functor to types

*Source:* `Mathlib.CategoryTheory.Limits.Types.ColimitType` (366 lines; 16 definitions/instances, 21 results; Joël Riou)

### 103.6 Cones and cocones

*Source:* `Mathlib.CategoryTheory.Limits.Cones` (781 lines; 66 definitions/instances, 7 results; Stephen Morgan, Kim Morrison, Floris van Doorn)

### 103.7 Limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.IsLimit` (712 lines; 43 definitions/instances, 32 results; Reid Barton, Mario Carneiro, Kim Morrison, Floris van Doorn)

### 103.8 Cocones associated to principal segments

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.PrincipalSeg` (39 lines; 1 definitions/instances, 0 results; Joël Riou)

### 103.9 Bicones

*Source:* `Mathlib.CategoryTheory.Limits.Bicones` (168 lines; 12 definitions/instances, 0 results; Andrew Yang)

### 103.10 Initial and terminal objects in a category.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.IsTerminal` (343 lines; 23 definitions/instances, 11 results; Kim Morrison, Bhavik Mehta)

### 103.11 Limits and colimits indexed by `Fin`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.Fin` (41 lines; 2 definitions/instances, 0 results; Joël Riou)

### 103.12 Existence of limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.HasLimits` (852 lines; 48 definitions/instances, 56 results; Reid Barton, Mario Carneiro, Kim Morrison, Floris van Doorn)

### 103.13 Limits in the category of indexed families of objects.

*Source:* `Mathlib.CategoryTheory.Limits.Pi` (145 lines; 6 definitions/instances, 2 results; Kim Morrison)

### 103.14 Preservation and reflection of (co)limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Basic` (594 lines; 34 definitions/instances, 30 results; Kim Morrison, Reid Barton, Bhavik Mehta, Jakob von Raumer)

### 103.15 Categorical (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Products` (741 lines; 50 definitions/instances, 35 results; Kim Morrison, Bhavik Mehta)

### 103.16 Wide pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.WidePullbacks` (469 lines; 35 definitions/instances, 19 results; Bhavik Mehta, Jakob von Raumer)

### 103.17 Limits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.Limits` (267 lines; 13 definitions/instances, 12 results; Kim Morrison, Reid Barton)

### 103.18 Weak limits

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.Basic` (259 lines; 20 definitions/instances, 15 results; Sophie Morel)

### 103.19 Creating (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Creates` (714 lines; 71 definitions/instances, 8 results; Bhavik Mehta)

### 103.20 Limits over essentially small indexing categories

*Source:* `Mathlib.CategoryTheory.Limits.EssentiallySmall` (49 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 103.21 Isomorphisms about functors which preserve (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Limits` (179 lines; 6 definitions/instances, 10 results; Kim Morrison, Bhavik Mehta)

### 103.22 Any small complete category is a preorder

*Source:* `Mathlib.CategoryTheory.Limits.SmallComplete` (80 lines; 1 definitions/instances, 0 results; Bhavik Mehta)

### 103.23 `Discrete PUnit` has limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Unit` (58 lines; 6 definitions/instances, 0 results; Kim Morrison)

### 103.24 A Fubini theorem for categorical (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Fubini` (532 lines; 16 definitions/instances, 15 results; Kim Morrison)

### 103.25 Preserving products

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Products` (151 lines; 8 definitions/instances, 4 results; Kim Morrison, Bhavik Mehta)

### 103.26 Cospan & Span

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Cospan` (353 lines; 20 definitions/instances, 33 results; Kim Morrison, Markus Himmel, Bhavik Mehta)

### 103.27 Initial and terminal objects in a category.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Terminal` (273 lines; 19 definitions/instances, 13 results; Kim Morrison, Bhavik Mehta)

### 103.28 (Co)limits in functor categories.

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Basic` (539 lines; 41 definitions/instances, 22 results; Kim Morrison)

### 103.29 Binary fans and cofans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.BinaryFan` (467 lines; 29 definitions/instances, 25 results; Kim Morrison, Bhavik Mehta)

### 103.30 Connected shapes

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Connected` (41 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 103.31 PullbackCone

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.PullbackCone` (411 lines; 22 definitions/instances, 20 results; Kim Morrison, Markus Himmel, Bhavik Mehta, Andrew Yang, Emily Riehl, Calle Sönne)

### 103.32 Zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ZeroObjects` (292 lines; 21 definitions/instances, 17 results; Kim Morrison, Johan Commelin)

### 103.33 (Co)limits of the skeleton of a category

*Source:* `Mathlib.CategoryTheory.Limits.Skeleton` (75 lines; 8 definitions/instances, 0 results; Fernando Chu)

### 103.34 Existence of wide pullbacks when the target object is terminal

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.WidePullbackOfTerminal` (64 lines; 3 definitions/instances, 1 results; Joël Riou)

### 103.35 Preservations of limits for bifunctors

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Bifunctor` (394 lines; 14 definitions/instances, 10 results; Robin Carlier, Joël Riou)

### 103.36 Preserving terminal object

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Terminal` (154 lines; 7 definitions/instances, 6 results; Bhavik Mehta)

### 103.37 (Co)products in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Products` (77 lines; 4 definitions/instances, 4 results; Markus Himmel)

### 103.38 Constructors for combining (co)fans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.CombinedProducts` (111 lines; 4 definitions/instances, 0 results; Christian Merten)

### 103.39 Initial and terminal objects in the category of functors

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Terminal` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 103.40 Transporting existence of specific limits across equivalences

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Equivalence` (47 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 103.41 Binary (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.BinaryProducts` (467 lines; 25 definitions/instances, 33 results; Kim Morrison, Bhavik Mehta)

### 103.42 Product comparison morphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.ProdComparison` (146 lines; 3 definitions/instances, 9 results; Kim Morrison, Bhavik Mehta)

### 103.43 Strict initial objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.StrictInitial` (269 lines; 13 definitions/instances, 17 results; Bhavik Mehta)

### 103.44 (Co)limits in a preorder category

*Source:* `Mathlib.CategoryTheory.Limits.Preorder` (228 lines; 24 definitions/instances, 6 results; Sina Hazratpour, Joël Riou, Fernando Chu)

### 103.45 Binary Products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 103.46 A product as a binary product

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.PiProd` (77 lines; 2 definitions/instances, 2 results; Dagur Asgeirsson)

### 103.47 Weighted limits

*Source:* `Mathlib.CategoryTheory.Limits.Weighted.HasWeightedLimit` (400 lines; 29 definitions/instances, 17 results; Joël Riou, Yun Liu, Christian Merten, Robin Carlier)

### 103.48 Preserving binary products

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.BinaryProducts` (214 lines; 13 definitions/instances, 8 results; Bhavik Mehta)

### 103.49 Limits and colimits indexed by preorders

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.Basic` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 103.50 Products in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Products` (250 lines; 16 definitions/instances, 15 results; Kim Morrison)

### 103.51 Limits and the category of (co)cones

*Source:* `Mathlib.CategoryTheory.Limits.ConeCategory` (374 lines; 35 definitions/instances, 12 results; Andrew Yang)

### 103.52 HasPullback

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.HasPullback` (498 lines; 21 definitions/instances, 32 results; Kim Morrison, Markus Himmel, Bhavik Mehta, Andrew Yang, Emily Riehl, Calle Sönne)

- 103.52.1 Main results & API

### 103.53 Equalizers and coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Equalizers` (1060 lines; 64 definitions/instances, 63 results; Kim Morrison, Markus Himmel)

### 103.54 (Co)limits on the (strict) Grothendieck Construction

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Grothendieck` (253 lines; 10 definitions/instances, 6 results; Jakob von Raumer)

### 103.55 The pullback of an isomorphism

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Iso` (228 lines; 12 definitions/instances, 32 results; Andrew Yang)

### 103.56 Pasting lemma

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Pasting` (499 lines; 14 definitions/instances, 14 results; Andrew Yang, Calle Sönne)

### 103.57 Constructing pullbacks from binary products and equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Pullbacks` (101 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 103.58 Associativity of pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Assoc` (378 lines; 10 definitions/instances, 16 results; Andrew Yang)

### 103.59 Pullbacks and monomorphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Mono` (407 lines; 30 definitions/instances, 16 results; Bhavik Mehta, Andrew Yang)

### 103.60 Split Equalizers and Coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SplitEqualizer` (233 lines; 14 definitions/instances, 1 results; Jack McKoen)

### 103.61 Wide equalizers and wide coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.WideEqualizers` (736 lines; 53 definitions/instances, 36 results; Bhavik Mehta)

### 103.62 Creation of limits and pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Pullbacks` (39 lines; 0 definitions/instances, 2 results; Christian Merten)

### 103.63 Split coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SplitCoequalizer` (36 lines; 0 definitions/instances, 0 results; Bhavik Mehta)

### 103.64 Equalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Equalizers` (86 lines; 3 definitions/instances, 4 results; Kim Morrison)

### 103.65 Weak equalizers

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakEqualizers` (128 lines; 11 definitions/instances, 5 results; Sophie Morel)

### 103.66 Connected limits

*Source:* `Mathlib.CategoryTheory.Limits.Connected` (235 lines; 14 definitions/instances, 5 results; Bhavik Mehta, Joël Riou)

### 103.67 Constructions related to weakly initial objects

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.WeaklyInitial` (71 lines; 0 definitions/instances, 2 results; Bhavik Mehta)

### 103.68 Preserving (co)equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Equalizers` (253 lines; 15 definitions/instances, 9 results; Bhavik Mehta)

### 103.69 Categories with finite limits.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteLimits` (215 lines; 17 definitions/instances, 2 results; Kim Morrison)

### 103.70 Weak pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakPullbacks` (247 lines; 19 definitions/instances, 10 results; Sophie Morel)

### 103.71 Pullbacks in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Pullbacks` (122 lines; 4 definitions/instances, 8 results; Markus Himmel)

### 103.72 Limits in `C` give colimits in `Cᵒᵖ`.

*Source:* `Mathlib.CategoryTheory.Limits.Opposites` (375 lines; 25 definitions/instances, 23 results; Kim Morrison, Floris van Doorn)

### 103.73 Categorical images

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Images` (1040 lines; 72 definitions/instances, 46 results; Kim Morrison, Markus Himmel)

### 103.74 Limits of eventually constant functors

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.EventuallyConstant` (298 lines; 16 definitions/instances, 18 results; Joël Riou)

### 103.75 Limits in lattice categories are given by infimums and supremums.

*Source:* `Mathlib.CategoryTheory.Limits.Lattice` (210 lines; 10 definitions/instances, 10 results; Kim Morrison, Justus Springer)

### 103.76 Colimits on Grothendieck constructions preserving limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Grothendieck` (116 lines; 2 definitions/instances, 0 results; Jakob von Raumer)

### 103.77 Categories with finite (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteProducts` (78 lines; 4 definitions/instances, 1 results; Kim Morrison)

### 103.78 Pullbacks and pushouts in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Pullbacks` (454 lines; 32 definitions/instances, 30 results; Kim Morrison, Floris van Doorn)

### 103.79 Preservation of filtered colimits and cofiltered limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Filtered` (280 lines; 16 definitions/instances, 12 results; Kim Morrison, Justus Springer)

### 103.80 Equalizers and coequalizers in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Equalizers` (401 lines; 28 definitions/instances, 24 results; Kim Morrison, Floris van Doorn)

### 103.81 Pullback and pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Defs` (417 lines; 12 definitions/instances, 50 results; Kim Morrison, Joël Riou, Calle Sönne)

### 103.82 Filtered colimits of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.ColimitTypeFiltered` (129 lines; 0 definitions/instances, 5 results; Joël Riou)

### 103.83 Images in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Images` (125 lines; 11 definitions/instances, 3 results; Kim Morrison, Reid Barton)

### 103.84 Preservation of finite (co)limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Finite` (274 lines; 22 definitions/instances, 6 results; Andrew Yang)

- 103.84.1 Related results

### 103.85 Forgetful functor from `Over X` preserves cofiltered limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Over` (55 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 103.86 Products and coproducts in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Products` (351 lines; 22 definitions/instances, 26 results; Kim Morrison, Floris van Doorn)

### 103.87 Equalizers as pullbacks of products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Equalizer` (113 lines; 1 definitions/instances, 6 results; Andrew Yang)

### 103.88 Zero morphisms and zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ZeroMorphisms` (692 lines; 37 definitions/instances, 49 results; Kim Morrison)

### 103.89 Pullbacks commute with connected limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Connected` (78 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 103.90 Pullbacks in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Pullbacks` (243 lines; 7 definitions/instances, 16 results; Kim Morrison, Christian Merten)

### 103.91 Products in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Products` (362 lines; 14 definitions/instances, 11 results; Johan Commelin, Reid Barton, Bhavik Mehta)

- 103.91.1 Binary products
- 103.91.2 Arbitrary products

### 103.92 Relation between mono/epi and pullback/pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.EpiMono` (126 lines; 0 definitions/instances, 8 results; Joël Riou)

### 103.93 Creation of finite limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Finite` (227 lines; 29 definitions/instances, 2 results; Markus Himmel)

### 103.94 Lattice Homs that Preserve Limits and Colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Lattice` (108 lines; 14 definitions/instances, 0 results; Brian Nugent)

### 103.95 Limit preservation properties of `Functor.op` and related constructions

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Opposites` (1033 lines; 0 definitions/instances, 176 results; Markus Himmel)

### 103.96 Multi-(co)equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Multiequalizer` (1258 lines; 98 definitions/instances, 60 results; Adam Topaz, Joël Riou)

- 103.96.1 Projects

### 103.97 Preservation of multicoequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Multiequalizer` (140 lines; 10 definitions/instances, 0 results; Joël Riou)

### 103.98 Preservation of zero objects and zero morphisms

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Zero` (196 lines; 9 definitions/instances, 11 results; Markus Himmel)

### 103.99 Ends and coends

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.End` (357 lines; 24 definitions/instances, 20 results; Joël Riou)

### 103.100 Chosen ends and coends

*Source:* `Mathlib.CategoryTheory.Limits.Chosen.End` (179 lines; 14 definitions/instances, 12 results; Dagur Asgeirsson)

### 103.101 Constructing finite products from binary products and terminal.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.FiniteProductsOfBinaryProducts` (302 lines; 4 definitions/instances, 9 results; Bhavik Mehta)

### 103.102 Functor categories have finite limits when the target category does

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Finite` (43 lines; 6 definitions/instances, 0 results; Dagur Asgeirsson)

### 103.103 Kernels and cokernels

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Kernels` (915 lines; 60 definitions/instances, 36 results; Kim Morrison, Markus Himmel)

### 103.104 Definitions and basic properties of regular monomorphisms and epimorphisms.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.RegularMono` (697 lines; 66 definitions/instances, 23 results; Kim Morrison, Bhavik Mehta)

### 103.105 Multiequalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Multiequalizer` (106 lines; 4 definitions/instances, 4 results; Joël Riou)

### 103.106 Limit creation properties of `Functor.op` and related constructions

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Opposites` (662 lines; 88 definitions/instances, 0 results; Christian Merten)

### 103.107 Preserving (co)kernels

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Kernels` (251 lines; 11 definitions/instances, 7 results; Kim Morrison)

### 103.108 Finiteness instances on multi-spans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteMultiequalizer` (80 lines; 4 definitions/instances, 0 results; Andrew Yang)

### 103.109 Kernels and cokernels in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Kernels` (86 lines; 4 definitions/instances, 0 results; Kim Morrison, Floris van Doorn)

### 103.110 Ends and coends in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.End` (186 lines; 11 definitions/instances, 11 results; Dagur Asgeirsson)

### 103.111 Action of bifunctors on cokernels

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.BifunctorCokernel` (106 lines; 2 definitions/instances, 2 results; Joël Riou)

### 103.112 Preservation of coimage-image comparisons

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.AbelianImages` (96 lines; 2 definitions/instances, 5 results; Markus Himmel)

### 103.113 Colimits in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Colimits` (235 lines; 10 definitions/instances, 13 results; Kim Morrison, Reid Barton, Joël Riou)

### 103.114 Cones and limits

*Source:* `Mathlib.CategoryTheory.Limits.Types.Yoneda` (125 lines; 7 definitions/instances, 0 results; Kim Morrison, Reid Barton)

### 103.115 Coproducts in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Coproducts` (362 lines; 16 definitions/instances, 25 results; Kim Morrison)

### 103.116 (Co)kernels in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Kernels` (70 lines; 2 definitions/instances, 4 results; Yaël Dillies, Joël Riou)

### 103.117 If a functor preserves limits, so does the induced functor in the `Over` or `Under` category

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Over` (78 lines; 7 definitions/instances, 0 results; Yaël Dillies, Moisés Herradón Cueto)

### 103.118 `sigmaConst.obj` preserves colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.SigmaConst` (152 lines; 6 definitions/instances, 4 results; Joël Riou)

### 103.119 Biproducts and binary biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Biproducts` (1075 lines; 81 definitions/instances, 53 results; Kim Morrison, Jakob von Raumer)

### 103.120 Multicoequalizers that are pushouts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.MultiequalizerPullback` (87 lines; 1 definitions/instances, 3 results; Joël Riou)

### 103.121 Coequalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Coequalizers` (87 lines; 2 definitions/instances, 3 results; Kim Morrison)

### 103.122 Weak kernels

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakKernels` (139 lines; 10 definitions/instances, 7 results; Sophie Morel)

### 103.123 The morphism comparing a colimit of limits with the corresponding limit of colimits.

*Source:* `Mathlib.CategoryTheory.Limits.ColimitLimit` (220 lines; 7 definitions/instances, 11 results; Kim Morrison, Joël Riou)

### 103.124 `ULift` creates small (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Ulift` (82 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson, Junyan Xu, Sophie Morel)

### 103.125 Binary biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryBiproducts` (1131 lines; 103 definitions/instances, 66 results; Kim Morrison, Jakob von Raumer)

### 103.126 Concrete description of (co)limits in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorToTypes` (48 lines; 0 definitions/instances, 3 results; Markus Himmel)

### 103.127 Preservation of biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Biproducts` (423 lines; 28 definitions/instances, 23 results; Markus Himmel)

### 103.128 Horizontal maps in a pullback square have the same kernel

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Kernels` (54 lines; 0 definitions/instances, 2 results; Joël Riou)

### 103.129 Filtered categories and limits

*Source:* `Mathlib.CategoryTheory.Limits.Filtered` (142 lines; 8 definitions/instances, 6 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.130 Binary (co)products of type-valued functors

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FunctorToTypes` (304 lines; 21 definitions/instances, 22 results; Jack McKoen)

### 103.131 Filtered colimits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.Filtered` (175 lines; 3 definitions/instances, 10 results; Kim Morrison, Reid Barton)

### 103.132 Filtered colimits in concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.Filtered` (48 lines; 0 definitions/instances, 3 results; Dagur Asgeirsson)

### 103.133 Biproducts in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.BinaryBiproducts` (68 lines; 4 definitions/instances, 0 results; Leopold Mayer)

### 103.134 Yoneda preserves certain colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Yoneda` (88 lines; 2 definitions/instances, 1 results; Markus Himmel)

- 103.134.1 See also

### 103.135 Filtered colimits and cofiltered limits in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Filtered` (53 lines; 2 definitions/instances, 2 results; Kim Morrison, Floris van Doorn)

### 103.136 Limits in the category of elements

*Source:* `Mathlib.CategoryTheory.Limits.Elements` (186 lines; 12 definitions/instances, 7 results; Markus Himmel, Emily Riehl)

- 103.136.1 Further results

### 103.137 Categories where inclusions into coproducts are monomorphisms

*Source:* `Mathlib.CategoryTheory.Limits.MonoCoprod` (267 lines; 10 definitions/instances, 13 results; Joël Riou)

### 103.138 The functor from `Set X` to types preserves filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Set` (47 lines; 1 definitions/instances, 0 results; Joël Riou)

### 103.139 Definitions and basic properties of normal monomorphisms and epimorphisms.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.NormalMono.Basic` (324 lines; 24 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 103.140 Limit properties relating to the (co)yoneda embedding.

*Source:* `Mathlib.CategoryTheory.Limits.Yoneda` (251 lines; 25 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 103.141 Functor categories have filtered colimits when the target category does

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Filtered` (37 lines; 2 definitions/instances, 0 results; Markus Himmel)

### 103.142 (Co)limits of functors out of `SingleObj M`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SingleObj` (117 lines; 5 definitions/instances, 1 results; Christian Merten)

### 103.143 Normal mono categories with finite products and kernels have all equalizers.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.NormalMono.Equalizers` (341 lines; 4 definitions/instances, 10 results; Markus Himmel)

### 103.144 (Co)limits in the category of finite types

*Source:* `Mathlib.CategoryTheory.Limits.FintypeCat` (153 lines; 18 definitions/instances, 4 results; Christian Merten)

### 103.145 Ind- and pro- (co)yoneda lemmas

*Source:* `Mathlib.CategoryTheory.Limits.IndYoneda` (347 lines; 12 definitions/instances, 16 results; Christian Merten)

### 103.146 Preserving pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Pullbacks` (346 lines; 18 definitions/instances, 16 results; Bhavik Mehta, Andrew Yang)

### 103.147 Constructing binary product from pullbacks and terminal object.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.BinaryProducts` (235 lines; 10 definitions/instances, 12 results; Bhavik Mehta, Andrew Yang)

### 103.148 Relating monomorphisms and epimorphisms to limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.EpiMono` (80 lines; 4 definitions/instances, 4 results; Bhavik Mehta)

### 103.149 The IPC property

*Source:* `Mathlib.CategoryTheory.Limits.FilteredColimitCommutesProduct` (308 lines; 14 definitions/instances, 6 results; Markus Himmel, Christian Merten) · *cites* [Kashiwara2006]

### 103.150 Facts about (co)limits of functors into concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.Basic` (207 lines; 7 definitions/instances, 15 results; Kim Morrison, Adam Topaz)

### 103.151 Limits involving zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.ZeroObjects` (198 lines; 20 definitions/instances, 16 results; Kim Morrison)

### 103.152 Monomorphisms and epimorphisms in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.EpiMono` (71 lines; 5 definitions/instances, 2 results; Joël Riou)

### 103.153 Preserving images

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Images` (69 lines; 1 definitions/instances, 3 results; Jujian Zhang)

### 103.154 Constructing equalizers from pullbacks and binary products.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Equalizers` (230 lines; 8 definitions/instances, 6 results; Bhavik Mehta, Andrew Yang)

### 103.155 Multicoequalizers in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Multicoequalizer` (133 lines; 2 definitions/instances, 2 results; Joël Riou)

### 103.156 Weighted limits preserve limits on the weight variable

*Source:* `Mathlib.CategoryTheory.Limits.Weighted.PreservesLimit` (188 lines; 16 definitions/instances, 3 results; Joël Riou, Yun Liu, Christian Merten, Robin Carlier, Lyne Moser, Nima Rasekh)

### 103.157 Pullback and pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Basic` (1122 lines; 11 definitions/instances, 91 results; Kim Morrison, Joël Riou, Calle Sönne)

### 103.158 The category of type-valued functors has images

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Images` (59 lines; 4 definitions/instances, 0 results; Dagur Asgeirsson)

### 103.159 Chosen pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.ChosenPullback` (252 lines; 11 definitions/instances, 25 results; Joël Riou, Christian Merten)

### 103.160 Limits and colimits in comma categories

*Source:* `Mathlib.CategoryTheory.Limits.Comma` (373 lines; 50 definitions/instances, 2 results; Bhavik Mehta)

### 103.161 Disjoint coproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.DisjointCoproduct` (259 lines; 16 definitions/instances, 11 results; Bhavik Mehta, Christian Merten)

### 103.162 Equifibered natural transformation

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Equifibered` (154 lines; 6 definitions/instances, 20 results; Andrew Yang)

### 103.163 Leibniz Constructions

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.PullbackObjObj` (605 lines; 22 definitions/instances, 10 results; Joël Riou, Jack McKoen) · *cites* [RiehlVerity2022]

### 103.164 Pushouts in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Pushouts` (385 lines; 14 definitions/instances, 19 results; Joël Riou)

### 103.165 Formal Coproducts

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.Basic` (458 lines; 40 definitions/instances, 23 results; Joël Riou, Kenny Lau)

### 103.166 Final and initial functors

*Source:* `Mathlib.CategoryTheory.Limits.Final` (1244 lines; 63 definitions/instances, 63 results; Kim Morrison, Jakob von Raumer)

- 103.166.1 Naming
- 103.166.2 See also

### 103.167 Kernel pairs

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.KernelPair` (238 lines; 7 definitions/instances, 14 results; Bhavik Mehta)

- 103.167.1 Implementation

### 103.168 Bi-Cartesian squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.BicartesianSq` (359 lines; 5 definitions/instances, 32 results; Kim Morrison, Joël Riou, Calle Sönne)

### 103.169 Conditions for `parallelPair` to be initial

*Source:* `Mathlib.CategoryTheory.Limits.Final.ParallelPair` (64 lines; 0 definitions/instances, 2 results; Dagur Asgeirsson, Joël Riou)

### 103.170 Action of an initial functor on sections

*Source:* `Mathlib.CategoryTheory.Limits.Final.Type` (122 lines; 3 definitions/instances, 3 results; Joël Riou)

### 103.171 An assumption for constructions by transfinite induction

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.HasIterationOfShape` (112 lines; 5 definitions/instances, 4 results; Joël Riou)

### 103.172 Characterization of connected categories using initial/final functors

*Source:* `Mathlib.CategoryTheory.Limits.Final.Connected` (72 lines; 6 definitions/instances, 2 results; Joël Riou)

### 103.173 Colimits of connected index categories

*Source:* `Mathlib.CategoryTheory.Limits.IsConnected` (182 lines; 6 definitions/instances, 9 results; Paul Reichert)

- 103.173.1 Characterization of connected categories by means of the unit-valued functor
- 103.173.2 Final functors preserve connectedness of categories (in both directions)

### 103.174 Limits and colimits in the over and under categories

*Source:* `Mathlib.CategoryTheory.Limits.Over` (167 lines; 22 definitions/instances, 4 results; Johan Commelin, Reid Barton, Bhavik Mehta)

### 103.175 (Co)limit presentations

*Source:* `Mathlib.CategoryTheory.Limits.Presentation` (203 lines; 16 definitions/instances, 4 results; Christian Merten)

### 103.176 Constructing limits from products and equalizers.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.LimitsOfProductsAndEqualizers` (579 lines; 18 definitions/instances, 16 results; Bhavik Mehta, Kim Morrison)

### 103.177 Countable limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Countable` (208 lines; 17 definitions/instances, 4 results; Dagur Asgeirsson)

- 103.177.1 Projects

### 103.178 Universal colimits and van Kampen colimits

*Source:* `Mathlib.CategoryTheory.Limits.VanKampen` (927 lines; 4 definitions/instances, 37 results; Andrew Yang) · *cites* [adhesive2004]

### 103.179 Constructing colimits from finite colimits and filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Filtered` (286 lines; 14 definitions/instances, 5 results; Markus Himmel)

### 103.180 ℕ-indexed products as sequential limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SequentialProduct` (233 lines; 6 definitions/instances, 9 results; Dagur Asgeirsson)

### 103.181 The diagonal object of a morphism.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Diagonal` (555 lines; 18 definitions/instances, 37 results; Andrew Yang)

### 103.182 Limits in full subcategories

*Source:* `Mathlib.CategoryTheory.Limits.FullSubcategory` (173 lines; 12 definitions/instances, 4 results; Markus Himmel)

### 103.183 Limits in concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ConcreteCategory` (379 lines; 11 definitions/instances, 20 results; Joël Riou, Kim Morrison, Adam Topaz)

### 103.184 Reflexive coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Reflexive` (667 lines; 36 definitions/instances, 42 results; Bhavik Mehta, Robin Carlier)

### 103.185 Bundled exact functors

*Source:* `Mathlib.CategoryTheory.Limits.ExactFunctor` (290 lines; 24 definitions/instances, 23 results; Markus Himmel)

### 103.186 Presheaves of types which preserves a limit

*Source:* `Mathlib.CategoryTheory.Limits.Types.PreservesLimit` (148 lines; 5 definitions/instances, 5 results; Joël Riou)

### 103.187 Commutative squares that are pushout or pullback squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Square` (155 lines; 6 definitions/instances, 18 results; Joël Riou)

### 103.188 Preservation of pullback/pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Square` (120 lines; 0 definitions/instances, 10 results; Joël Riou)

### 103.189 Colimit of representables

*Source:* `Mathlib.CategoryTheory.Limits.Presheaf` (495 lines; 18 definitions/instances, 10 results; Bhavik Mehta, Joël Riou) · *cites* [Kashiwara2006]

### 103.190 Preservation of (co)limits in the functor category

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.FunctorCategory` (280 lines; 16 definitions/instances, 8 results; Bhavik Mehta)

### 103.191 Exact (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.HasExactLimitsOfShape` (198 lines; 2 definitions/instances, 8 results; Dagur Asgeirsson, Isaac Hernando, Coleton Kotch, Adam Topaz)

### 103.192 Filtered colimits commute with finite limits.

*Source:* `Mathlib.CategoryTheory.Limits.FilteredColimitCommutesFiniteLimit` (394 lines; 6 definitions/instances, 4 results; Kim Morrison)

### 103.193 Finite-limit-preserving presheaves

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Presheaf` (196 lines; 5 definitions/instances, 5 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.194 The Cech object for formal coproducts

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.Cech` (207 lines; 10 definitions/instances, 6 results; Joël Riou)

### 103.195 Colimits in ModuleCat

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.WithAlgebraicStructures` (85 lines; 0 definitions/instances, 2 results; Jujian Zhang)

### 103.196 Sifted categories

*Source:* `Mathlib.CategoryTheory.Limits.Sifted` (298 lines; 14 definitions/instances, 9 results; Robin Carlier) · *cites* [Adamek_Rosicky_Vitale_2010]

### 103.197 Finally small categories

*Source:* `Mathlib.CategoryTheory.Limits.FinallySmall` (250 lines; 17 definitions/instances, 17 results; Markus Himmel)

### 103.198 Connected limits in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Connected` (217 lines; 20 definitions/instances, 1 results; Johan Commelin, Reid Barton, Bhavik Mehta)

### 103.199 Continuity of functors from well-ordered types

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.WellOrderContinuous` (110 lines; 8 definitions/instances, 1 results; Joël Riou)

### 103.200 Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.IndObject` (217 lines; 13 definitions/instances, 10 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.201 Limits in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Basic` (65 lines; 6 definitions/instances, 0 results; Johan Commelin, Reid Barton, Bhavik Mehta)

### 103.202 There are only `v`-many natural transformations between Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.LocallySmall` (91 lines; 3 definitions/instances, 1 results; Markus Himmel)

### 103.203 Preservation of well order continuous functors

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Preorder` (87 lines; 6 definitions/instances, 1 results; Joël Riou)

### 103.204 Parallel pairs of natural transformations between ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.ParallelPair` (173 lines; 14 definitions/instances, 3 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.205 Ind-objects are closed under filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Indization.FilteredColimits` (167 lines; 1 definitions/instances, 4 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.206 A structure to describe transfinite compositions

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.TransfiniteCompositionOfShape` (146 lines; 7 definitions/instances, 0 results; Joël Riou)

### 103.207 Equalizers of ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Equalizers` (85 lines; 1 definitions/instances, 1 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.208 Ind-objects are closed under products

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Products` (50 lines; 0 definitions/instances, 3 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.209 Functors equifibered over a fixed functor is closed under limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.EquifiberedLimits` (81 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 103.210 (Co)limits in subcategories of comma categories defined by morphism properties

*Source:* `Mathlib.CategoryTheory.Limits.MorphismProperty` (378 lines; 35 definitions/instances, 5 results; Christian Merten)

### 103.211 κ-Filtered colimits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.CardinalFiltered` (92 lines; 0 definitions/instances, 3 results; Robin Carlier)

### 103.212 Morphisms between (co)filtered (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.ConstructLimitMap` (136 lines; 3 definitions/instances, 4 results; Christian Merten)

### 103.213 The category of Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Category` (317 lines; 39 definitions/instances, 2 results; Markus Himmel) · *cites* [Kashiwara2006]

### 103.214 Extradegeneracy for the Cech object

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.ExtraDegeneracy` (98 lines; 6 definitions/instances, 2 results; Joël Riou)

## 104. (Elementary) Sheaf Topos

### 104.1 (Elementary) Sheaf Topos

*Source:* `Mathlib.CategoryTheory.Topos.Sheaf` (234 lines; 9 definitions/instances, 6 results; Edward van de Meent)

- 104.1.1 TODOS:

## 105. Generator

### 105.1 Separating and detecting sets

*Source:* `Mathlib.CategoryTheory.Generator.Basic` (1024 lines; 28 definitions/instances, 121 results; Markus Himmel)

- 105.1.1 Examples

### 105.2 Generators in the category of presheaves

*Source:* `Mathlib.CategoryTheory.Generator.Presheaf` (97 lines; 3 definitions/instances, 4 results; Joël Riou)

### 105.3 Generator of Type

*Source:* `Mathlib.CategoryTheory.Generator.Type` (32 lines; 0 definitions/instances, 1 results; Joël Riou)

### 105.4 Strong generators

*Source:* `Mathlib.CategoryTheory.Generator.StrongGenerator` (160 lines; 1 definitions/instances, 10 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 105.5 Generators of the category of homological complexes

*Source:* `Mathlib.CategoryTheory.Generator.HomologicalComplex` (77 lines; 2 definitions/instances, 2 results; Joël Riou)

### 105.6 Separators in preadditive categories

*Source:* `Mathlib.CategoryTheory.Generator.Preadditive` (83 lines; 0 definitions/instances, 8 results; Markus Himmel)

### 105.7 Generators in the category of sheaves

*Source:* `Mathlib.CategoryTheory.Generator.Sheaf` (72 lines; 3 definitions/instances, 2 results; Joël Riou)

### 105.8 A complete abelian category with enough injectives and a separator has an injective coseparator

*Source:* `Mathlib.CategoryTheory.Generator.Abelian` (63 lines; 0 definitions/instances, 2 results; Markus Himmel)

### 105.9 Separating set in the category of ind-objects

*Source:* `Mathlib.CategoryTheory.Generator.Indization` (50 lines; 0 definitions/instances, 2 results; Markus Himmel)

## 106. Presentable

### 106.1 κ-filtered category

*Source:* `Mathlib.CategoryTheory.Presentable.IsCardinalFiltered` (384 lines; 12 definitions/instances, 18 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.2 Presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.Basic` (517 lines; 19 definitions/instances, 37 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.3 `κ`-filtered categories and `κ`-directed poset

*Source:* `Mathlib.CategoryTheory.Presentable.Directed` (552 lines; 17 definitions/instances, 12 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.4 Colimits of presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.Limits` (205 lines; 1 definitions/instances, 6 results; Joël Riou)

### 106.5 Functors which preserve `κ`-presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.PreservesCardinalPresentable` (63 lines; 4 definitions/instances, 2 results; Joël Riou)

### 106.6 Presentable objects are stable under retracts

*Source:* `Mathlib.CategoryTheory.Presentable.Retracts` (49 lines; 1 definitions/instances, 1 results; Joël Riou)

### 106.7 Finitely Presentable Objects

*Source:* `Mathlib.CategoryTheory.Presentable.Finite` (116 lines; 6 definitions/instances, 10 results; Andrew Yang)

### 106.8 Presentation of a colimit of objects equipped with a presentation

*Source:* `Mathlib.CategoryTheory.Presentable.ColimitPresentation` (155 lines; 9 definitions/instances, 1 results; Christian Merten)

### 106.9 Presentable generators

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalFilteredPresentation` (198 lines; 3 definitions/instances, 12 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.10 Accessible categories are essentially large

*Source:* `Mathlib.CategoryTheory.Presentable.EssentiallyLarge` (70 lines; 0 definitions/instances, 2 results; Joël Riou)

### 106.11 Locally presentable and accessible categories

*Source:* `Mathlib.CategoryTheory.Presentable.LocallyPresentable` (136 lines; 12 definitions/instances, 1 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.12 Presentable objects in discrete categories

*Source:* `Mathlib.CategoryTheory.Presentable.IsDiscrete` (83 lines; 5 definitions/instances, 0 results; Joël Riou)

### 106.13 Presentable objects and adjunctions

*Source:* `Mathlib.CategoryTheory.Presentable.Adjunction` (136 lines; 0 definitions/instances, 10 results; Joël Riou)

### 106.14 `κ`-presentable objects form a dense subcategory

*Source:* `Mathlib.CategoryTheory.Presentable.Dense` (97 lines; 6 definitions/instances, 1 results; Joël Riou)

### 106.15 Locally presentable categories and strong generators

*Source:* `Mathlib.CategoryTheory.Presentable.StrongGenerator` (183 lines; 2 definitions/instances, 7 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.16 The κ-accessible category of κ-directed posets

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalDirectedPoset` (518 lines; 41 definitions/instances, 11 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.17 Presentable objects in Type

*Source:* `Mathlib.CategoryTheory.Presentable.Type` (174 lines; 9 definitions/instances, 4 results; Joël Riou)

### 106.18 Categories of presheaves are locally presentable

*Source:* `Mathlib.CategoryTheory.Presentable.Presheaf` (117 lines; 6 definitions/instances, 1 results; Joël Riou)

### 106.19 Sharply smaller regular cardinals

*Source:* `Mathlib.CategoryTheory.Presentable.SharplyLT.Basic` (603 lines; 17 definitions/instances, 31 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.20 Lemmas about sharply smaller regular cardinals

*Source:* `Mathlib.CategoryTheory.Presentable.SharplyLT.Lemmas` (125 lines; 1 definitions/instances, 6 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.21 The uniformization theorem

*Source:* `Mathlib.CategoryTheory.Presentable.Uniformization` (189 lines; 0 definitions/instances, 5 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.22 Comma categories are accessible

*Source:* `Mathlib.CategoryTheory.Presentable.Comma` (590 lines; 48 definitions/instances, 11 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.23 Accessible functors satisfy the solution set condition

*Source:* `Mathlib.CategoryTheory.Presentable.SolutionSetCondition` (50 lines; 0 definitions/instances, 1 results; Joël Riou, Dagur Asgeirsson) · *cites* [Adamek_Rosicky_1994]

### 106.24 Pure subobjects

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalPure` (254 lines; 9 definitions/instances, 5 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 106.25 The Orthogonal-reflection construction

*Source:* `Mathlib.CategoryTheory.Presentable.OrthogonalReflection` (489 lines; 25 definitions/instances, 21 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 107. Morphism Property

### 107.1 Properties of morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Basic` (770 lines; 43 definitions/instances, 96 results; Andrew Yang)

### 107.2 Compatibilities of properties of morphisms with respect to composition

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Composition` (484 lines; 55 definitions/instances, 31 results; Andrew Yang, Joël Riou, Aras Ergus)

### 107.3 The factorization axiom

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Factorization` (305 lines; 21 definitions/instances, 6 results; Joël Riou)

### 107.4 Small classes of morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.IsSmall` (87 lines; 4 definitions/instances, 1 results; Joël Riou)

### 107.5 Morphism properties from object properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.OfObjectProperty` (74 lines; 3 definitions/instances, 5 results; Justus Springer)

### 107.6 Morphism properties that are inverted by a functor

*Source:* `Mathlib.CategoryTheory.MorphismProperty.IsInvertedBy` (187 lines; 4 definitions/instances, 20 results; Joël Riou)

### 107.7 Classes of morphisms induced on quotient categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Quotient` (78 lines; 2 definitions/instances, 3 results; Joël Riou)

### 107.8 Stability under retracts

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Retract` (116 lines; 10 definitions/instances, 6 results; Jack McKoen)

### 107.9 Morphism properties defined in concrete categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Concrete` (146 lines; 14 definitions/instances, 1 results; Andrew Yang)

### 107.10 Properties of morphisms that are bounded by a cardinal

*Source:* `Mathlib.CategoryTheory.MorphismProperty.HasCardinalLT` (66 lines; 1 definitions/instances, 3 results; Joël Riou)

### 107.11 Subcategories of comma categories defined by morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Comma` (848 lines; 79 definitions/instances, 44 results; Christian Merten)

### 107.12 Relation of morphism properties with limits

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Limits` (1174 lines; 80 definitions/instances, 78 results; Andrew Yang, Joël Riou)

### 107.13 Relatively representable morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Representable` (674 lines; 24 definitions/instances, 47 results; Calle Sönne, Joël Riou, Ravi Vakil)

- 107.13.1 API

### 107.14 Descent of morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Descent` (217 lines; 9 definitions/instances, 18 results; Christian Merten)

### 107.15 Adjunction of pushforward and pullback in `P.Over Q X`

*Source:* `Mathlib.CategoryTheory.MorphismProperty.OverAdjunction` (376 lines; 25 definitions/instances, 7 results; Christian Merten)

### 107.16 Left and right lifting properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LiftingProperty` (204 lines; 11 definitions/instances, 19 results; Jack McKoen, Joël Riou)

### 107.17 The retract argument

*Source:* `Mathlib.CategoryTheory.MorphismProperty.RetractArgument` (73 lines; 2 definitions/instances, 2 results; Joël Riou)

### 107.18 Weak factorization systems

*Source:* `Mathlib.CategoryTheory.MorphismProperty.WeakFactorizationSystem` (75 lines; 1 definitions/instances, 4 results; Joël Riou)

### 107.19 Locality conditions on morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Local` (258 lines; 6 definitions/instances, 18 results; Christian Merten, Andrew Yang)

### 107.20 Local epimorphisms with respect to an object property

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LocalEpi` (133 lines; 7 definitions/instances, 9 results; Christian Merten) · *cites* [Kashiwara2006]

### 107.21 Local closure of morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LocalClosure` (144 lines; 4 definitions/instances, 3 results; Christian Merten)

### 107.22 Classes of morphisms that are stable under transfinite composition

*Source:* `Mathlib.CategoryTheory.MorphismProperty.TransfiniteComposition` (440 lines; 23 definitions/instances, 20 results; Joël Riou)

### 107.23 Stability properties of morphism properties on functor categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.FunctorCategory` (122 lines; 9 definitions/instances, 3 results; Joël Riou)

### 107.24 Ind and pro-properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Ind` (232 lines; 6 definitions/instances, 9 results; Christian Merten)

### 107.25 Sites on `P.Over ⊤ X`

*Source:* `Mathlib.CategoryTheory.MorphismProperty.CommaSites` (118 lines; 0 definitions/instances, 6 results; Christian Merten)

## 108. Triangulated

### 108.1 Triangles

*Source:* `Mathlib.CategoryTheory.Triangulated.Basic` (553 lines; 43 definitions/instances, 18 results; Luke Kershaw)

### 108.2 Rotate

*Source:* `Mathlib.CategoryTheory.Triangulated.Rotate` (146 lines; 9 definitions/instances, 0 results; Luke Kershaw)

### 108.3 The shift on the opposite category of a pretriangulated category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Basic` (360 lines; 5 definitions/instances, 28 results; Joël Riou) · *cites* [verdier1996]

### 108.4 Triangles in the opposite category of a (pre)triangulated category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Triangle` (115 lines; 5 definitions/instances, 0 results; Joël Riou) · *cites* [verdier1996]

### 108.5 The shift on the category of triangles

*Source:* `Mathlib.CategoryTheory.Triangulated.TriangleShift` (195 lines; 7 definitions/instances, 4 results; Joël Riou)

### 108.6 Pretriangulated Categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Pretriangulated` (714 lines; 13 definitions/instances, 60 results; Luke Kershaw, Joël Riou)

### 108.7 Triangulated Categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Triangulated` (389 lines; 13 definitions/instances, 1 results; Joël Riou)

### 108.8 t-structures on triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Basic` (293 lines; 14 definitions/instances, 22 results; Joël Riou) · *cites* [bbd-1982]

### 108.9 The heart of a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Heart` (103 lines; 9 definitions/instances, 3 results; Joël Riou) · *cites* [bbd-1982]

- 108.9.1 TODO (@joelriou)

### 108.10 Weak kernels in pretriangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.WeakKernels` (53 lines; 3 definitions/instances, 0 results; Sophie Morel)

### 108.11 Triangulated functors

*Source:* `Mathlib.CategoryTheory.Triangulated.Functor` (365 lines; 17 definitions/instances, 11 results; Joël Riou)

### 108.12 Abelian subcategories of triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.AbelianSubcategory` (331 lines; 8 definitions/instances, 14 results; Joël Riou) · *cites* [bbd-1982]

### 108.13 Triangulated subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.Subcategory` (729 lines; 36 definitions/instances, 55 results; Joël Riou) · *cites* [verdier1996]

### 108.14 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TruncLTGE` (865 lines; 53 definitions/instances, 65 results; Joël Riou)

### 108.15 Orthogonal of triangulated subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.Orthogonal` (140 lines; 6 definitions/instances, 4 results; Joël Riou)

### 108.16 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TruncLEGT` (391 lines; 32 definitions/instances, 34 results; Joël Riou)

### 108.17 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.ETrunc` (534 lines; 25 definitions/instances, 39 results; Joël Riou)

### 108.18 Induced t-structures

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Induced` (153 lines; 9 definitions/instances, 4 results; Joël Riou)

### 108.19 t-exact functors

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TExact` (77 lines; 3 definitions/instances, 2 results; Joël Riou) · *cites* [bbd-1982]

### 108.20 Generators in triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Generators` (204 lines; 9 definitions/instances, 16 results; Justus Springer) · *cites* [bondal_vandenbergh_2003]

### 108.21 Homological functors

*Source:* `Mathlib.CategoryTheory.Triangulated.HomologicalFunctor` (289 lines; 9 definitions/instances, 18 results; Joël Riou) · *cites* [verdier1996]

### 108.22 Spectral objects in triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.SpectralObject` (313 lines; 13 definitions/instances, 6 results; Joël Riou) · *cites* [verdier1996]

- 108.22.1 TODO (@joelriou)

### 108.23 The pretriangulated structure on the opposite category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Pretriangulated` (205 lines; 3 definitions/instances, 12 results; Joël Riou) · *cites* [verdier1996]

### 108.24 The opposite of a triangulated subcategory

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Subcategory` (82 lines; 6 definitions/instances, 4 results; Joël Riou)

### 108.25 The opposite of a triangulated category is triangulated

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Triangulated` (65 lines; 0 definitions/instances, 0 results; Joël Riou, Justus Springer) · *cites* [verdier1996]

### 108.26 Opposites of functors between pretriangulated categories,

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Functor` (263 lines; 5 definitions/instances, 10 results; Sophie Morel)

### 108.27 Spectral objects attached to t-structures

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.SpectralObject` (162 lines; 6 definitions/instances, 3 results; Joël Riou)

### 108.28 Localizing subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.LocalizingSubcategory` (348 lines; 17 definitions/instances, 8 results; Joël Riou) · *cites* [verdier1996]

### 108.29 The adjoint functor is triangulated

*Source:* `Mathlib.CategoryTheory.Triangulated.Adjunction` (236 lines; 11 definitions/instances, 6 results; Joël Riou, Sophie Morel)

### 108.30 The triangulated equivalence `Cᵒᵖᵒᵖ ≌ C`.

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.OpOp` (209 lines; 10 definitions/instances, 8 results; Joël Riou)

### 108.31 The Yoneda functors are homological

*Source:* `Mathlib.CategoryTheory.Triangulated.Yoneda` (115 lines; 4 definitions/instances, 4 results; Joël Riou)

## 109. Object Property

### 109.1 Properties of objects in a category

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Basic` (220 lines; 14 definitions/instances, 26 results; Joël Riou)

### 109.2 Properties of objects which are closed under isomorphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ClosedUnderIsomorphisms` (112 lines; 6 definitions/instances, 13 results; Joël Riou)

### 109.3 The full subcategory associated to a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FullSubcategory` (193 lines; 20 definitions/instances, 13 results; Kim Morrison, Reid Barton, Joël Riou)

### 109.4 ObjectProperty is a complete lattice

*Source:* `Mathlib.CategoryTheory.ObjectProperty.CompleteLattice` (133 lines; 9 definitions/instances, 10 results; Joël Riou)

### 109.5 Equivalence of full subcategories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Equivalence` (81 lines; 3 definitions/instances, 3 results; Joël Riou)

### 109.6 The opposite of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Opposite` (169 lines; 8 definitions/instances, 22 results; Joël Riou)

### 109.7 Properties of objects that are bounded by a cardinal

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasCardinalLT` (57 lines; 1 definitions/instances, 3 results; Joël Riou)

### 109.8 Object properties transported along morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.InheritedFromHom` (93 lines; 8 definitions/instances, 4 results; Christian Merten)

### 109.9 Smallness of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Small` (297 lines; 22 definitions/instances, 16 results; Joël Riou)

### 109.10 Properties of objects which hold for a zero object

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ContainsZero` (120 lines; 13 definitions/instances, 3 results; Joël Riou)

### 109.11 Orthogonal of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Orthogonal` (125 lines; 6 definitions/instances, 14 results; Joël Riou)

### 109.12 Properties of objects on categories equipped with shift

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Shift` (230 lines; 24 definitions/instances, 16 results; Joël Riou)

### 109.13 Properties of objects which are stable under retracts

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Retract` (176 lines; 12 definitions/instances, 17 results; Dagur Asgeirsson)

### 109.14 Properties of objects in comma categories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Comma` (72 lines; 5 definitions/instances, 1 results; Joël Riou)

### 109.15 Locality conditions on object properties

*Source:* `Mathlib.CategoryTheory.ObjectProperty.SiteLocal` (92 lines; 3 definitions/instances, 5 results; Christian Merten)

### 109.16 Objects that are limits of objects satisfying a certain property

*Source:* `Mathlib.CategoryTheory.ObjectProperty.LimitsOfShape` (273 lines; 16 definitions/instances, 18 results; Joël Riou)

### 109.17 Objects that are colimits of objects satisfying a certain property

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsOfShape` (420 lines; 24 definitions/instances, 31 results; Joël Riou)

### 109.18 Objects that are local with respect to a property of morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Local` (141 lines; 6 definitions/instances, 8 results; Joël Riou)

### 109.19 Properties of objects that are stable under finite products

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FiniteProducts` (225 lines; 12 definitions/instances, 18 results; Joël Riou)

### 109.20 Properties of objects that are closed under finite limits

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FiniteLimits` (86 lines; 8 definitions/instances, 0 results; Joël Riou)

### 109.21 Preservation of limits, as a property of objects in the functor category

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FunctorCategory.PreservesLimits` (260 lines; 21 definitions/instances, 14 results; Joël Riou)

### 109.22 Closure of a property of objects under limits of certain shapes

*Source:* `Mathlib.CategoryTheory.ObjectProperty.LimitsClosure` (256 lines; 12 definitions/instances, 16 results; Joël Riou)

### 109.23 Closure of a property of objects under colimits of certain shapes

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsClosure` (122 lines; 7 definitions/instances, 8 results; Joël Riou)

### 109.24 Properties of objects on preadditive categories equipped with shift

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ShiftAdditive` (41 lines; 1 definitions/instances, 0 results; Joël Riou)

### 109.25 Closure of a property of objects under colimits of bounded cardinality

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsCardinalClosure` (91 lines; 5 definitions/instances, 3 results; Joël Riou)

### 109.26 Closure under binary products

*Source:* `Mathlib.CategoryTheory.ObjectProperty.BinaryProductsClosure` (52 lines; 2 definitions/instances, 2 results; Justus Springer)

### 109.27 Closure operators and shifts

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ClosureShift` (44 lines; 2 definitions/instances, 0 results; Justus Springer)

### 109.28 Exact colimits and preservation of limits

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FunctorCategory.ExactColimits` (82 lines; 4 definitions/instances, 0 results; Joël Riou)

### 109.29 Properties of objects that are closed under subobjects and quotients

*Source:* `Mathlib.CategoryTheory.ObjectProperty.EpiMono` (165 lines; 16 definitions/instances, 8 results; Joël Riou)

### 109.30 Properties of objects that are closed under extensions

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Extensions` (104 lines; 7 definitions/instances, 4 results; Joël Riou)

### 109.31 Finite resolutions by objects satisfying `P : ObjectProperty C`

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasFiniteResolution.Basic` (153 lines; 5 definitions/instances, 11 results; Yongle Hu)

### 109.32 Objects that are (co)kernels of morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Kernels` (172 lines; 12 definitions/instances, 10 results; Justus Springer)

### 109.33 Orthogonals are closed under (co)limits, quotients and subobjects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.OrthogonalLimits` (84 lines; 4 definitions/instances, 0 results; Blake Farman) · *cites* [dickson1966]

### 109.34 Subobjects satisfying a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Subobject` (61 lines; 0 definitions/instances, 1 results; Blake Farman)

### 109.35 Accessibly embedded full subcategories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.IsClosedUnderCardinalFilteredColimits` (97 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 109.36 Ind and pro-properties

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Ind` (161 lines; 4 definitions/instances, 8 results; Christian Merten)

### 109.37 `X` has a projective resolution of length `n` if and only if `X` has projective dimension `≤ n`

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasFiniteResolution.Projective` (47 lines; 0 definitions/instances, 2 results; Yongle Hu)

## 110. Preadditive

### 110.1 Preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.Basic` (383 lines; 19 definitions/instances, 28 results; Markus Himmel, Jakob von Raumer)

### 110.2 Preadditive structure on functor categories

*Source:* `Mathlib.CategoryTheory.Preadditive.FunctorCategory` (109 lines; 5 definitions/instances, 8 results; Johan Commelin)

### 110.3 Constructing a semiadditive structure from binary biproducts

*Source:* `Mathlib.CategoryTheory.Preadditive.OfBiproducts` (138 lines; 3 definitions/instances, 7 results; Markus Himmel)

### 110.4 `SingleObj α` is preadditive when `α` is a ring.

*Source:* `Mathlib.CategoryTheory.Preadditive.SingleObj` (31 lines; 1 definitions/instances, 0 results; Kim Morrison)

### 110.5 Basic facts about biproducts in preadditive categories.

*Source:* `Mathlib.CategoryTheory.Preadditive.Biproducts` (1097 lines; 30 definitions/instances, 64 results; Kim Morrison)

### 110.6 Projective objects and categories with enough projectives

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Basic` (273 lines; 21 definitions/instances, 11 results; Markus Himmel, Kim Morrison)

### 110.7 Injective objects and categories with enough injectives

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Basic` (375 lines; 27 definitions/instances, 20 results; Jujian Zhang, Kevin Buzzard)

### 110.8 Preservation of projective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Preserves` (72 lines; 4 definitions/instances, 3 results; Markus Himmel)

### 110.9 Preservation of injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Preserves` (71 lines; 4 definitions/instances, 3 results; Markus Himmel)

### 110.10 Internal projectivity

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Internal` (64 lines; 4 definitions/instances, 1 results; Dagur Asgeirsson, Jonas van der Schaaf)

### 110.11 Additional results about the `liftToFinset` construction

*Source:* `Mathlib.CategoryTheory.Preadditive.LiftToFinset` (76 lines; 0 definitions/instances, 2 results; Markus Himmel)

### 110.12 Additive Functors

*Source:* `Mathlib.CategoryTheory.Preadditive.AdditiveFunctor` (379 lines; 28 definitions/instances, 30 results; Adam Topaz, Kim Morrison)

### 110.13 The full subcategory of injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.InjectiveObject` (66 lines; 9 definitions/instances, 0 results; Joël Riou)

### 110.14 The comma category is preadditive

*Source:* `Mathlib.CategoryTheory.Preadditive.Comma` (132 lines; 11 definitions/instances, 8 results; Sophie Morel)

### 110.15 If `C` is preadditive, `Cᵒᵖ` has a natural preadditive structure.

*Source:* `Mathlib.CategoryTheory.Preadditive.Opposite` (118 lines; 9 definitions/instances, 10 results; Kim Morrison, Adam Topaz, Johan Commelin, Joël Riou)

### 110.16 Pulling back a preadditive structure along a fully faithful functor

*Source:* `Mathlib.CategoryTheory.Preadditive.Transfer` (71 lines; 1 definitions/instances, 2 results; Jakob von Raumer)

### 110.17 Preadditive structure on algebras over a monad

*Source:* `Mathlib.CategoryTheory.Preadditive.EndoFunctor` (110 lines; 4 definitions/instances, 0 results; Julian Kuelshammer)

### 110.18 Preadditive structure on algebras over a monad

*Source:* `Mathlib.CategoryTheory.Preadditive.EilenbergMoore` (112 lines; 4 definitions/instances, 0 results; Julian Kuelshammer)

### 110.19 Homotopies in the arrow category

*Source:* `Mathlib.CategoryTheory.Preadditive.FreydCategory.Homotopy` (231 lines; 28 definitions/instances, 0 results; Sophie Morel)

### 110.20 The right Freyd category

*Source:* `Mathlib.CategoryTheory.Preadditive.FreydCategory.RightFreyd` (207 lines; 22 definitions/instances, 5 results; Sophie Morel)

### 110.21 Characterization of projective objects in terms of lifting properties

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.LiftingProperties` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 110.22 Characterization of injective objects in terms of lifting properties

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.LiftingProperties` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 110.23 Left exactness of functors between preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.LeftExact` (220 lines; 2 definitions/instances, 10 results; Markus Himmel, Jakob von Raumer)

### 110.24 Matrices over a category.

*Source:* `Mathlib.CategoryTheory.Preadditive.Mat` (624 lines; 39 definitions/instances, 22 results; Kim Morrison)

- 110.24.1 The additive envelope

### 110.25 The Yoneda embedding for preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Basic` (169 lines; 15 definitions/instances, 2 results; Markus Himmel)

### 110.26 Commutative group objects in additive categories.

*Source:* `Mathlib.CategoryTheory.Preadditive.CommGrp_` (98 lines; 6 definitions/instances, 1 results; Markus Himmel)

### 110.27 Projective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Projective` (64 lines; 0 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 110.28 Injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Injective` (65 lines; 0 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 110.29 Injective resolutions

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Resolution` (165 lines; 8 definitions/instances, 6 results; Jujian Zhang, Kim Morrison, Joël Riou)

### 110.30 Projective resolutions

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Resolution` (185 lines; 9 definitions/instances, 6 results; Kim Morrison, Joël Riou)

### 110.31 The Yoneda embedding for preadditive categories preserves limits

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Limits` (58 lines; 4 definitions/instances, 0 results; Markus Himmel)

### 110.32 The category of ind-objects is preadditive

*Source:* `Mathlib.CategoryTheory.Preadditive.Indization` (40 lines; 2 definitions/instances, 0 results; Markus Himmel)

### 110.33 Hom orthogonal families.

*Source:* `Mathlib.CategoryTheory.Preadditive.HomOrthogonal` (216 lines; 4 definitions/instances, 5 results; Kim Morrison)

### 110.34 Schur's lemma

*Source:* `Mathlib.CategoryTheory.Preadditive.Schur` (202 lines; 2 definitions/instances, 11 results; Markus Himmel, Kim Morrison)

## 111. Sites

### 111.1 The cohomology of a sheaf of groups in degree 1

*Source:* `Mathlib.CategoryTheory.Sites.NonabelianCohomology.H1` (215 lines; 14 definitions/instances, 15 results; Joël Riou) · *cites* [frenkel1957]

### 111.2 Presieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Presieve` (453 lines; 23 definitions/instances, 43 results; Bhavik Mehta, Edward Ayers)

### 111.3 Descent data as coalgebras

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentDataAsCoalgebra` (226 lines; 7 definitions/instances, 4 results; Joël Riou, Christian Merten)

- 111.3.1 TODO (@joelriou, @chrisflav)

### 111.4 Sieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Basic` (547 lines; 22 definitions/instances, 64 results; Bhavik Mehta, Edward Ayers)

### 111.5 Functoriality of presieves and sieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Functoriality` (453 lines; 10 definitions/instances, 58 results; Bhavik Mehta, Edward Ayers)

### 111.6 The presheaf associated to a sieve

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Presheaf` (168 lines; 14 definitions/instances, 4 results; Bhavik Mehta, Edward Ayers)

### 111.7 Shrinking sieve functors

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Shrink` (97 lines; 3 definitions/instances, 1 results; Bhavik Mehta, Edward Ayers)

### 111.8 Sieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves` (16 lines; 0 definitions/instances, 0 results; Bhavik Mehta, Edward Ayers)

> ⚠ no module docstring — this section has no source narrative to start from.

### 111.9 Grothendieck topologies

*Source:* `Mathlib.CategoryTheory.Sites.Grothendieck` (679 lines; 47 definitions/instances, 43 results; Bhavik Mehta, Edward Ayers)

### 111.10 Precoverages

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage` (326 lines; 29 definitions/instances, 10 results; Christian Merten)

### 111.11 0-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Zero` (994 lines; 77 definitions/instances, 49 results; Christian Merten)

### 111.12 The sheaf condition for a presieve

*Source:* `Mathlib.CategoryTheory.Sites.IsSheafFor` (1124 lines; 24 definitions/instances, 70 results; Bhavik Mehta)

- 111.12.1 Implementation

### 111.13 Defining precoverages via pre-`0`-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.ZeroFamily` (146 lines; 6 definitions/instances, 6 results; Christian Merten)

### 111.14 The jointly surjective precoverage

*Source:* `Mathlib.CategoryTheory.Sites.JointlySurjective` (139 lines; 6 definitions/instances, 6 results; Christian Merten)

- 111.14.1 Notes

### 111.15 The equalizer diagram sheaf condition for a presieve

*Source:* `Mathlib.CategoryTheory.Sites.EqualizerSheafCondition` (412 lines; 18 definitions/instances, 16 results; Bhavik Mehta)

### 111.16 Sheafification of subpresheafs for precoverages

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage.Subsheaf` (158 lines; 4 definitions/instances, 2 results; Christian Merten)

### 111.17 Sheaves preserve products

*Source:* `Mathlib.CategoryTheory.Sites.Preserves` (165 lines; 1 definitions/instances, 6 results; Dagur Asgeirsson)

### 111.18 Grothendieck pretopologies

*Source:* `Mathlib.CategoryTheory.Sites.Pretopology` (312 lines; 14 definitions/instances, 9 results; Bhavik Mehta)

### 111.19 The Finite Pretopology

*Source:* `Mathlib.CategoryTheory.Sites.Finite` (73 lines; 3 definitions/instances, 3 results; Kenny Lau)

### 111.20 Sheaves of types on a Grothendieck topology

*Source:* `Mathlib.CategoryTheory.Sites.SheafOfTypes` (255 lines; 4 definitions/instances, 17 results; Bhavik Mehta)

### 111.21 Closed sieves

*Source:* `Mathlib.CategoryTheory.Sites.Closed` (304 lines; 6 definitions/instances, 17 results; Bhavik Mehta)

### 111.22 Effective epimorphic sieves

*Source:* `Mathlib.CategoryTheory.Sites.EffectiveEpimorphic` (294 lines; 8 definitions/instances, 8 results; Adam Topaz)

### 111.23 Grothendieck topology generated by a precoverage

*Source:* `Mathlib.CategoryTheory.Sites.PrecoverageToGrothendieck` (343 lines; 6 definitions/instances, 22 results; Adam Topaz, Benoît Guillemet)

### 111.24 Sheaves taking values in a category

*Source:* `Mathlib.CategoryTheory.Sites.Sheaf` (724 lines; 32 definitions/instances, 32 results; Kevin Buzzard, Bhavik Mehta)

### 111.25 Objects which cover the terminal object

*Source:* `Mathlib.CategoryTheory.Sites.CoversTop.Basic` (169 lines; 6 definitions/instances, 7 results; Joël Riou)

### 111.26 The plus construction for presheaves.

*Source:* `Mathlib.CategoryTheory.Sites.Plus` (328 lines; 12 definitions/instances, 15 results; Adam Topaz)

### 111.27 Covers Top

*Source:* `Mathlib.CategoryTheory.Sites.CoversTop` (11 lines; 0 definitions/instances, 0 results; Joël Riou)

> ⚠ no module docstring — this section has no source narrative to start from.

### 111.28 Whiskering sheaves by a functor

*Source:* `Mathlib.CategoryTheory.Sites.Whiskering` (189 lines; 15 definitions/instances, 4 results; Adam Topaz)

### 111.29 The canonical topology on a category

*Source:* `Mathlib.CategoryTheory.Sites.Canonical` (228 lines; 17 definitions/instances, 9 results; Bhavik Mehta)

### 111.30 Coverages

*Source:* `Mathlib.CategoryTheory.Sites.Coverage` (482 lines; 12 definitions/instances, 26 results; Adam Topaz)

- 111.30.1 Main Definitions and Results:

### 111.31 Compatibility of the plus construction with functors

*Source:* `Mathlib.CategoryTheory.Sites.CompatiblePlus` (211 lines; 4 definitions/instances, 7 results; Adam Topaz)

### 111.32 Grothendieck Topology and Sheaves on the Category of Types

*Source:* `Mathlib.CategoryTheory.Sites.Types` (209 lines; 11 definitions/instances, 10 results; Kenny Lau)

### 111.33 1-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.One` (1171 lines; 56 definitions/instances, 46 results; Joël Riou)

### 111.34 Characterization of sheaves using 1-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.IsSheaf` (177 lines; 6 definitions/instances, 6 results; Joël Riou)

### 111.35 Generators of a Grothendieck topology

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage.Generates` (160 lines; 1 definitions/instances, 8 results; Christian Merten)

### 111.36 Grothendieck topology on a topological space

*Source:* `Mathlib.CategoryTheory.Sites.Spaces` (111 lines; 2 definitions/instances, 4 results; Bhavik Mehta)

### 111.37 `1`-hypercovers and (pre)sheaves of types

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.SheafOfTypes` (249 lines; 5 definitions/instances, 11 results; Christian Merten)

### 111.38 The category of `1`-hypercovers up to homotopy

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Homotopy` (324 lines; 14 definitions/instances, 7 results; Christian Merten)

### 111.39 Sheafification

*Source:* `Mathlib.CategoryTheory.Sites.Sheafification` (266 lines; 24 definitions/instances, 18 results; Dagur Asgeirsson)

### 111.40 Sheafification

*Source:* `Mathlib.CategoryTheory.Sites.ConcreteSheafification` (614 lines; 20 definitions/instances, 35 results; Adam Topaz)

### 111.41 Compatibility of sheafification with functors

*Source:* `Mathlib.CategoryTheory.Sites.CompatibleSheafification` (150 lines; 3 definitions/instances, 7 results; Adam Topaz)

### 111.42 Subsheaf of types

*Source:* `Mathlib.CategoryTheory.Sites.Subsheaf` (280 lines; 11 definitions/instances, 11 results; Andrew Yang)

### 111.43 Saturation of a `0`-hypercover

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Saturate` (145 lines; 8 definitions/instances, 2 results; Christian Merten)

### 111.44 The sheaf condition and universal coproducts

*Source:* `Mathlib.CategoryTheory.Sites.CoproductSheafCondition` (110 lines; 1 definitions/instances, 1 results; Christian Merten)

### 111.45 Limits and colimits of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Limits` (257 lines; 17 definitions/instances, 2 results; Adam Topaz)

- 111.45.1 Limits
- 111.45.2 Colimits

### 111.46 The Coherent, Regular and Extensive Grothendieck Topologies

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Basic` (161 lines; 8 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 111.47 The site induced by a morphism property

*Source:* `Mathlib.CategoryTheory.Sites.MorphismProperty` (206 lines; 10 definitions/instances, 19 results; Christian Merten)

### 111.48 Description of the covering sieves of the extensive topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveTopology` (68 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.49 Sheaves for the coherent topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.CoherentSheaves` (76 lines; 1 definitions/instances, 2 results; Adam Topaz)

### 111.50 Description of the covering sieves of the coherent topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.CoherentTopology` (111 lines; 1 definitions/instances, 3 results; Adam Topaz, Nikolas Kuhn)

### 111.51 Connections between the regular, extensive and coherent topologies

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Comparison` (100 lines; 2 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.52 Sheaves for the extensive topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveSheaves` (135 lines; 5 definitions/instances, 4 results; Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 111.53 Reflecting the property of being precoherent

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ReflectsPrecoherent` (48 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.54 Covers in subcanonical topologies

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Subcanonical` (144 lines; 3 definitions/instances, 4 results; Christian Merten)

### 111.55 The sheaf category as a localized category

*Source:* `Mathlib.CategoryTheory.Sites.Localization` (120 lines; 2 definitions/instances, 10 results; Joël Riou)

### 111.56 Sheaves for the regular topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.RegularSheaves` (300 lines; 6 definitions/instances, 17 results; Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 111.57 Description of the covering sieves of the regular topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.RegularTopology` (87 lines; 1 definitions/instances, 2 results; Dagur Asgeirsson)

### 111.58 Reflecting the property of being preregular

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ReflectsPreregular` (44 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.59 Functors which preserve sheafification

*Source:* `Mathlib.CategoryTheory.Sites.PreservesSheafification` (310 lines; 14 definitions/instances, 9 results; Joël Riou)

### 111.60 Adjunctions between categories of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Adjunction` (118 lines; 5 definitions/instances, 3 results; Adam Topaz, Joël Riou)

### 111.61 Colimits in categories of extensive sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveColimits` (74 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.62 Continuous functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.Continuous` (447 lines; 20 definitions/instances, 19 results; Joël Riou, Andrew Yang)

### 111.63 Chosen finite products on sheaves

*Source:* `Mathlib.CategoryTheory.Sites.CartesianMonoidal` (81 lines; 1 definitions/instances, 11 results; Robin Carlier)

### 111.64 Subcanonical Grothendieck topologies

*Source:* `Mathlib.CategoryTheory.Sites.Subcanonical` (330 lines; 6 definitions/instances, 28 results; Dagur Asgeirsson)

### 111.65 Preservation of (co)limits by the sheaf Yoneda functor

*Source:* `Mathlib.CategoryTheory.Sites.PreservesLimits` (70 lines; 8 definitions/instances, 0 results; Dagur Asgeirsson, Jonas van der Schaaf)

### 111.66 Left exactness of sheafification

*Source:* `Mathlib.CategoryTheory.Sites.LeftExact` (344 lines; 23 definitions/instances, 3 results; Adam Topaz)

### 111.67 The category of type-valued sheaves is a regular epi category

*Source:* `Mathlib.CategoryTheory.Sites.RegularEpi` (114 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 111.68 Sheaf categories are Cartesian closed

*Source:* `Mathlib.CategoryTheory.Sites.CartesianClosed` (34 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 111.69 Cover-preserving functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.CoverPreserving` (211 lines; 2 definitions/instances, 10 results; Andrew Yang)

### 111.70 Cech cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.Cech` (71 lines; 3 definitions/instances, 0 results; Joël Riou)

### 111.71 Cocontinuous functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.CoverLifting` (405 lines; 10 definitions/instances, 18 results; Andrew Yang, Joël Riou)

### 111.72 Induced topologies

*Source:* `Mathlib.CategoryTheory.Sites.InducedTopology` (139 lines; 3 definitions/instances, 9 results; Christian Merten)

### 111.73 Locally injective morphisms of (pre)sheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocallyInjective` (259 lines; 13 definitions/instances, 16 results; Joël Riou)

### 111.74 Locally surjective morphisms

*Source:* `Mathlib.CategoryTheory.Sites.LocallySurjective` (500 lines; 19 definitions/instances, 30 results; Andrew Yang, Joël Riou)

### 111.75 Locally bijective morphisms of presheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocallyBijective` (188 lines; 5 definitions/instances, 9 results; Joël Riou)

### 111.76 Locally fully faithful functors into sites

*Source:* `Mathlib.CategoryTheory.Sites.LocallyFullyFaithful` (137 lines; 6 definitions/instances, 8 results; Andrew Yang) · *cites* [caramello2020]

### 111.77 Morphisms of sheaves factor as a locally surjective followed by a locally injective morphism

*Source:* `Mathlib.CategoryTheory.Sites.EpiMono` (143 lines; 8 definitions/instances, 1 results; Joël Riou)

### 111.78 Pullback of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Pullback` (126 lines; 9 definitions/instances, 0 results; Andrew Yang)

### 111.79 Dense subsites

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.Basic` (811 lines; 32 definitions/instances, 41 results; Andrew Yang, Joël Riou)

### 111.80 Equivalence of categories of sheaves with a dense subsite that is 1-hypercover dense

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.OneHypercoverDense` (850 lines; 31 definitions/instances, 29 results; Joël Riou)

### 111.81 The equivalence of categories of sheaves of a dense subsite

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.SheafEquiv` (111 lines; 2 definitions/instances, 1 results; Andrew Yang)

### 111.82 Preserving and reflecting local injectivity and surjectivity

*Source:* `Mathlib.CategoryTheory.Sites.PreservesLocallyBijective` (88 lines; 0 definitions/instances, 6 results; Dagur Asgeirsson)

### 111.83 The constant sheaf

*Source:* `Mathlib.CategoryTheory.Sites.ConstantSheaf` (230 lines; 9 definitions/instances, 12 results; Dagur Asgeirsson)

### 111.84 Global sections of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.GlobalSections` (245 lines; 16 definitions/instances, 11 results; Ben Eltschig)

- 111.84.1 Main definitions / results

### 111.85 Induced Topology

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.InducedTopology` (213 lines; 7 definitions/instances, 6 results; Andrew Yang)

### 111.86 Equivalences of sheaf categories

*Source:* `Mathlib.CategoryTheory.Sites.Equivalence` (326 lines; 17 definitions/instances, 12 results; Dagur Asgeirsson)

### 111.87 Localization

*Source:* `Mathlib.CategoryTheory.Sites.Over` (576 lines; 27 definitions/instances, 31 results; Joël Riou)

### 111.88 Internal hom of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.SheafHom` (254 lines; 7 definitions/instances, 8 results; Joël Riou)

### 111.89 Topology on `Over X` is subcanonical if the base is

*Source:* `Mathlib.CategoryTheory.Sites.SubcanonicalOver` (63 lines; 1 definitions/instances, 0 results; Christian Merten)

### 111.90 CoversTop in over-categories

*Source:* `Mathlib.CategoryTheory.Sites.CoversTop.Over` (38 lines; 0 definitions/instances, 1 results; Justus Springer)

### 111.91 Local properties of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocalProperties` (75 lines; 0 definitions/instances, 2 results; Christian Merten)

### 111.92 Sheaves on Over categories, as a pseudofunctor

*Source:* `Mathlib.CategoryTheory.Sites.PseudofunctorSheafOver` (55 lines; 1 definitions/instances, 0 results; Joël Riou)

### 111.93 Prestacks: descent of morphisms

*Source:* `Mathlib.CategoryTheory.Sites.Descent.IsPrestack` (177 lines; 6 definitions/instances, 3 results; Joël Riou, Christian Merten) · *cites* [giraud1971], [laumon-morel-bailly-2000]

- 111.93.1 Terminological note

### 111.94 Descent data

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentData` (637 lines; 21 definitions/instances, 23 results; Joël Riou, Christian Merten)

- 111.94.1 TODO (@joelriou, @chrisflav)

### 111.95 Categories of coherent sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.SheafComparison` (323 lines; 11 definitions/instances, 14 results; Dagur Asgeirsson)

### 111.96 Stacks: effectiveness of descent

*Source:* `Mathlib.CategoryTheory.Sites.Descent.IsStack` (88 lines; 1 definitions/instances, 4 results; Joël Riou, Christian Merten) · *cites* [giraud1971], [laumon-morel-bailly-2000]

### 111.97 Descent data when we have pullbacks

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentDataPrime` (333 lines; 13 definitions/instances, 14 results; Joël Riou, Christian Merten)

### 111.98 Locally surjective morphisms of coherent sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.LocallySurjective` (156 lines; 0 definitions/instances, 7 results; Dagur Asgeirsson)

### 111.99 Category of sheaves is abelian

*Source:* `Mathlib.CategoryTheory.Sites.Abelian` (59 lines; 4 definitions/instances, 0 results; Adam Topaz, Jujian Zhang)

### 111.100 Coherence and equivalence of categories

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Equivalence` (129 lines; 6 definitions/instances, 6 results; Dagur Asgeirsson)

### 111.101 Limits of epimorphisms in coherent topoi

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.SequentialLimit` (125 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson)

### 111.102 Monoidal category structure on categories of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Monoidal` (227 lines; 8 definitions/instances, 5 results; Joël Riou)

### 111.103 Characterization of (pre)stacks for a precoverage

*Source:* `Mathlib.CategoryTheory.Sites.Descent.Precoverage` (427 lines; 7 definitions/instances, 18 results; Joël Riou)

### 111.104 Points of a site

*Source:* `Mathlib.CategoryTheory.Sites.Point.Basic` (364 lines; 23 definitions/instances, 16 results; Joël Riou)

### 111.105 The category of points of a site

*Source:* `Mathlib.CategoryTheory.Sites.Point.Category` (103 lines; 4 definitions/instances, 7 results; Joël Riou)

### 111.106 Alternative constructor for points

*Source:* `Mathlib.CategoryTheory.Sites.Point.OfIsCofiltered` (186 lines; 10 definitions/instances, 7 results; Joël Riou)

### 111.107 Skyscraper sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Point.Skyscraper` (293 lines; 13 definitions/instances, 12 results; Joël Riou, Brian Nugent)

### 111.108 Conservative families of points

*Source:* `Mathlib.CategoryTheory.Sites.Point.Conservative` (267 lines; 2 definitions/instances, 10 results; Joël Riou)

### 111.109 Points of presheaf toposes

*Source:* `Mathlib.CategoryTheory.Sites.Point.Presheaf` (111 lines; 7 definitions/instances, 1 results; Joël Riou)

### 111.110 Inverse image of a point by a continuous functor

*Source:* `Mathlib.CategoryTheory.Sites.Point.Comap` (77 lines; 3 definitions/instances, 0 results; Joël Riou, Christian Merten)

### 111.111 The image of a point by a cocontinuous functor

*Source:* `Mathlib.CategoryTheory.Sites.Point.Map` (150 lines; 7 definitions/instances, 6 results; Joël Riou)

### 111.112 Local sites

*Source:* `Mathlib.CategoryTheory.Sites.LocalSite` (214 lines; 18 definitions/instances, 6 results; Ben Eltschig)

- 111.112.1 Main definitions / results

### 111.113 Points of `Over` sites

*Source:* `Mathlib.CategoryTheory.Sites.Point.Over` (99 lines; 2 definitions/instances, 1 results; Joël Riou)

### 111.114 Mayer-Vietoris squares

*Source:* `Mathlib.CategoryTheory.Sites.MayerVietorisSquare` (275 lines; 9 definitions/instances, 11 results; Joël Riou)

### 111.115 Fiber functors are monoidal

*Source:* `Mathlib.CategoryTheory.Sites.Point.Monoidal` (135 lines; 8 definitions/instances, 4 results; Joël Riou)

### 111.116 Monoidal structure on sheaves using enough points

*Source:* `Mathlib.CategoryTheory.Sites.Point.IsMonoidalW` (65 lines; 1 definitions/instances, 1 results; Joël Riou)

### 111.117 Sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.Basic` (175 lines; 9 definitions/instances, 8 results; Joël Riou)

### 111.118 Long exact sequence for sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.ExactSequences` (158 lines; 4 definitions/instances, 11 results; Brian Nugent)

### 111.119 The Mayer-Vietoris exact sequence in sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.MayerVietoris` (152 lines; 5 definitions/instances, 8 results; Joël Riou)

## 112. Abelian

### 112.1 The abelian image and coimage.

*Source:* `Mathlib.CategoryTheory.Abelian.Images` (109 lines; 6 definitions/instances, 3 results; Markus Himmel, Kim Morrison)

### 112.2 Every NonPreadditiveAbelian category is preadditive

*Source:* `Mathlib.CategoryTheory.Abelian.NonPreadditive` (418 lines; 19 definitions/instances, 26 results; Markus Himmel)

### 112.3 Abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Basic` (883 lines; 48 definitions/instances, 23 results; Markus Himmel, Johan Commelin, Kim Morrison) · *cites* [aluffi2016]

### 112.4 If `D` is abelian, then the functor category `C ⥤ D` is also abelian.

*Source:* `Mathlib.CategoryTheory.Abelian.FunctorCategory` (104 lines; 4 definitions/instances, 2 results; Kim Morrison)

### 112.5 AB axioms in functor categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.FunctorCategory` (40 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson)

### 112.6 Monomorphisms are stable under cobase change

*Source:* `Mathlib.CategoryTheory.Abelian.Monomorphisms` (43 lines; 2 definitions/instances, 0 results; Joël Riou)

### 112.7 The opposite of an abelian category is abelian.

*Source:* `Mathlib.CategoryTheory.Abelian.Opposite` (171 lines; 13 definitions/instances, 8 results; Kim Morrison)

### 112.8 Transferring "abelian-ness" across a functor

*Source:* `Mathlib.CategoryTheory.Abelian.Transfer` (190 lines; 14 definitions/instances, 2 results; Kim Morrison)

### 112.9 Preradicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Basic` (87 lines; 7 definitions/instances, 1 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 112.10 Refinements

*Source:* `Mathlib.CategoryTheory.Abelian.Refinements` (242 lines; 0 definitions/instances, 13 results; Joël Riou)

### 112.11 Serre classes

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Basic` (77 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [serre1958]

### 112.12 Equivalence between subobjects and quotients in an abelian category

*Source:* `Mathlib.CategoryTheory.Abelian.Subobject` (81 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 112.13 Subcategories of abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Subcategory` (67 lines; 3 definitions/instances, 2 results; Justus Springer)

### 112.14 The four and five lemmas

*Source:* `Mathlib.CategoryTheory.Abelian.DiagramLemmas.Four` (361 lines; 0 definitions/instances, 20 results; Markus Himmel, Joël Riou)

### 112.15 Long exact sequence for the kernel and cokernel of a composition

*Source:* `Mathlib.CategoryTheory.Abelian.DiagramLemmas.KernelCokernelComp` (219 lines; 12 definitions/instances, 11 results; Joël Riou)

### 112.16 The exact sequence attached to a pushout square

*Source:* `Mathlib.CategoryTheory.Abelian.CommSq` (163 lines; 2 definitions/instances, 6 results; Joël Riou)

### 112.17 Epimorphisms with an injective kernel

*Source:* `Mathlib.CategoryTheory.Abelian.EpiWithInjectiveKernel` (130 lines; 3 definitions/instances, 4 results; Joël Riou)

### 112.18 The colon construction on preradicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Colon` (198 lines; 17 definitions/instances, 12 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 112.19 Radicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Radical` (87 lines; 3 definitions/instances, 3 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 112.20 Exact sequences in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Exact` (321 lines; 4 definitions/instances, 20 results; Markus Himmel, Adam Topaz, Johan Commelin, Jakob von Raumer)

### 112.21 Short Exact Sequences in Abelian Categories

*Source:* `Mathlib.CategoryTheory.Abelian.ShortExact` (40 lines; 0 definitions/instances, 2 results; Paul Lezeau, Edison Xie)

### 112.22 The class of isomorphisms modulo a Serre class

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.MorphismProperty` (223 lines; 16 definitions/instances, 18 results; Joël Riou)

### 112.23 Orthogonals are closed under extensions, and Dickson's theorem

*Source:* `Mathlib.CategoryTheory.Abelian.OrthogonalClosed` (143 lines; 2 definitions/instances, 3 results; Blake Farman) · *cites* [dickson1966]

### 112.24 Torsion Theory

*Source:* `Mathlib.CategoryTheory.Abelian.TorsionTheory.Basic` (265 lines; 15 definitions/instances, 14 results; Blake Farman) · *cites* [dickson1966], [stenstrom1971], [stenstrom1975]

### 112.25 Bousfield localizations with respect to Serre classes

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Bousfield` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 112.26 Grothendieck Axioms

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Basic` (426 lines; 18 definitions/instances, 20 results; Dagur Asgeirsson, Isaac Hernando, Coleton Kotch, Adam Topaz)

- 112.26.1 Theorems
- 112.26.2 Remarks

### 112.27 Abelian categories with enough injectives have injective resolutions

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Resolution` (361 lines; 21 definitions/instances, 15 results; Jujian Zhang, Kim Morrison)

### 112.28 Abelian categories with enough projectives have projective resolutions

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Resolution` (341 lines; 20 definitions/instances, 14 results; Markus Himmel, Kim Morrison, Jakob von Raumer, Joël Riou)

### 112.29 Left-derived functors

*Source:* `Mathlib.CategoryTheory.Abelian.LeftDerived` (384 lines; 14 definitions/instances, 19 results; Kim Morrison, Riccardo Brasca, Adam Topaz, Jujian Zhang, Joël Riou)

### 112.30 Right-derived functors

*Source:* `Mathlib.CategoryTheory.Abelian.RightDerived` (392 lines; 14 definitions/instances, 19 results; Jujian Zhang, Kim Morrison, Joël Riou)

### 112.31 Pulling back connected colimits

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Connected` (111 lines; 2 definitions/instances, 4 results; Markus Himmel)

### 112.32 Pseudoelements in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Pseudoelements` (457 lines; 14 definitions/instances, 27 results; Markus Himmel)

### 112.33 Flat objects

*Source:* `Mathlib.CategoryTheory.Abelian.Flat.Basic` (99 lines; 5 definitions/instances, 4 results; Joël Riou)

### 112.34 The category of types satisfies Grothendieck's AB5 axiom

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Types` (32 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 112.35 Localization with respect to a Serre class

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Localization` (555 lines; 7 definitions/instances, 38 results; Joël Riou)

### 112.36 Grothendieck categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Basic` (117 lines; 6 definitions/instances, 1 results; Paul Reichert)

- 112.36.1 Theorems

### 112.37 Exactness of colimits

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Colim` (166 lines; 4 definitions/instances, 4 results; Joël Riou)

### 112.38 The category of ind-objects is abelian

*Source:* `Mathlib.CategoryTheory.Abelian.Indization` (49 lines; 2 definitions/instances, 0 results; Markus Himmel)

### 112.39 Injective objects in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Basic` (55 lines; 2 definitions/instances, 1 results; Jakob von Raumer)

### 112.40 Projective objects in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Basic` (53 lines; 2 definitions/instances, 1 results; Jakob von Raumer)

### 112.41 Fullness of restrictions of `preadditiveCoyonedaObj`

*Source:* `Mathlib.CategoryTheory.Abelian.Yoneda` (76 lines; 0 definitions/instances, 2 results; Markus Himmel)

### 112.42 Monomorphisms in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Monomorphisms` (40 lines; 1 definitions/instances, 0 results; Joël Riou)

### 112.43 Subobjects in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Subobject` (144 lines; 1 definitions/instances, 3 results; Joël Riou)

### 112.44 Morphisms to a colimit in a Grothendieck abelian category

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ColimCoyoneda` (241 lines; 5 definitions/instances, 9 results; Joël Riou)

### 112.45 Injective resolutions as cochain complexes indexed by the integers

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Extend` (126 lines; 8 definitions/instances, 4 results; Joël Riou)

### 112.46 Projective resolutions as cochain complexes indexed by the integers

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Extend` (126 lines; 8 definitions/instances, 4 results; Joël Riou)

### 112.47 The homology functor on a Grothendieck abelian category is accessible

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.HomologyFunctorAccessible` (129 lines; 15 definitions/instances, 0 results; Joël Riou)

### 112.48 AB axioms in the category of ind-objects

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Indization` (54 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 112.49 AB axioms in sheaf categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Sheaf` (92 lines; 6 definitions/instances, 1 results; Dagur Asgeirsson, Joël Riou)

### 112.50 Grothendieck abelian categories have enough injectives

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.EnoughInjectives` (383 lines; 14 definitions/instances, 13 results; Joël Riou) · *cites* [grothendieck-1957]

### 112.51 Grothendieck categories have a coseparator

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Coseparator` (34 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 112.52 The category of presheaves of modules is Grothendieck abelian

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.PresheafOfModules` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

### 112.53 The Gabriel-Popescu theorem

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ModuleEmbedding.GabrielPopescu` (164 lines; 5 definitions/instances, 6 results; Markus Himmel) · *cites* [mitchell1981]

### 112.54 Embedding opposites of Grothendieck categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ModuleEmbedding.Opposite` (106 lines; 11 definitions/instances, 3 results; Markus Himmel)

### 112.55 Injective dimension

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Dimension` (423 lines; 10 definitions/instances, 32 results; Nailin Guan)

### 112.56 Projective dimension

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Dimension` (425 lines; 10 definitions/instances, 32 results; Joël Riou, Nailin Guan)

### 112.57 Computing `Ext` using a projective resolution

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Ext` (297 lines; 5 definitions/instances, 21 results; Joël Riou)

### 112.58 Ext

*Source:* `Mathlib.CategoryTheory.Abelian.Ext` (82 lines; 2 definitions/instances, 1 results; Kim Morrison, Adam Topaz)

- 112.58.1 Implementation

### 112.59 Computing `Ext` using an injective resolution

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Ext` (376 lines; 5 definitions/instances, 23 results; Joël Riou)

### 112.60 The category of sheaves of modules is Grothendieck abelian

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.SheafOfModules` (35 lines; 1 definitions/instances, 0 results; Joël Riou)

### 112.61 The Freyd-Mitchell embedding theorem

*Source:* `Mathlib.CategoryTheory.Abelian.FreydMitchell` (174 lines; 11 definitions/instances, 1 results; Markus Himmel) · *cites* [Kashiwara2006]

- 112.61.1 Overview of the proof

### 112.62 Ext in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.HasExt` (44 lines; 1 definitions/instances, 0 results; Joël Riou)


# Category Theory — narrative outline

> Linearised from the import graph of `Mathlib/CategoryTheory` at revision `76aee2b` by `lean-library-ingest`. 1134 modules, 26906 declarations (10923 with docstrings), in 60 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Isomorphisms, and 15 further short topics

## 1. Isomorphisms

### 1.1 Isomorphisms

*Source:* `Mathlib.CategoryTheory.Iso` (532 lines; 17 definitions/instances, 63 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

## 2. Natural transformations

### 2.1 Natural transformations

*Source:* `Mathlib.CategoryTheory.NatTrans` (124 lines; 4 definitions/instances, 3 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

## 3. Conjugate morphisms by isomorphisms

### 3.1 Conjugate morphisms by isomorphisms

*Source:* `Mathlib.CategoryTheory.HomCongr` (105 lines; 4 definitions/instances, 6 results; Yury Kudryashov)

## 4. Cofiltered systems

### 4.1 Cofiltered systems

*Source:* `Mathlib.CategoryTheory.CofilteredSystem` (339 lines; 7 definitions/instances, 21 results; Kyle Miller, Adam Topaz, Rémi Bottinelli, Junyan Xu)

## 5. Natural isomorphisms

### 5.1 Natural isomorphisms

*Source:* `Mathlib.CategoryTheory.NatIso` (255 lines; 7 definitions/instances, 24 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

- 5.1.1 Implementation

## 6. Thin categories

### 6.1 Thin categories

*Source:* `Mathlib.CategoryTheory.Thin` (70 lines; 4 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

## 7. Induced categories and full subcategories

### 7.1 Induced categories and full subcategories

*Source:* `Mathlib.CategoryTheory.InducedCategory` (117 lines; 11 definitions/instances, 1 results; Kim Morrison, Reid Barton, Joël Riou)

## 8. Whiskering

### 8.1 Whiskering

*Source:* `Mathlib.CategoryTheory.Whiskering` (558 lines; 35 definitions/instances, 38 results; Kim Morrison)

## 9. Disjoint union of categories

### 9.1 Disjoint union of categories

*Source:* `Mathlib.CategoryTheory.Sigma.Basic` (253 lines; 21 definitions/instances, 13 results; Bhavik Mehta)

## 10. Essential image of a functor

### 10.1 Essential image of a functor

*Source:* `Mathlib.CategoryTheory.EssentialImage` (236 lines; 17 definitions/instances, 15 results; Bhavik Mehta)

## 11. 2-commutative squares of functors

### 11.1 2-commutative squares of functors

*Source:* `Mathlib.CategoryTheory.CatCommSq` (184 lines; 11 definitions/instances, 4 results; Joël Riou)

## 12. Opposite categories

### 12.1 Opposite categories

*Source:* `Mathlib.CategoryTheory.Opposites` (908 lines; 69 definitions/instances, 67 results; Stephen Morgan, Kim Morrison)

## 13. Dinatural transformations

### 13.1 Dinatural transformations

*Source:* `Mathlib.CategoryTheory.DinatTrans` (71 lines; 3 definitions/instances, 0 results; Andrea Laretto, Fernando Chu)

## 14. Morphisms from equations between objects.

### 14.1 Morphisms from equations between objects.

*Source:* `Mathlib.CategoryTheory.EqToHom` (398 lines; 4 definitions/instances, 50 results; Reid Barton, Kim Morrison)

## 15. Isomorphisms of categories

### 15.1 Isomorphisms of categories

*Source:* `Mathlib.CategoryTheory.IsoCat` (229 lines; 19 definitions/instances, 5 results; Fernando Chu)

## 16. The empty category

### 16.1 The empty category

*Source:* `Mathlib.CategoryTheory.PEmpty` (79 lines; 8 definitions/instances, 1 results; Kim Morrison, Bhavik Mehta)

# Part II. Products

## 17. Cartesian products of categories

### 17.1 Cartesian products of categories

*Source:* `Mathlib.CategoryTheory.Products.Basic` (452 lines; 37 definitions/instances, 15 results; Stephen Morgan, Kim Morrison)

## 18. The associator equivalence for products of categories

### 18.1 The associator equivalence for products of categories

*Source:* `Mathlib.CategoryTheory.Products.Associator` (96 lines; 8 definitions/instances, 0 results; Stephen Morgan, Kim Morrison)

## 19. Lemmas about functors out of product categories.

### 19.1 Lemmas about functors out of product categories.

*Source:* `Mathlib.CategoryTheory.Products.Bifunctor` (57 lines; 0 definitions/instances, 5 results; Stephen Morgan, Kim Morrison)

## 20. The left/right unitor equivalences `1 × C ≌ C` and `C × 1 ≌ C`.

### 20.1 The left/right unitor equivalences `1 × C ≌ C` and `C × 1 ≌ C`.

*Source:* `Mathlib.CategoryTheory.Products.Unitor` (78 lines; 8 definitions/instances, 0 results; Shanghe Chen)

# Part III. The category `Discrete PUnit`, and 5 further short topics

## 21. The category `Discrete PUnit`

### 21.1 The category `Discrete PUnit`

*Source:* `Mathlib.CategoryTheory.PUnit` (96 lines; 4 definitions/instances, 2 results; Kim Morrison, Bhavik Mehta)

## 22. Sums

### 22.1 Binary disjoint unions of categories

*Source:* `Mathlib.CategoryTheory.Sums.Basic` (385 lines; 18 definitions/instances, 28 results; Kim Morrison, Robin Carlier)

### 22.2 Associator for binary disjoint union of categories.

*Source:* `Mathlib.CategoryTheory.Sums.Associator` (203 lines; 13 definitions/instances, 12 results; Kim Morrison, Robin Carlier)

### 22.3 Functors out of sums of categories.

*Source:* `Mathlib.CategoryTheory.Sums.Products` (205 lines; 9 definitions/instances, 7 results; Robin Carlier)

## 23. Fin Category

### 23.1 Finite categories

*Source:* `Mathlib.CategoryTheory.FinCategory.Basic` (74 lines; 8 definitions/instances, 0 results; Kim Morrison)

### 23.2 Finite categories are equivalent to categories in `Type 0`.

*Source:* `Mathlib.CategoryTheory.FinCategory.AsType` (85 lines; 10 definitions/instances, 0 results; Kim Morrison)

## 24. Commutative squares

### 24.1 Commutative squares

*Source:* `Mathlib.CategoryTheory.CommSq` (284 lines; 9 definitions/instances, 16 results; Kim Morrison, Joël Riou)

## 25. The category of commutative squares

### 25.1 The category of commutative squares

*Source:* `Mathlib.CategoryTheory.Square` (385 lines; 28 definitions/instances, 2 results; Joël Riou)

## 26. Wide subcategories

### 26.1 Wide subcategories

*Source:* `Mathlib.CategoryTheory.Widesubcategory` (152 lines; 11 definitions/instances, 5 results; Sina Hazratpour)

# Part IV. Composable Arrows

## 27. Composable arrows

### 27.1 Composable arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Basic` (1098 lines; 52 definitions/instances, 100 results; Joël Riou)

## 28. API for compositions of four arrows

### 28.1 API for compositions of four arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Four` (163 lines; 8 definitions/instances, 16 results; Joël Riou)

## 29. Functors to `ComposableArrows C 1`

### 29.1 Functors to `ComposableArrows C 1`

*Source:* `Mathlib.CategoryTheory.ComposableArrows.One` (50 lines; 2 definitions/instances, 0 results; Joël Riou)

## 30. API for compositions of three arrows

### 30.1 API for compositions of three arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Three` (123 lines; 6 definitions/instances, 9 results; Joël Riou)

## 31. API for compositions of two arrows

### 31.1 API for compositions of two arrows

*Source:* `Mathlib.CategoryTheory.ComposableArrows.Two` (89 lines; 6 definitions/instances, 4 results; Joël Riou)

# Part V. Facts about epimorphisms and monomorphisms, and 25 further short topics

## 32. Facts about epimorphisms and monomorphisms.

### 32.1 Facts about epimorphisms and monomorphisms.

*Source:* `Mathlib.CategoryTheory.EpiMono` (292 lines; 22 definitions/instances, 15 results; Reid Barton, Kim Morrison)

## 33. Balanced categories

### 33.1 Balanced categories

*Source:* `Mathlib.CategoryTheory.Balanced` (60 lines; 2 definitions/instances, 2 results; Markus Himmel)

## 34. Retracts

### 34.1 Retracts

*Source:* `Mathlib.CategoryTheory.Retract` (208 lines; 18 definitions/instances, 4 results; Jack McKoen)

## 35. Connected category

### 35.1 Connected category

*Source:* `Mathlib.CategoryTheory.IsConnected` (508 lines; 23 definitions/instances, 47 results; Bhavik Mehta, Jakob von Raumer)

## 36. Connected components of a category

### 36.1 Connected components of a category

*Source:* `Mathlib.CategoryTheory.ConnectedComponents` (186 lines; 21 definitions/instances, 2 results; Bhavik Mehta)

## 37. Path Category

### 37.1 The category paths on a quiver.

*Source:* `Mathlib.CategoryTheory.PathCategory.Basic` (305 lines; 12 definitions/instances, 17 results; Kim Morrison, Robin Carlier)

- 37.1.1 When the quiver is itself a category

### 37.2 Properties of morphisms in a path category.

*Source:* `Mathlib.CategoryTheory.PathCategory.MorphismProperty` (188 lines; 5 definitions/instances, 16 results; Robin Carlier)

## 38. Endomorphisms

### 38.1 Endomorphisms

*Source:* `Mathlib.CategoryTheory.Endomorphism` (241 lines; 26 definitions/instances, 3 results; Yury Kudryashov, Kim Morrison, Simon Hudon)

## 39. Conjugate morphisms by isomorphisms

### 39.1 Conjugate morphisms by isomorphisms

*Source:* `Mathlib.CategoryTheory.Conj` (124 lines; 2 definitions/instances, 16 results; Yury Kudryashov)

## 40. The core of a category

### 40.1 The core of a category

*Source:* `Mathlib.CategoryTheory.Core` (269 lines; 20 definitions/instances, 14 results; Kim Morrison, Robin Carlier)

## 41. Universe inequalities and essential surjectivity of `uliftFunctor`.

### 41.1 Universe inequalities and essential surjectivity of `uliftFunctor`.

*Source:* `Mathlib.CategoryTheory.UnivLE` (54 lines; 5 definitions/instances, 2 results; Kim Morrison)

## 42. The Yoneda embedding

### 42.1 The Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Yoneda` (1322 lines; 96 definitions/instances, 76 results; Kim Morrison)

## 43. `IsRepresentedBy` predicate

### 43.1 `IsRepresentedBy` predicate

*Source:* `Mathlib.CategoryTheory.RepresentedBy` (131 lines; 3 definitions/instances, 10 results; Christian Merten)

## 44. Equivalence

### 44.1 Equivalence of categories

*Source:* `Mathlib.CategoryTheory.Equivalence` (766 lines; 52 definitions/instances, 51 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

### 44.2 Functoriality of the symmetry of equivalences

*Source:* `Mathlib.CategoryTheory.Equivalence.Symmetry` (118 lines; 7 definitions/instances, 1 results; Robin Carlier)

## 45. Objects of a category up to an isomorphism

### 45.1 Objects of a category up to an isomorphism

*Source:* `Mathlib.CategoryTheory.IsomorphismClasses` (63 lines; 3 definitions/instances, 1 results; Yury Kudryashov)

## 46. Representatives of small categories

### 46.1 Representatives of small categories

*Source:* `Mathlib.CategoryTheory.SmallRepresentatives` (217 lines; 13 definitions/instances, 3 results; Joël Riou)

## 47. Codiscrete categories

### 47.1 Codiscrete categories

*Source:* `Mathlib.CategoryTheory.CodiscreteCategory` (179 lines; 19 definitions/instances, 8 results; Alvaro Belmonte, Joël Riou)

## 48. Single-object category

### 48.1 Single-object category

*Source:* `Mathlib.CategoryTheory.SingleObj` (247 lines; 17 definitions/instances, 8 results; Yury Kudryashov)

## 49. Skeleton of a category

### 49.1 Skeleton of a category

*Source:* `Mathlib.CategoryTheory.Skeletal` (506 lines; 44 definitions/instances, 21 results; Bhavik Mehta)

## 50. Algebras of endofunctors

### 50.1 Algebras of endofunctors

*Source:* `Mathlib.CategoryTheory.Endofunctor.Algebra` (505 lines; 42 definitions/instances, 26 results; Kim Morrison, Bhavik Mehta, Johan Commelin, Reid Barton, Robert Y. Lewis, Joseph Hua)

## 51. Essentially small categories.

### 51.1 Essentially small categories.

*Source:* `Mathlib.CategoryTheory.EssentiallySmall` (319 lines; 35 definitions/instances, 12 results; Kim Morrison)

## 52. The Yoneda functor for locally small categories

### 52.1 The Yoneda functor for locally small categories

*Source:* `Mathlib.CategoryTheory.ShrinkYoneda` (591 lines; 37 definitions/instances, 41 results; Joël Riou)

## 53. Countable categories

### 53.1 Countable categories

*Source:* `Mathlib.CategoryTheory.Countable` (106 lines; 20 definitions/instances, 0 results; Dagur Asgeirsson)

## 54. The restricted Yoneda functor

### 54.1 The restricted Yoneda functor

*Source:* `Mathlib.CategoryTheory.RestrictedYoneda` (80 lines; 5 definitions/instances, 1 results; Joël Riou)

## 55. Discrete

### 55.1 Discrete categories

*Source:* `Mathlib.CategoryTheory.Discrete.Basic` (395 lines; 31 definitions/instances, 16 results; Stephen Morgan, Kim Morrison, Floris van Doorn)

### 55.2 Sums and products of discrete categories.

*Source:* `Mathlib.CategoryTheory.Discrete.SumsProducts` (90 lines; 4 definitions/instances, 0 results; Robin Carlier)

### 55.3 Structured arrows when the target category is discrete

*Source:* `Mathlib.CategoryTheory.Discrete.StructuredArrow` (59 lines; 2 definitions/instances, 0 results; Joël Riou)

## 56. The category of finite types.

### 56.1 The category of finite types.

*Source:* `Mathlib.CategoryTheory.FintypeCat` (326 lines; 30 definitions/instances, 19 results; Bhavik Mehta, Adam Topaz)

## 57. Locally directed gluing

### 57.1 Locally directed gluing

*Source:* `Mathlib.CategoryTheory.LocallyDirected` (72 lines; 3 definitions/instances, 0 results; Andrew Yang)

# Part VI. Fibered Category

## 58. HomLift

### 58.1 HomLift

*Source:* `Mathlib.CategoryTheory.FiberedCategory.HomLift` (287 lines; 21 definitions/instances, 24 results; Paul Lezeau, Calle Sönne)

## 59. Cartesian morphisms

### 59.1 Cartesian morphisms

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Cartesian` (403 lines; 18 definitions/instances, 12 results; Paul Lezeau, Calle Sönne)

- 59.1.1 Implementation

## 60. Co-Cartesian morphisms

### 60.1 Co-Cartesian morphisms

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Cocartesian` (371 lines; 14 definitions/instances, 12 results; Calle Sönne)

- 60.1.1 Implementation

## 61. Fibers of functors

### 61.1 Fibers of functors

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Fiber` (138 lines; 10 definitions/instances, 10 results; Calle Sönne, Paul Lezeau)

## 62. Fibered categories

### 62.1 Fibered categories

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Fibered` (187 lines; 8 definitions/instances, 4 results; Paul Lezeau, Calle Sönne)

- 62.1.1 Implementation

## 63. The bicategory of based categories

### 63.1 The bicategory of based categories

*Source:* `Mathlib.CategoryTheory.FiberedCategory.BasedCategory` (300 lines; 23 definitions/instances, 10 results; Paul Lezeau, Calle Sönne)

## 64. Fibers of functors

### 64.1 Fibers of functors

*Source:* `Mathlib.CategoryTheory.FiberedCategory.HasFibers` (245 lines; 17 definitions/instances, 6 results; Calle Sönne, Paul Lezeau)

- 64.1.1 Main definitions and statements

## 65. The Grothendieck construction gives a fibered category

### 65.1 The Grothendieck construction gives a fibered category

*Source:* `Mathlib.CategoryTheory.FiberedCategory.Grothendieck` (144 lines; 13 definitions/instances, 2 results; Calle Sönne, Fernando Chu, Christian Merten) · *cites* [vistoli2004]

# Part VII. The category of elements; The Grothendieck construction

## 66. The category of elements

### 66.1 The category of elements

*Source:* `Mathlib.CategoryTheory.Elements` (525 lines; 45 definitions/instances, 10 results; Kim Morrison, Joël Riou) · *cites* [riehl2017]

## 67. The Grothendieck construction

### 67.1 The Grothendieck construction

*Source:* `Mathlib.CategoryTheory.Grothendieck` (591 lines; 34 definitions/instances, 18 results; Kim Morrison, Sina Hazratpour)

- 67.1.1 Notable constructions

# Part VIII. Groupoid

## 68. Introduction

### 68.1 Groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid` (213 lines; 22 definitions/instances, 4 results; Reid Barton, Kim Morrison, David Wärn)

- 68.1.1 See also

## 69. Basic properties of groupoids

### 69.1 Basic properties of groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Basic` (51 lines; 1 definitions/instances, 1 results; Rémi Bottinelli)

## 70. Discrete categories are groupoids

### 70.1 Discrete categories are groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Discrete` (28 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson)

## 71. Free groupoid on a quiver

### 71.1 Free groupoid on a quiver

*Source:* `Mathlib.CategoryTheory.Groupoid.FreeGroupoid` (228 lines; 11 definitions/instances, 9 results; Rémi Bottinelli)

## 72. Vertex group

### 72.1 Vertex group

*Source:* `Mathlib.CategoryTheory.Groupoid.VertexGroup` (95 lines; 4 definitions/instances, 1 results; Rémi Bottinelli)

## 73. Subgroupoid

### 73.1 Subgroupoid

*Source:* `Mathlib.CategoryTheory.Groupoid.Subgroupoid` (624 lines; 31 definitions/instances, 70 results; Rémi Bottinelli, Junyan Xu)

## 74. Category of groupoids

### 74.1 Category of groupoids

*Source:* `Mathlib.CategoryTheory.Groupoid.Grpd.Basic` (146 lines; 15 definitions/instances, 4 results; Yury Kudryashov)

## 75. Free groupoid on a category

### 75.1 Free groupoid on a category

*Source:* `Mathlib.CategoryTheory.Groupoid.FreeGroupoidOfCategory` (338 lines; 20 definitions/instances, 30 results; Joseph Hua)

# Part IX. With Terminal

## 76. `WithInitial` and `WithTerminal`

### 76.1 `WithInitial` and `WithTerminal`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Basic` (563 lines; 39 definitions/instances, 5 results; Joseph Tooby-Smith, Adam Topaz)

## 77. `WithTerminal C` and `WithInitial C` are finite whenever `C` is

### 77.1 `WithTerminal C` and `WithInitial C` are finite whenever `C` is

*Source:* `Mathlib.CategoryTheory.WithTerminal.FinCategory` (84 lines; 6 definitions/instances, 0 results; Moisés Herradón Cueto)

## 78. Relations between `Cone`, `WithTerminal` and `Over`

### 78.1 Relations between `Cone`, `WithTerminal` and `Over`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Cone` (264 lines; 18 definitions/instances, 6 results; Moisés Herradón Cueto)

## 79. Further lemmas on `WithTerminal`

### 79.1 Further lemmas on `WithTerminal`

*Source:* `Mathlib.CategoryTheory.WithTerminal.Lemmas` (52 lines; 2 definitions/instances, 0 results; Christian Merten)

# Part X. Pi, and 3 further short topics

## 80. Pi

### 80.1 Categories of indexed families of objects.

*Source:* `Mathlib.CategoryTheory.Pi.Basic` (362 lines; 25 definitions/instances, 10 results; Simon Hudon, Kim Morrison)

### 80.2 The pointwise monoidal structure on the product of families of monoidal categories

*Source:* `Mathlib.CategoryTheory.Pi.Monoidal` (276 lines; 22 definitions/instances, 12 results; Sina Hazratpour)

## 81. Profunctor

### 81.1 Profunctors

*Source:* `Mathlib.CategoryTheory.Profunctor.Basic` (151 lines; 13 definitions/instances, 4 results; Dagur Asgeirsson, Adam Topaz, Adrian Marti)

### 81.2 Composition of Profunctors

*Source:* `Mathlib.CategoryTheory.Profunctor.Comp` (423 lines; 14 definitions/instances, 18 results; Dagur Asgeirsson)

### 81.3 The Profunctor Bicategory

*Source:* `Mathlib.CategoryTheory.Profunctor.Bicategory` (120 lines; 3 definitions/instances, 5 results; Dagur Asgeirsson)

## 82. Markov Category

### 82.1 Markov Categories

*Source:* `Mathlib.CategoryTheory.MarkovCategory.Basic` (80 lines; 3 definitions/instances, 1 results; Jacob Reinhold) · *cites* [cho_jacobs_2019], [fritz2020]

### 82.2 Positive Categories

*Source:* `Mathlib.CategoryTheory.MarkovCategory.Positive` (86 lines; 2 definitions/instances, 0 results; Gaëtan Serré) · *cites* [fritz2020], [moss2023]

## 83. Differential objects in a category.

### 83.1 Differential objects in a category.

*Source:* `Mathlib.CategoryTheory.DifferentialObject` (336 lines; 21 definitions/instances, 8 results; Kim Morrison)

# Part XI. Concrete Category

## 84. Notation for bundling a type into a concrete category

### 84.1 Notation for bundling a type into a concrete category

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Notation` (122 lines; 3 definitions/instances, 0 results; Yaël Dillies)

## 85. Bundled types

### 85.1 Bundled types

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Bundled` (74 lines; 4 definitions/instances, 1 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather)

## 86. Concrete categories

### 86.1 Concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Basic` (210 lines; 7 definitions/instances, 16 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather, Yury Kudryashov, Anne Baanen,) · *cites* [ahrens2017]

## 87. Forgetful functors

### 87.1 Forgetful functors

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Forget` (151 lines; 10 definitions/instances, 6 results; Kim Morrison, Johannes Hölzl, Reid Barton, Sean Leather, Yury Kudryashov, Anne Baanen,) · *cites* [ahrens2017]

## 88. Forgetful functors that reflect isomorphisms

### 88.1 Forgetful functors that reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.ReflectsIso` (47 lines; 2 definitions/instances, 0 results; Kim Morrison)

## 89. Representable functors in concrete categories

### 89.1 Representable functors in concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.Representable` (37 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

## 90. Epi and mono in concrete categories

### 90.1 Epi and mono in concrete categories

*Source:* `Mathlib.CategoryTheory.ConcreteCategory.EpiMono` (197 lines; 6 definitions/instances, 14 results; Joël Riou)

# Part XII. Gluing data

## 91. Gluing data

### 91.1 Gluing data

*Source:* `Mathlib.CategoryTheory.GlueData` (477 lines; 22 definitions/instances, 24 results; Andrew Yang)

# Part XIII. Graded Object

## 92. Introduction

### 92.1 The category of graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject` (501 lines; 32 definitions/instances, 29 results; Kim Morrison, Joël Riou)

## 93. The action of bifunctors on graded objects

### 93.1 The action of bifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Bifunctor` (165 lines; 8 definitions/instances, 3 results; Joël Riou)

## 94. The graded object in a single degree

### 94.1 The graded object in a single degree

*Source:* `Mathlib.CategoryTheory.GradedObject.Single` (91 lines; 6 definitions/instances, 4 results; Joël Riou)

## 95. The action of trifunctors on graded objects

### 95.1 The action of trifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Trifunctor` (630 lines; 24 definitions/instances, 14 results; Joël Riou)

## 96. The associator for actions of bifunctors on graded objects

### 96.1 The associator for actions of bifunctors on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Associator` (93 lines; 1 definitions/instances, 2 results; Joël Riou)

## 97. The left and right unitors

### 97.1 The left and right unitors

*Source:* `Mathlib.CategoryTheory.GradedObject.Unitor` (371 lines; 13 definitions/instances, 14 results; Joël Riou)

## 98. The monoidal category structures on graded objects

### 98.1 The monoidal category structures on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Monoidal` (631 lines; 32 definitions/instances, 26 results; Joël Riou, Kim Morrison)

## 99. The braided and symmetric category structures on graded objects

### 99.1 The braided and symmetric category structures on graded objects

*Source:* `Mathlib.CategoryTheory.GradedObject.Braiding` (188 lines; 4 definitions/instances, 5 results; Joël Riou)

# Part XIV. Join

## 100. Joins of categories

### 100.1 Joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Basic` (652 lines; 34 definitions/instances, 36 results; Robin Carlier)

- 100.1.1 Main constructions

## 101. Opposites of joins of categories

### 101.1 Opposites of joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Opposites` (159 lines; 5 definitions/instances, 14 results; Robin Carlier)

## 102. Embedding of `C ⊕ D` into `C ⋆ D`

### 102.1 Embedding of `C ⊕ D` into `C ⋆ D`

*Source:* `Mathlib.CategoryTheory.Join.Sum` (66 lines; 5 definitions/instances, 2 results; Robin Carlier)

## 103. Pseudofunctoriality of categorical joins

### 103.1 Pseudofunctoriality of categorical joins

*Source:* `Mathlib.CategoryTheory.Join.Pseudofunctor` (197 lines; 4 definitions/instances, 10 results; Robin Carlier)

## 104. (Co)Finality of the inclusions in joins of categories

### 104.1 (Co)Finality of the inclusions in joins of categories

*Source:* `Mathlib.CategoryTheory.Join.Final` (58 lines; 4 definitions/instances, 0 results; Robin Carlier)

# Part XV. Equivalence relations; Extensive categories

## 105. Equivalence relations

### 105.1 Equivalence relations

*Source:* `Mathlib.CategoryTheory.EquivalenceRelation` (304 lines; 26 definitions/instances, 6 results; Benoît Guillemet, Christian Merten)

## 106. Extensive categories

### 106.1 Extensive categories

*Source:* `Mathlib.CategoryTheory.Extensive` (611 lines; 25 definitions/instances, 18 results; Andrew Yang) · *cites* [CARBONI1993145]

# Part XVI. Monad

## 107. Monads

### 107.1 Monads

*Source:* `Mathlib.CategoryTheory.Monad.Basic` (295 lines; 18 definitions/instances, 11 results; Kim Morrison, Bhavik Mehta, Adam Topaz)

## 108. Kleisli category on a (co)monad

### 108.1 Kleisli category on a (co)monad

*Source:* `Mathlib.CategoryTheory.Monad.Kleisli` (144 lines; 11 definitions/instances, 3 results; Wojciech Nawrocki, Bhavik Mehta) · *cites* [riehl2017]

## 109. Convert from `Monad` (i.e. Lean's `Type`-based monads) to `CategoryTheory.Monad`

### 109.1 Convert from `Monad` (i.e. Lean's `Type`-based monads) to `CategoryTheory.Monad`

*Source:* `Mathlib.CategoryTheory.Monad.Types` (77 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Bhavik Mehta)

## 110. Eilenberg-Moore (co)algebras for a (co)monad

### 110.1 Eilenberg-Moore (co)algebras for a (co)monad

*Source:* `Mathlib.CategoryTheory.Monad.Algebra` (334 lines; 24 definitions/instances, 9 results; Kim Morrison, Bhavik Mehta) · *cites* [riehl2017]

## 111. Adjunctions and (co)monads

### 111.1 Adjunctions and (co)monads

*Source:* `Mathlib.CategoryTheory.Monad.Adjunction` (416 lines; 38 definitions/instances, 6 results; Kim Morrison, Bhavik Mehta) · *cites* [riehl2017]

## 112. Limits and colimits in the category of (co)algebras

### 112.1 Limits and colimits in the category of (co)algebras

*Source:* `Mathlib.CategoryTheory.Monad.Limits` (723 lines; 42 definitions/instances, 18 results; Kim Morrison, Bhavik Mehta, Jack McKoen) · *cites* [riehl2017]

## 113. Algebras for the coproduct monad

### 113.1 Algebras for the coproduct monad

*Source:* `Mathlib.CategoryTheory.Monad.Products` (135 lines; 8 definitions/instances, 0 results; Bhavik Mehta)

## 114. The equivalence between `Monad C` and `Mon (C ⥤ C)`.

### 114.1 The equivalence between `Monad C` and `Mon (C ⥤ C)`.

*Source:* `Mathlib.CategoryTheory.Monad.EquivMon` (112 lines; 6 definitions/instances, 1 results; Adam Topaz)

- 114.1.1 Definitions/Theorems

## 115. Special coequalizers associated to a monad

### 115.1 Special coequalizers associated to a monad

*Source:* `Mathlib.CategoryTheory.Monad.Coequalizer` (133 lines; 9 definitions/instances, 3 results; Bhavik Mehta)

## 116. Special equalizers associated to a comonad

### 116.1 Special equalizers associated to a comonad

*Source:* `Mathlib.CategoryTheory.Monad.Equalizer` (138 lines; 9 definitions/instances, 3 results; Jack McKoen)

## 117. Comonadicity theorems

### 117.1 Comonadicity theorems

*Source:* `Mathlib.CategoryTheory.Monad.Comonadicity` (418 lines; 30 definitions/instances, 4 results; Jack McKoen)

## 118. Monadicity theorems

### 118.1 Monadicity theorems

*Source:* `Mathlib.CategoryTheory.Monad.Monadicity` (433 lines; 30 definitions/instances, 4 results; Bhavik Mehta)

# Part XVII. Types

## 119. The category `Type`.

### 119.1 The category `Type`.

*Source:* `Mathlib.CategoryTheory.Types.Basic` (470 lines; 28 definitions/instances, 34 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Dagur Asgeirsson)

- 119.1.1 Implementation

## 120. The functor from `Set X` to types

### 120.1 The functor from `Set X` to types

*Source:* `Mathlib.CategoryTheory.Types.Set` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

## 121. Stability properties of epimorphisms in `Type`

### 121.1 Stability properties of epimorphisms in `Type`

*Source:* `Mathlib.CategoryTheory.Types.Epimorphisms` (39 lines; 1 definitions/instances, 0 results; Joël Riou)

## 122. Stability properties of monomorphisms in `Type`

### 122.1 Stability properties of monomorphisms in `Type`

*Source:* `Mathlib.CategoryTheory.Types.Monomorphisms` (84 lines; 4 definitions/instances, 0 results; Joël Riou)

# Part XVIII. Effective Epi

## 123. Effective epimorphisms

### 123.1 Effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Basic` (287 lines; 19 definitions/instances, 7 results; Adam Topaz)

## 124. Composition of effective epimorphisms

### 124.1 Composition of effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Comp` (146 lines; 7 definitions/instances, 3 results; Dagur Asgeirsson)

## 125. Effectively enough objects in the image of a functor

### 125.1 Effectively enough objects in the image of a functor

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Enough` (77 lines; 7 definitions/instances, 0 results; Dagur Asgeirsson)

## 126. Effective epimorphic families and coproducts

### 126.1 Effective epimorphic families and coproducts

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Coproduct` (120 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

## 127. Functors preserving effective epimorphisms

### 127.1 Functors preserving effective epimorphisms

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Preserves` (298 lines; 25 definitions/instances, 4 results; Dagur Asgeirsson)

## 128. Preserving and reflecting effective epis on extensive categories

### 128.1 Preserving and reflecting effective epis on extensive categories

*Source:* `Mathlib.CategoryTheory.EffectiveEpi.Extensive` (56 lines; 2 definitions/instances, 1 results; Dagur Asgeirsson)

# Part XIX. Subterminal objects

## 129. Subterminal objects

### 129.1 Subterminal objects

*Source:* `Mathlib.CategoryTheory.Subterminal` (172 lines; 10 definitions/instances, 11 results; Bhavik Mehta)

# Part XX. Quotient

## 130. Introduction

### 130.1 Quotient category

*Source:* `Mathlib.CategoryTheory.Quotient` (378 lines; 33 definitions/instances, 22 results; David Wärn)

## 131. Quotient categories are locally small

### 131.1 Quotient categories are locally small

*Source:* `Mathlib.CategoryTheory.Quotient.LocallySmall` (29 lines; 1 definitions/instances, 0 results; Joël Riou)

## 132. The quotient category is preadditive

### 132.1 The quotient category is preadditive

*Source:* `Mathlib.CategoryTheory.Quotient.Preadditive` (98 lines; 3 definitions/instances, 1 results; Joël Riou)

## 133. The quotient category is linear

### 133.1 The quotient category is linear

*Source:* `Mathlib.CategoryTheory.Quotient.Linear` (125 lines; 5 definitions/instances, 1 results; Joël Riou)

# Part XXI. Filtrations

## 134. Filtrations

### 134.1 Filtrations

*Source:* `Mathlib.CategoryTheory.Filtration.Basic` (176 lines; 17 definitions/instances, 1 results; Simone M. Chiarello, Matteo Cipollina)

# Part XXII. Center

## 135. The center of a category

### 135.1 The center of a category

*Source:* `Mathlib.CategoryTheory.Center.Basic` (109 lines; 5 definitions/instances, 11 results; Joël Riou)

## 136. The center of an additive category

### 136.1 The center of an additive category

*Source:* `Mathlib.CategoryTheory.Center.Preadditive` (47 lines; 0 definitions/instances, 4 results; Joël Riou)

## 137. Powers of `-1` in the center of a preadditive category

### 137.1 Powers of `-1` in the center of a preadditive category

*Source:* `Mathlib.CategoryTheory.Center.NegOnePow` (36 lines; 0 definitions/instances, 1 results; Joël Riou)

## 138. Center of a linear category

### 138.1 Center of a linear category

*Source:* `Mathlib.CategoryTheory.Center.Linear` (102 lines; 4 definitions/instances, 2 results; Joël Riou)

## 139. Localization of the center of a category

### 139.1 Localization of the center of a category

*Source:* `Mathlib.CategoryTheory.Center.Localization` (86 lines; 2 definitions/instances, 6 results; Joël Riou)

# Part XXIII. Bicategory

## 140. Bicategories

### 140.1 Bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Basic` (529 lines; 14 definitions/instances, 53 results; Yuma Mizuno)

- 140.1.1 Simp-normal form for 2-morphisms

## 141. Opposite bicategories

### 141.1 Opposite bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Opposites` (224 lines; 10 definitions/instances, 20 results; Calle Sönne)

- 141.1.1 Remarks

## 142. `eqToHom` in bicategories

### 142.1 `eqToHom` in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.EqToHom` (141 lines; 2 definitions/instances, 13 results; Robin Carlier)

## 143. Endomorphisms of an object in a bicategory, as a monoidal category.

### 143.1 Endomorphisms of an object in a bicategory, as a monoidal category.

*Source:* `Mathlib.CategoryTheory.Bicategory.End` (58 lines; 4 definitions/instances, 0 results; Kim Morrison)

## 144. Promoting a monoidal category to a single object bicategory.

### 144.1 Promoting a monoidal category to a single object bicategory.

*Source:* `Mathlib.CategoryTheory.Bicategory.SingleObj` (106 lines; 7 definitions/instances, 0 results; Kim Morrison)

## 145. Extensions and lifts in bicategories

### 145.1 Extensions and lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Extension` (840 lines; 76 definitions/instances, 32 results; Yuma Mizuno)

## 146. Bicategories of spans in a category

### 146.1 Bicategories of spans in a category

*Source:* `Mathlib.CategoryTheory.Bicategory.Span.Basic` (514 lines; 31 definitions/instances, 38 results; Robin Carlier)

## 147. The strict bicategory associated to a Cat-enriched category

### 147.1 The strict bicategory associated to a Cat-enriched category

*Source:* `Mathlib.CategoryTheory.Bicategory.CatEnriched` (344 lines; 25 definitions/instances, 32 results; Mario Carneiro, Emily Riehl)

## 148. Locally discrete bicategories

### 148.1 Locally discrete bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.LocallyDiscrete` (169 lines; 13 definitions/instances, 8 results; Yuma Mizuno, Calle Sönne)

## 149. Free bicategories

### 149.1 Free bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Free` (357 lines; 15 definitions/instances, 15 results; Yuma Mizuno)

## 150. The coherence theorem for bicategories

### 150.1 The coherence theorem for bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Coherence` (267 lines; 12 definitions/instances, 11 results; Yuma Mizuno, Junyan Xu) · *cites* [beylin1996]

## 151. Strict

### 151.1 Strict bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Strict.Basic` (86 lines; 2 definitions/instances, 2 results; Yuma Mizuno)

### 151.2 Pseudofunctors from strict bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Strict.Pseudofunctor` (294 lines; 1 definitions/instances, 23 results; Joël Riou, Christian Merten)

## 152. Induced bicategories

### 152.1 Induced bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.InducedBicategory` (151 lines; 12 definitions/instances, 4 results; Calle Sönne)

## 153. Cartesian products of bicategories

### 153.1 Cartesian products of bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Product` (108 lines; 8 definitions/instances, 0 results; Calle Sönne)

## 154. Natural Transformation

### 154.1 Transformations between lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Lax` (417 lines; 20 definitions/instances, 7 results; Yuma Mizuno, Calle Sönne, Robin Carlier)

### 154.2 Transformations between oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Oplax` (472 lines; 18 definitions/instances, 16 results; Yuma Mizuno, Calle Sönne)

### 154.3 Strong transformations of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.NaturalTransformation.Pseudo` (271 lines; 7 definitions/instances, 17 results; Calle Sönne)

## 155. Functor

### 155.1 Prelax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Prelax` (214 lines; 13 definitions/instances, 9 results; Yuma Mizuno, Calle Sönne)

### 155.2 Lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Lax` (225 lines; 7 definitions/instances, 6 results; Calle Sönne)

### 155.3 Oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Oplax` (227 lines; 7 definitions/instances, 6 results; Yuma Mizuno)

### 155.4 Pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Pseudofunctor` (388 lines; 14 definitions/instances, 22 results; Yuma Mizuno, Calle Sönne)

### 155.5 Pseudofunctors to Cat

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Cat` (105 lines; 0 definitions/instances, 6 results; Joël Riou, Christian Merten)

### 155.6 Strictly unitary lax functors and pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.StrictlyUnitary` (371 lines; 13 definitions/instances, 8 results; Robin Carlier)

### 155.7 Pseudofunctors from locally discrete bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.LocallyDiscrete` (190 lines; 7 definitions/instances, 0 results; Joël Riou)

### 155.8 Strict pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.StrictPseudofunctor` (185 lines; 8 definitions/instances, 0 results; Calle Sönne)

### 155.9 Properties of objects in target categories of a pseudofunctor to `Cat`

*Source:* `Mathlib.CategoryTheory.Bicategory.Functor.Cat.ObjectProperty` (151 lines; 10 definitions/instances, 4 results; Joël Riou)

- 155.9.1 TODO (@joelriou)

## 156. The Grothendieck and CoGrothendieck constructions

### 156.1 The Grothendieck and CoGrothendieck constructions

*Source:* `Mathlib.CategoryTheory.Bicategory.Grothendieck` (396 lines; 18 definitions/instances, 14 results; Calle Sönne, Joseph Hua) · *cites* [vistoli2004]

- 156.1.1 The Grothendieck construction
- 156.1.2 The CoGrothendieck construction
- 156.1.3 Naming conventions

## 157. (2,1)-categories

### 157.1 (2,1)-categories

*Source:* `Mathlib.CategoryTheory.Bicategory.LocallyGroupoid` (179 lines; 12 definitions/instances, 8 results; Robin Carlier)

## 158. Modification

### 158.1 Modifications between transformations of lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Lax` (224 lines; 14 definitions/instances, 2 results; Yuma Mizuno)

### 158.2 Modifications between transformations of oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Oplax` (391 lines; 25 definitions/instances, 9 results; Yuma Mizuno, Calle Sönne)

### 158.3 Modifications between transformations of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.Modification.Pseudo` (168 lines; 11 definitions/instances, 3 results; Calle Sönne)

## 159. Functor Bicategory

### 159.1 Bicategories of lax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Lax` (191 lines; 10 definitions/instances, 0 results; Yuma Mizuno)

### 159.2 Bicategories of oplax functors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Oplax` (170 lines; 10 definitions/instances, 0 results; Yuma Mizuno)

### 159.3 The bicategory of pseudofunctors

*Source:* `Mathlib.CategoryTheory.Bicategory.FunctorBicategory.Pseudo` (97 lines; 5 definitions/instances, 0 results; Calle Sönne)

## 160. 2-Yoneda embedding

### 160.1 2-Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Bicategory.Yoneda` (129 lines; 11 definitions/instances, 0 results; Calle Sönne)

## 161. Adjunction

### 161.1 Adjunctions in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Basic` (406 lines; 30 definitions/instances, 20 results; Yuma Mizuno, Fernando Chu)

### 161.2 Mates in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Mate` (743 lines; 17 definitions/instances, 36 results; Yuma Mizuno, Joël Riou)

- 161.2.1 Implementation
- 161.2.2 Remarks

### 161.3 The bicategory of adjunctions in a bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Adj` (222 lines; 16 definitions/instances, 3 results; Joël Riou)

### 161.4 Adjunctions in `Cat`

*Source:* `Mathlib.CategoryTheory.Bicategory.Adjunction.Cat` (147 lines; 2 definitions/instances, 11 results; Joël Riou)

## 162. Retracts of 1-morphisms in bicategories

### 162.1 Retracts of 1-morphisms in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.RetractArrow` (155 lines; 4 definitions/instances, 1 results; Joël Riou)

## 163. Kan

### 163.1 Kan extensions and Kan lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.IsKan` (760 lines; 80 definitions/instances, 24 results; Yuma Mizuno)

### 163.2 Existence of Kan extensions and Kan lifts in bicategories

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.HasKan` (343 lines; 30 definitions/instances, 22 results; Yuma Mizuno) · *cites* [Kashiwara2006]

### 163.3 Adjunctions as Kan extensions

*Source:* `Mathlib.CategoryTheory.Bicategory.Kan.Adjunction` (278 lines; 8 definitions/instances, 2 results; Yuma Mizuno) · *cites* [riehl2017]

## 164. Comonads in a bicategory

### 164.1 Comonads in a bicategory

*Source:* `Mathlib.CategoryTheory.Bicategory.Monad.Basic` (170 lines; 14 definitions/instances, 7 results; Yuma Mizuno)

# Part XXIV. Copy Discard Category

## 165. Copy-Discard Categories

### 165.1 Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Basic` (71 lines; 1 definitions/instances, 0 results; Jacob Reinhold) · *cites* [cho_jacobs_2019], [fritz2020]

- 165.1.1 Notations

## 166. Deterministic Morphisms in Copy-Discard Categories

### 166.1 Deterministic Morphisms in Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Deterministic` (65 lines; 1 definitions/instances, 2 results; Jacob Reinhold)

## 167. Copy-discard structures on wide subcategories

### 167.1 Copy-discard structures on wide subcategories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Widesubcategory` (55 lines; 4 definitions/instances, 0 results; Gaëtan Serré)

## 168. Cartesian Categories as Copy-Discard Categories

### 168.1 Cartesian Categories as Copy-Discard Categories

*Source:* `Mathlib.CategoryTheory.CopyDiscardCategory.Cartesian` (60 lines; 4 definitions/instances, 0 results; Jacob Reinhold)

# Part XXV. Subfunctor

## 169. Subfunctor of types

### 169.1 Subfunctor of types

*Source:* `Mathlib.CategoryTheory.Subfunctor.Basic` (194 lines; 11 definitions/instances, 14 results; Andrew Yang, Joël Riou)

## 170. The image of a subfunctor

### 170.1 The image of a subfunctor

*Source:* `Mathlib.CategoryTheory.Subfunctor.Image` (199 lines; 8 definitions/instances, 19 results; Andrew Yang, Joël Riou)

## 171. The equalizer of two morphisms of functors, as a subfunctor

### 171.1 The equalizer of two morphisms of functors, as a subfunctor

*Source:* `Mathlib.CategoryTheory.Subfunctor.Equalizer` (132 lines; 6 definitions/instances, 10 results; Joël Riou)

## 172. The subpresheaf generated by a section

### 172.1 The subpresheaf generated by a section

*Source:* `Mathlib.CategoryTheory.Subfunctor.OfSection` (112 lines; 1 definitions/instances, 7 results; Joël Riou)

## 173. Subpresheaves that are generated by finitely many sections

### 173.1 Subpresheaves that are generated by finitely many sections

*Source:* `Mathlib.CategoryTheory.Subfunctor.Finite` (172 lines; 10 definitions/instances, 15 results; Joël Riou)

## 174. Functors of submonoids

### 174.1 Functors of submonoids

*Source:* `Mathlib.CategoryTheory.Subfunctor.SubmonoidFunctor` (185 lines; 11 definitions/instances, 7 results; John Rozmarynowycz)

## 175. Sieves attached to subpresheaves

### 175.1 Sieves attached to subpresheaves

*Source:* `Mathlib.CategoryTheory.Subfunctor.Sieves` (52 lines; 2 definitions/instances, 1 results; Andrew Yang)

## 176. Comparison between `Subfunctor`, `MonoOver` and `Subobject`

### 176.1 Comparison between `Subfunctor`, `MonoOver` and `Subobject`

*Source:* `Mathlib.CategoryTheory.Subfunctor.Subobject` (82 lines; 2 definitions/instances, 2 results; Joël Riou)

# Part XXVI. Extremal epimorphisms

## 177. Extremal epimorphisms

### 177.1 Extremal epimorphisms

*Source:* `Mathlib.CategoryTheory.ExtremalEpi` (80 lines; 2 definitions/instances, 3 results; Joël Riou)

# Part XXVII. Linear

## 178. Linear categories

### 178.1 Linear categories

*Source:* `Mathlib.CategoryTheory.Linear.Basic` (237 lines; 16 definitions/instances, 7 results; Kim Morrison)

- 178.1.1 Implementation

## 179. Linear structure on functor categories

### 179.1 Linear structure on functor categories

*Source:* `Mathlib.CategoryTheory.Linear.FunctorCategory` (90 lines; 2 definitions/instances, 1 results; Kim Morrison)

## 180. Linear Functors

### 180.1 Linear Functors

*Source:* `Mathlib.CategoryTheory.Linear.LinearFunctor` (149 lines; 10 definitions/instances, 7 results; Kim Morrison)

## 181. The Yoneda embedding for `R`-linear categories

### 181.1 The Yoneda embedding for `R`-linear categories

*Source:* `Mathlib.CategoryTheory.Linear.Yoneda` (118 lines; 10 definitions/instances, 4 results; Kim Morrison)

# Part XXVIII. Enriched

## 182. Enriched categories

### 182.1 Enriched categories

*Source:* `Mathlib.CategoryTheory.Enriched.Basic` (548 lines; 28 definitions/instances, 16 results; Kim Morrison)

## 183. The bicategory of `V`-enriched categories

### 183.1 The bicategory of `V`-enriched categories

*Source:* `Mathlib.CategoryTheory.Enriched.EnrichedCat` (130 lines; 10 definitions/instances, 2 results; Jakob von Raumer)

## 184. Enriched ordinary categories

### 184.1 Enriched ordinary categories

*Source:* `Mathlib.CategoryTheory.Enriched.Ordinary.Basic` (354 lines; 17 definitions/instances, 11 results; Joël Riou)

## 185. Congruence of enriched homs

### 185.1 Congruence of enriched homs

*Source:* `Mathlib.CategoryTheory.Enriched.HomCongr` (103 lines; 1 definitions/instances, 5 results; Nick Ward)

## 186. The opposite category of an enriched category

### 186.1 The opposite category of an enriched category

*Source:* `Mathlib.CategoryTheory.Enriched.Opposite` (137 lines; 5 definitions/instances, 2 results; Daniel Carranza)

## 187. Limits

### 187.1 Existence of conical limits

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalLimits` (137 lines; 7 definitions/instances, 3 results; Jon Eugster, Dagur Asgeirsson, Emily Riehl) · *cites* [kelly2005]

### 187.2 Existence of conical products

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalProducts` (46 lines; 3 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

### 187.3 Existence of conical pullbacks

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalPullbacks` (49 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

### 187.4 Existence of conical terminal objects

*Source:* `Mathlib.CategoryTheory.Enriched.Limits.HasConicalTerminal` (39 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson, Jon Eugster, Emily Riehl)

## 188. Functor categories are enriched

### 188.1 Functor categories are enriched

*Source:* `Mathlib.CategoryTheory.Enriched.FunctorCategory` (492 lines; 21 definitions/instances, 16 results; Joël Riou)

# Part XXIX. Locally Cartesian Closed

## 189. Chosen pullbacks along a morphism

### 189.1 Chosen pullbacks along a morphism

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.ChosenPullbacksAlong` (371 lines; 25 definitions/instances, 22 results; Sina Hazratpour)

## 190. Exponentiable morphisms

### 190.1 Exponentiable morphisms

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.ExponentiableMorphism` (222 lines; 13 definitions/instances, 16 results; Sina Hazratpour)

## 191. Cartesian monoidal structure on slices induced by chosen pullbacks

### 191.1 Cartesian monoidal structure on slices induced by chosen pullbacks

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.Over` (362 lines; 11 definitions/instances, 32 results; Sina Hazratpour)

## 192. The section functor as a right adjoint to the toOver functor

### 192.1 The section functor as a right adjoint to the toOver functor

*Source:* `Mathlib.CategoryTheory.LocallyCartesianClosed.Sections` (163 lines; 6 definitions/instances, 3 results; Sina Hazratpour)

# Part XXX. Guitart Exact

## 193. Guitart exact squares

### 193.1 Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.Basic` (301 lines; 17 definitions/instances, 9 results; Joël Riou) · *cites* [KahnMaltsiniotis2008], [Guitart1980]

## 194. External products of Guitart exact squares

### 194.1 External products of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.Prod` (105 lines; 6 definitions/instances, 0 results; Joël Riou)

## 195. Vertical composition of Guitart exact squares

### 195.1 Vertical composition of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.VerticalComposition` (191 lines; 6 definitions/instances, 8 results; Joël Riou)

## 196. The opposite of a Guitart exact square

### 196.1 The opposite of a Guitart exact square

*Source:* `Mathlib.CategoryTheory.GuitartExact.Opposite` (119 lines; 6 definitions/instances, 1 results; Joël Riou)

## 197. Guitart exact squares involving `Over` categories

### 197.1 Guitart exact squares involving `Over` categories

*Source:* `Mathlib.CategoryTheory.GuitartExact.Over` (75 lines; 2 definitions/instances, 0 results; Joël Riou)

## 198. Horizontal composition of Guitart exact squares

### 198.1 Horizontal composition of Guitart exact squares

*Source:* `Mathlib.CategoryTheory.GuitartExact.HorizontalComposition` (158 lines; 6 definitions/instances, 8 results; Joël Riou)

## 199. Guitart exact squares and Kan extensions

### 199.1 Guitart exact squares and Kan extensions

*Source:* `Mathlib.CategoryTheory.GuitartExact.KanExtension` (339 lines; 16 definitions/instances, 12 results; Joël Riou)

## 200. Guitart exact squares and quotient categories

### 200.1 Guitart exact squares and quotient categories

*Source:* `Mathlib.CategoryTheory.GuitartExact.Quotient` (97 lines; 0 definitions/instances, 2 results; Joël Riou)

# Part XXXI. Lifting Properties

## 201. Lifting properties

### 201.1 Lifting properties

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Basic` (163 lines; 6 definitions/instances, 8 results; Jakob Scholbach, Joël Riou)

## 202. Lifting properties and adjunction

### 202.1 Lifting properties and adjunction

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Adjunction` (107 lines; 2 definitions/instances, 3 results; Joël Riou)

## 203. Lifting properties in Over categories

### 203.1 Lifting properties in Over categories

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Over` (58 lines; 0 definitions/instances, 2 results; Joël Riou)

## 204. Lifting properties and (co)limits

### 204.1 Lifting properties and (co)limits

*Source:* `Mathlib.CategoryTheory.LiftingProperties.Limits` (86 lines; 6 definitions/instances, 2 results; Jack McKoen)

## 205. Lifting properties and parametrized adjunctions

### 205.1 Lifting properties and parametrized adjunctions

*Source:* `Mathlib.CategoryTheory.LiftingProperties.ParametrizedAdjunction` (174 lines; 2 definitions/instances, 5 results; Joël Riou)

## 206. Lifting properties and pushout-products / pullback-homs

### 206.1 Lifting properties and pushout-products / pullback-homs

*Source:* `Mathlib.CategoryTheory.LiftingProperties.PushoutProduct` (132 lines; 0 definitions/instances, 9 results; Jack McKoen) · *cites* [Rezk2022]

# Part XXXII. Adjunction

## 207. Adjunctions between functors

### 207.1 Adjunctions between functors

*Source:* `Mathlib.CategoryTheory.Adjunction.Basic` (808 lines; 35 definitions/instances, 44 results; Reid Barton, Johan Commelin, Bhavik Mehta)

- 207.1.1 Overview of the directory `CategoryTheory.Adjunction`
- 207.1.2 Other files related to adjunctions

## 208. Adjoints of fully faithful functors

### 208.1 Adjoints of fully faithful functors

*Source:* `Mathlib.CategoryTheory.Adjunction.FullyFaithful` (273 lines; 26 definitions/instances, 15 results; Kim Morrison, Dagur Asgeirsson) · *cites* [riehl2017]

## 209. Opposite adjunctions

### 209.1 Opposite adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Opposites` (112 lines; 10 definitions/instances, 2 results; Bhavik Mehta, Thomas Read, Andrew Yang)

## 210. Adjunctions with a parameter

### 210.1 Adjunctions with a parameter

*Source:* `Mathlib.CategoryTheory.Adjunction.Parametrized` (151 lines; 3 definitions/instances, 8 results; Joël Riou)

## 211. Whiskering of adjunctions

### 211.1 Whiskering of adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Whiskering` (59 lines; 2 definitions/instances, 0 results; Adam Topaz)

## 212. Restricting adjunctions

### 212.1 Restricting adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Restrict` (89 lines; 1 definitions/instances, 3 results; Kim Morrison)

## 213. Mate of natural transformations

### 213.1 Mate of natural transformations

*Source:* `Mathlib.CategoryTheory.Adjunction.Mates` (545 lines; 5 definitions/instances, 30 results; Bhavik Mehta, Emily Riehl, Joël Riou)

## 214. Compatibilities for left adjoints from compatibilities satisfied by right adjoints

### 214.1 Compatibilities for left adjoints from compatibilities satisfied by right adjoints

*Source:* `Mathlib.CategoryTheory.Adjunction.CompositionIso` (188 lines; 3 definitions/instances, 9 results; Joël Riou)

## 215. Uniqueness of adjoints

### 215.1 Uniqueness of adjoints

*Source:* `Mathlib.CategoryTheory.Adjunction.Unique` (162 lines; 2 definitions/instances, 18 results; Bhavik Mehta, Thomas Read, Andrew Yang, Dagur Asgeirsson, Joël Riou)

## 216. Reflective functors

### 216.1 Reflective functors

*Source:* `Mathlib.CategoryTheory.Adjunction.Reflective` (236 lines; 18 definitions/instances, 10 results; Bhavik Mehta)

## 217. Adjoint triples

### 217.1 Adjoint triples

*Source:* `Mathlib.CategoryTheory.Adjunction.Triple` (293 lines; 5 definitions/instances, 21 results; Dagur Asgeirsson, Ben Eltschig)

## 218. Domain of definition of the partial left adjoint

### 218.1 Domain of definition of the partial left adjoint

*Source:* `Mathlib.CategoryTheory.Adjunction.PartialAdjoint` (350 lines; 16 definitions/instances, 22 results; Joël Riou)

## 219. Adjunctions involving evaluation

### 219.1 Adjunctions involving evaluation

*Source:* `Mathlib.CategoryTheory.Adjunction.Evaluation` (131 lines; 6 definitions/instances, 2 results; Adam Topaz)

## 220. Adjunctions and limits

### 220.1 Adjunctions and limits

*Source:* `Mathlib.CategoryTheory.Adjunction.Limits` (354 lines; 26 definitions/instances, 10 results; Reid Barton, Johan Commelin)

## 221. Preservation of colimits and reflective adjunctions

### 221.1 Preservation of colimits and reflective adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.FullyFaithfulLimits` (66 lines; 0 definitions/instances, 2 results; Joël Riou)

## 222. Properties of comma categories relating to adjunctions

### 222.1 Properties of comma categories relating to adjunctions

*Source:* `Mathlib.CategoryTheory.Adjunction.Comma` (167 lines; 8 definitions/instances, 4 results; Bhavik Mehta)

## 223. Parametrized adjunctions and limits

### 223.1 Parametrized adjunctions and limits

*Source:* `Mathlib.CategoryTheory.Adjunction.ParametrizedLimits` (69 lines; 0 definitions/instances, 2 results; Joël Riou)

## 224. Adjoint quadruples

### 224.1 Adjoint quadruples

*Source:* `Mathlib.CategoryTheory.Adjunction.Quadruple` (141 lines; 4 definitions/instances, 6 results; Ben Eltschig)

## 225. Lifting

### 225.1 Adjoint lifting

*Source:* `Mathlib.CategoryTheory.Adjunction.Lifting.Left` (272 lines; 7 definitions/instances, 4 results; Bhavik Mehta)

- 225.1.1 Implementation

### 225.2 Adjoint lifting

*Source:* `Mathlib.CategoryTheory.Adjunction.Lifting.Right` (261 lines; 7 definitions/instances, 4 results; Dagur Asgeirsson)

- 225.2.1 Implementation

## 226. Adjunctions between additive functors.

### 226.1 Adjunctions between additive functors.

*Source:* `Mathlib.CategoryTheory.Adjunction.Additive` (136 lines; 2 definitions/instances, 14 results; Sophie Morel, Joël Riou)

## 227. Adjoint functor theorem

### 227.1 Adjoint functor theorem

*Source:* `Mathlib.CategoryTheory.Adjunction.AdjointFunctorTheorems` (170 lines; 1 definitions/instances, 8 results; Bhavik Mehta)

# Part XXXIII. Dialectica; Simple objects

## 228. Dialectica

### 228.1 Dialectica category

*Source:* `Mathlib.CategoryTheory.Dialectica.Basic` (130 lines; 4 definitions/instances, 2 results; Mario Carneiro) · *cites* [dialectica1989]

- 228.1.1 Background

### 228.2 The Dialectica category is symmetric monoidal

*Source:* `Mathlib.CategoryTheory.Dialectica.Monoidal` (212 lines; 10 definitions/instances, 12 results; Mario Carneiro)

## 229. Simple objects

### 229.1 Simple objects

*Source:* `Mathlib.CategoryTheory.Simple` (280 lines; 4 definitions/instances, 21 results; Markus Himmel, Kim Morrison)

# Part XXXIV. Comma

## 230. Comma categories

### 230.1 Comma categories

*Source:* `Mathlib.CategoryTheory.Comma.Basic` (540 lines; 44 definitions/instances, 11 results; Kim Morrison, Johan Commelin, Bhavik Mehta)

## 231. The category of arrows

### 231.1 The category of arrows

*Source:* `Mathlib.CategoryTheory.Comma.Arrow` (420 lines; 25 definitions/instances, 33 results; Markus Himmel)

## 232. 2-commutative squares of categories of arrows

### 232.1 2-commutative squares of categories of arrows

*Source:* `Mathlib.CategoryTheory.Comma.CatCommSq` (30 lines; 1 definitions/instances, 0 results; Joël Riou)

## 233. Cardinal of Arrow

### 233.1 Cardinal of Arrow

*Source:* `Mathlib.CategoryTheory.Comma.CardinalArrow` (127 lines; 5 definitions/instances, 9 results; Joël Riou)

## 234. Structured Arrow

### 234.1 The category of "structured arrows"

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Basic` (1014 lines; 78 definitions/instances, 39 results; Adam Topaz, Kim Morrison)

### 234.2 Structured arrow categories on `Comma.map`

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.CommaMap` (87 lines; 5 definitions/instances, 0 results; Jakob von Raumer)

### 234.3 Small sets in the category of structured arrows

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Small` (98 lines; 6 definitions/instances, 1 results; Markus Himmel)

### 234.4 Structured Arrow Categories as strict functor to Cat

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Functor` (139 lines; 10 definitions/instances, 0 results; Jakob von Raumer)

### 234.5 Finality on Costructured Arrow categories

*Source:* `Mathlib.CategoryTheory.Comma.StructuredArrow.Final` (101 lines; 0 definitions/instances, 2 results; Jakob von Raumer) · *cites* [Kashiwara2006]

## 235. Over

### 235.1 Over and under categories

*Source:* `Mathlib.CategoryTheory.Comma.Over.Basic` (1396 lines; 132 definitions/instances, 69 results; Johan Commelin, Bhavik Mehta)

### 235.2 Typeclasses for `S`-objects and `S`-morphisms

*Source:* `Mathlib.CategoryTheory.Comma.Over.OverClass` (183 lines; 28 definitions/instances, 5 results; Andrew Yang)

### 235.3 `Over X` when `C` has strict initial objects

*Source:* `Mathlib.CategoryTheory.Comma.Over.StrictInitial` (91 lines; 4 definitions/instances, 0 results; Christian Merten)

### 235.4 Adjunctions related to the over category

*Source:* `Mathlib.CategoryTheory.Comma.Over.Pullback` (303 lines; 29 definitions/instances, 2 results; Bhavik Mehta, Andrew Yang)

## 236. Comma categories are locally small

### 236.1 Comma categories are locally small

*Source:* `Mathlib.CategoryTheory.Comma.LocallySmall` (57 lines; 5 definitions/instances, 0 results; Joël Riou)

## 237. Presheaf

### 237.1 Computation of `Over A` for a presheaf `A`

*Source:* `Mathlib.CategoryTheory.Comma.Presheaf.Basic` (690 lines; 38 definitions/instances, 44 results; Markus Himmel) · *cites* [Kashiwara2006]

- 237.1.1 Construction of the forward functor `Over A ⥤ (CostructuredArrow yoneda A)ᵒᵖ ⥤ Type v`
- 237.1.2 Construction of the backward functor
- 237.1.3 Construction of the unit
- 237.1.4 Construction of the counit

### 237.2 Relative Yoneda preserves certain colimits

*Source:* `Mathlib.CategoryTheory.Comma.Presheaf.Colimit` (66 lines; 1 definitions/instances, 0 results; Markus Himmel)

## 238. Finality of Projections in Comma Categories

### 238.1 Finality of Projections in Comma Categories

*Source:* `Mathlib.CategoryTheory.Comma.Final` (208 lines; 7 definitions/instances, 8 results; Jakob von Raumer) · *cites* [Kashiwara2006]

# Part XXXV. Filtered

## 239. Filtered categories

### 239.1 Filtered categories

*Source:* `Mathlib.CategoryTheory.Filtered.Basic` (1056 lines; 56 definitions/instances, 53 results; Reid Barton, Kim Morrison)

- 239.1.1 See also

## 240. A functor from a small category to a filtered category factors through a small filtered category

### 240.1 A functor from a small category to a filtered category factors through a small filtered category

*Source:* `Mathlib.CategoryTheory.Filtered.Small` (346 lines; 34 definitions/instances, 2 results; Markus Himmel) · *cites* [Kashiwara2006]

## 241. Filtered categories are connected

### 241.1 Filtered categories are connected

*Source:* `Mathlib.CategoryTheory.Filtered.Connected` (45 lines; 0 definitions/instances, 4 results; Markus Himmel)

## 242. Filteredness of Grothendieck construction

### 242.1 Filteredness of Grothendieck construction

*Source:* `Mathlib.CategoryTheory.Filtered.Grothendieck` (57 lines; 2 definitions/instances, 0 results; Markus Himmel)

## 243. If colimits of shape `K` commute with finite limits, then `K` is filtered.

### 243.1 If colimits of shape `K` commute with finite limits, then `K` is filtered.

*Source:* `Mathlib.CategoryTheory.Filtered.OfColimitCommutesFiniteLimit` (43 lines; 0 definitions/instances, 1 results; Markus Himmel)

## 244. Inferring Filteredness from Filteredness of Costructured Arrow Categories

### 244.1 Inferring Filteredness from Filteredness of Costructured Arrow Categories

*Source:* `Mathlib.CategoryTheory.Filtered.CostructuredArrow` (77 lines; 0 definitions/instances, 2 results; Jakob von Raumer) · *cites* [Kashiwara2006]

## 245. Pulling back filteredness along representably flat functors

### 245.1 Pulling back filteredness along representably flat functors

*Source:* `Mathlib.CategoryTheory.Filtered.Flat` (43 lines; 0 definitions/instances, 2 results; Jakob von Raumer)

## 246. Final functors with filtered (co)domain

### 246.1 Final functors with filtered (co)domain

*Source:* `Mathlib.CategoryTheory.Filtered.Final` (504 lines; 21 definitions/instances, 30 results; Markus Himmel) · *cites* [Kashiwara2006]

## 247. Finally small filtered categories

### 247.1 Finally small filtered categories

*Source:* `Mathlib.CategoryTheory.Filtered.FinallySmall` (148 lines; 10 definitions/instances, 3 results; Joël Riou)

# Part XXXVI. Distributive

## 248. Distributive

### 248.1 Distributive monoidal categories

*Source:* `Mathlib.CategoryTheory.Distributive.Monoidal` (276 lines; 9 definitions/instances, 17 results; Sina Hazratpour) · *cites* [MR1268290]

### 248.2 Distributive categories

*Source:* `Mathlib.CategoryTheory.Distributive.Cartesian` (82 lines; 2 definitions/instances, 1 results; Sina Hazratpour) · *cites* [cockett1993], [CARBONI1993145]

# Part XXXVII. Idempotents

## 249. Idempotent complete categories

### 249.1 Idempotent complete categories

*Source:* `Mathlib.CategoryTheory.Idempotents.Basic` (195 lines; 3 definitions/instances, 9 results; Joël Riou)

## 250. The Karoubi envelope of a category

### 250.1 The Karoubi envelope of a category

*Source:* `Mathlib.CategoryTheory.Idempotents.Karoubi` (306 lines; 26 definitions/instances, 21 results; Joël Riou)

- 250.1.1 Main constructions and definitions

## 251. Biproducts in the idempotent completion of a preadditive category

### 251.1 Biproducts in the idempotent completion of a preadditive category

*Source:* `Mathlib.CategoryTheory.Idempotents.Biproducts` (150 lines; 4 definitions/instances, 1 results; Joël Riou)

## 252. Idempotent completeness and functor categories

### 252.1 Idempotent completeness and functor categories

*Source:* `Mathlib.CategoryTheory.Idempotents.FunctorCategories` (165 lines; 6 definitions/instances, 5 results; Joël Riou)

## 253. Extension of functors to the idempotent completion

### 253.1 Extension of functors to the idempotent completion

*Source:* `Mathlib.CategoryTheory.Idempotents.FunctorExtension` (281 lines; 16 definitions/instances, 4 results; Joël Riou)

## 254. Idempotence of the Karoubi envelope

### 254.1 Idempotence of the Karoubi envelope

*Source:* `Mathlib.CategoryTheory.Idempotents.KaroubiKaroubi` (85 lines; 7 definitions/instances, 2 results; Joël Riou)

## 255. Idempotent completeness of categories of simplicial objects

### 255.1 Idempotent completeness of categories of simplicial objects

*Source:* `Mathlib.CategoryTheory.Idempotents.SimplicialObject` (40 lines; 2 definitions/instances, 0 results; Joël Riou)

## 256. Idempotent completeness and homological complexes

### 256.1 Idempotent completeness and homological complexes

*Source:* `Mathlib.CategoryTheory.Idempotents.HomologicalComplex` (219 lines; 12 definitions/instances, 4 results; Joël Riou)

# Part XXXVIII. Subobject

## 257. Monomorphisms over a fixed object

### 257.1 Monomorphisms over a fixed object

*Source:* `Mathlib.CategoryTheory.Subobject.MonoOver` (551 lines; 57 definitions/instances, 15 results; Bhavik Mehta, Kim Morrison)

- 257.1.1 Notes

## 258. Subobjects

### 258.1 Subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Basic` (813 lines; 46 definitions/instances, 65 results; Bhavik Mehta, Kim Morrison)

- 258.1.1 Notes
- 258.1.2 Relation to pseudoelements

## 259. Subobjects presheaf

### 259.1 Subobjects presheaf

*Source:* `Mathlib.CategoryTheory.Subobject.Presheaf` (55 lines; 1 definitions/instances, 0 results; Pablo Donato)

## 260. Well-powered categories

### 260.1 Well-powered categories

*Source:* `Mathlib.CategoryTheory.Subobject.WellPowered` (101 lines; 5 definitions/instances, 4 results; Kim Morrison)

## 261. `Type u` is well-powered

### 261.1 `Type u` is well-powered

*Source:* `Mathlib.CategoryTheory.Subobject.Types` (71 lines; 3 definitions/instances, 1 results; Kim Morrison)

## 262. Factoring through subobjects

### 262.1 Factoring through subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.FactorThru` (216 lines; 5 definitions/instances, 24 results; Bhavik Mehta, Kim Morrison)

## 263. The lattice of subobjects

### 263.1 The lattice of subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Lattice` (777 lines; 48 definitions/instances, 57 results; Bhavik Mehta, Kim Morrison)

## 264. Specific subobjects

### 264.1 Specific subobjects

*Source:* `Mathlib.CategoryTheory.Subobject.Limits` (513 lines; 18 definitions/instances, 52 results; Bhavik Mehta, Kim Morrison)

## 265. Subobject Classifier

### 265.1 Subobject Classifier

*Source:* `Mathlib.CategoryTheory.Subobject.Classifier.Defs` (538 lines; 31 definitions/instances, 19 results; Charlie Conneen, Pablo Donato, Klaus Gy)

- 265.1.1 The representability theorem of subobject classifiers

## 266. Subobjects in the category of structured arrows

### 266.1 Subobjects in the category of structured arrows

*Source:* `Mathlib.CategoryTheory.Subobject.Comma` (246 lines; 8 definitions/instances, 8 results; Markus Himmel)

## 267. Cardinality of Subobject

### 267.1 Cardinality of Subobject

*Source:* `Mathlib.CategoryTheory.Subobject.HasCardinalLT` (35 lines; 0 definitions/instances, 1 results; Joël Riou)

## 268. Noetherian objects

### 268.1 Noetherian objects

*Source:* `Mathlib.CategoryTheory.Subobject.NoetherianObject` (135 lines; 5 definitions/instances, 8 results; Joël Riou)

- 268.1.1 Future works

## 269. Artinian objects

### 269.1 Artinian objects

*Source:* `Mathlib.CategoryTheory.Subobject.ArtinianObject` (167 lines; 9 definitions/instances, 9 results; Joël Riou, Kim Morrison)

# Part XXXIX. Artinian and Noetherian categories

## 270. Artinian and Noetherian categories

### 270.1 Artinian and Noetherian categories

*Source:* `Mathlib.CategoryTheory.Noetherian` (50 lines; 2 definitions/instances, 0 results; Kim Morrison)

# Part XL. Shift

## 271. Shift

### 271.1 Shift

*Source:* `Mathlib.CategoryTheory.Shift.Basic` (787 lines; 24 definitions/instances, 57 results; Kim Morrison, Johan Commelin, Andrew Yang, Joël Riou)

## 272. Functors which commute with shifts

### 272.1 Functors which commute with shifts

*Source:* `Mathlib.CategoryTheory.Shift.CommShift` (645 lines; 23 definitions/instances, 32 results; Joël Riou) · *cites* [verdier1996]

## 273. Shift induced from a category to another

### 273.1 Shift induced from a category to another

*Source:* `Mathlib.CategoryTheory.Shift.Induced` (242 lines; 4 definitions/instances, 10 results; Joël Riou)

## 274. Functors from a category to a category with a shift

### 274.1 Functors from a category to a category with a shift

*Source:* `Mathlib.CategoryTheory.Shift.SingleFunctors` (263 lines; 12 definitions/instances, 14 results; Joël Riou)

## 275. The shift on a quotient category

### 275.1 The shift on a quotient category

*Source:* `Mathlib.CategoryTheory.Shift.Quotient` (151 lines; 6 definitions/instances, 3 results; Joël Riou)

## 276. Twisting a shift

### 276.1 Twisting a shift

*Source:* `Mathlib.CategoryTheory.Shift.Twist` (149 lines; 6 definitions/instances, 8 results; Joël Riou)

## 277. Adjoints commute with shifts

### 277.1 Adjoints commute with shifts

*Source:* `Mathlib.CategoryTheory.Shift.Adjunction` (611 lines; 26 definitions/instances, 26 results; Sophie Morel, Joël Riou)

## 278. The shift induced on a localized category

### 278.1 The shift induced on a localized category

*Source:* `Mathlib.CategoryTheory.Shift.Localization` (357 lines; 17 definitions/instances, 10 results; Joël Riou)

## 279. Sequences of functors from a category equipped with a shift

### 279.1 Sequences of functors from a category equipped with a shift

*Source:* `Mathlib.CategoryTheory.Shift.ShiftSequence` (311 lines; 11 definitions/instances, 19 results; Joël Riou)

## 280. Induced shift sequences

### 280.1 Induced shift sequences

*Source:* `Mathlib.CategoryTheory.Shift.InducedShiftSequence` (145 lines; 3 definitions/instances, 5 results; Joël Riou)

## 281. Lift of a "single functor" to a full subcategory

### 281.1 Lift of a "single functor" to a full subcategory

*Source:* `Mathlib.CategoryTheory.Shift.SingleFunctorsLift` (112 lines; 4 definitions/instances, 2 results; Joël Riou)

## 282. The pullback of a shift by a monoid morphism

### 282.1 The pullback of a shift by a monoid morphism

*Source:* `Mathlib.CategoryTheory.Shift.Pullback` (310 lines; 16 definitions/instances, 7 results; Joël Riou)

## 283. Shifted morphisms

### 283.1 Shifted morphisms

*Source:* `Mathlib.CategoryTheory.Shift.ShiftedHom` (288 lines; 7 definitions/instances, 29 results; Joël Riou)

## 284. The (naive) shift on the opposite category

### 284.1 The (naive) shift on the opposite category

*Source:* `Mathlib.CategoryTheory.Shift.Opposite` (318 lines; 18 definitions/instances, 7 results; Joël Riou)

## 285. Localization of the linearity of the shift functors

### 285.1 Localization of the linearity of the shift functors

*Source:* `Mathlib.CategoryTheory.Shift.Linear` (54 lines; 2 definitions/instances, 1 results; Joël Riou)

## 286. Shifted morphisms in the opposite category

### 286.1 Shifted morphisms in the opposite category

*Source:* `Mathlib.CategoryTheory.Shift.ShiftedHomOpposite` (155 lines; 2 definitions/instances, 11 results; Joël Riou)

## 287. Commutation with shifts of functors in two variables

### 287.1 Commutation with shifts of functors in two variables

*Source:* `Mathlib.CategoryTheory.Shift.CommShiftTwo` (207 lines; 10 definitions/instances, 0 results; Joël Riou)

- 287.1.1 TODO (@joelriou)

# Part XLI. Regular categories

## 288. Regular categories

### 288.1 Regular categories

*Source:* `Mathlib.CategoryTheory.RegularCategory.Basic` (245 lines; 13 definitions/instances, 2 results; Fernando Chu) · *cites* [Gran2021]

# Part XLII. Adhesive

## 289. Adhesive categories

### 289.1 Adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Basic` (532 lines; 7 definitions/instances, 20 results; Andrew Yang, Jack McKoen) · *cites* [adhesive2004]

## 290. Subobjects in adhesive categories

### 290.1 Subobjects in adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Subobject` (48 lines; 2 definitions/instances, 0 results; Jack McKoen)

## 291. Pushout-products in adhesive categories

### 291.1 Pushout-products in adhesive categories

*Source:* `Mathlib.CategoryTheory.Adhesive.PushoutProduct` (77 lines; 1 definitions/instances, 1 results; Jack McKoen)

## 292. Adhesive structure on slice categories

### 292.1 Adhesive structure on slice categories

*Source:* `Mathlib.CategoryTheory.Adhesive.Over` (37 lines; 2 definitions/instances, 0 results; Dénes Pápai) · *cites* [adhesive2004]

# Part XLIII. Functor

## 293. Functors

### 293.1 Functors

*Source:* `Mathlib.CategoryTheory.Functor.Basic` (160 lines; 5 definitions/instances, 10 results; Tim Baumann, Stephen Morgan, Kim Morrison)

## 294. Unbundled functors, as a typeclass decorating the object-level function.

### 294.1 Unbundled functors, as a typeclass decorating the object-level function.

*Source:* `Mathlib.CategoryTheory.Functor.Functorial` (79 lines; 5 definitions/instances, 1 results; Kim Morrison)

## 295. The category of functors and natural transformations between two fixed categories.

### 295.1 The category of functors and natural transformations between two fixed categories.

*Source:* `Mathlib.CategoryTheory.Functor.Category` (233 lines; 8 definitions/instances, 20 results; Tim Baumann, Stephen Morgan, Kim Morrison, Floris van Doorn)

- 295.1.1 Universes

## 296. Trifunctors obtained by composition of bifunctors

### 296.1 Trifunctors obtained by composition of bifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Trifunctor` (165 lines; 10 definitions/instances, 0 results; Joël Riou)

## 297. Full and faithful functors

### 297.1 Full and faithful functors

*Source:* `Mathlib.CategoryTheory.Functor.FullyFaithful` (395 lines; 21 definitions/instances, 30 results; Kim Morrison)

- 297.1.1 Main definitions and results

## 298. Quadrifunctors obtained by composition of multifunctors

### 298.1 Quadrifunctors obtained by composition of multifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Quadrifunctor` (113 lines; 8 definitions/instances, 0 results; Dagur Asgeirsson)

## 299. The constant functor

### 299.1 The constant functor

*Source:* `Mathlib.CategoryTheory.Functor.Const` (117 lines; 7 definitions/instances, 3 results; Kim Morrison, Bhavik Mehta)

## 300. Functors from the category of the ordered set `ℕ`

### 300.1 Functors from the category of the ordered set `ℕ`

*Source:* `Mathlib.CategoryTheory.Functor.OfSequence` (191 lines; 5 definitions/instances, 6 results; Joël Riou)

## 301. Curry and uncurry, as functors.

### 301.1 Curry and uncurry, as functors.

*Source:* `Mathlib.CategoryTheory.Functor.Currying` (264 lines; 21 definitions/instances, 10 results; Kim Morrison)

## 302. 2-squares of functors

### 302.1 2-squares of functors

*Source:* `Mathlib.CategoryTheory.Functor.TwoSquare` (181 lines; 14 definitions/instances, 3 results; Joël Riou, Jakob von Raumer)

## 303. Currying of functors in three variables

### 303.1 Currying of functors in three variables

*Source:* `Mathlib.CategoryTheory.Functor.CurryingThree` (161 lines; 16 definitions/instances, 2 results; Joël Riou)

## 304. Currying of functors in four variables

### 304.1 Currying of functors in four variables

*Source:* `Mathlib.CategoryTheory.Functor.CurryingFour` (109 lines; 10 definitions/instances, 2 results; Dagur Asgeirsson)

## 305. The hom functor

### 305.1 The hom functor

*Source:* `Mathlib.CategoryTheory.Functor.Hom` (40 lines; 1 definitions/instances, 0 results; Reid Barton, Kim Morrison)

## 306. Preservation and reflection of monomorphisms and epimorphisms

### 306.1 Preservation and reflection of monomorphisms and epimorphisms

*Source:* `Mathlib.CategoryTheory.Functor.EpiMono` (272 lines; 13 definitions/instances, 15 results; Markus Himmel)

## 307. The category of type-valued sheaves is a regular epi category

### 307.1 The category of type-valued sheaves is a regular epi category

*Source:* `Mathlib.CategoryTheory.Functor.RegularEpi` (53 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

## 308. Internal hom in functor categories

### 308.1 Internal hom in functor categories

*Source:* `Mathlib.CategoryTheory.Functor.FunctorHom` (211 lines; 11 definitions/instances, 9 results; Jack McKoen, Joël Riou)

## 309. Kan Extension

### 309.1 Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Basic` (1012 lines; 70 definitions/instances, 37 results; Joël Riou)

### 309.2 Pointwise Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Pointwise` (777 lines; 48 definitions/instances, 39 results; Joël Riou)

### 309.3 The Kan extension functor

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Adjunction` (433 lines; 29 definitions/instances, 21 results; Joël Riou)

### 309.4 Preservation of Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Preserves` (541 lines; 30 definitions/instances, 24 results; Robin Carlier)

### 309.5 Adjoint functors preserve Kan extensions

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.AdjunctionPreserves` (116 lines; 6 definitions/instances, 2 results; Joël Riou)

### 309.6 Canonical colimits, or functors that are dense at an object

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAt` (141 lines; 9 definitions/instances, 6 results; Joël Riou)

### 309.7 Dense functors

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Dense` (125 lines; 7 definitions/instances, 7 results; Joël Riou)

### 309.8 Characterization of dense functors

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseIff` (148 lines; 6 definitions/instances, 9 results; Joël Riou)

### 309.9 The Yoneda embedding is dense

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtYoneda` (221 lines; 15 definitions/instances, 1 results; Joël Riou, Bhavik Mehta) · *cites* [Kashiwara2006]

### 309.10 The co-Yoneda embedding is dense

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.DenseAtCoyoneda` (140 lines; 8 definitions/instances, 2 results; Joël Riou, Bhavik Mehta)

### 309.11 Pointwise left Kan extension along the Yoneda embedding

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.RestrictedYoneda` (347 lines; 11 definitions/instances, 17 results; Joël Riou, Bhavik Mehta)

### 309.12 `F.op.lan` is a pointwise left Kan extension

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.Yoneda` (190 lines; 9 definitions/instances, 5 results; Joël Riou, Bhavik Mehta)

### 309.13 The range of a dense functor is a strong generator

*Source:* `Mathlib.CategoryTheory.Functor.KanExtension.StrongGenerator` (44 lines; 0 definitions/instances, 1 results; Joël Riou)

## 310. Representably flat functors

### 310.1 Representably flat functors

*Source:* `Mathlib.CategoryTheory.Functor.Flat` (419 lines; 18 definitions/instances, 18 results; Andrew Yang)

## 311. Type-valued flat functors

### 311.1 Type-valued flat functors

*Source:* `Mathlib.CategoryTheory.Functor.TypeValuedFlat` (107 lines; 4 definitions/instances, 2 results; Joël Riou)

## 312. Derived

### 312.1 Left derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerived` (246 lines; 10 definitions/instances, 15 results; Joël Riou)

### 312.2 Right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerived` (246 lines; 10 definitions/instances, 15 results; Joël Riou)

### 312.3 Comparison morphism for the composition of right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedComposition` (85 lines; 1 definitions/instances, 3 results; Joël Riou)

### 312.4 Derived adjunction

*Source:* `Mathlib.CategoryTheory.Functor.Derived.Adjunction` (150 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [Maltsiniotis2007]

### 312.5 Left derived bifunctors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTwo` (161 lines; 8 definitions/instances, 5 results; Joël Riou)

### 312.6 Pointwise left derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.PointwiseLeftDerived` (206 lines; 7 definitions/instances, 9 results; Joël Riou)

### 312.7 Pointwise right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.PointwiseRightDerived` (205 lines; 7 definitions/instances, 9 results; Joël Riou)

### 312.8 The right derived functor commutes with the shift

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCommShift` (187 lines; 8 definitions/instances, 2 results; Joël Riou)

### 312.9 Compatibility with shifts of the comparison morphism for the composition of right derived functors

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedCompositionCommShift` (68 lines; 1 definitions/instances, 0 results; Joël Riou)

### 312.10 Left derived functors are triangulated

*Source:* `Mathlib.CategoryTheory.Functor.Derived.LeftDerivedTriangulated` (61 lines; 0 definitions/instances, 1 results; Joël Riou)

### 312.11 Right derived functors are triangulated

*Source:* `Mathlib.CategoryTheory.Functor.Derived.RightDerivedTriangulated` (61 lines; 0 definitions/instances, 1 results; Joël Riou)

## 313. Reflects Iso

### 313.1 Functors which reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Basic` (101 lines; 4 definitions/instances, 6 results; Bhavik Mehta)

### 313.2 Balanced categories and functors reflecting isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Balanced` (47 lines; 1 definitions/instances, 1 results; Bhavik Mehta, Robin Carlier)

### 313.3 Families of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Jointly` (143 lines; 4 definitions/instances, 12 results; Joël Riou, Christian Merten)

### 313.4 Exactness of families of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Limits` (80 lines; 2 definitions/instances, 0 results; Joël Riou)

### 313.5 Exactness properties of functors which jointly reflect isomorphisms

*Source:* `Mathlib.CategoryTheory.Functor.ReflectsIso.Exact` (126 lines; 0 definitions/instances, 7 results; Joël Riou)

# Part XLIV. Action

## 314. `Action V G`, the category of actions of a monoid `G` inside some category `V`.

### 314.1 `Action V G`, the category of actions of a monoid `G` inside some category `V`.

*Source:* `Mathlib.CategoryTheory.Action.Basic` (480 lines; 45 definitions/instances, 9 results; Kim Morrison)

## 315. Topological subcategories of `Action V G`

### 315.1 Topological subcategories of `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Continuous` (234 lines; 21 definitions/instances, 1 results; Christian Merten)

## 316. Constructors for `Action V G` for some concrete categories

### 316.1 Constructors for `Action V G` for some concrete categories

*Source:* `Mathlib.CategoryTheory.Action.Concrete` (237 lines; 14 definitions/instances, 9 results; Kim Morrison)

## 317. Introduction

### 317.1 Actions as functors and as categories

*Source:* `Mathlib.CategoryTheory.Action` (215 lines; 16 definitions/instances, 9 results; David Wärn)

## 318. Categorical properties of `Action V G`

### 318.1 Categorical properties of `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Limits` (416 lines; 52 definitions/instances, 16 results; Kim Morrison)

## 319. Induced monoidal structure on `Action V G`

### 319.1 Induced monoidal structure on `Action V G`

*Source:* `Mathlib.CategoryTheory.Action.Monoidal` (348 lines; 24 definitions/instances, 22 results; Kim Morrison)

# Part XLV. Monoidal

## 320. Monoidal categories, and 7 further short topics

### 320.1 Monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Category` (1015 lines; 30 definitions/instances, 107 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta, Jakob von Raumer)

- 320.1.1 Simp-normal form for morphisms

### 320.2 Lemmas which are consequences of monoidal coherence

*Source:* `Mathlib.CategoryTheory.Monoidal.CoherenceLemmas` (78 lines; 0 definitions/instances, 10 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta, Jakob von Raumer)

### 320.3 Endofunctors as a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.End` (315 lines; 4 definitions/instances, 41 results; Kim Morrison, Andrew Yang)

### 320.4 Monoidal natural transformations

*Source:* `Mathlib.CategoryTheory.Monoidal.NaturalTransformation` (240 lines; 20 definitions/instances, 4 results; Kim Morrison)

### 320.5 Monoids as discrete monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Discrete` (108 lines; 5 definitions/instances, 6 results; Kim Morrison)

### 320.6 Transport a monoidal structure along an equivalence.

*Source:* `Mathlib.CategoryTheory.Monoidal.Transport` (223 lines; 19 definitions/instances, 0 results; Kim Morrison)

### 320.7 The free monoidal category over a type

*Source:* `Mathlib.CategoryTheory.Monoidal.Free.Basic` (389 lines; 12 definitions/instances, 15 results; Markus Himmel)

### 320.8 The monoidal coherence theorem

*Source:* `Mathlib.CategoryTheory.Monoidal.Free.Coherence` (349 lines; 19 definitions/instances, 14 results; Markus Himmel) · *cites* [beylin1996]

### 320.9 Constructing monoidal categories and monoidal functors from multifunctors

*Source:* `Mathlib.CategoryTheory.Monoidal.Multifunctor` (695 lines; 56 definitions/instances, 0 results; Dagur Asgeirsson)

- 320.9.1 Lax monoidal functors
- 320.9.2 Associativity hexagon
- 320.9.3 Left unitality square
- 320.9.4 Right unitality square
- 320.9.5 Oplax monoidal functors
- 320.9.6 Oplax associativity hexagon
- 320.9.7 Oplax left unitality square
- 320.9.8 Oplax right unitality square

## 321. Action

### 321.1 Actions from a monoidal category on a category

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.Basic` (698 lines; 22 definitions/instances, 44 results; Robin Carlier) · *cites* [JanelidzeKelly2001]

### 321.2 Functors that are linear with respect to an action

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.LinearFunctor` (364 lines; 12 definitions/instances, 12 results; Robin Carlier)

### 321.3 Actions from the monoidal opposite of a category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.Opposites` (467 lines; 8 definitions/instances, 30 results; Robin Carlier)

### 321.4 Actions as monoidal functors to endofunctor categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Action.End` (225 lines; 7 definitions/instances, 1 results; Robin Carlier)

## 322. Half braidings and the Drinfeld center of a monoidal category, and 15 further short topics

### 322.1 Half braidings and the Drinfeld center of a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Center` (412 lines; 24 definitions/instances, 25 results; Kim Morrison)

### 322.2 Monoidal structure on `C ⥤ D` when `D` is monoidal.

*Source:* `Mathlib.CategoryTheory.Monoidal.FunctorCategory` (249 lines; 15 definitions/instances, 13 results; Kim Morrison)

### 322.3 External product of diagrams in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.ExternalProduct.Basic` (108 lines; 7 definitions/instances, 0 results; Robin Carlier)

### 322.4 Preservation of pointwise left Kan extensions by external products

*Source:* `Mathlib.CategoryTheory.Monoidal.ExternalProduct.KanExtension` (151 lines; 6 definitions/instances, 0 results; Robin Carlier)

### 322.5 The monoid on the skeleton of a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Skeleton` (132 lines; 15 definitions/instances, 3 results; Bhavik Mehta)

### 322.6 The category of monoids in a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Mon` (1263 lines; 80 definitions/instances, 65 results; Kim Morrison)

- 322.6.1 Simp set for monoid object tautologies

### 322.7 The category of commutative monoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.CommMon_` (385 lines; 37 definitions/instances, 15 results; Kim Morrison)

### 322.8 The category of module objects over a monoid object.

*Source:* `Mathlib.CategoryTheory.Monoidal.Mod` (411 lines; 25 definitions/instances, 11 results; Kim Morrison, Paul Lezeau, Robin Carlier)

### 322.9 The category of bimodule objects over a pair of monoid objects.

*Source:* `Mathlib.CategoryTheory.Monoidal.Bimod` (1003 lines; 28 definitions/instances, 38 results; Kim Morrison, Oleksandr Manzyuk)

### 322.10 Monoidal structures on wide subcategories

*Source:* `Mathlib.CategoryTheory.Monoidal.Widesubcategory` (111 lines; 8 definitions/instances, 1 results; Gaëtan Serré)

### 322.11 Monoidal opposites

*Source:* `Mathlib.CategoryTheory.Monoidal.Opposite` (450 lines; 30 definitions/instances, 75 results; Kim Morrison)

### 322.12 Monoid objects internal to monoidal opposites

*Source:* `Mathlib.CategoryTheory.Monoidal.Opposite.Mon` (120 lines; 6 definitions/instances, 0 results; Robin Carlier)

### 322.13 The category of comonoids in a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Comon_` (464 lines; 39 definitions/instances, 16 results; Kim Morrison)

### 322.14 The category of bimonoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Bimon_` (315 lines; 29 definitions/instances, 16 results; Kim Morrison)

- 322.14.1 The trivial bimonoid
- 322.14.2 Additional lemmas

### 322.15 The category of commutative comonoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.CommComon_` (108 lines; 8 definitions/instances, 3 results; Jacob Reinhold)

### 322.16 The convolution monoid.

*Source:* `Mathlib.CategoryTheory.Monoidal.Conv` (63 lines; 4 definitions/instances, 2 results; Kim Morrison)

### 322.17 The category of Hopf monoids in a braided monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Hopf_` (465 lines; 4 definitions/instances, 10 results; Kim Morrison)

- 322.17.1 The antipode is an antihomomorphism with respect to both the monoid and comonoid structures.

### 322.18 The natural monoidal structure on any category with finite (co)products.

*Source:* `Mathlib.CategoryTheory.Monoidal.OfHasFiniteProducts` (144 lines; 2 definitions/instances, 10 results; Kim Morrison, Simon Hudon)

## 323. Rigid

### 323.1 Rigid (autonomous) monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Basic` (736 lines; 31 definitions/instances, 34 results; Jakob von Raumer)

- 323.1.1 Notes

### 323.2 Transport rigid structures over a monoidal equivalence.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.OfEquivalence` (99 lines; 7 definitions/instances, 0 results; Kim Morrison)

### 323.3 Dual Functors for Rigid Categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Functor` (69 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 323.4 Deriving `RigidCategory` instance for braided and left/right rigid categories.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.Braided` (125 lines; 7 definitions/instances, 2 results; Gareth Ma)

### 323.5 Functors from a groupoid into a right/left rigid category form a right/left rigid category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Rigid.FunctorCategory` (78 lines; 5 definitions/instances, 0 results; Kim Morrison)

## 324. Braided

### 324.1 Braided and symmetric monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Basic` (828 lines; 33 definitions/instances, 53 results; Kim Morrison)

### 324.2 Braided category structures on opposite categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Opposite` (115 lines; 6 definitions/instances, 22 results; Kim Morrison)

### 324.3 Transport a symmetric monoidal structure along an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Transport` (86 lines; 6 definitions/instances, 0 results; Dagur Asgeirsson)

### 324.4 Constructing braided categories from natural transformations between multifunctors

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Multifunctor` (264 lines; 22 definitions/instances, 0 results; Dagur Asgeirsson)

- 324.4.1 The forward hexagon identity
- 324.4.2 The reverse hexagon identity

### 324.5 Day's reflection theorem

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.Reflection` (245 lines; 6 definitions/instances, 2 results; Dagur Asgeirsson) · *cites* [day1972]

### 324.6 Pushout-tensor-products and the braiding

*Source:* `Mathlib.CategoryTheory.Monoidal.Braided.PushoutObjObj` (42 lines; 1 definitions/instances, 0 results; Joël Riou)

## 325. Preadditive monoidal categories; Linear monoidal categories

### 325.1 Preadditive monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Preadditive` (384 lines; 13 definitions/instances, 32 results; Kim Morrison)

### 325.2 Linear monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Linear` (72 lines; 5 definitions/instances, 1 results; Kim Morrison)

## 326. Limits

### 326.1 Compatibility lemmas for limits and colimits in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.HasLimits` (71 lines; 1 definitions/instances, 4 results; Jack McKoen)

### 326.2 `lim : (J ⥤ C) ⥤ C` is lax monoidal when `C` is a monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Basic` (109 lines; 1 definitions/instances, 2 results; Kim Morrison)

### 326.3 Miscellany about preservation of (co)limits in monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Preserves` (77 lines; 2 definitions/instances, 4 results; Robin Carlier)

### 326.4 Pullbacks and pushouts in a monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Shapes.Pullback` (170 lines; 1 definitions/instances, 22 results; Jack McKoen)

### 326.5 Tensor products of cokernels

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Cokernels` (61 lines; 2 definitions/instances, 0 results; Joël Riou)

### 326.6 Tensor product of colimits

*Source:* `Mathlib.CategoryTheory.Monoidal.Limits.Colimits` (88 lines; 4 definitions/instances, 0 results; Joël Riou)

## 327. Tor, the left-derived functor of tensor product; Functor; Types

### 327.1 Tor, the left-derived functor of tensor product

*Source:* `Mathlib.CategoryTheory.Monoidal.Tor` (68 lines; 2 definitions/instances, 2 results; Kim Morrison)

### 327.2 (Lax) monoidal functors

*Source:* `Mathlib.CategoryTheory.Monoidal.Functor` (1416 lines; 65 definitions/instances, 91 results; Michael Jendrusch, Kim Morrison, Bhavik Mehta)

### 327.3 Convert from `Applicative` to `CategoryTheory.Functor.LaxMonoidal`

*Source:* `Mathlib.CategoryTheory.Monoidal.Functor.Types` (41 lines; 1 definitions/instances, 0 results; Vilim Lendvaj)

### 327.4 The category of types is a (symmetric) monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Types.Basic` (134 lines; 3 definitions/instances, 20 results; Michael Jendrusch, Kim Morrison)

### 327.5 `(𝟙_ C ⟶ -)` is a lax monoidal functor to `Type`

*Source:* `Mathlib.CategoryTheory.Monoidal.Types.Coyoneda` (46 lines; 1 definitions/instances, 0 results; Michael Jendrusch, Kim Morrison)

## 328. Day Convolution

### 328.1 Day convolution monoidal structure

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution` (1355 lines; 34 definitions/instances, 26 results; Robin Carlier)

- 328.1.1 TODO (@robin-carlier)

### 328.2 Braidings for Day convolution

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.Braided` (211 lines; 3 definitions/instances, 7 results; Robin Carlier)

### 328.3 Day functors

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.DayFunctor` (247 lines; 14 definitions/instances, 10 results; Robin Carlier)

### 328.4 Internal homs for day convolution

*Source:* `Mathlib.CategoryTheory.Monoidal.DayConvolution.Closed` (289 lines; 5 definitions/instances, 7 results; Robin Carlier)

## 329. The category of groups in a Cartesian monoidal category; The category of commutative groups in a Cartesian monoidal category

### 329.1 The category of groups in a Cartesian monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Grp` (769 lines; 52 definitions/instances, 54 results; Markus Himmel)

- 329.1.1 `Grp C` is cartesian-monoidal

### 329.2 The category of commutative groups in a Cartesian monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.CommGrp_` (308 lines; 34 definitions/instances, 17 results; Markus Himmel)

## 330. Internal

### 330.1 Limits of monoid objects.

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Limits` (125 lines; 11 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 330.2 `Mon (C ⥤ D) ≌ C ⥤ Mon D`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.FunctorCategory` (322 lines; 21 definitions/instances, 0 results; Kim Morrison)

### 330.3 `Mon Type u ≌ MonCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.Basic` (139 lines; 10 definitions/instances, 0 results; Kim Morrison)

### 330.4 `Grp (Type u) ≌ GrpCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.Grp` (76 lines; 5 definitions/instances, 0 results; Markus Himmel)

### 330.5 `CommGrp (Type u) ≌ CommGrpCat.{u}`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Types.CommGrp_` (95 lines; 6 definitions/instances, 4 results; Markus Himmel)

### 330.6 `Mon (ModuleCat R) ≌ AlgCat R`

*Source:* `Mathlib.CategoryTheory.Monoidal.Internal.Module` (240 lines; 6 definitions/instances, 1 results; Kim Morrison)

## 331. Leibniz constructions associated to monoidal categories, and 3 further short topics

### 331.1 Leibniz constructions associated to monoidal categories.

*Source:* `Mathlib.CategoryTheory.Monoidal.PushoutProduct` (335 lines; 14 definitions/instances, 0 results; Jack McKoen)

### 331.2 Monoidal structure on the arrow category of a cartesian closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Arrow` (171 lines; 0 definitions/instances, 8 results; Jack McKoen)

### 331.3 Full monoidal subcategories

*Source:* `Mathlib.CategoryTheory.Monoidal.Subcategory` (205 lines; 16 definitions/instances, 13 results; Antoine Labelle)

### 331.4 Ring objects in cartesian monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Ring` (259 lines; 23 definitions/instances, 6 results; Joël Riou)

## 332. Cartesian

### 332.1 Categories with chosen finite products

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Basic` (1012 lines; 46 definitions/instances, 100 results; Kim Morrison, Simon Hudon, Adam Topaz, Robin Carlier)

- 332.1.1 Projects

### 332.2 Chosen finite products in `Cat`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Cat` (125 lines; 7 definitions/instances, 15 results; Nicolas Rolland)

### 332.3 The preorder category of a meet-semilattice with a greatest element is Cartesian monoidal

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.InfSemilattice` (51 lines; 1 definitions/instances, 2 results; Sina Hazratpour)

### 332.4 Functor categories have chosen finite products

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.FunctorCategory` (151 lines; 4 definitions/instances, 16 results; Joël Riou)

### 332.5 Comonoid objects in a Cartesian monoidal category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Comon_` (78 lines; 3 definitions/instances, 2 results; Kim Morrison)

### 332.6 Yoneda embedding of `Mon C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Mon` (483 lines; 28 definitions/instances, 31 results; Markus Himmel, Andrew Yang)

- 332.6.1 Comm monoid objects are internal monoid objects

### 332.7 Yoneda embedding of `CommMon C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.CommMon_` (40 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 332.8 Module objects in cartesian monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Mod` (134 lines; 6 definitions/instances, 7 results; Paul Lezeau, Christian Merten)

### 332.9 Yoneda embedding of `Grp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Grp` (339 lines; 18 definitions/instances, 27 results; Andrew Yang)

### 332.10 `CartesianMonoidalCategory` for `Over X`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Over` (322 lines; 7 definitions/instances, 45 results; Andrew Yang)

### 332.11 Yoneda embedding of `RingCatObj C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Ring` (90 lines; 4 definitions/instances, 3 results; Joël Riou)

### 332.12 The Yoneda embedding for monoid objects for locally small categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.ShrinkYoneda` (115 lines; 6 definitions/instances, 6 results; Christian Merten)

### 332.13 Yoneda embedding of `CommGrp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.CommGrp_` (68 lines; 4 definitions/instances, 0 results; Yaël Dillies)

### 332.14 Normal subgroup objects

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.Normal` (120 lines; 5 definitions/instances, 3 results; Thomas Browning, Christian Merten)

### 332.15 Limits in `Grp C`

*Source:* `Mathlib.CategoryTheory.Monoidal.Cartesian.GrpLimits` (60 lines; 5 definitions/instances, 0 results; Thomas Browning, Christian Merten)

## 333. Closed

### 333.1 Closed monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Basic` (535 lines; 26 definitions/instances, 50 results; Kim Morrison, Bhavik Mehta, Daniel Carranza, Joël Riou)

### 333.2 The currying-uncurrying isomorphism between internal homs of a closed monoidal category

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.InternalCurrying` (92 lines; 3 definitions/instances, 5 results; Daniel Carranza)

### 333.3 Transporting a closed monoidal structure along an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Transport` (30 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 333.4 Functors from a groupoid into a monoidal closed category form a monoidal closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Groupoid` (97 lines; 5 definitions/instances, 3 results; Antoine Labelle)

### 333.5 Closed braided monoidal categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Braided` (43 lines; 2 definitions/instances, 0 results; Jack McKoen)

### 333.6 Cartesian closed categories

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Cartesian` (144 lines; 8 definitions/instances, 2 results; Bhavik Mehta, Edward Ayers, Thomas Read)

### 333.7 Cartesian closed functors

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Functor` (190 lines; 4 definitions/instances, 8 results; Bhavik Mehta)

### 333.8 A Cartesian closed category with zero object is trivial

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Zero` (76 lines; 3 definitions/instances, 0 results; Bhavik Mehta)

### 333.9 A closed monoidal category is enriched in itself

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Enrichment` (87 lines; 0 definitions/instances, 7 results; Daniel Carranza, Joël Riou)

### 333.10 Functors to Type are closed.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorToTypes` (77 lines; 5 definitions/instances, 0 results; Jack McKoen)

### 333.11 Functor categories are monoidal closed

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Basic` (155 lines; 3 definitions/instances, 2 results; Joël Riou)

### 333.12 Exponential ideals

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Ideal` (334 lines; 9 definitions/instances, 8 results; Bhavik Mehta)

### 333.13 Cartesian closure of Type

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.Types` (84 lines; 5 definitions/instances, 0 results; Bhavik Mehta)

### 333.14 Functors into a complete monoidal closed category form a monoidal closed category.

*Source:* `Mathlib.CategoryTheory.Monoidal.Closed.FunctorCategory.Complete` (96 lines; 7 definitions/instances, 0 results; Dagur Asgeirsson)

# Part XLVI. Localization

## 334. Construction of the localized category

### 334.1 Construction of the localized category

*Source:* `Mathlib.CategoryTheory.Localization.Construction` (379 lines; 21 definitions/instances, 9 results; Joël Riou) · *cites* [gabriel-zisman-1967]

## 335. Predicate for localized categories

### 335.1 Predicate for localized categories

*Source:* `Mathlib.CategoryTheory.Localization.Predicate` (551 lines; 40 definitions/instances, 27 results; Joël Riou)

## 336. Morphism properties equipped with a localized category

### 336.1 Morphism properties equipped with a localized category

*Source:* `Mathlib.CategoryTheory.Localization.HasLocalization` (86 lines; 6 definitions/instances, 0 results; Joël Riou)

## 337. Localization functors are preserved through equivalences

### 337.1 Localization functors are preserved through equivalences

*Source:* `Mathlib.CategoryTheory.Localization.Equivalence` (141 lines; 3 definitions/instances, 4 results; Joël Riou)

## 338. Localization of product categories

### 338.1 Localization of product categories

*Source:* `Mathlib.CategoryTheory.Localization.Prod` (152 lines; 4 definitions/instances, 5 results; Joël Riou)

## 339. Lifting of bifunctors

### 339.1 Lifting of bifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Bifunctor` (201 lines; 13 definitions/instances, 4 results; Joël Riou)

## 340. Localization of the opposite category

### 340.1 Localization of the opposite category

*Source:* `Mathlib.CategoryTheory.Localization.Opposite` (95 lines; 4 definitions/instances, 3 results; Joël Riou)

## 341. Morphisms of localizers

### 341.1 Morphisms of localizers

*Source:* `Mathlib.CategoryTheory.Localization.LocalizerMorphism` (442 lines; 34 definitions/instances, 14 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

## 342. Composition of localization functors

### 342.1 Composition of localization functors

*Source:* `Mathlib.CategoryTheory.Localization.Composition` (134 lines; 1 definitions/instances, 2 results; Joël Riou)

## 343. Localization of product categories

### 343.1 Localization of product categories

*Source:* `Mathlib.CategoryTheory.Localization.Pi` (106 lines; 2 definitions/instances, 0 results; Joël Riou)

## 344. Localization of quotient categories

### 344.1 Localization of quotient categories

*Source:* `Mathlib.CategoryTheory.Localization.Quotient` (99 lines; 3 definitions/instances, 1 results; Joël Riou)

## 345. Localization of adjunctions

### 345.1 Localization of adjunctions

*Source:* `Mathlib.CategoryTheory.Localization.Adjunction` (164 lines; 3 definitions/instances, 6 results; Joël Riou)

## 346. Bijections between morphisms in two localized categories

### 346.1 Bijections between morphisms in two localized categories

*Source:* `Mathlib.CategoryTheory.Localization.HomEquiv` (176 lines; 3 definitions/instances, 14 results; Joël Riou)

## 347. Resolutions for a morphism of localizers

### 347.1 Resolutions for a morphism of localizers

*Source:* `Mathlib.CategoryTheory.Localization.Resolution` (449 lines; 26 definitions/instances, 26 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

## 348. Shrinking morphisms in localized categories

### 348.1 Shrinking morphisms in localized categories

*Source:* `Mathlib.CategoryTheory.Localization.SmallHom` (385 lines; 9 definitions/instances, 24 results; Joël Riou)

## 349. Lifting of trifunctors

### 349.1 Lifting of trifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Trifunctor` (232 lines; 10 definitions/instances, 3 results; Joël Riou)

## 350. Locally small localizations

### 350.1 Locally small localizations

*Source:* `Mathlib.CategoryTheory.Localization.LocallySmall` (83 lines; 2 definitions/instances, 1 results; Joël Riou)

## 351. Lifting of quadrifunctors

### 351.1 Lifting of quadrifunctors

*Source:* `Mathlib.CategoryTheory.Localization.Quadrifunctor` (183 lines; 7 definitions/instances, 2 results; Dagur Asgeirsson)

## 352. Induction principles for structured and costructured arrows

### 352.1 Induction principles for structured and costructured arrows

*Source:* `Mathlib.CategoryTheory.Localization.StructuredArrow` (144 lines; 1 definitions/instances, 3 results; Joël Riou)

## 353. Monoidal

### 353.1 Localization of monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Basic` (464 lines; 20 definitions/instances, 33 results; Joël Riou, Dagur Asgeirsson)

### 353.2 Universal property of localized monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Functor` (162 lines; 6 definitions/instances, 4 results; Dagur Asgeirsson)

### 353.3 Localization of symmetric monoidal categories

*Source:* `Mathlib.CategoryTheory.Localization.Monoidal.Braided` (154 lines; 6 definitions/instances, 6 results; Dagur Asgeirsson)

## 354. Localization of natural transformations to preadditive categories

### 354.1 Localization of natural transformations to preadditive categories

*Source:* `Mathlib.CategoryTheory.Localization.Preadditive` (48 lines; 0 definitions/instances, 2 results; Joël Riou)

## 355. Bousfield localization

### 355.1 Bousfield localization

*Source:* `Mathlib.CategoryTheory.Localization.Bousfield` (298 lines; 10 definitions/instances, 22 results; Joël Riou)

- 355.1.1 Left Bousfield localization
- 355.1.2 Right Bousfield localization
- 355.1.3 Bousfield localization and adjunctions

## 356. Calculus Of Fractions

### 356.1 Calculus of fractions

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions` (1010 lines; 40 definitions/instances, 60 results; Joël Riou) · *cites* [gabriel-zisman-1967]

### 356.2 Lemmas on fractions

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.Fractions` (343 lines; 18 definitions/instances, 7 results; Joël Riou)

### 356.3 The calculus of fractions deduced from an adjunction

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.OfAdjunction` (133 lines; 0 definitions/instances, 10 results; Joël Riou)

### 356.4 Essential surjectivity of the functor induced on composable arrows

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.ComposableArrows` (60 lines; 0 definitions/instances, 2 results; Joël Riou, Andrew Yang)

### 356.5 The preadditive category structure on the localized category

*Source:* `Mathlib.CategoryTheory.Localization.CalculusOfFractions.Preadditive` (370 lines; 16 definitions/instances, 20 results; Joël Riou)

## 357. The localized category has finite products

### 357.1 The localized category has finite products

*Source:* `Mathlib.CategoryTheory.Localization.FiniteProducts` (139 lines; 10 definitions/instances, 6 results; Joël Riou)

## 358. Localization of linear categories

### 358.1 Localization of linear categories

*Source:* `Mathlib.CategoryTheory.Localization.Linear` (101 lines; 6 definitions/instances, 2 results; Joël Riou)

## 359. Certain quotient categories are localizations

### 359.1 Certain quotient categories are localizations

*Source:* `Mathlib.CategoryTheory.Localization.OfQuotient` (114 lines; 1 definitions/instances, 4 results; Joël Riou)

## 360. Shrinking morphisms in localized categories equipped with shifts

### 360.1 Shrinking morphisms in localized categories equipped with shifts

*Source:* `Mathlib.CategoryTheory.Localization.SmallShiftedHom` (478 lines; 17 definitions/instances, 22 results; Joël Riou)

## 361. Localization of triangulated categories

### 361.1 Localization of triangulated categories

*Source:* `Mathlib.CategoryTheory.Localization.Triangulated` (266 lines; 10 definitions/instances, 8 results; Joël Riou) · *cites* [verdier1996]

## 362. ObjectProperty.isLocal is stable under transfinite compositions

### 362.1 ObjectProperty.isLocal is stable under transfinite compositions

*Source:* `Mathlib.CategoryTheory.Localization.BousfieldTransfiniteComposition` (77 lines; 2 definitions/instances, 0 results; Joël Riou)

## 363. Derivability Structure

### 363.1 Derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Basic` (215 lines; 12 definitions/instances, 4 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 363.2 Constructor for derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Constructor` (142 lines; 1 definitions/instances, 3 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 363.3 Functorial resolutions give derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.OfFunctorialResolutions` (135 lines; 2 definitions/instances, 6 results; Joël Riou)

### 363.4 Derivability structures deduced from localized equivalences

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.OfLocalizedEquivalences` (185 lines; 0 definitions/instances, 8 results; Joël Riou)

### 363.5 Product of derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Product` (75 lines; 2 definitions/instances, 0 results; Joël Riou) · *cites* [KahnMaltsiniotis2008], [riou-2025]

### 363.6 Existence of pointwise left derived functors via derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.PointwiseLeftDerived` (132 lines; 2 definitions/instances, 5 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 363.7 Existence of pointwise right derived functors via derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.PointwiseRightDerived` (133 lines; 2 definitions/instances, 5 results; Joël Riou) · *cites* [KahnMaltsiniotis2008]

### 363.8 Deriving functors using a derivability structure

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.Derives` (158 lines; 1 definitions/instances, 8 results; Joël Riou)

### 363.9 Triangulated derived functors using derivability structures

*Source:* `Mathlib.CategoryTheory.Localization.DerivabilityStructure.DerivesTriangulated` (91 lines; 0 definitions/instances, 2 results; Joël Riou)

# Part XLVII. Galois

## 364. Definition and basic properties of Galois categories

### 364.1 Definition and basic properties of Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.Basic` (454 lines; 27 definitions/instances, 23 results; Christian Merten)

## 365. Galois objects in Galois categories

### 365.1 Galois objects in Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.GaloisObjects` (216 lines; 10 definitions/instances, 15 results; Christian Merten)

## 366. Decomposition of objects into connected components and applications

### 366.1 Decomposition of objects into connected components and applications

*Source:* `Mathlib.CategoryTheory.Galois.Decomposition` (329 lines; 6 definitions/instances, 16 results; Christian Merten)

- 366.1.1 Decomposition in connected components
- 366.1.2 Galois representative of fiber

## 367. Pro-Representability of fiber functors

### 367.1 Pro-Representability of fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.Prorepresentability` (472 lines; 22 definitions/instances, 19 results; Christian Merten)

- 367.1.1 Isomorphism between `Aut F` and `AutGalois F`

## 368. Topology of fundamental group

### 368.1 Topology of fundamental group

*Source:* `Mathlib.CategoryTheory.Galois.Topology` (226 lines; 12 definitions/instances, 10 results; Christian Merten)

## 369. Universal property of fundamental group

### 369.1 Universal property of fundamental group

*Source:* `Mathlib.CategoryTheory.Galois.IsFundamentalgroup` (294 lines; 8 definitions/instances, 14 results; Christian Merten)

## 370. Full subcategories of Galois categories

### 370.1 Full subcategories of Galois categories

*Source:* `Mathlib.CategoryTheory.Galois.FullSubcategory` (109 lines; 5 definitions/instances, 0 results; Joël Riou)

## 371. Examples of Galois categories and fiber functors

### 371.1 Examples of Galois categories and fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.Examples` (180 lines; 12 definitions/instances, 3 results; Christian Merten)

## 372. Induced functor to finite `Aut F`-sets

### 372.1 Induced functor to finite `Aut F`-sets

*Source:* `Mathlib.CategoryTheory.Galois.Action` (95 lines; 11 definitions/instances, 2 results; Christian Merten)

## 373. Fiber functors are (faithfully) full

### 373.1 Fiber functors are (faithfully) full

*Source:* `Mathlib.CategoryTheory.Galois.Full` (120 lines; 1 definitions/instances, 2 results; Christian Merten)

## 374. The Galois category of finite sets with a continuous action of a topological group

### 374.1 The Galois category of finite sets with a continuous action of a topological group

*Source:* `Mathlib.CategoryTheory.Galois.ContAction` (160 lines; 11 definitions/instances, 4 results; Joël Riou)

## 375. Essential surjectivity of fiber functors

### 375.1 Essential surjectivity of fiber functors

*Source:* `Mathlib.CategoryTheory.Galois.EssSurj` (276 lines; 6 definitions/instances, 4 results; Christian Merten)

- 375.1.1 Strategy

## 376. Fiber functors induce an equivalence of categories

### 376.1 Fiber functors induce an equivalence of categories

*Source:* `Mathlib.CategoryTheory.Galois.Equivalence` (100 lines; 6 definitions/instances, 0 results; Christian Merten)

# Part XLVIII. Category

## 377. Categories

### 377.1 Categories

*Source:* `Mathlib.CategoryTheory.Category.Basic` (406 lines; 10 definitions/instances, 14 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

## 378. The Kleisli construction on the Type category

### 378.1 The Kleisli construction on the Type category

*Source:* `Mathlib.CategoryTheory.Category.KleisliCat` (75 lines; 6 definitions/instances, 3 results; Simon Hudon)

## 379. Preorders as categories

### 379.1 Preorders as categories

*Source:* `Mathlib.CategoryTheory.Category.Preorder` (276 lines; 15 definitions/instances, 18 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

## 380. Basic API for ULift

### 380.1 Basic API for ULift

*Source:* `Mathlib.CategoryTheory.Category.ULift` (209 lines; 22 definitions/instances, 4 results; Adam Topaz)

- 380.1.1 ULiftHom
- 380.1.2 AsSmall

## 381. Basics on the category of relations

### 381.1 Basics on the category of relations

*Source:* `Mathlib.CategoryTheory.Category.RelCat` (160 lines; 11 definitions/instances, 8 results; Kim Morrison, Uni Marx)

## 382. Galois connections between preorders are adjunctions.

### 382.1 Galois connections between preorders are adjunctions.

*Source:* `Mathlib.CategoryTheory.Category.GaloisConnection` (53 lines; 1 definitions/instances, 1 results; Stephen Morgan, Kim Morrison, Johannes Hölzl, Reid Barton)

## 383. The category of pointed types

### 383.1 The category of pointed types

*Source:* `Mathlib.CategoryTheory.Category.Pointed` (135 lines; 14 definitions/instances, 3 results; Yaël Dillies)

## 384. The category of bipointed types

### 384.1 The category of bipointed types

*Source:* `Mathlib.CategoryTheory.Category.Bipointed` (233 lines; 23 definitions/instances, 8 results; Yaël Dillies)

## 385. The category of types with partial functions

### 385.1 The category of types with partial functions

*Source:* `Mathlib.CategoryTheory.Category.PartialFun` (187 lines; 12 definitions/instances, 0 results; Yaël Dillies)

## 386. The category of two-pointed types

### 386.1 The category of two-pointed types

*Source:* `Mathlib.CategoryTheory.Category.TwoP` (171 lines; 14 definitions/instances, 9 results; Yaël Dillies)

## 387. The category of "pairwise intersections".

### 387.1 The category of "pairwise intersections".

*Source:* `Mathlib.CategoryTheory.Category.Pairwise` (189 lines; 16 definitions/instances, 0 results; Kim Morrison)

## 388. The Factorisation Category of a Category

### 388.1 The Factorisation Category of a Category

*Source:* `Mathlib.CategoryTheory.Category.Factorisation` (139 lines; 15 definitions/instances, 0 results; Jakob von Raumer)

## 389. Cat

### 389.1 Category of categories

*Source:* `Mathlib.CategoryTheory.Category.Cat` (434 lines; 28 definitions/instances, 45 results; Yury Kudryashov)

### 389.2 The dualizing functor on `Cat`

*Source:* `Mathlib.CategoryTheory.Category.Cat.Op` (52 lines; 3 definitions/instances, 0 results; Jakob von Raumer)

### 389.3 Functorially embedding `Cat` into the category of small categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.AsSmall` (42 lines; 1 definitions/instances, 0 results; Jakob von Raumer)

- 389.3.1 Future Work

### 389.4 Adjunctions related to Cat, the category of categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.Adjunction` (95 lines; 5 definitions/instances, 0 results; Nicolas Rolland)

- 389.4.1 Notes

### 389.5 Terminal categories

*Source:* `Mathlib.CategoryTheory.Category.Cat.Terminal` (63 lines; 5 definitions/instances, 0 results; Robin Carlier, Emily Riehl)

### 389.6 The category of small categories has all small limits.

*Source:* `Mathlib.CategoryTheory.Category.Cat.Limit` (175 lines; 9 definitions/instances, 1 results; Kim Morrison)

### 389.7 Cartesian closed structure on `Cat`

*Source:* `Mathlib.CategoryTheory.Category.Cat.CartesianClosed` (95 lines; 5 definitions/instances, 2 results; Emily Riehl)

### 389.8 The category of small categories has all small colimits.

*Source:* `Mathlib.CategoryTheory.Category.Cat.Colimit` (47 lines; 1 definitions/instances, 0 results; Mario Carneiro, Emily Riehl)

## 390. The category of quivers

### 390.1 The category of quivers

*Source:* `Mathlib.CategoryTheory.Category.Quiv` (299 lines; 21 definitions/instances, 16 results; Kim Morrison, Emily Riehl, Joël Riou)

## 391. The category of refl quivers

### 391.1 The category of refl quivers

*Source:* `Mathlib.CategoryTheory.Category.ReflQuiv` (457 lines; 34 definitions/instances, 35 results; Mario Carneiro, Emily Riehl)

# Part XLIX. Small Object

## 392. Iteration

### 392.1 Transfinite iterations of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.Basic` (471 lines; 18 definitions/instances, 27 results; Joël Riou)

- 392.1.1 Note

### 392.2 Extension of a functor from `Set.Iic j` to `Set.Iic (Order.succ j)`

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.ExtendToSucc` (209 lines; 8 definitions/instances, 14 results; Joël Riou)

### 392.3 The functor from `Set.Iic j` deduced from a cocone

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.FunctorOfCocone` (174 lines; 9 definitions/instances, 9 results; Joël Riou)

### 392.4 Existence of the iteration of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.Iteration.Nonempty` (166 lines; 6 definitions/instances, 3 results; Joël Riou)

## 393. Construction for the small object argument

### 393.1 Construction for the small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.Construction` (342 lines; 20 definitions/instances, 14 results; Joël Riou)

## 394. Limits of inverse systems indexed by well-ordered types

### 394.1 Limits of inverse systems indexed by well-ordered types

*Source:* `Mathlib.CategoryTheory.SmallObject.WellOrderInductionData` (346 lines; 12 definitions/instances, 5 results; Joël Riou)

## 395. The transfinite iteration of a successor structure

### 395.1 The transfinite iteration of a successor structure

*Source:* `Mathlib.CategoryTheory.SmallObject.TransfiniteIteration` (152 lines; 11 definitions/instances, 5 results; Joël Riou)

## 396. The left lifting property is stable under transfinite composition

### 396.1 The left lifting property is stable under transfinite composition

*Source:* `Mathlib.CategoryTheory.SmallObject.TransfiniteCompositionLifting` (303 lines; 8 definitions/instances, 13 results; Joël Riou)

## 397. Cardinals that are suitable for the small object argument

### 397.1 Cardinals that are suitable for the small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.IsCardinalForSmallObjectArgument` (538 lines; 21 definitions/instances, 29 results; Joël Riou)

## 398. The small object argument

### 398.1 The small object argument

*Source:* `Mathlib.CategoryTheory.SmallObject.Basic` (134 lines; 5 definitions/instances, 2 results; Joël Riou) · *cites* [cartan-eilenberg-1956], [grothendieck-1957], [Quillen1967]

- 398.1.1 Structure of the proof

# Part L. Inserter

## 399. Inserter

### 399.1 Inserter categories

*Source:* `Mathlib.CategoryTheory.Inserter.Basic` (130 lines; 9 definitions/instances, 5 results; Robin Carlier)

- 399.1.1 Main constructions

### 399.2 (Co)limits of inserters

*Source:* `Mathlib.CategoryTheory.Inserter.Limits` (175 lines; 12 definitions/instances, 2 results; Robin Carlier)

### 399.3 Inserter categories are accessible

*Source:* `Mathlib.CategoryTheory.Inserter.Accessible` (487 lines; 7 definitions/instances, 13 results; Robin Carlier) · *cites* [positselski2024]

- 399.3.1 TODOs

# Part LI. Limits

## 400. Cones and cocones, and 22 further short topics

### 400.1 Cones and cocones

*Source:* `Mathlib.CategoryTheory.Limits.Cones` (781 lines; 66 definitions/instances, 7 results; Stephen Morgan, Kim Morrison, Floris van Doorn)

### 400.2 Limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.IsLimit` (712 lines; 43 definitions/instances, 32 results; Reid Barton, Mario Carneiro, Kim Morrison, Floris van Doorn)

### 400.3 Bicones

*Source:* `Mathlib.CategoryTheory.Limits.Bicones` (168 lines; 12 definitions/instances, 0 results; Andrew Yang)

### 400.4 Existence of limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.HasLimits` (852 lines; 48 definitions/instances, 56 results; Reid Barton, Mario Carneiro, Kim Morrison, Floris van Doorn)

### 400.5 Limits in the category of indexed families of objects.

*Source:* `Mathlib.CategoryTheory.Limits.Pi` (145 lines; 6 definitions/instances, 2 results; Kim Morrison)

### 400.6 `Discrete PUnit` has limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Unit` (58 lines; 6 definitions/instances, 0 results; Kim Morrison)

### 400.7 A Fubini theorem for categorical (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Fubini` (532 lines; 16 definitions/instances, 15 results; Kim Morrison)

### 400.8 (Co)limits of the skeleton of a category

*Source:* `Mathlib.CategoryTheory.Limits.Skeleton` (75 lines; 8 definitions/instances, 0 results; Fernando Chu)

### 400.9 Limits in full subcategories

*Source:* `Mathlib.CategoryTheory.Limits.FullSubcategory` (173 lines; 12 definitions/instances, 4 results; Markus Himmel)

### 400.10 Bundled exact functors

*Source:* `Mathlib.CategoryTheory.Limits.ExactFunctor` (290 lines; 24 definitions/instances, 23 results; Markus Himmel)

### 400.11 Colimit of representables

*Source:* `Mathlib.CategoryTheory.Limits.Presheaf` (495 lines; 18 definitions/instances, 10 results; Bhavik Mehta, Joël Riou) · *cites* [Kashiwara2006]

### 400.12 Finally small categories

*Source:* `Mathlib.CategoryTheory.Limits.FinallySmall` (250 lines; 17 definitions/instances, 17 results; Markus Himmel)

### 400.13 Creating (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Creates` (714 lines; 71 definitions/instances, 8 results; Bhavik Mehta)

### 400.14 Limits over essentially small indexing categories

*Source:* `Mathlib.CategoryTheory.Limits.EssentiallySmall` (49 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 400.15 Any small complete category is a preorder

*Source:* `Mathlib.CategoryTheory.Limits.SmallComplete` (80 lines; 1 definitions/instances, 0 results; Bhavik Mehta)

### 400.16 (Co)limits in a preorder category

*Source:* `Mathlib.CategoryTheory.Limits.Preorder` (228 lines; 24 definitions/instances, 6 results; Sina Hazratpour, Joël Riou, Fernando Chu)

### 400.17 Limits and the category of (co)cones

*Source:* `Mathlib.CategoryTheory.Limits.ConeCategory` (374 lines; 35 definitions/instances, 12 results; Andrew Yang)

### 400.18 Morphisms between (co)filtered (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.ConstructLimitMap` (136 lines; 3 definitions/instances, 4 results; Christian Merten)

### 400.19 Connected limits

*Source:* `Mathlib.CategoryTheory.Limits.Connected` (235 lines; 14 definitions/instances, 5 results; Bhavik Mehta, Joël Riou)

### 400.20 Limits in `C` give colimits in `Cᵒᵖ`.

*Source:* `Mathlib.CategoryTheory.Limits.Opposites` (375 lines; 25 definitions/instances, 23 results; Kim Morrison, Floris van Doorn)

### 400.21 Limits in lattice categories are given by infimums and supremums.

*Source:* `Mathlib.CategoryTheory.Limits.Lattice` (210 lines; 10 definitions/instances, 10 results; Kim Morrison, Justus Springer)

### 400.22 Relation between mono/epi and pullback/pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.EpiMono` (126 lines; 0 definitions/instances, 8 results; Joël Riou)

### 400.23 Chosen ends and coends

*Source:* `Mathlib.CategoryTheory.Limits.Chosen.End` (179 lines; 14 definitions/instances, 12 results; Dagur Asgeirsson)

## 401. Weak Limits

### 401.1 Weak limits

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.Basic` (259 lines; 20 definitions/instances, 15 results; Sophie Morel)

### 401.2 Weak equalizers

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakEqualizers` (128 lines; 11 definitions/instances, 5 results; Sophie Morel)

### 401.3 Weak pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakPullbacks` (247 lines; 19 definitions/instances, 10 results; Sophie Morel)

### 401.4 Weak kernels

*Source:* `Mathlib.CategoryTheory.Limits.WeakLimits.WeakKernels` (139 lines; 10 definitions/instances, 7 results; Sophie Morel)

## 402. The morphism comparing a colimit of limits with the corresponding limit of colimits, and 10 further short topics

### 402.1 The morphism comparing a colimit of limits with the corresponding limit of colimits.

*Source:* `Mathlib.CategoryTheory.Limits.ColimitLimit` (220 lines; 7 definitions/instances, 11 results; Kim Morrison, Joël Riou)

### 402.2 Concrete description of (co)limits in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorToTypes` (48 lines; 0 definitions/instances, 3 results; Markus Himmel)

### 402.3 Filtered categories and limits

*Source:* `Mathlib.CategoryTheory.Limits.Filtered` (142 lines; 8 definitions/instances, 6 results; Markus Himmel) · *cites* [Kashiwara2006]

### 402.4 Limits in the category of elements

*Source:* `Mathlib.CategoryTheory.Limits.Elements` (186 lines; 12 definitions/instances, 7 results; Markus Himmel, Emily Riehl)

- 402.4.1 Further results

### 402.5 Categories where inclusions into coproducts are monomorphisms

*Source:* `Mathlib.CategoryTheory.Limits.MonoCoprod` (267 lines; 10 definitions/instances, 13 results; Joël Riou)

### 402.6 The functor from `Set X` to types preserves filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Set` (47 lines; 1 definitions/instances, 0 results; Joël Riou)

### 402.7 Limit properties relating to the (co)yoneda embedding.

*Source:* `Mathlib.CategoryTheory.Limits.Yoneda` (251 lines; 25 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 402.8 Ind- and pro- (co)yoneda lemmas

*Source:* `Mathlib.CategoryTheory.Limits.IndYoneda` (347 lines; 12 definitions/instances, 16 results; Christian Merten)

### 402.9 (Co)limits in the category of finite types

*Source:* `Mathlib.CategoryTheory.Limits.FintypeCat` (153 lines; 18 definitions/instances, 4 results; Christian Merten)

### 402.10 The IPC property

*Source:* `Mathlib.CategoryTheory.Limits.FilteredColimitCommutesProduct` (308 lines; 14 definitions/instances, 6 results; Markus Himmel, Christian Merten) · *cites* [Kashiwara2006]

### 402.11 Weighted limits

*Source:* `Mathlib.CategoryTheory.Limits.Weighted.HasWeightedLimit` (400 lines; 29 definitions/instances, 17 results; Joël Riou, Yun Liu, Christian Merten, Robin Carlier)

### 402.12 Weighted limits preserve limits on the weight variable

*Source:* `Mathlib.CategoryTheory.Limits.Weighted.PreservesLimit` (188 lines; 16 definitions/instances, 3 results; Joël Riou, Yun Liu, Christian Merten, Robin Carlier, Lyne Moser, Nima Rasekh)

## 403. Functor Category

### 403.1 (Co)limits in functor categories.

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Basic` (539 lines; 41 definitions/instances, 22 results; Kim Morrison)

### 403.2 (Co)products in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Products` (77 lines; 4 definitions/instances, 4 results; Markus Himmel)

### 403.3 Initial and terminal objects in the category of functors

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Terminal` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 403.4 Pullbacks in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Pullbacks` (122 lines; 4 definitions/instances, 8 results; Markus Himmel)

### 403.5 Functor categories have finite limits when the target category does

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Finite` (43 lines; 6 definitions/instances, 0 results; Dagur Asgeirsson)

### 403.6 (Co)kernels in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Kernels` (70 lines; 2 definitions/instances, 4 results; Yaël Dillies, Joël Riou)

### 403.7 Biproducts in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.BinaryBiproducts` (68 lines; 4 definitions/instances, 0 results; Leopold Mayer)

### 403.8 Functor categories have filtered colimits when the target category does

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Filtered` (37 lines; 2 definitions/instances, 0 results; Markus Himmel)

### 403.9 Monomorphisms and epimorphisms in functor categories

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.EpiMono` (71 lines; 5 definitions/instances, 2 results; Joël Riou)

### 403.10 The category of type-valued functors has images

*Source:* `Mathlib.CategoryTheory.Limits.FunctorCategory.Shapes.Images` (59 lines; 4 definitions/instances, 0 results; Dagur Asgeirsson)

## 404. Limits and colimits in comma categories; Limits and colimits in the over and under categories

### 404.1 Limits and colimits in comma categories

*Source:* `Mathlib.CategoryTheory.Limits.Comma` (373 lines; 50 definitions/instances, 2 results; Bhavik Mehta)

### 404.2 Limits and colimits in the over and under categories

*Source:* `Mathlib.CategoryTheory.Limits.Over` (167 lines; 22 definitions/instances, 4 results; Johan Commelin, Reid Barton, Bhavik Mehta)

## 405. Final

### 405.1 Final and initial functors

*Source:* `Mathlib.CategoryTheory.Limits.Final` (1244 lines; 63 definitions/instances, 63 results; Kim Morrison, Jakob von Raumer)

- 405.1.1 Naming
- 405.1.2 See also

### 405.2 Conditions for `parallelPair` to be initial

*Source:* `Mathlib.CategoryTheory.Limits.Final.ParallelPair` (64 lines; 0 definitions/instances, 2 results; Dagur Asgeirsson, Joël Riou)

### 405.3 Action of an initial functor on sections

*Source:* `Mathlib.CategoryTheory.Limits.Final.Type` (122 lines; 3 definitions/instances, 3 results; Joël Riou)

### 405.4 Characterization of connected categories using initial/final functors

*Source:* `Mathlib.CategoryTheory.Limits.Final.Connected` (72 lines; 6 definitions/instances, 2 results; Joël Riou)

## 406. Colimits of connected index categories, and 6 further short topics

### 406.1 Colimits of connected index categories

*Source:* `Mathlib.CategoryTheory.Limits.IsConnected` (182 lines; 6 definitions/instances, 9 results; Paul Reichert)

- 406.1.1 Characterization of connected categories by means of the unit-valued functor
- 406.1.2 Final functors preserve connectedness of categories (in both directions)

### 406.2 (Co)limit presentations

*Source:* `Mathlib.CategoryTheory.Limits.Presentation` (203 lines; 16 definitions/instances, 4 results; Christian Merten)

### 406.3 Universal colimits and van Kampen colimits

*Source:* `Mathlib.CategoryTheory.Limits.VanKampen` (927 lines; 4 definitions/instances, 37 results; Andrew Yang) · *cites* [adhesive2004]

### 406.4 Exact (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.HasExactLimitsOfShape` (198 lines; 2 definitions/instances, 8 results; Dagur Asgeirsson, Isaac Hernando, Coleton Kotch, Adam Topaz)

### 406.5 Filtered colimits commute with finite limits.

*Source:* `Mathlib.CategoryTheory.Limits.FilteredColimitCommutesFiniteLimit` (394 lines; 6 definitions/instances, 4 results; Kim Morrison)

### 406.6 Filtered colimits in concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.Filtered` (48 lines; 0 definitions/instances, 3 results; Dagur Asgeirsson)

### 406.7 Facts about (co)limits of functors into concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.Basic` (207 lines; 7 definitions/instances, 15 results; Kim Morrison, Adam Topaz)

### 406.8 Colimits in ModuleCat

*Source:* `Mathlib.CategoryTheory.Limits.ConcreteCategory.WithAlgebraicStructures` (85 lines; 0 definitions/instances, 2 results; Jujian Zhang)

### 406.9 Sifted categories

*Source:* `Mathlib.CategoryTheory.Limits.Sifted` (298 lines; 14 definitions/instances, 9 results; Robin Carlier) · *cites* [Adamek_Rosicky_Vitale_2010]

## 407. Constructions

### 407.1 Existence of wide pullbacks when the target object is terminal

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.WidePullbackOfTerminal` (64 lines; 3 definitions/instances, 1 results; Joël Riou)

### 407.2 Constructing pullbacks from binary products and equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Pullbacks` (101 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 407.3 Constructions related to weakly initial objects

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.WeaklyInitial` (71 lines; 0 definitions/instances, 2 results; Bhavik Mehta)

### 407.4 Limits of eventually constant functors

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.EventuallyConstant` (298 lines; 16 definitions/instances, 18 results; Joël Riou)

### 407.5 Products in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Products` (362 lines; 14 definitions/instances, 11 results; Johan Commelin, Reid Barton, Bhavik Mehta)

- 407.5.1 Binary products
- 407.5.2 Arbitrary products

### 407.6 Constructing finite products from binary products and terminal.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.FiniteProductsOfBinaryProducts` (302 lines; 4 definitions/instances, 9 results; Bhavik Mehta)

### 407.7 Constructing binary product from pullbacks and terminal object.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.BinaryProducts` (235 lines; 10 definitions/instances, 12 results; Bhavik Mehta, Andrew Yang)

### 407.8 Relating monomorphisms and epimorphisms to limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.EpiMono` (80 lines; 4 definitions/instances, 4 results; Bhavik Mehta)

### 407.9 Limits involving zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.ZeroObjects` (198 lines; 20 definitions/instances, 16 results; Kim Morrison)

### 407.10 Constructing equalizers from pullbacks and binary products.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Equalizers` (230 lines; 8 definitions/instances, 6 results; Bhavik Mehta, Andrew Yang)

### 407.11 Constructing limits from products and equalizers.

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.LimitsOfProductsAndEqualizers` (579 lines; 18 definitions/instances, 16 results; Bhavik Mehta, Kim Morrison)

### 407.12 Constructing colimits from finite colimits and filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Filtered` (286 lines; 14 definitions/instances, 5 results; Markus Himmel)

### 407.13 Connected limits in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Connected` (217 lines; 20 definitions/instances, 1 results; Johan Commelin, Reid Barton, Bhavik Mehta)

### 407.14 Limits in the over category

*Source:* `Mathlib.CategoryTheory.Limits.Constructions.Over.Basic` (65 lines; 6 definitions/instances, 0 results; Johan Commelin, Reid Barton, Bhavik Mehta)

## 408. (Co)limits in subcategories of comma categories defined by morphism properties

### 408.1 (Co)limits in subcategories of comma categories defined by morphism properties

*Source:* `Mathlib.CategoryTheory.Limits.MorphismProperty` (378 lines; 35 definitions/instances, 5 results; Christian Merten)

## 409. Preserves

### 409.1 Preservation and reflection of (co)limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Basic` (594 lines; 34 definitions/instances, 30 results; Kim Morrison, Reid Barton, Bhavik Mehta, Jakob von Raumer)

### 409.2 Isomorphisms about functors which preserve (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Limits` (179 lines; 6 definitions/instances, 10 results; Kim Morrison, Bhavik Mehta)

### 409.3 Preserving products

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Products` (151 lines; 8 definitions/instances, 4 results; Kim Morrison, Bhavik Mehta)

### 409.4 Preservations of limits for bifunctors

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Bifunctor` (394 lines; 14 definitions/instances, 10 results; Robin Carlier, Joël Riou)

### 409.5 Preserving terminal object

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Terminal` (154 lines; 7 definitions/instances, 6 results; Bhavik Mehta)

### 409.6 Preserving binary products

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.BinaryProducts` (214 lines; 13 definitions/instances, 8 results; Bhavik Mehta)

### 409.7 Creation of limits and pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Pullbacks` (39 lines; 0 definitions/instances, 2 results; Christian Merten)

### 409.8 Preserving (co)equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Equalizers` (253 lines; 15 definitions/instances, 9 results; Bhavik Mehta)

### 409.9 Colimits on Grothendieck constructions preserving limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Grothendieck` (116 lines; 2 definitions/instances, 0 results; Jakob von Raumer)

### 409.10 Preservation of filtered colimits and cofiltered limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Filtered` (280 lines; 16 definitions/instances, 12 results; Kim Morrison, Justus Springer)

### 409.11 Preservation of finite (co)limits.

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Finite` (274 lines; 22 definitions/instances, 6 results; Andrew Yang)

- 409.11.1 Related results

### 409.12 Forgetful functor from `Over X` preserves cofiltered limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Over` (55 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 409.13 Creation of finite limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Finite` (227 lines; 29 definitions/instances, 2 results; Markus Himmel)

### 409.14 Lattice Homs that Preserve Limits and Colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Lattice` (108 lines; 14 definitions/instances, 0 results; Brian Nugent)

### 409.15 Limit preservation properties of `Functor.op` and related constructions

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Opposites` (1033 lines; 0 definitions/instances, 176 results; Markus Himmel)

### 409.16 Preservation of multicoequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Multiequalizer` (140 lines; 10 definitions/instances, 0 results; Joël Riou)

### 409.17 Preservation of zero objects and zero morphisms

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Zero` (196 lines; 9 definitions/instances, 11 results; Markus Himmel)

### 409.18 Limit creation properties of `Functor.op` and related constructions

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Creates.Opposites` (662 lines; 88 definitions/instances, 0 results; Christian Merten)

### 409.19 Preserving (co)kernels

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Kernels` (251 lines; 11 definitions/instances, 7 results; Kim Morrison)

### 409.20 Action of bifunctors on cokernels

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.BifunctorCokernel` (106 lines; 2 definitions/instances, 2 results; Joël Riou)

### 409.21 Preservation of coimage-image comparisons

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.AbelianImages` (96 lines; 2 definitions/instances, 5 results; Markus Himmel)

### 409.22 If a functor preserves limits, so does the induced functor in the `Over` or `Under` category

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Over` (78 lines; 7 definitions/instances, 0 results; Yaël Dillies, Moisés Herradón Cueto)

### 409.23 `sigmaConst.obj` preserves colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.SigmaConst` (152 lines; 6 definitions/instances, 4 results; Joël Riou)

### 409.24 `ULift` creates small (co)limits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Ulift` (82 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson, Junyan Xu, Sophie Morel)

### 409.25 Preservation of biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Biproducts` (423 lines; 28 definitions/instances, 23 results; Markus Himmel)

### 409.26 Yoneda preserves certain colimits

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Yoneda` (88 lines; 2 definitions/instances, 1 results; Markus Himmel)

- 409.26.1 See also

### 409.27 Preserving pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Pullbacks` (346 lines; 18 definitions/instances, 16 results; Bhavik Mehta, Andrew Yang)

### 409.28 Preserving images

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Images` (69 lines; 1 definitions/instances, 3 results; Jujian Zhang)

### 409.29 Preservation of pullback/pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Square` (120 lines; 0 definitions/instances, 10 results; Joël Riou)

### 409.30 Preservation of (co)limits in the functor category

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.FunctorCategory` (280 lines; 16 definitions/instances, 8 results; Bhavik Mehta)

### 409.31 Finite-limit-preserving presheaves

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Presheaf` (196 lines; 5 definitions/instances, 5 results; Markus Himmel) · *cites* [Kashiwara2006]

### 409.32 Preservation of well order continuous functors

*Source:* `Mathlib.CategoryTheory.Limits.Preserves.Shapes.Preorder` (87 lines; 6 definitions/instances, 1 results; Joël Riou)

## 410. Indization

### 410.1 Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.IndObject` (217 lines; 13 definitions/instances, 10 results; Markus Himmel) · *cites* [Kashiwara2006]

### 410.2 There are only `v`-many natural transformations between Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.LocallySmall` (91 lines; 3 definitions/instances, 1 results; Markus Himmel)

### 410.3 Parallel pairs of natural transformations between ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.ParallelPair` (173 lines; 14 definitions/instances, 3 results; Markus Himmel) · *cites* [Kashiwara2006]

### 410.4 Ind-objects are closed under filtered colimits

*Source:* `Mathlib.CategoryTheory.Limits.Indization.FilteredColimits` (167 lines; 1 definitions/instances, 4 results; Markus Himmel) · *cites* [Kashiwara2006]

### 410.5 Equalizers of ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Equalizers` (85 lines; 1 definitions/instances, 1 results; Markus Himmel) · *cites* [Kashiwara2006]

### 410.6 Ind-objects are closed under products

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Products` (50 lines; 0 definitions/instances, 3 results; Markus Himmel) · *cites* [Kashiwara2006]

### 410.7 The category of Ind-objects

*Source:* `Mathlib.CategoryTheory.Limits.Indization.Category` (317 lines; 39 definitions/instances, 2 results; Markus Himmel) · *cites* [Kashiwara2006]

## 411. Shapes

### 411.1 Morphisms of categorical cospans.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Categorical.CatCospanTransform` (464 lines; 19 definitions/instances, 21 results; Robin Carlier)

### 411.2 Categorical pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Categorical.Basic` (857 lines; 29 definitions/instances, 27 results; Robin Carlier)

- 411.2.1 Implementations note:

### 411.3 Walking pairs

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.WalkingPair` (179 lines; 9 definitions/instances, 14 results; Kim Morrison, Bhavik Mehta)

### 411.4 Strong epimorphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.StrongEpi` (163 lines; 7 definitions/instances, 6 results; Markus Himmel)

### 411.5 Cocones associated to principal segments

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.PrincipalSeg` (39 lines; 1 definitions/instances, 0 results; Joël Riou)

### 411.6 Initial and terminal objects in a category.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.IsTerminal` (343 lines; 23 definitions/instances, 11 results; Kim Morrison, Bhavik Mehta)

### 411.7 Limits and colimits indexed by `Fin`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.Fin` (41 lines; 2 definitions/instances, 0 results; Joël Riou)

### 411.8 Categorical (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Products` (741 lines; 50 definitions/instances, 35 results; Kim Morrison, Bhavik Mehta)

### 411.9 Wide pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.WidePullbacks` (469 lines; 35 definitions/instances, 19 results; Bhavik Mehta, Jakob von Raumer)

### 411.10 Cospan & Span

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Cospan` (353 lines; 20 definitions/instances, 33 results; Kim Morrison, Markus Himmel, Bhavik Mehta)

### 411.11 Initial and terminal objects in a category.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Terminal` (273 lines; 19 definitions/instances, 13 results; Kim Morrison, Bhavik Mehta)

### 411.12 Binary fans and cofans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.BinaryFan` (467 lines; 29 definitions/instances, 25 results; Kim Morrison, Bhavik Mehta)

### 411.13 Connected shapes

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Connected` (41 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 411.14 PullbackCone

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.PullbackCone` (411 lines; 22 definitions/instances, 20 results; Kim Morrison, Markus Himmel, Bhavik Mehta, Andrew Yang, Emily Riehl, Calle Sönne)

### 411.15 Zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ZeroObjects` (292 lines; 21 definitions/instances, 17 results; Kim Morrison, Johan Commelin)

### 411.16 Constructors for combining (co)fans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.CombinedProducts` (111 lines; 4 definitions/instances, 0 results; Christian Merten)

### 411.17 Transporting existence of specific limits across equivalences

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Equivalence` (47 lines; 0 definitions/instances, 4 results; Markus Himmel)

### 411.18 Binary (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.BinaryProducts` (467 lines; 25 definitions/instances, 33 results; Kim Morrison, Bhavik Mehta)

### 411.19 Product comparison morphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts.ProdComparison` (146 lines; 3 definitions/instances, 9 results; Kim Morrison, Bhavik Mehta)

### 411.20 Strict initial objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.StrictInitial` (269 lines; 13 definitions/instances, 17 results; Bhavik Mehta)

### 411.21 A product as a binary product

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.PiProd` (77 lines; 2 definitions/instances, 2 results; Dagur Asgeirsson)

### 411.22 Limits and colimits indexed by preorders

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.Basic` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 411.23 HasPullback

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.HasPullback` (498 lines; 21 definitions/instances, 32 results; Kim Morrison, Markus Himmel, Bhavik Mehta, Andrew Yang, Emily Riehl, Calle Sönne)

- 411.23.1 Main results & API

### 411.24 Equalizers and coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Equalizers` (1060 lines; 64 definitions/instances, 63 results; Kim Morrison, Markus Himmel)

### 411.25 (Co)limits on the (strict) Grothendieck Construction

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Grothendieck` (253 lines; 10 definitions/instances, 6 results; Jakob von Raumer)

### 411.26 The pullback of an isomorphism

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Iso` (228 lines; 12 definitions/instances, 32 results; Andrew Yang)

### 411.27 Pasting lemma

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Pasting` (499 lines; 14 definitions/instances, 14 results; Andrew Yang, Calle Sönne)

### 411.28 Associativity of pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Assoc` (378 lines; 10 definitions/instances, 16 results; Andrew Yang)

### 411.29 Pullbacks and monomorphisms

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Mono` (407 lines; 30 definitions/instances, 16 results; Bhavik Mehta, Andrew Yang)

### 411.30 Split Equalizers and Coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SplitEqualizer` (233 lines; 14 definitions/instances, 1 results; Jack McKoen)

### 411.31 Wide equalizers and wide coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.WideEqualizers` (736 lines; 53 definitions/instances, 36 results; Bhavik Mehta)

### 411.32 Categories with finite limits.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteLimits` (215 lines; 17 definitions/instances, 2 results; Kim Morrison)

### 411.33 Categorical images

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Images` (1040 lines; 72 definitions/instances, 46 results; Kim Morrison, Markus Himmel)

### 411.34 Categories with finite (co)products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteProducts` (78 lines; 4 definitions/instances, 1 results; Kim Morrison)

### 411.35 Pullbacks and pushouts in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Pullbacks` (454 lines; 32 definitions/instances, 30 results; Kim Morrison, Floris van Doorn)

### 411.36 Equalizers and coequalizers in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Equalizers` (401 lines; 28 definitions/instances, 24 results; Kim Morrison, Floris van Doorn)

### 411.37 Pullback and pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Defs` (417 lines; 12 definitions/instances, 50 results; Kim Morrison, Joël Riou, Calle Sönne)

### 411.38 Products and coproducts in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Products` (351 lines; 22 definitions/instances, 26 results; Kim Morrison, Floris van Doorn)

### 411.39 Equalizers as pullbacks of products

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Equalizer` (113 lines; 1 definitions/instances, 6 results; Andrew Yang)

### 411.40 Zero morphisms and zero objects

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ZeroMorphisms` (692 lines; 37 definitions/instances, 49 results; Kim Morrison)

### 411.41 Pullbacks commute with connected limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Connected` (78 lines; 2 definitions/instances, 0 results; Andrew Yang)

### 411.42 Multi-(co)equalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Multiequalizer` (1258 lines; 98 definitions/instances, 60 results; Adam Topaz, Joël Riou)

- 411.42.1 Projects

### 411.43 Ends and coends

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.End` (357 lines; 24 definitions/instances, 20 results; Joël Riou)

### 411.44 Kernels and cokernels

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Kernels` (915 lines; 60 definitions/instances, 36 results; Kim Morrison, Markus Himmel)

### 411.45 Definitions and basic properties of regular monomorphisms and epimorphisms.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.RegularMono` (697 lines; 66 definitions/instances, 23 results; Kim Morrison, Bhavik Mehta)

### 411.46 Finiteness instances on multi-spans

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FiniteMultiequalizer` (80 lines; 4 definitions/instances, 0 results; Andrew Yang)

### 411.47 Kernels and cokernels in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Kernels` (86 lines; 4 definitions/instances, 0 results; Kim Morrison, Floris van Doorn)

### 411.48 Biproducts and binary biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Biproducts` (1075 lines; 81 definitions/instances, 53 results; Kim Morrison, Jakob von Raumer)

### 411.49 Multicoequalizers that are pushouts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.MultiequalizerPullback` (87 lines; 1 definitions/instances, 3 results; Joël Riou)

### 411.50 Binary biproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.BinaryBiproducts` (1131 lines; 103 definitions/instances, 66 results; Kim Morrison, Jakob von Raumer)

### 411.51 Horizontal maps in a pullback square have the same kernel

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Kernels` (54 lines; 0 definitions/instances, 2 results; Joël Riou)

### 411.52 Binary (co)products of type-valued functors

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.FunctorToTypes` (304 lines; 21 definitions/instances, 22 results; Jack McKoen)

### 411.53 Filtered colimits and cofiltered limits in `C` and `Cᵒᵖ`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Opposites.Filtered` (53 lines; 2 definitions/instances, 2 results; Kim Morrison, Floris van Doorn)

### 411.54 Definitions and basic properties of normal monomorphisms and epimorphisms.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.NormalMono.Basic` (324 lines; 24 definitions/instances, 0 results; Kim Morrison, Bhavik Mehta)

### 411.55 (Co)limits of functors out of `SingleObj M`

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SingleObj` (117 lines; 5 definitions/instances, 1 results; Christian Merten)

### 411.56 Normal mono categories with finite products and kernels have all equalizers.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.NormalMono.Equalizers` (341 lines; 4 definitions/instances, 10 results; Markus Himmel)

### 411.57 Pullback and pushout squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.Basic` (1122 lines; 11 definitions/instances, 91 results; Kim Morrison, Joël Riou, Calle Sönne)

### 411.58 Chosen pullbacks

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.ChosenPullback` (252 lines; 11 definitions/instances, 25 results; Joël Riou, Christian Merten)

### 411.59 Disjoint coproducts

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.DisjointCoproduct` (259 lines; 16 definitions/instances, 11 results; Bhavik Mehta, Christian Merten)

### 411.60 Equifibered natural transformation

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Equifibered` (154 lines; 6 definitions/instances, 20 results; Andrew Yang)

### 411.61 Leibniz Constructions

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.PullbackObjObj` (605 lines; 22 definitions/instances, 10 results; Joël Riou, Jack McKoen) · *cites* [RiehlVerity2022]

### 411.62 Kernel pairs

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.KernelPair` (238 lines; 7 definitions/instances, 14 results; Bhavik Mehta)

- 411.62.1 Implementation

### 411.63 Bi-Cartesian squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.IsPullback.BicartesianSq` (359 lines; 5 definitions/instances, 32 results; Kim Morrison, Joël Riou, Calle Sönne)

### 411.64 An assumption for constructions by transfinite induction

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.HasIterationOfShape` (112 lines; 5 definitions/instances, 4 results; Joël Riou)

### 411.65 Countable limits and colimits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Countable` (208 lines; 17 definitions/instances, 4 results; Dagur Asgeirsson)

- 411.65.1 Projects

### 411.66 ℕ-indexed products as sequential limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.SequentialProduct` (233 lines; 6 definitions/instances, 9 results; Dagur Asgeirsson)

### 411.67 The diagonal object of a morphism.

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Diagonal` (555 lines; 18 definitions/instances, 37 results; Andrew Yang)

### 411.68 Limits in concrete categories

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.ConcreteCategory` (379 lines; 11 definitions/instances, 20 results; Joël Riou, Kim Morrison, Adam Topaz)

### 411.69 Reflexive coequalizers

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Reflexive` (667 lines; 36 definitions/instances, 42 results; Bhavik Mehta, Robin Carlier)

### 411.70 Commutative squares that are pushout or pullback squares

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.Square` (155 lines; 6 definitions/instances, 18 results; Joël Riou)

### 411.71 Continuity of functors from well-ordered types

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.WellOrderContinuous` (110 lines; 8 definitions/instances, 1 results; Joël Riou)

### 411.72 A structure to describe transfinite compositions

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Preorder.TransfiniteCompositionOfShape` (146 lines; 7 definitions/instances, 0 results; Joël Riou)

### 411.73 Functors equifibered over a fixed functor is closed under limits

*Source:* `Mathlib.CategoryTheory.Limits.Shapes.Pullback.EquifiberedLimits` (81 lines; 2 definitions/instances, 0 results; Andrew Yang)

## 412. Types

### 412.1 The colimit type of a functor to types

*Source:* `Mathlib.CategoryTheory.Limits.Types.ColimitType` (366 lines; 16 definitions/instances, 21 results; Joël Riou)

### 412.2 Limits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.Limits` (267 lines; 13 definitions/instances, 12 results; Kim Morrison, Reid Barton)

### 412.3 Products in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Products` (250 lines; 16 definitions/instances, 15 results; Kim Morrison)

### 412.4 Equalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Equalizers` (86 lines; 3 definitions/instances, 4 results; Kim Morrison)

### 412.5 Filtered colimits of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.ColimitTypeFiltered` (129 lines; 0 definitions/instances, 5 results; Joël Riou)

### 412.6 Images in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Images` (125 lines; 11 definitions/instances, 3 results; Kim Morrison, Reid Barton)

### 412.7 Pullbacks in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Pullbacks` (243 lines; 7 definitions/instances, 16 results; Kim Morrison, Christian Merten)

### 412.8 Multiequalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Multiequalizer` (106 lines; 4 definitions/instances, 4 results; Joël Riou)

### 412.9 Ends and coends in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.End` (186 lines; 11 definitions/instances, 11 results; Dagur Asgeirsson)

### 412.10 Colimits in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Colimits` (235 lines; 10 definitions/instances, 13 results; Kim Morrison, Reid Barton, Joël Riou)

### 412.11 Cones and limits

*Source:* `Mathlib.CategoryTheory.Limits.Types.Yoneda` (125 lines; 7 definitions/instances, 0 results; Kim Morrison, Reid Barton)

### 412.12 Coproducts in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Coproducts` (362 lines; 16 definitions/instances, 25 results; Kim Morrison)

### 412.13 Coequalizers in Type

*Source:* `Mathlib.CategoryTheory.Limits.Types.Coequalizers` (87 lines; 2 definitions/instances, 3 results; Kim Morrison)

### 412.14 Filtered colimits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.Filtered` (175 lines; 3 definitions/instances, 10 results; Kim Morrison, Reid Barton)

### 412.15 Multicoequalizers in the category of types

*Source:* `Mathlib.CategoryTheory.Limits.Types.Multicoequalizer` (133 lines; 2 definitions/instances, 2 results; Joël Riou)

### 412.16 Pushouts in `Type`

*Source:* `Mathlib.CategoryTheory.Limits.Types.Pushouts` (385 lines; 14 definitions/instances, 19 results; Joël Riou)

### 412.17 Presheaves of types which preserves a limit

*Source:* `Mathlib.CategoryTheory.Limits.Types.PreservesLimit` (148 lines; 5 definitions/instances, 5 results; Joël Riou)

### 412.18 κ-Filtered colimits in the category of types.

*Source:* `Mathlib.CategoryTheory.Limits.Types.CardinalFiltered` (92 lines; 0 definitions/instances, 3 results; Robin Carlier)

## 413. Formal Coproducts

### 413.1 Formal Coproducts

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.Basic` (458 lines; 40 definitions/instances, 23 results; Joël Riou, Kenny Lau)

### 413.2 The Cech object for formal coproducts

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.Cech` (207 lines; 10 definitions/instances, 6 results; Joël Riou)

### 413.3 Extradegeneracy for the Cech object

*Source:* `Mathlib.CategoryTheory.Limits.FormalCoproducts.ExtraDegeneracy` (98 lines; 6 definitions/instances, 2 results; Joël Riou)

# Part LII. (Elementary) Sheaf Topos

## 414. (Elementary) Sheaf Topos

### 414.1 (Elementary) Sheaf Topos

*Source:* `Mathlib.CategoryTheory.Topos.Sheaf` (234 lines; 9 definitions/instances, 6 results; Edward van de Meent)

- 414.1.1 TODOS:

# Part LIII. Generator

## 415. Separating and detecting sets

### 415.1 Separating and detecting sets

*Source:* `Mathlib.CategoryTheory.Generator.Basic` (1024 lines; 28 definitions/instances, 121 results; Markus Himmel)

- 415.1.1 Examples

## 416. Generators in the category of presheaves

### 416.1 Generators in the category of presheaves

*Source:* `Mathlib.CategoryTheory.Generator.Presheaf` (97 lines; 3 definitions/instances, 4 results; Joël Riou)

## 417. Generator of Type

### 417.1 Generator of Type

*Source:* `Mathlib.CategoryTheory.Generator.Type` (32 lines; 0 definitions/instances, 1 results; Joël Riou)

## 418. Strong generators

### 418.1 Strong generators

*Source:* `Mathlib.CategoryTheory.Generator.StrongGenerator` (160 lines; 1 definitions/instances, 10 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 419. Generators of the category of homological complexes

### 419.1 Generators of the category of homological complexes

*Source:* `Mathlib.CategoryTheory.Generator.HomologicalComplex` (77 lines; 2 definitions/instances, 2 results; Joël Riou)

## 420. Separators in preadditive categories

### 420.1 Separators in preadditive categories

*Source:* `Mathlib.CategoryTheory.Generator.Preadditive` (83 lines; 0 definitions/instances, 8 results; Markus Himmel)

## 421. Generators in the category of sheaves

### 421.1 Generators in the category of sheaves

*Source:* `Mathlib.CategoryTheory.Generator.Sheaf` (72 lines; 3 definitions/instances, 2 results; Joël Riou)

## 422. A complete abelian category with enough injectives and a separator has an injective coseparator

### 422.1 A complete abelian category with enough injectives and a separator has an injective coseparator

*Source:* `Mathlib.CategoryTheory.Generator.Abelian` (63 lines; 0 definitions/instances, 2 results; Markus Himmel)

## 423. Separating set in the category of ind-objects

### 423.1 Separating set in the category of ind-objects

*Source:* `Mathlib.CategoryTheory.Generator.Indization` (50 lines; 0 definitions/instances, 2 results; Markus Himmel)

# Part LIV. Presentable

## 424. κ-filtered category

### 424.1 κ-filtered category

*Source:* `Mathlib.CategoryTheory.Presentable.IsCardinalFiltered` (384 lines; 12 definitions/instances, 18 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 425. Presentable objects

### 425.1 Presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.Basic` (517 lines; 19 definitions/instances, 37 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 426. `κ`-filtered categories and `κ`-directed poset

### 426.1 `κ`-filtered categories and `κ`-directed poset

*Source:* `Mathlib.CategoryTheory.Presentable.Directed` (552 lines; 17 definitions/instances, 12 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 427. Colimits of presentable objects

### 427.1 Colimits of presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.Limits` (205 lines; 1 definitions/instances, 6 results; Joël Riou)

## 428. Functors which preserve `κ`-presentable objects

### 428.1 Functors which preserve `κ`-presentable objects

*Source:* `Mathlib.CategoryTheory.Presentable.PreservesCardinalPresentable` (63 lines; 4 definitions/instances, 2 results; Joël Riou)

## 429. Presentable objects are stable under retracts

### 429.1 Presentable objects are stable under retracts

*Source:* `Mathlib.CategoryTheory.Presentable.Retracts` (49 lines; 1 definitions/instances, 1 results; Joël Riou)

## 430. Finitely Presentable Objects

### 430.1 Finitely Presentable Objects

*Source:* `Mathlib.CategoryTheory.Presentable.Finite` (116 lines; 6 definitions/instances, 10 results; Andrew Yang)

## 431. Presentation of a colimit of objects equipped with a presentation

### 431.1 Presentation of a colimit of objects equipped with a presentation

*Source:* `Mathlib.CategoryTheory.Presentable.ColimitPresentation` (155 lines; 9 definitions/instances, 1 results; Christian Merten)

## 432. Presentable generators

### 432.1 Presentable generators

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalFilteredPresentation` (198 lines; 3 definitions/instances, 12 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 433. Accessible categories are essentially large

### 433.1 Accessible categories are essentially large

*Source:* `Mathlib.CategoryTheory.Presentable.EssentiallyLarge` (70 lines; 0 definitions/instances, 2 results; Joël Riou)

## 434. Locally presentable and accessible categories

### 434.1 Locally presentable and accessible categories

*Source:* `Mathlib.CategoryTheory.Presentable.LocallyPresentable` (136 lines; 12 definitions/instances, 1 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 435. Presentable objects in discrete categories

### 435.1 Presentable objects in discrete categories

*Source:* `Mathlib.CategoryTheory.Presentable.IsDiscrete` (83 lines; 5 definitions/instances, 0 results; Joël Riou)

## 436. Presentable objects and adjunctions

### 436.1 Presentable objects and adjunctions

*Source:* `Mathlib.CategoryTheory.Presentable.Adjunction` (136 lines; 0 definitions/instances, 10 results; Joël Riou)

## 437. `κ`-presentable objects form a dense subcategory

### 437.1 `κ`-presentable objects form a dense subcategory

*Source:* `Mathlib.CategoryTheory.Presentable.Dense` (97 lines; 6 definitions/instances, 1 results; Joël Riou)

## 438. Locally presentable categories and strong generators

### 438.1 Locally presentable categories and strong generators

*Source:* `Mathlib.CategoryTheory.Presentable.StrongGenerator` (183 lines; 2 definitions/instances, 7 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 439. The κ-accessible category of κ-directed posets

### 439.1 The κ-accessible category of κ-directed posets

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalDirectedPoset` (518 lines; 41 definitions/instances, 11 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 440. Presentable objects in Type

### 440.1 Presentable objects in Type

*Source:* `Mathlib.CategoryTheory.Presentable.Type` (174 lines; 9 definitions/instances, 4 results; Joël Riou)

## 441. Categories of presheaves are locally presentable

### 441.1 Categories of presheaves are locally presentable

*Source:* `Mathlib.CategoryTheory.Presentable.Presheaf` (117 lines; 6 definitions/instances, 1 results; Joël Riou)

## 442. Sharply LT

### 442.1 Sharply smaller regular cardinals

*Source:* `Mathlib.CategoryTheory.Presentable.SharplyLT.Basic` (603 lines; 17 definitions/instances, 31 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 442.2 Lemmas about sharply smaller regular cardinals

*Source:* `Mathlib.CategoryTheory.Presentable.SharplyLT.Lemmas` (125 lines; 1 definitions/instances, 6 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 443. The uniformization theorem

### 443.1 The uniformization theorem

*Source:* `Mathlib.CategoryTheory.Presentable.Uniformization` (189 lines; 0 definitions/instances, 5 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 444. Comma categories are accessible

### 444.1 Comma categories are accessible

*Source:* `Mathlib.CategoryTheory.Presentable.Comma` (590 lines; 48 definitions/instances, 11 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 445. Accessible functors satisfy the solution set condition

### 445.1 Accessible functors satisfy the solution set condition

*Source:* `Mathlib.CategoryTheory.Presentable.SolutionSetCondition` (50 lines; 0 definitions/instances, 1 results; Joël Riou, Dagur Asgeirsson) · *cites* [Adamek_Rosicky_1994]

## 446. Pure subobjects

### 446.1 Pure subobjects

*Source:* `Mathlib.CategoryTheory.Presentable.CardinalPure` (254 lines; 9 definitions/instances, 5 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

## 447. The Orthogonal-reflection construction

### 447.1 The Orthogonal-reflection construction

*Source:* `Mathlib.CategoryTheory.Presentable.OrthogonalReflection` (489 lines; 25 definitions/instances, 21 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

# Part LV. Morphism Property

## 448. Properties of morphisms

### 448.1 Properties of morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Basic` (770 lines; 43 definitions/instances, 96 results; Andrew Yang)

## 449. Compatibilities of properties of morphisms with respect to composition

### 449.1 Compatibilities of properties of morphisms with respect to composition

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Composition` (484 lines; 55 definitions/instances, 31 results; Andrew Yang, Joël Riou, Aras Ergus)

## 450. The factorization axiom

### 450.1 The factorization axiom

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Factorization` (305 lines; 21 definitions/instances, 6 results; Joël Riou)

## 451. Small classes of morphisms

### 451.1 Small classes of morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.IsSmall` (87 lines; 4 definitions/instances, 1 results; Joël Riou)

## 452. Morphism properties from object properties

### 452.1 Morphism properties from object properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.OfObjectProperty` (74 lines; 3 definitions/instances, 5 results; Justus Springer)

## 453. Morphism properties that are inverted by a functor

### 453.1 Morphism properties that are inverted by a functor

*Source:* `Mathlib.CategoryTheory.MorphismProperty.IsInvertedBy` (187 lines; 4 definitions/instances, 20 results; Joël Riou)

## 454. Classes of morphisms induced on quotient categories

### 454.1 Classes of morphisms induced on quotient categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Quotient` (78 lines; 2 definitions/instances, 3 results; Joël Riou)

## 455. Stability under retracts

### 455.1 Stability under retracts

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Retract` (116 lines; 10 definitions/instances, 6 results; Jack McKoen)

## 456. Morphism properties defined in concrete categories

### 456.1 Morphism properties defined in concrete categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Concrete` (146 lines; 14 definitions/instances, 1 results; Andrew Yang)

## 457. Properties of morphisms that are bounded by a cardinal

### 457.1 Properties of morphisms that are bounded by a cardinal

*Source:* `Mathlib.CategoryTheory.MorphismProperty.HasCardinalLT` (66 lines; 1 definitions/instances, 3 results; Joël Riou)

## 458. Subcategories of comma categories defined by morphism properties

### 458.1 Subcategories of comma categories defined by morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Comma` (848 lines; 79 definitions/instances, 44 results; Christian Merten)

## 459. Relation of morphism properties with limits

### 459.1 Relation of morphism properties with limits

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Limits` (1174 lines; 80 definitions/instances, 78 results; Andrew Yang, Joël Riou)

## 460. Relatively representable morphisms

### 460.1 Relatively representable morphisms

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Representable` (674 lines; 24 definitions/instances, 47 results; Calle Sönne, Joël Riou, Ravi Vakil)

- 460.1.1 API

## 461. Descent of morphism properties

### 461.1 Descent of morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Descent` (217 lines; 9 definitions/instances, 18 results; Christian Merten)

## 462. Adjunction of pushforward and pullback in `P.Over Q X`

### 462.1 Adjunction of pushforward and pullback in `P.Over Q X`

*Source:* `Mathlib.CategoryTheory.MorphismProperty.OverAdjunction` (376 lines; 25 definitions/instances, 7 results; Christian Merten)

## 463. Left and right lifting properties

### 463.1 Left and right lifting properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LiftingProperty` (204 lines; 11 definitions/instances, 19 results; Jack McKoen, Joël Riou)

## 464. The retract argument

### 464.1 The retract argument

*Source:* `Mathlib.CategoryTheory.MorphismProperty.RetractArgument` (73 lines; 2 definitions/instances, 2 results; Joël Riou)

## 465. Weak factorization systems

### 465.1 Weak factorization systems

*Source:* `Mathlib.CategoryTheory.MorphismProperty.WeakFactorizationSystem` (75 lines; 1 definitions/instances, 4 results; Joël Riou)

## 466. Locality conditions on morphism properties

### 466.1 Locality conditions on morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Local` (258 lines; 6 definitions/instances, 18 results; Christian Merten, Andrew Yang)

## 467. Local epimorphisms with respect to an object property

### 467.1 Local epimorphisms with respect to an object property

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LocalEpi` (133 lines; 7 definitions/instances, 9 results; Christian Merten) · *cites* [Kashiwara2006]

## 468. Local closure of morphism properties

### 468.1 Local closure of morphism properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.LocalClosure` (144 lines; 4 definitions/instances, 3 results; Christian Merten)

## 469. Classes of morphisms that are stable under transfinite composition

### 469.1 Classes of morphisms that are stable under transfinite composition

*Source:* `Mathlib.CategoryTheory.MorphismProperty.TransfiniteComposition` (440 lines; 23 definitions/instances, 20 results; Joël Riou)

## 470. Stability properties of morphism properties on functor categories

### 470.1 Stability properties of morphism properties on functor categories

*Source:* `Mathlib.CategoryTheory.MorphismProperty.FunctorCategory` (122 lines; 9 definitions/instances, 3 results; Joël Riou)

## 471. Ind and pro-properties

### 471.1 Ind and pro-properties

*Source:* `Mathlib.CategoryTheory.MorphismProperty.Ind` (232 lines; 6 definitions/instances, 9 results; Christian Merten)

## 472. Sites on `P.Over ⊤ X`

### 472.1 Sites on `P.Over ⊤ X`

*Source:* `Mathlib.CategoryTheory.MorphismProperty.CommaSites` (118 lines; 0 definitions/instances, 6 results; Christian Merten)

# Part LVI. Triangulated

## 473. Triangles

### 473.1 Triangles

*Source:* `Mathlib.CategoryTheory.Triangulated.Basic` (553 lines; 43 definitions/instances, 18 results; Luke Kershaw)

## 474. Rotate

### 474.1 Rotate

*Source:* `Mathlib.CategoryTheory.Triangulated.Rotate` (146 lines; 9 definitions/instances, 0 results; Luke Kershaw)

## 475. The shift on the category of triangles

### 475.1 The shift on the category of triangles

*Source:* `Mathlib.CategoryTheory.Triangulated.TriangleShift` (195 lines; 7 definitions/instances, 4 results; Joël Riou)

## 476. Pretriangulated Categories

### 476.1 Pretriangulated Categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Pretriangulated` (714 lines; 13 definitions/instances, 60 results; Luke Kershaw, Joël Riou)

## 477. Triangulated Categories

### 477.1 Triangulated Categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Triangulated` (389 lines; 13 definitions/instances, 1 results; Joël Riou)

## 478. Weak kernels in pretriangulated categories

### 478.1 Weak kernels in pretriangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.WeakKernels` (53 lines; 3 definitions/instances, 0 results; Sophie Morel)

## 479. Triangulated functors

### 479.1 Triangulated functors

*Source:* `Mathlib.CategoryTheory.Triangulated.Functor` (365 lines; 17 definitions/instances, 11 results; Joël Riou)

## 480. Triangulated subcategories

### 480.1 Triangulated subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.Subcategory` (729 lines; 36 definitions/instances, 55 results; Joël Riou) · *cites* [verdier1996]

## 481. Orthogonal of triangulated subcategories

### 481.1 Orthogonal of triangulated subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.Orthogonal` (140 lines; 6 definitions/instances, 4 results; Joël Riou)

## 482. Generators in triangulated categories

### 482.1 Generators in triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.Generators` (204 lines; 9 definitions/instances, 16 results; Justus Springer) · *cites* [bondal_vandenbergh_2003]

## 483. Homological functors

### 483.1 Homological functors

*Source:* `Mathlib.CategoryTheory.Triangulated.HomologicalFunctor` (289 lines; 9 definitions/instances, 18 results; Joël Riou) · *cites* [verdier1996]

## 484. Spectral objects in triangulated categories

### 484.1 Spectral objects in triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.SpectralObject` (313 lines; 13 definitions/instances, 6 results; Joël Riou) · *cites* [verdier1996]

- 484.1.1 TODO (@joelriou)

## 485. TStructure

### 485.1 t-structures on triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Basic` (293 lines; 14 definitions/instances, 22 results; Joël Riou) · *cites* [bbd-1982]

### 485.2 The heart of a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Heart` (103 lines; 9 definitions/instances, 3 results; Joël Riou) · *cites* [bbd-1982]

- 485.2.1 TODO (@joelriou)

### 485.3 Abelian subcategories of triangulated categories

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.AbelianSubcategory` (331 lines; 8 definitions/instances, 14 results; Joël Riou) · *cites* [bbd-1982]

### 485.4 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TruncLTGE` (865 lines; 53 definitions/instances, 65 results; Joël Riou)

### 485.5 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TruncLEGT` (391 lines; 32 definitions/instances, 34 results; Joël Riou)

### 485.6 Truncations for a t-structure

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.ETrunc` (534 lines; 25 definitions/instances, 39 results; Joël Riou)

### 485.7 Induced t-structures

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.Induced` (153 lines; 9 definitions/instances, 4 results; Joël Riou)

### 485.8 t-exact functors

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.TExact` (77 lines; 3 definitions/instances, 2 results; Joël Riou) · *cites* [bbd-1982]

### 485.9 Spectral objects attached to t-structures

*Source:* `Mathlib.CategoryTheory.Triangulated.TStructure.SpectralObject` (162 lines; 6 definitions/instances, 3 results; Joël Riou)

## 486. Localizing subcategories

### 486.1 Localizing subcategories

*Source:* `Mathlib.CategoryTheory.Triangulated.LocalizingSubcategory` (348 lines; 17 definitions/instances, 8 results; Joël Riou) · *cites* [verdier1996]

## 487. The adjoint functor is triangulated

### 487.1 The adjoint functor is triangulated

*Source:* `Mathlib.CategoryTheory.Triangulated.Adjunction` (236 lines; 11 definitions/instances, 6 results; Joël Riou, Sophie Morel)

## 488. Opposite

### 488.1 The shift on the opposite category of a pretriangulated category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Basic` (360 lines; 5 definitions/instances, 28 results; Joël Riou) · *cites* [verdier1996]

### 488.2 Triangles in the opposite category of a (pre)triangulated category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Triangle` (115 lines; 5 definitions/instances, 0 results; Joël Riou) · *cites* [verdier1996]

### 488.3 The pretriangulated structure on the opposite category

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Pretriangulated` (205 lines; 3 definitions/instances, 12 results; Joël Riou) · *cites* [verdier1996]

### 488.4 The opposite of a triangulated subcategory

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Subcategory` (82 lines; 6 definitions/instances, 4 results; Joël Riou)

### 488.5 Opposites of functors between pretriangulated categories,

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.Functor` (263 lines; 5 definitions/instances, 10 results; Sophie Morel)

### 488.6 The triangulated equivalence `Cᵒᵖᵒᵖ ≌ C`.

*Source:* `Mathlib.CategoryTheory.Triangulated.Opposite.OpOp` (209 lines; 10 definitions/instances, 8 results; Joël Riou)

## 489. The Yoneda functors are homological

### 489.1 The Yoneda functors are homological

*Source:* `Mathlib.CategoryTheory.Triangulated.Yoneda` (115 lines; 4 definitions/instances, 4 results; Joël Riou)

# Part LVII. Object Property

## 490. Properties of objects in a category, and 34 further short topics

### 490.1 Properties of objects in a category

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Basic` (220 lines; 14 definitions/instances, 26 results; Joël Riou)

### 490.2 Properties of objects which are closed under isomorphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ClosedUnderIsomorphisms` (112 lines; 6 definitions/instances, 13 results; Joël Riou)

### 490.3 The full subcategory associated to a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FullSubcategory` (193 lines; 20 definitions/instances, 13 results; Kim Morrison, Reid Barton, Joël Riou)

### 490.4 ObjectProperty is a complete lattice

*Source:* `Mathlib.CategoryTheory.ObjectProperty.CompleteLattice` (133 lines; 9 definitions/instances, 10 results; Joël Riou)

### 490.5 Equivalence of full subcategories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Equivalence` (81 lines; 3 definitions/instances, 3 results; Joël Riou)

### 490.6 The opposite of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Opposite` (169 lines; 8 definitions/instances, 22 results; Joël Riou)

### 490.7 Properties of objects that are bounded by a cardinal

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasCardinalLT` (57 lines; 1 definitions/instances, 3 results; Joël Riou)

### 490.8 Object properties transported along morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.InheritedFromHom` (93 lines; 8 definitions/instances, 4 results; Christian Merten)

### 490.9 Smallness of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Small` (297 lines; 22 definitions/instances, 16 results; Joël Riou)

### 490.10 Properties of objects which hold for a zero object

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ContainsZero` (120 lines; 13 definitions/instances, 3 results; Joël Riou)

### 490.11 Orthogonal of a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Orthogonal` (125 lines; 6 definitions/instances, 14 results; Joël Riou)

### 490.12 Properties of objects on categories equipped with shift

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Shift` (230 lines; 24 definitions/instances, 16 results; Joël Riou)

### 490.13 Properties of objects which are stable under retracts

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Retract` (176 lines; 12 definitions/instances, 17 results; Dagur Asgeirsson)

### 490.14 Properties of objects in comma categories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Comma` (72 lines; 5 definitions/instances, 1 results; Joël Riou)

### 490.15 Locality conditions on object properties

*Source:* `Mathlib.CategoryTheory.ObjectProperty.SiteLocal` (92 lines; 3 definitions/instances, 5 results; Christian Merten)

### 490.16 Objects that are limits of objects satisfying a certain property

*Source:* `Mathlib.CategoryTheory.ObjectProperty.LimitsOfShape` (273 lines; 16 definitions/instances, 18 results; Joël Riou)

### 490.17 Objects that are colimits of objects satisfying a certain property

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsOfShape` (420 lines; 24 definitions/instances, 31 results; Joël Riou)

### 490.18 Objects that are local with respect to a property of morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Local` (141 lines; 6 definitions/instances, 8 results; Joël Riou)

### 490.19 Properties of objects that are stable under finite products

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FiniteProducts` (225 lines; 12 definitions/instances, 18 results; Joël Riou)

### 490.20 Properties of objects that are closed under finite limits

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FiniteLimits` (86 lines; 8 definitions/instances, 0 results; Joël Riou)

### 490.21 Closure of a property of objects under limits of certain shapes

*Source:* `Mathlib.CategoryTheory.ObjectProperty.LimitsClosure` (256 lines; 12 definitions/instances, 16 results; Joël Riou)

### 490.22 Closure of a property of objects under colimits of certain shapes

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsClosure` (122 lines; 7 definitions/instances, 8 results; Joël Riou)

### 490.23 Properties of objects on preadditive categories equipped with shift

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ShiftAdditive` (41 lines; 1 definitions/instances, 0 results; Joël Riou)

### 490.24 Closure of a property of objects under colimits of bounded cardinality

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ColimitsCardinalClosure` (91 lines; 5 definitions/instances, 3 results; Joël Riou)

### 490.25 Closure under binary products

*Source:* `Mathlib.CategoryTheory.ObjectProperty.BinaryProductsClosure` (52 lines; 2 definitions/instances, 2 results; Justus Springer)

### 490.26 Closure operators and shifts

*Source:* `Mathlib.CategoryTheory.ObjectProperty.ClosureShift` (44 lines; 2 definitions/instances, 0 results; Justus Springer)

### 490.27 Preservation of limits, as a property of objects in the functor category

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FunctorCategory.PreservesLimits` (260 lines; 21 definitions/instances, 14 results; Joël Riou)

### 490.28 Exact colimits and preservation of limits

*Source:* `Mathlib.CategoryTheory.ObjectProperty.FunctorCategory.ExactColimits` (82 lines; 4 definitions/instances, 0 results; Joël Riou)

### 490.29 Properties of objects that are closed under subobjects and quotients

*Source:* `Mathlib.CategoryTheory.ObjectProperty.EpiMono` (165 lines; 16 definitions/instances, 8 results; Joël Riou)

### 490.30 Properties of objects that are closed under extensions

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Extensions` (104 lines; 7 definitions/instances, 4 results; Joël Riou)

### 490.31 Objects that are (co)kernels of morphisms

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Kernels` (172 lines; 12 definitions/instances, 10 results; Justus Springer)

### 490.32 Orthogonals are closed under (co)limits, quotients and subobjects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.OrthogonalLimits` (84 lines; 4 definitions/instances, 0 results; Blake Farman) · *cites* [dickson1966]

### 490.33 Subobjects satisfying a property of objects

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Subobject` (61 lines; 0 definitions/instances, 1 results; Blake Farman)

### 490.34 Accessibly embedded full subcategories

*Source:* `Mathlib.CategoryTheory.ObjectProperty.IsClosedUnderCardinalFilteredColimits` (97 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [Adamek_Rosicky_1994]

### 490.35 Ind and pro-properties

*Source:* `Mathlib.CategoryTheory.ObjectProperty.Ind` (161 lines; 4 definitions/instances, 8 results; Christian Merten)

### 490.36 Finite resolutions by objects satisfying `P : ObjectProperty C`

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasFiniteResolution.Basic` (153 lines; 5 definitions/instances, 11 results; Yongle Hu)

### 490.37 `X` has a projective resolution of length `n` if and only if `X` has projective dimension `≤ n`

*Source:* `Mathlib.CategoryTheory.ObjectProperty.HasFiniteResolution.Projective` (47 lines; 0 definitions/instances, 2 results; Yongle Hu)

# Part LVIII. Preadditive

## 491. Preadditive categories

### 491.1 Preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.Basic` (383 lines; 19 definitions/instances, 28 results; Markus Himmel, Jakob von Raumer)

## 492. Preadditive structure on functor categories

### 492.1 Preadditive structure on functor categories

*Source:* `Mathlib.CategoryTheory.Preadditive.FunctorCategory` (109 lines; 5 definitions/instances, 8 results; Johan Commelin)

## 493. Constructing a semiadditive structure from binary biproducts

### 493.1 Constructing a semiadditive structure from binary biproducts

*Source:* `Mathlib.CategoryTheory.Preadditive.OfBiproducts` (138 lines; 3 definitions/instances, 7 results; Markus Himmel)

## 494. `SingleObj α` is preadditive when `α` is a ring.

### 494.1 `SingleObj α` is preadditive when `α` is a ring.

*Source:* `Mathlib.CategoryTheory.Preadditive.SingleObj` (31 lines; 1 definitions/instances, 0 results; Kim Morrison)

## 495. Basic facts about biproducts in preadditive categories.

### 495.1 Basic facts about biproducts in preadditive categories.

*Source:* `Mathlib.CategoryTheory.Preadditive.Biproducts` (1097 lines; 30 definitions/instances, 64 results; Kim Morrison)

## 496. Additional results about the `liftToFinset` construction

### 496.1 Additional results about the `liftToFinset` construction

*Source:* `Mathlib.CategoryTheory.Preadditive.LiftToFinset` (76 lines; 0 definitions/instances, 2 results; Markus Himmel)

## 497. Additive Functors

### 497.1 Additive Functors

*Source:* `Mathlib.CategoryTheory.Preadditive.AdditiveFunctor` (379 lines; 28 definitions/instances, 30 results; Adam Topaz, Kim Morrison)

## 498. The comma category is preadditive

### 498.1 The comma category is preadditive

*Source:* `Mathlib.CategoryTheory.Preadditive.Comma` (132 lines; 11 definitions/instances, 8 results; Sophie Morel)

## 499. If `C` is preadditive, `Cᵒᵖ` has a natural preadditive structure.

### 499.1 If `C` is preadditive, `Cᵒᵖ` has a natural preadditive structure.

*Source:* `Mathlib.CategoryTheory.Preadditive.Opposite` (118 lines; 9 definitions/instances, 10 results; Kim Morrison, Adam Topaz, Johan Commelin, Joël Riou)

## 500. Pulling back a preadditive structure along a fully faithful functor

### 500.1 Pulling back a preadditive structure along a fully faithful functor

*Source:* `Mathlib.CategoryTheory.Preadditive.Transfer` (71 lines; 1 definitions/instances, 2 results; Jakob von Raumer)

## 501. Preadditive structure on algebras over a monad

### 501.1 Preadditive structure on algebras over a monad

*Source:* `Mathlib.CategoryTheory.Preadditive.EndoFunctor` (110 lines; 4 definitions/instances, 0 results; Julian Kuelshammer)

## 502. Preadditive structure on algebras over a monad

### 502.1 Preadditive structure on algebras over a monad

*Source:* `Mathlib.CategoryTheory.Preadditive.EilenbergMoore` (112 lines; 4 definitions/instances, 0 results; Julian Kuelshammer)

## 503. Freyd Category

### 503.1 Homotopies in the arrow category

*Source:* `Mathlib.CategoryTheory.Preadditive.FreydCategory.Homotopy` (231 lines; 28 definitions/instances, 0 results; Sophie Morel)

### 503.2 The right Freyd category

*Source:* `Mathlib.CategoryTheory.Preadditive.FreydCategory.RightFreyd` (207 lines; 22 definitions/instances, 5 results; Sophie Morel)

## 504. Left exactness of functors between preadditive categories

### 504.1 Left exactness of functors between preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.LeftExact` (220 lines; 2 definitions/instances, 10 results; Markus Himmel, Jakob von Raumer)

## 505. Matrices over a category.

### 505.1 Matrices over a category.

*Source:* `Mathlib.CategoryTheory.Preadditive.Mat` (624 lines; 39 definitions/instances, 22 results; Kim Morrison)

- 505.1.1 The additive envelope

## 506. Commutative group objects in additive categories.

### 506.1 Commutative group objects in additive categories.

*Source:* `Mathlib.CategoryTheory.Preadditive.CommGrp_` (98 lines; 6 definitions/instances, 1 results; Markus Himmel)

## 507. Projective

### 507.1 Projective objects and categories with enough projectives

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Basic` (273 lines; 21 definitions/instances, 11 results; Markus Himmel, Kim Morrison)

### 507.2 Preservation of projective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Preserves` (72 lines; 4 definitions/instances, 3 results; Markus Himmel)

### 507.3 Internal projectivity

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Internal` (64 lines; 4 definitions/instances, 1 results; Dagur Asgeirsson, Jonas van der Schaaf)

### 507.4 Characterization of projective objects in terms of lifting properties

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.LiftingProperties` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 507.5 Projective resolutions

*Source:* `Mathlib.CategoryTheory.Preadditive.Projective.Resolution` (185 lines; 9 definitions/instances, 6 results; Kim Morrison, Joël Riou)

## 508. Injective

### 508.1 Injective objects and categories with enough injectives

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Basic` (375 lines; 27 definitions/instances, 20 results; Jujian Zhang, Kevin Buzzard)

### 508.2 Preservation of injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Preserves` (71 lines; 4 definitions/instances, 3 results; Markus Himmel)

### 508.3 The full subcategory of injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.InjectiveObject` (66 lines; 9 definitions/instances, 0 results; Joël Riou)

### 508.4 Characterization of injective objects in terms of lifting properties

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.LiftingProperties` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 508.5 Injective resolutions

*Source:* `Mathlib.CategoryTheory.Preadditive.Injective.Resolution` (165 lines; 8 definitions/instances, 6 results; Jujian Zhang, Kim Morrison, Joël Riou)

## 509. Yoneda

### 509.1 The Yoneda embedding for preadditive categories

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Basic` (169 lines; 15 definitions/instances, 2 results; Markus Himmel)

### 509.2 Projective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Projective` (64 lines; 0 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 509.3 Injective objects

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Injective` (65 lines; 0 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 509.4 The Yoneda embedding for preadditive categories preserves limits

*Source:* `Mathlib.CategoryTheory.Preadditive.Yoneda.Limits` (58 lines; 4 definitions/instances, 0 results; Markus Himmel)

## 510. The category of ind-objects is preadditive

### 510.1 The category of ind-objects is preadditive

*Source:* `Mathlib.CategoryTheory.Preadditive.Indization` (40 lines; 2 definitions/instances, 0 results; Markus Himmel)

## 511. Hom orthogonal families.

### 511.1 Hom orthogonal families.

*Source:* `Mathlib.CategoryTheory.Preadditive.HomOrthogonal` (216 lines; 4 definitions/instances, 5 results; Kim Morrison)

## 512. Schur's lemma

### 512.1 Schur's lemma

*Source:* `Mathlib.CategoryTheory.Preadditive.Schur` (202 lines; 2 definitions/instances, 11 results; Markus Himmel, Kim Morrison)

# Part LIX. Sites

## 513. The cohomology of a sheaf of groups in degree 1

### 513.1 The cohomology of a sheaf of groups in degree 1

*Source:* `Mathlib.CategoryTheory.Sites.NonabelianCohomology.H1` (215 lines; 14 definitions/instances, 15 results; Joël Riou) · *cites* [frenkel1957]

## 514. Sieves

### 514.1 Presieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Presieve` (453 lines; 23 definitions/instances, 43 results; Bhavik Mehta, Edward Ayers)

### 514.2 Sieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Basic` (547 lines; 22 definitions/instances, 64 results; Bhavik Mehta, Edward Ayers)

### 514.3 Functoriality of presieves and sieves

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Functoriality` (453 lines; 10 definitions/instances, 58 results; Bhavik Mehta, Edward Ayers)

### 514.4 The presheaf associated to a sieve

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Presheaf` (168 lines; 14 definitions/instances, 4 results; Bhavik Mehta, Edward Ayers)

### 514.5 Shrinking sieve functors

*Source:* `Mathlib.CategoryTheory.Sites.Sieves.Shrink` (97 lines; 3 definitions/instances, 1 results; Bhavik Mehta, Edward Ayers)

## 515. Grothendieck topologies, and 36 further short topics

### 515.1 Grothendieck topologies

*Source:* `Mathlib.CategoryTheory.Sites.Grothendieck` (679 lines; 47 definitions/instances, 43 results; Bhavik Mehta, Edward Ayers)

### 515.2 The sheaf condition for a presieve

*Source:* `Mathlib.CategoryTheory.Sites.IsSheafFor` (1124 lines; 24 definitions/instances, 70 results; Bhavik Mehta)

- 515.2.1 Implementation

### 515.3 The equalizer diagram sheaf condition for a presieve

*Source:* `Mathlib.CategoryTheory.Sites.EqualizerSheafCondition` (412 lines; 18 definitions/instances, 16 results; Bhavik Mehta)

### 515.4 Sheaves preserve products

*Source:* `Mathlib.CategoryTheory.Sites.Preserves` (165 lines; 1 definitions/instances, 6 results; Dagur Asgeirsson)

### 515.5 The jointly surjective precoverage

*Source:* `Mathlib.CategoryTheory.Sites.JointlySurjective` (139 lines; 6 definitions/instances, 6 results; Christian Merten)

- 515.5.1 Notes

### 515.6 Grothendieck pretopologies

*Source:* `Mathlib.CategoryTheory.Sites.Pretopology` (312 lines; 14 definitions/instances, 9 results; Bhavik Mehta)

### 515.7 The Finite Pretopology

*Source:* `Mathlib.CategoryTheory.Sites.Finite` (73 lines; 3 definitions/instances, 3 results; Kenny Lau)

### 515.8 Sheaves of types on a Grothendieck topology

*Source:* `Mathlib.CategoryTheory.Sites.SheafOfTypes` (255 lines; 4 definitions/instances, 17 results; Bhavik Mehta)

### 515.9 Closed sieves

*Source:* `Mathlib.CategoryTheory.Sites.Closed` (304 lines; 6 definitions/instances, 17 results; Bhavik Mehta)

### 515.10 Effective epimorphic sieves

*Source:* `Mathlib.CategoryTheory.Sites.EffectiveEpimorphic` (294 lines; 8 definitions/instances, 8 results; Adam Topaz)

### 515.11 Sheaves taking values in a category

*Source:* `Mathlib.CategoryTheory.Sites.Sheaf` (724 lines; 32 definitions/instances, 32 results; Kevin Buzzard, Bhavik Mehta)

### 515.12 The plus construction for presheaves.

*Source:* `Mathlib.CategoryTheory.Sites.Plus` (328 lines; 12 definitions/instances, 15 results; Adam Topaz)

### 515.13 Whiskering sheaves by a functor

*Source:* `Mathlib.CategoryTheory.Sites.Whiskering` (189 lines; 15 definitions/instances, 4 results; Adam Topaz)

### 515.14 The canonical topology on a category

*Source:* `Mathlib.CategoryTheory.Sites.Canonical` (228 lines; 17 definitions/instances, 9 results; Bhavik Mehta)

### 515.15 Compatibility of the plus construction with functors

*Source:* `Mathlib.CategoryTheory.Sites.CompatiblePlus` (211 lines; 4 definitions/instances, 7 results; Adam Topaz)

### 515.16 Grothendieck Topology and Sheaves on the Category of Types

*Source:* `Mathlib.CategoryTheory.Sites.Types` (209 lines; 11 definitions/instances, 10 results; Kenny Lau)

### 515.17 Sheafification

*Source:* `Mathlib.CategoryTheory.Sites.Sheafification` (266 lines; 24 definitions/instances, 18 results; Dagur Asgeirsson)

### 515.18 Sheafification

*Source:* `Mathlib.CategoryTheory.Sites.ConcreteSheafification` (614 lines; 20 definitions/instances, 35 results; Adam Topaz)

### 515.19 Compatibility of sheafification with functors

*Source:* `Mathlib.CategoryTheory.Sites.CompatibleSheafification` (150 lines; 3 definitions/instances, 7 results; Adam Topaz)

### 515.20 Subsheaf of types

*Source:* `Mathlib.CategoryTheory.Sites.Subsheaf` (280 lines; 11 definitions/instances, 11 results; Andrew Yang)

### 515.21 Limits and colimits of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Limits` (257 lines; 17 definitions/instances, 2 results; Adam Topaz)

- 515.21.1 Limits
- 515.21.2 Colimits

### 515.22 The sheaf category as a localized category

*Source:* `Mathlib.CategoryTheory.Sites.Localization` (120 lines; 2 definitions/instances, 10 results; Joël Riou)

### 515.23 Functors which preserve sheafification

*Source:* `Mathlib.CategoryTheory.Sites.PreservesSheafification` (310 lines; 14 definitions/instances, 9 results; Joël Riou)

### 515.24 Adjunctions between categories of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Adjunction` (118 lines; 5 definitions/instances, 3 results; Adam Topaz, Joël Riou)

### 515.25 Chosen finite products on sheaves

*Source:* `Mathlib.CategoryTheory.Sites.CartesianMonoidal` (81 lines; 1 definitions/instances, 11 results; Robin Carlier)

### 515.26 Left exactness of sheafification

*Source:* `Mathlib.CategoryTheory.Sites.LeftExact` (344 lines; 23 definitions/instances, 3 results; Adam Topaz)

### 515.27 The category of type-valued sheaves is a regular epi category

*Source:* `Mathlib.CategoryTheory.Sites.RegularEpi` (114 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 515.28 Sheaf categories are Cartesian closed

*Source:* `Mathlib.CategoryTheory.Sites.CartesianClosed` (34 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 515.29 Locally injective morphisms of (pre)sheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocallyInjective` (259 lines; 13 definitions/instances, 16 results; Joël Riou)

### 515.30 Locally surjective morphisms

*Source:* `Mathlib.CategoryTheory.Sites.LocallySurjective` (500 lines; 19 definitions/instances, 30 results; Andrew Yang, Joël Riou)

### 515.31 Locally bijective morphisms of presheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocallyBijective` (188 lines; 5 definitions/instances, 9 results; Joël Riou)

### 515.32 Locally fully faithful functors into sites

*Source:* `Mathlib.CategoryTheory.Sites.LocallyFullyFaithful` (137 lines; 6 definitions/instances, 8 results; Andrew Yang) · *cites* [caramello2020]

### 515.33 Morphisms of sheaves factor as a locally surjective followed by a locally injective morphism

*Source:* `Mathlib.CategoryTheory.Sites.EpiMono` (143 lines; 8 definitions/instances, 1 results; Joël Riou)

### 515.34 Grothendieck topology generated by a precoverage

*Source:* `Mathlib.CategoryTheory.Sites.PrecoverageToGrothendieck` (343 lines; 6 definitions/instances, 22 results; Adam Topaz, Benoît Guillemet)

### 515.35 Coverages

*Source:* `Mathlib.CategoryTheory.Sites.Coverage` (482 lines; 12 definitions/instances, 26 results; Adam Topaz)

- 515.35.1 Main Definitions and Results:

### 515.36 Precoverages

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage` (326 lines; 29 definitions/instances, 10 results; Christian Merten)

### 515.37 Sheafification of subpresheafs for precoverages

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage.Subsheaf` (158 lines; 4 definitions/instances, 2 results; Christian Merten)

### 515.38 Generators of a Grothendieck topology

*Source:* `Mathlib.CategoryTheory.Sites.Precoverage.Generates` (160 lines; 1 definitions/instances, 8 results; Christian Merten)

### 515.39 The site induced by a morphism property

*Source:* `Mathlib.CategoryTheory.Sites.MorphismProperty` (206 lines; 10 definitions/instances, 19 results; Christian Merten)

## 516. Hypercover

### 516.1 0-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Zero` (994 lines; 77 definitions/instances, 49 results; Christian Merten)

### 516.2 Defining precoverages via pre-`0`-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.ZeroFamily` (146 lines; 6 definitions/instances, 6 results; Christian Merten)

### 516.3 1-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.One` (1171 lines; 56 definitions/instances, 46 results; Joël Riou)

### 516.4 Characterization of sheaves using 1-hypercovers

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.IsSheaf` (177 lines; 6 definitions/instances, 6 results; Joël Riou)

### 516.5 `1`-hypercovers and (pre)sheaves of types

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.SheafOfTypes` (249 lines; 5 definitions/instances, 11 results; Christian Merten)

### 516.6 The category of `1`-hypercovers up to homotopy

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Homotopy` (324 lines; 14 definitions/instances, 7 results; Christian Merten)

### 516.7 Saturation of a `0`-hypercover

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Saturate` (145 lines; 8 definitions/instances, 2 results; Christian Merten)

### 516.8 Covers in subcanonical topologies

*Source:* `Mathlib.CategoryTheory.Sites.Hypercover.Subcanonical` (144 lines; 3 definitions/instances, 4 results; Christian Merten)

## 517. The sheaf condition and universal coproducts, and 7 further short topics

### 517.1 The sheaf condition and universal coproducts

*Source:* `Mathlib.CategoryTheory.Sites.CoproductSheafCondition` (110 lines; 1 definitions/instances, 1 results; Christian Merten)

### 517.2 Continuous functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.Continuous` (447 lines; 20 definitions/instances, 19 results; Joël Riou, Andrew Yang)

### 517.3 Subcanonical Grothendieck topologies

*Source:* `Mathlib.CategoryTheory.Sites.Subcanonical` (330 lines; 6 definitions/instances, 28 results; Dagur Asgeirsson)

### 517.4 Preservation of (co)limits by the sheaf Yoneda functor

*Source:* `Mathlib.CategoryTheory.Sites.PreservesLimits` (70 lines; 8 definitions/instances, 0 results; Dagur Asgeirsson, Jonas van der Schaaf)

### 517.5 Cover-preserving functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.CoverPreserving` (211 lines; 2 definitions/instances, 10 results; Andrew Yang)

### 517.6 Cocontinuous functors between sites.

*Source:* `Mathlib.CategoryTheory.Sites.CoverLifting` (405 lines; 10 definitions/instances, 18 results; Andrew Yang, Joël Riou)

### 517.7 Induced topologies

*Source:* `Mathlib.CategoryTheory.Sites.InducedTopology` (139 lines; 3 definitions/instances, 9 results; Christian Merten)

### 517.8 Pullback of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Pullback` (126 lines; 9 definitions/instances, 0 results; Andrew Yang)

## 518. Dense Subsite

### 518.1 Dense subsites

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.Basic` (811 lines; 32 definitions/instances, 41 results; Andrew Yang, Joël Riou)

### 518.2 Equivalence of categories of sheaves with a dense subsite that is 1-hypercover dense

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.OneHypercoverDense` (850 lines; 31 definitions/instances, 29 results; Joël Riou)

### 518.3 The equivalence of categories of sheaves of a dense subsite

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.SheafEquiv` (111 lines; 2 definitions/instances, 1 results; Andrew Yang)

### 518.4 Induced Topology

*Source:* `Mathlib.CategoryTheory.Sites.DenseSubsite.InducedTopology` (213 lines; 7 definitions/instances, 6 results; Andrew Yang)

## 519. Preserving and reflecting local injectivity and surjectivity, and 11 further short topics

### 519.1 Preserving and reflecting local injectivity and surjectivity

*Source:* `Mathlib.CategoryTheory.Sites.PreservesLocallyBijective` (88 lines; 0 definitions/instances, 6 results; Dagur Asgeirsson)

### 519.2 The constant sheaf

*Source:* `Mathlib.CategoryTheory.Sites.ConstantSheaf` (230 lines; 9 definitions/instances, 12 results; Dagur Asgeirsson)

### 519.3 Global sections of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.GlobalSections` (245 lines; 16 definitions/instances, 11 results; Ben Eltschig)

- 519.3.1 Main definitions / results

### 519.4 Equivalences of sheaf categories

*Source:* `Mathlib.CategoryTheory.Sites.Equivalence` (326 lines; 17 definitions/instances, 12 results; Dagur Asgeirsson)

### 519.5 Localization

*Source:* `Mathlib.CategoryTheory.Sites.Over` (576 lines; 27 definitions/instances, 31 results; Joël Riou)

### 519.6 Internal hom of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.SheafHom` (254 lines; 7 definitions/instances, 8 results; Joël Riou)

### 519.7 Topology on `Over X` is subcanonical if the base is

*Source:* `Mathlib.CategoryTheory.Sites.SubcanonicalOver` (63 lines; 1 definitions/instances, 0 results; Christian Merten)

### 519.8 Objects which cover the terminal object

*Source:* `Mathlib.CategoryTheory.Sites.CoversTop.Basic` (169 lines; 6 definitions/instances, 7 results; Joël Riou)

### 519.9 CoversTop in over-categories

*Source:* `Mathlib.CategoryTheory.Sites.CoversTop.Over` (38 lines; 0 definitions/instances, 1 results; Justus Springer)

### 519.10 Grothendieck topology on a topological space

*Source:* `Mathlib.CategoryTheory.Sites.Spaces` (111 lines; 2 definitions/instances, 4 results; Bhavik Mehta)

### 519.11 Local properties of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.LocalProperties` (75 lines; 0 definitions/instances, 2 results; Christian Merten)

### 519.12 Sheaves on Over categories, as a pseudofunctor

*Source:* `Mathlib.CategoryTheory.Sites.PseudofunctorSheafOver` (55 lines; 1 definitions/instances, 0 results; Joël Riou)

### 519.13 Category of sheaves is abelian

*Source:* `Mathlib.CategoryTheory.Sites.Abelian` (59 lines; 4 definitions/instances, 0 results; Adam Topaz, Jujian Zhang)

## 520. Coherent

### 520.1 The Coherent, Regular and Extensive Grothendieck Topologies

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Basic` (161 lines; 8 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 520.2 Description of the covering sieves of the extensive topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveTopology` (68 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 520.3 Sheaves for the coherent topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.CoherentSheaves` (76 lines; 1 definitions/instances, 2 results; Adam Topaz)

### 520.4 Description of the covering sieves of the coherent topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.CoherentTopology` (111 lines; 1 definitions/instances, 3 results; Adam Topaz, Nikolas Kuhn)

### 520.5 Connections between the regular, extensive and coherent topologies

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Comparison` (100 lines; 2 definitions/instances, 1 results; Dagur Asgeirsson)

### 520.6 Sheaves for the extensive topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveSheaves` (135 lines; 5 definitions/instances, 4 results; Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 520.7 Reflecting the property of being precoherent

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ReflectsPrecoherent` (48 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 520.8 Sheaves for the regular topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.RegularSheaves` (300 lines; 6 definitions/instances, 17 results; Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 520.9 Description of the covering sieves of the regular topology

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.RegularTopology` (87 lines; 1 definitions/instances, 2 results; Dagur Asgeirsson)

### 520.10 Reflecting the property of being preregular

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ReflectsPreregular` (44 lines; 0 definitions/instances, 1 results; Dagur Asgeirsson)

### 520.11 Colimits in categories of extensive sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.ExtensiveColimits` (74 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

### 520.12 Categories of coherent sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.SheafComparison` (323 lines; 11 definitions/instances, 14 results; Dagur Asgeirsson)

### 520.13 Locally surjective morphisms of coherent sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.LocallySurjective` (156 lines; 0 definitions/instances, 7 results; Dagur Asgeirsson)

### 520.14 Coherence and equivalence of categories

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.Equivalence` (129 lines; 6 definitions/instances, 6 results; Dagur Asgeirsson)

### 520.15 Limits of epimorphisms in coherent topoi

*Source:* `Mathlib.CategoryTheory.Sites.Coherent.SequentialLimit` (125 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson)

## 521. Monoidal category structure on categories of sheaves

### 521.1 Monoidal category structure on categories of sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Monoidal` (227 lines; 8 definitions/instances, 5 results; Joël Riou)

## 522. Descent

### 522.1 Descent data as coalgebras

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentDataAsCoalgebra` (226 lines; 7 definitions/instances, 4 results; Joël Riou, Christian Merten)

- 522.1.1 TODO (@joelriou, @chrisflav)

### 522.2 Prestacks: descent of morphisms

*Source:* `Mathlib.CategoryTheory.Sites.Descent.IsPrestack` (177 lines; 6 definitions/instances, 3 results; Joël Riou, Christian Merten) · *cites* [giraud1971], [laumon-morel-bailly-2000]

- 522.2.1 Terminological note

### 522.3 Descent data

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentData` (637 lines; 21 definitions/instances, 23 results; Joël Riou, Christian Merten)

- 522.3.1 TODO (@joelriou, @chrisflav)

### 522.4 Stacks: effectiveness of descent

*Source:* `Mathlib.CategoryTheory.Sites.Descent.IsStack` (88 lines; 1 definitions/instances, 4 results; Joël Riou, Christian Merten) · *cites* [giraud1971], [laumon-morel-bailly-2000]

### 522.5 Descent data when we have pullbacks

*Source:* `Mathlib.CategoryTheory.Sites.Descent.DescentDataPrime` (333 lines; 13 definitions/instances, 14 results; Joël Riou, Christian Merten)

### 522.6 Characterization of (pre)stacks for a precoverage

*Source:* `Mathlib.CategoryTheory.Sites.Descent.Precoverage` (427 lines; 7 definitions/instances, 18 results; Joël Riou)

## 523. Mayer-Vietoris squares

### 523.1 Mayer-Vietoris squares

*Source:* `Mathlib.CategoryTheory.Sites.MayerVietorisSquare` (275 lines; 9 definitions/instances, 11 results; Joël Riou)

## 524. Point

### 524.1 Points of a site

*Source:* `Mathlib.CategoryTheory.Sites.Point.Basic` (364 lines; 23 definitions/instances, 16 results; Joël Riou)

### 524.2 The category of points of a site

*Source:* `Mathlib.CategoryTheory.Sites.Point.Category` (103 lines; 4 definitions/instances, 7 results; Joël Riou)

### 524.3 Alternative constructor for points

*Source:* `Mathlib.CategoryTheory.Sites.Point.OfIsCofiltered` (186 lines; 10 definitions/instances, 7 results; Joël Riou)

### 524.4 Skyscraper sheaves

*Source:* `Mathlib.CategoryTheory.Sites.Point.Skyscraper` (293 lines; 13 definitions/instances, 12 results; Joël Riou, Brian Nugent)

### 524.5 Conservative families of points

*Source:* `Mathlib.CategoryTheory.Sites.Point.Conservative` (267 lines; 2 definitions/instances, 10 results; Joël Riou)

### 524.6 Points of presheaf toposes

*Source:* `Mathlib.CategoryTheory.Sites.Point.Presheaf` (111 lines; 7 definitions/instances, 1 results; Joël Riou)

### 524.7 Inverse image of a point by a continuous functor

*Source:* `Mathlib.CategoryTheory.Sites.Point.Comap` (77 lines; 3 definitions/instances, 0 results; Joël Riou, Christian Merten)

### 524.8 The image of a point by a cocontinuous functor

*Source:* `Mathlib.CategoryTheory.Sites.Point.Map` (150 lines; 7 definitions/instances, 6 results; Joël Riou)

### 524.9 Points of `Over` sites

*Source:* `Mathlib.CategoryTheory.Sites.Point.Over` (99 lines; 2 definitions/instances, 1 results; Joël Riou)

### 524.10 Fiber functors are monoidal

*Source:* `Mathlib.CategoryTheory.Sites.Point.Monoidal` (135 lines; 8 definitions/instances, 4 results; Joël Riou)

### 524.11 Monoidal structure on sheaves using enough points

*Source:* `Mathlib.CategoryTheory.Sites.Point.IsMonoidalW` (65 lines; 1 definitions/instances, 1 results; Joël Riou)

## 525. Local sites

### 525.1 Local sites

*Source:* `Mathlib.CategoryTheory.Sites.LocalSite` (214 lines; 18 definitions/instances, 6 results; Ben Eltschig)

- 525.1.1 Main definitions / results

## 526. Sheaf Cohomology

### 526.1 Cech cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.Cech` (71 lines; 3 definitions/instances, 0 results; Joël Riou)

### 526.2 Sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.Basic` (175 lines; 9 definitions/instances, 8 results; Joël Riou)

### 526.3 Long exact sequence for sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.ExactSequences` (158 lines; 4 definitions/instances, 11 results; Brian Nugent)

### 526.4 The Mayer-Vietoris exact sequence in sheaf cohomology

*Source:* `Mathlib.CategoryTheory.Sites.SheafCohomology.MayerVietoris` (152 lines; 5 definitions/instances, 8 results; Joël Riou)

# Part LX. Abelian

## 527. The abelian image and coimage, and 19 further short topics

### 527.1 The abelian image and coimage.

*Source:* `Mathlib.CategoryTheory.Abelian.Images` (109 lines; 6 definitions/instances, 3 results; Markus Himmel, Kim Morrison)

### 527.2 Every NonPreadditiveAbelian category is preadditive

*Source:* `Mathlib.CategoryTheory.Abelian.NonPreadditive` (418 lines; 19 definitions/instances, 26 results; Markus Himmel)

### 527.3 Abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Basic` (883 lines; 48 definitions/instances, 23 results; Markus Himmel, Johan Commelin, Kim Morrison) · *cites* [aluffi2016]

### 527.4 If `D` is abelian, then the functor category `C ⥤ D` is also abelian.

*Source:* `Mathlib.CategoryTheory.Abelian.FunctorCategory` (104 lines; 4 definitions/instances, 2 results; Kim Morrison)

### 527.5 Monomorphisms are stable under cobase change

*Source:* `Mathlib.CategoryTheory.Abelian.Monomorphisms` (43 lines; 2 definitions/instances, 0 results; Joël Riou)

### 527.6 The opposite of an abelian category is abelian.

*Source:* `Mathlib.CategoryTheory.Abelian.Opposite` (171 lines; 13 definitions/instances, 8 results; Kim Morrison)

### 527.7 Transferring "abelian-ness" across a functor

*Source:* `Mathlib.CategoryTheory.Abelian.Transfer` (190 lines; 14 definitions/instances, 2 results; Kim Morrison)

### 527.8 Refinements

*Source:* `Mathlib.CategoryTheory.Abelian.Refinements` (242 lines; 0 definitions/instances, 13 results; Joël Riou)

### 527.9 Equivalence between subobjects and quotients in an abelian category

*Source:* `Mathlib.CategoryTheory.Abelian.Subobject` (81 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 527.10 Subcategories of abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Subcategory` (67 lines; 3 definitions/instances, 2 results; Justus Springer)

### 527.11 The four and five lemmas

*Source:* `Mathlib.CategoryTheory.Abelian.DiagramLemmas.Four` (361 lines; 0 definitions/instances, 20 results; Markus Himmel, Joël Riou)

### 527.12 Long exact sequence for the kernel and cokernel of a composition

*Source:* `Mathlib.CategoryTheory.Abelian.DiagramLemmas.KernelCokernelComp` (219 lines; 12 definitions/instances, 11 results; Joël Riou)

### 527.13 The exact sequence attached to a pushout square

*Source:* `Mathlib.CategoryTheory.Abelian.CommSq` (163 lines; 2 definitions/instances, 6 results; Joël Riou)

### 527.14 Epimorphisms with an injective kernel

*Source:* `Mathlib.CategoryTheory.Abelian.EpiWithInjectiveKernel` (130 lines; 3 definitions/instances, 4 results; Joël Riou)

### 527.15 Preradicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Basic` (87 lines; 7 definitions/instances, 1 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 527.16 The colon construction on preradicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Colon` (198 lines; 17 definitions/instances, 12 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 527.17 Radicals

*Source:* `Mathlib.CategoryTheory.Abelian.Preradical.Radical` (87 lines; 3 definitions/instances, 3 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 527.18 Exact sequences in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Exact` (321 lines; 4 definitions/instances, 20 results; Markus Himmel, Adam Topaz, Johan Commelin, Jakob von Raumer)

### 527.19 Short Exact Sequences in Abelian Categories

*Source:* `Mathlib.CategoryTheory.Abelian.ShortExact` (40 lines; 0 definitions/instances, 2 results; Paul Lezeau, Edison Xie)

### 527.20 Orthogonals are closed under extensions, and Dickson's theorem

*Source:* `Mathlib.CategoryTheory.Abelian.OrthogonalClosed` (143 lines; 2 definitions/instances, 3 results; Blake Farman) · *cites* [dickson1966]

### 527.21 Torsion Theory

*Source:* `Mathlib.CategoryTheory.Abelian.TorsionTheory.Basic` (265 lines; 15 definitions/instances, 14 results; Blake Farman) · *cites* [dickson1966], [stenstrom1971], [stenstrom1975]

### 527.22 Pseudoelements in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Pseudoelements` (457 lines; 14 definitions/instances, 27 results; Markus Himmel)

### 527.23 Flat objects

*Source:* `Mathlib.CategoryTheory.Abelian.Flat.Basic` (99 lines; 5 definitions/instances, 4 results; Joël Riou)

## 528. Serre Class

### 528.1 Serre classes

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Basic` (77 lines; 4 definitions/instances, 2 results; Joël Riou) · *cites* [serre1958]

### 528.2 The class of isomorphisms modulo a Serre class

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.MorphismProperty` (223 lines; 16 definitions/instances, 18 results; Joël Riou)

### 528.3 Bousfield localizations with respect to Serre classes

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Bousfield` (67 lines; 1 definitions/instances, 3 results; Joël Riou)

### 528.4 Localization with respect to a Serre class

*Source:* `Mathlib.CategoryTheory.Abelian.SerreClass.Localization` (555 lines; 7 definitions/instances, 38 results; Joël Riou)

## 529. The category of ind-objects is abelian

### 529.1 The category of ind-objects is abelian

*Source:* `Mathlib.CategoryTheory.Abelian.Indization` (49 lines; 2 definitions/instances, 0 results; Markus Himmel)

## 530. Projective

### 530.1 Abelian categories with enough projectives have projective resolutions

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Resolution` (341 lines; 20 definitions/instances, 14 results; Markus Himmel, Kim Morrison, Jakob von Raumer, Joël Riou)

### 530.2 Projective objects in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Basic` (53 lines; 2 definitions/instances, 1 results; Jakob von Raumer)

### 530.3 Projective resolutions as cochain complexes indexed by the integers

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Extend` (126 lines; 8 definitions/instances, 4 results; Joël Riou)

### 530.4 Projective dimension

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Dimension` (425 lines; 10 definitions/instances, 32 results; Joël Riou, Nailin Guan)

### 530.5 Computing `Ext` using a projective resolution

*Source:* `Mathlib.CategoryTheory.Abelian.Projective.Ext` (297 lines; 5 definitions/instances, 21 results; Joël Riou)

## 531. Left-derived functors; Fullness of restrictions of `preadditiveCoyonedaObj`; Ext

### 531.1 Left-derived functors

*Source:* `Mathlib.CategoryTheory.Abelian.LeftDerived` (384 lines; 14 definitions/instances, 19 results; Kim Morrison, Riccardo Brasca, Adam Topaz, Jujian Zhang, Joël Riou)

### 531.2 Fullness of restrictions of `preadditiveCoyonedaObj`

*Source:* `Mathlib.CategoryTheory.Abelian.Yoneda` (76 lines; 0 definitions/instances, 2 results; Markus Himmel)

### 531.3 Ext

*Source:* `Mathlib.CategoryTheory.Abelian.Ext` (82 lines; 2 definitions/instances, 1 results; Kim Morrison, Adam Topaz)

- 531.3.1 Implementation

## 532. Injective

### 532.1 Abelian categories with enough injectives have injective resolutions

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Resolution` (361 lines; 21 definitions/instances, 15 results; Jujian Zhang, Kim Morrison)

### 532.2 Injective objects in abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Basic` (55 lines; 2 definitions/instances, 1 results; Jakob von Raumer)

### 532.3 Injective resolutions as cochain complexes indexed by the integers

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Extend` (126 lines; 8 definitions/instances, 4 results; Joël Riou)

### 532.4 Injective dimension

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Dimension` (423 lines; 10 definitions/instances, 32 results; Nailin Guan)

### 532.5 Computing `Ext` using an injective resolution

*Source:* `Mathlib.CategoryTheory.Abelian.Injective.Ext` (376 lines; 5 definitions/instances, 23 results; Joël Riou)

## 533. Right-derived functors

### 533.1 Right-derived functors

*Source:* `Mathlib.CategoryTheory.Abelian.RightDerived` (392 lines; 14 definitions/instances, 19 results; Jujian Zhang, Kim Morrison, Joël Riou)

## 534. Grothendieck Axioms

### 534.1 AB axioms in functor categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.FunctorCategory` (40 lines; 2 definitions/instances, 0 results; Dagur Asgeirsson)

### 534.2 Grothendieck Axioms

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Basic` (426 lines; 18 definitions/instances, 20 results; Dagur Asgeirsson, Isaac Hernando, Coleton Kotch, Adam Topaz)

- 534.2.1 Theorems
- 534.2.2 Remarks

### 534.3 Pulling back connected colimits

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Connected` (111 lines; 2 definitions/instances, 4 results; Markus Himmel)

### 534.4 The category of types satisfies Grothendieck's AB5 axiom

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Types` (32 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 534.5 Exactness of colimits

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Colim` (166 lines; 4 definitions/instances, 4 results; Joël Riou)

### 534.6 AB axioms in the category of ind-objects

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Indization` (54 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 534.7 AB axioms in sheaf categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.Sheaf` (92 lines; 6 definitions/instances, 1 results; Dagur Asgeirsson, Joël Riou)

### 534.8 The category of presheaves of modules is Grothendieck abelian

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.PresheafOfModules` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

### 534.9 The category of sheaves of modules is Grothendieck abelian

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckAxioms.SheafOfModules` (35 lines; 1 definitions/instances, 0 results; Joël Riou)

## 535. Grothendieck Category

### 535.1 Grothendieck categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Basic` (117 lines; 6 definitions/instances, 1 results; Paul Reichert)

- 535.1.1 Theorems

### 535.2 Monomorphisms in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Monomorphisms` (40 lines; 1 definitions/instances, 0 results; Joël Riou)

### 535.3 Subobjects in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Subobject` (144 lines; 1 definitions/instances, 3 results; Joël Riou)

### 535.4 Morphisms to a colimit in a Grothendieck abelian category

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ColimCoyoneda` (241 lines; 5 definitions/instances, 9 results; Joël Riou)

### 535.5 The homology functor on a Grothendieck abelian category is accessible

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.HomologyFunctorAccessible` (129 lines; 15 definitions/instances, 0 results; Joël Riou)

### 535.6 Grothendieck abelian categories have enough injectives

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.EnoughInjectives` (383 lines; 14 definitions/instances, 13 results; Joël Riou) · *cites* [grothendieck-1957]

### 535.7 Grothendieck categories have a coseparator

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.Coseparator` (34 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 535.8 The Gabriel-Popescu theorem

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ModuleEmbedding.GabrielPopescu` (164 lines; 5 definitions/instances, 6 results; Markus Himmel) · *cites* [mitchell1981]

### 535.9 Embedding opposites of Grothendieck categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.ModuleEmbedding.Opposite` (106 lines; 11 definitions/instances, 3 results; Markus Himmel)

### 535.10 Ext in Grothendieck abelian categories

*Source:* `Mathlib.CategoryTheory.Abelian.GrothendieckCategory.HasExt` (44 lines; 1 definitions/instances, 0 results; Joël Riou)

## 536. The Freyd-Mitchell embedding theorem

### 536.1 The Freyd-Mitchell embedding theorem

*Source:* `Mathlib.CategoryTheory.Abelian.FreydMitchell` (174 lines; 11 definitions/instances, 1 results; Markus Himmel) · *cites* [Kashiwara2006]

- 536.1.1 Overview of the proof

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.CategoryTheory.Category.Init`, `Mathlib.CategoryTheory.ConcreteCategory.Elementwise`, `Mathlib.CategoryTheory.Elementwise`, `Mathlib.CategoryTheory.Limits.Shapes.BinaryProducts`, `Mathlib.CategoryTheory.Limits.Shapes.SplitCoequalizer`, `Mathlib.CategoryTheory.Sites.CoversTop`, `Mathlib.CategoryTheory.Sites.Sieves`, `Mathlib.CategoryTheory.Triangulated.Opposite.Triangulated`.

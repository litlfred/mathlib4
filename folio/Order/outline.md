# Order — narrative outline

> Linearised from the import graph of `Mathlib/Order` at revision `76aee2b` by `lean-library-ingest`. 335 modules, 15011 declarations (2347 with docstrings), in 26 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Notation classes for lattice operations; Order-related type synonyms

## 1. Notation classes for lattice operations

### 1.1 Notation classes for lattice operations

*Source:* `Mathlib.Order.Notation` (208 lines; 6 definitions/instances, 0 results; Johannes Hölzl, Yury Kudryashov, Yaël Dillies)

- 1.1.1 `Sup` and `Inf`

## 2. Order-related type synonyms

### 2.1 Order-related type synonyms

*Source:* `Mathlib.Order.TypeTags` (78 lines; 8 definitions/instances, 2 results; Mario Carneiro, Simon Hudon, Yury Kudryashov)

# Part II. Defs

## 3. Orders

### 3.1 Orders

*Source:* `Mathlib.Order.Defs.PartialOrder` (233 lines; 17 definitions/instances, 29 results; Leonardo de Moura)

- 3.1.1 Definition of `Preorder` and lemmas about types with a `Preorder`
- 3.1.2 Definition of `PartialOrder` and lemmas about types with a partial order

## 4. Order definitions for propositions

### 4.1 Order definitions for propositions

*Source:* `Mathlib.Order.Defs.Prop` (36 lines; 2 definitions/instances, 2 results; Johannes Hölzl, Yury Kudryashov)

## 5. Orders

### 5.1 Orders

*Source:* `Mathlib.Order.Defs.Unbundled` (420 lines; 37 definitions/instances, 57 results; Leonardo de Moura)

- 5.1.1 Unbundled classes
- 5.1.2 Minimal and maximal
- 5.1.3 Upper and lower sets

## 6. Orders

### 6.1 Orders

*Source:* `Mathlib.Order.Defs.LinearOrder` (283 lines; 7 definitions/instances, 45 results; Leonardo de Moura)

- 6.1.1 Definition of `LinearOrder` and lemmas about types with a linear order

## 7. (Semi-)lattices

### 7.1 (Semi-)lattices

*Source:* `Mathlib.Order.Defs.Lattice` (354 lines; 9 definitions/instances, 44 results; Johannes Hölzl)

- 7.1.1 Semilattices
- 7.1.2 Lattices
- 7.1.3 Distributive lattices

# Part III. Converting Std order typeclasses into Mathlib ones, and 45 further short topics

## 8. Converting Std order typeclasses into Mathlib ones

### 8.1 Converting Std order typeclasses into Mathlib ones

*Source:* `Mathlib.Order.Std` (290 lines; 8 definitions/instances, 1 results; Sabrina Jewson)

## 9. Basic definitions about `≤` and `<`

### 9.1 Basic definitions about `≤` and `<`

*Source:* `Mathlib.Order.Basic` (1103 lines; 38 definitions/instances, 131 results; Jeremy Avigad, Mario Carneiro)

- 9.1.1 Transferring orders
- 9.1.2 Extra class
- 9.1.3 Notes
- 9.1.4 Bare relations
- 9.1.5 Preorders
- 9.1.6 Partial order
- 9.1.7 Implications
- 9.1.8 Extensionality lemmas
- 9.1.9 `Compl`
- 9.1.10 Order instances on the function space
- 9.1.11 Pullbacks of order instances
- 9.1.12 Lifts of order instances
- 9.1.13 Subtype of an order
- 9.1.14 Pointwise order on `α × β`
- 9.1.15 Additional order classes

## 10. Type synonyms

### 10.1 Type synonyms

*Source:* `Mathlib.Order.Lex` (159 lines; 24 definitions/instances, 16 results; Johan Commelin, Damiano Testa, Yaël Dillies)

- 10.1.1 See also
- 10.1.2 Lexicographic order
- 10.1.3 Colexicographic order

## 11. Ordered structures on `ULift.{v} α`

### 11.1 Ordered structures on `ULift.{v} α`

*Source:* `Mathlib.Order.ULift` (92 lines; 15 definitions/instances, 14 results; Eric Wieser)

## 12. Order dual

### 12.1 Order dual

*Source:* `Mathlib.Order.OrderDual` (241 lines; 29 definitions/instances, 30 results; Jeremy Avigad, Mario Carneiro)

- 12.1.1 `DenselyOrdered` for `OrderDual`
- 12.1.2 Pushing order definitions through `Equiv`

## 13. Comparison

### 13.1 Comparison

*Source:* `Mathlib.Order.Compare` (210 lines; 2 definitions/instances, 34 results; Mario Carneiro)

## 14. Minimal/maximal and bottom/top elements

### 14.1 Minimal/maximal and bottom/top elements

*Source:* `Mathlib.Order.Max` (313 lines; 14 definitions/instances, 35 results; Jeremy Avigad, Yury Kudryashov, Yaël Dillies)

- 14.1.1 Predicates
- 14.1.2 Typeclasses

## 15. Maximal elements of subsets

### 15.1 Maximal elements of subsets

*Source:* `Mathlib.Order.SetIsMax` (38 lines; 0 definitions/instances, 2 results; Joël Riou)

## 16. Unbundled relation classes

### 16.1 Unbundled relation classes

*Source:* `Mathlib.Order.RelClasses` (640 lines; 62 definitions/instances, 37 results; Jeremy Avigad, Mario Carneiro, Yury Kudryashov)

- 16.1.1 Order connection
- 16.1.2 Inverse Image
- 16.1.3 Well-order
- 16.1.4 Strict-non strict relations
- 16.1.5 Conversion of bundled order typeclasses to unbundled relation typeclasses

## 17. `Set.range` on `WithBot` and `WithTop`

### 17.1 `Set.range` on `WithBot` and `WithTop`

*Source:* `Mathlib.Order.Set` (29 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 18. Directed indexed families and sets

### 18.1 Directed indexed families and sets

*Source:* `Mathlib.Order.Directed` (417 lines; 8 definitions/instances, 55 results; Johannes Hölzl, Yaël Dillies) · *cites* [GierzEtAl1980]

## 19. The Galois Connection Induced by a Relation

### 19.1 The Galois Connection Induced by a Relation

*Source:* `Mathlib.Order.Rel.GaloisConnection` (105 lines; 5 definitions/instances, 5 results; Anthony Bordg)

- 19.1.1 Pairs of adjoint maps defined by relations
- 19.1.2 Induced equivalences between fixed points

## 20. Rel Iso

### 20.1 Relation homomorphisms, embeddings, isomorphisms

*Source:* `Mathlib.Order.RelIso.Basic` (1026 lines; 79 definitions/instances, 119 results; Mario Carneiro)

### 20.2 Interactions between relation homomorphisms and sets

*Source:* `Mathlib.Order.RelIso.Set` (159 lines; 15 definitions/instances, 13 results; Mario Carneiro)

## 21. Closure operators between preorders

### 21.1 Closure operators between preorders

*Source:* `Mathlib.Order.Closure` (565 lines; 23 definitions/instances, 61 results; Bhavik Mehta, Yaël Dillies)

- 21.1.1 Closure operator
- 21.1.2 Lower adjoint
- 21.1.3 Translations between `GaloisConnection`, `LowerAdjoint`, `ClosureOperator`

## 22. Formal concept analysis

### 22.1 Formal concept analysis

*Source:* `Mathlib.Order.Concept` (607 lines; 27 definitions/instances, 90 results; Yaël Dillies, Wrenna Robson, Violeta Hernández Palacios) · *cites* [birkhoff1940]

- 22.1.1 Lower and upper polars
- 22.1.2 Intent and extent
- 22.1.3 Concepts

## 23. Irreducible and prime elements in an order

### 23.1 Irreducible and prime elements in an order

*Source:* `Mathlib.Order.Irreducible` (207 lines; 2 definitions/instances, 22 results; Yaël Dillies)

- 23.1.1 Irreducible and prime elements

## 24. Game addition relation

### 24.1 Game addition relation

*Source:* `Mathlib.Order.GameAdd` (212 lines; 4 definitions/instances, 19 results; Junyan Xu)

- 24.1.1 Main definitions and results
- 24.1.2 `Prod.GameAdd`
- 24.1.3 `Sym2.GameAdd`

## 25. Sorting the elements of `Sym2`

### 25.1 Sorting the elements of `Sym2`

*Source:* `Mathlib.Order.Sym2` (61 lines; 3 definitions/instances, 4 results; Eric Wieser)

## 26. Maximal length of chains

### 26.1 Maximal length of chains

*Source:* `Mathlib.Order.Height` (178 lines; 1 definitions/instances, 22 results; Andrew Yang, Vlad Tsyrklevich)

## 27. Notation classes for set supremum and infimum

### 27.1 Notation classes for set supremum and infimum

*Source:* `Mathlib.Order.SetNotation` (249 lines; 8 definitions/instances, 8 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov)

## 28. The natural numbers form a linear order

### 28.1 The natural numbers form a linear order

*Source:* `Mathlib.Order.Nat` (50 lines; 2 definitions/instances, 3 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 28.1.1 Miscellaneous lemmas

## 29. Inequalities on iterates

### 29.1 Inequalities on iterates

*Source:* `Mathlib.Order.Iterate` (239 lines; 0 definitions/instances, 22 results; Yury Kudryashov)

- 29.1.1 Comparison of two sequences
- 29.1.2 Iterates of two functions
- 29.1.3 Comparison of iterations and the identity function
- 29.1.4 Iterates of commuting functions

## 30. `max` and `min`

### 30.1 `max` and `min`

*Source:* `Mathlib.Order.MinMax` (159 lines; 4 definitions/instances, 27 results; Mario Carneiro)

## 31. Bounded Order

### 31.1 ⊤ and ⊥, bounded lattices and variants

*Source:* `Mathlib.Order.BoundedOrder.Basic` (492 lines; 25 definitions/instances, 55 results; Johannes Hölzl)

- 31.1.1 Top, bottom element
- 31.1.2 Bounded order
- 31.1.3 Function lattices
- 31.1.4 Subtype, order dual, product lattices

### 31.2 Monotone functions on bounded orders

*Source:* `Mathlib.Order.BoundedOrder.Monotone` (111 lines; 0 definitions/instances, 17 results; Johannes Hölzl)

- 31.2.1 Top, bottom element

### 31.3 Bounded lattices

*Source:* `Mathlib.Order.BoundedOrder.Lattice` (94 lines; 0 definitions/instances, 13 results; Johannes Hölzl)

- 31.3.1 Common lattices
- 31.3.2 Top, bottom element
- 31.3.3 Induction on `WellFoundedGT` and `WellFoundedLT`

## 32. Disjointness and complements

### 32.1 Disjointness and complements

*Source:* `Mathlib.Order.Disjoint` (593 lines; 13 definitions/instances, 91 results; Johannes Hölzl)

## 33. The order on `Prop`

### 33.1 The order on `Prop`

*Source:* `Mathlib.Order.PropInstances` (131 lines; 10 definitions/instances, 12 results; Johannes Hölzl)

## 34. Lexicographic order on a sigma type

### 34.1 Lexicographic order on a sigma type

*Source:* `Mathlib.Order.PSigma` (197 lines; 15 definitions/instances, 0 results; Kim Morrison, Minchao Wu)

- 34.1.1 See also

## 35. Sigma

### 35.1 Lexicographic order on a sigma type

*Source:* `Mathlib.Order.Sigma.Lex` (180 lines; 10 definitions/instances, 9 results; Yaël Dillies)

- 35.1.1 See also
- 35.1.2 `PSigma`

### 35.2 Orders on a sigma type

*Source:* `Mathlib.Order.Sigma` (262 lines; 22 definitions/instances, 6 results; Yaël Dillies)

- 35.2.1 See also
- 35.2.2 Disjoint sum of orders on `Sigma`
- 35.2.3 Lexicographical order on `Sigma`

## 36. `WithBot`, `WithTop`

### 36.1 `WithBot`, `WithTop`

*Source:* `Mathlib.Order.WithBot` (981 lines; 48 definitions/instances, 141 results; Johannes Hölzl)

- 36.1.1 `(WithBot α)ᵒᵈ ≃ WithTop αᵒᵈ`, `(WithTop α)ᵒᵈ ≃ WithBot αᵒᵈ`

## 37. Adding both `⊥` and `⊤` to a type

### 37.1 Adding both `⊥` and `⊤` to a type

*Source:* `Mathlib.Order.WithBotTop` (86 lines; 5 definitions/instances, 11 results; Joël Riou, Kevin Buzzard)

## 38. Boolean Algebra

### 38.1 (Generalized) Boolean algebras

*Source:* `Mathlib.Order.BooleanAlgebra.Defs` (171 lines; 7 definitions/instances, 3 results; Johannes Hölzl, Bryan Gin-ge Chen) · *cites* [Stone1935], [Gratzer2011]

- 38.1.1 Generalized Boolean algebras
- 38.1.2 Boolean algebras

### 38.2 Basic properties of Boolean algebras

*Source:* `Mathlib.Order.BooleanAlgebra.Basic` (670 lines; 15 definitions/instances, 101 results; Johannes Hölzl, Bryan Gin-ge Chen) · *cites* [Stone1935], [Gratzer2011]

- 38.2.1 Generalized Boolean algebras
- 38.2.2 Boolean algebras

### 38.3 Boolean algebra of sets

*Source:* `Mathlib.Order.BooleanAlgebra.Set` (708 lines; 3 definitions/instances, 155 results; Jeremy Avigad, Leonardo de Moura)

- 38.3.1 Lemmas about complement
- 38.3.2 Lemmas about set difference
- 38.3.3 If-then-else for sets

## 39. Symmetric difference and bi-implication

### 39.1 Symmetric difference and bi-implication

*Source:* `Mathlib.Order.SymmDiff` (618 lines; 4 definitions/instances, 122 results; Adam Topaz, Bryan Gin-ge Chen, Yaël Dillies)

- 39.1.1 Examples
- 39.1.2 Prod
- 39.1.3 Pi

## 40. Turning a preorder into a partial order

### 40.1 Turning a preorder into a partial order

*Source:* `Mathlib.Order.Antisymmetrization` (503 lines; 25 definitions/instances, 67 results; Yaël Dillies)

## 41. Comparability and incomparability relations

### 41.1 Comparability and incomparability relations

*Source:* `Mathlib.Order.Comparable` (201 lines; 7 definitions/instances, 30 results; Violeta Hernández Palacios)

- 41.1.1 Comparability
- 41.1.2 Incomparability relation

## 42. Adding complements to a generalized Boolean algebra

### 42.1 Adding complements to a generalized Boolean algebra

*Source:* `Mathlib.Order.Booleanisation` (283 lines; 22 definitions/instances, 25 results; Yaël Dillies)

## 43. Prod

### 43.1 Lexicographic order

*Source:* `Mathlib.Order.Prod.Lex.Basic` (262 lines; 17 definitions/instances, 18 results; Kim Morrison, Minchao Wu)

- 43.1.1 See also

### 43.2 Order homomorphism for `Prod.Lex`

*Source:* `Mathlib.Order.Prod.Lex.Hom` (26 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

## 44. Sum

### 44.1 Orders on a sum type

*Source:* `Mathlib.Order.Sum.Order` (828 lines; 49 definitions/instances, 85 results; Yaël Dillies)

- 44.1.1 Unbundled relation classes
- 44.1.2 Disjoint sum of two orders
- 44.1.3 Linear sum of two orders
- 44.1.4 Order isomorphisms

### 44.2 Lexicographic sum of lattices

*Source:* `Mathlib.Order.Sum.Lattice` (119 lines; 6 definitions/instances, 4 results; Yaël Dillies)

## 45. Well-founded relations

### 45.1 Well-founded relations

*Source:* `Mathlib.Order.WellFounded` (437 lines; 9 definitions/instances, 49 results; Jeremy Avigad, Mario Carneiro)

## 46. Lexicographic order on Pi types

### 46.1 Lexicographic order on Pi types

*Source:* `Mathlib.Order.PiLex` (373 lines; 21 definitions/instances, 30 results; Chris Hughes)

- 46.1.1 See also

## 47. Minimality and Maximality

### 47.1 Minimality and Maximality

*Source:* `Mathlib.Order.Minimal` (628 lines; 3 definitions/instances, 87 results; Yaël Dillies, Peter Nelson)

## 48. Intervals in Lattices

### 48.1 Intervals in Lattices

*Source:* `Mathlib.Order.LatticeIntervals` (199 lines; 14 definitions/instances, 17 results; Aaron Anderson)

## 49. Galois Connection

### 49.1 Galois connections, insertions and coinsertions

*Source:* `Mathlib.Order.GaloisConnection.Defs` (311 lines; 8 definitions/instances, 30 results; Johannes Hölzl)

### 49.2 Galois connections, insertions and coinsertions

*Source:* `Mathlib.Order.GaloisConnection.Basic` (468 lines; 16 definitions/instances, 39 results; Johannes Hölzl)

## 50. Antichains

### 50.1 Antichains

*Source:* `Mathlib.Order.Antichain` (467 lines; 5 definitions/instances, 85 results; Yaël Dillies)

- 50.1.1 Strong antichains
- 50.1.2 Maximal antichains
- 50.1.3 Weak antichains

## 51. Conditionally Complete Partial Order

### 51.1 Conditionally complete partial orders

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Defs` (102 lines; 3 definitions/instances, 5 results; Jireh Loreaux)

### 51.2 Basic results on conditionally complete partial orders

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Basic` (163 lines; 3 definitions/instances, 18 results; Jireh Loreaux)

### 51.3 Indexed sup / inf in conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Indexed` (261 lines; 0 definitions/instances, 30 results; Jireh Loreaux)

## 52. Frames, completely distributive lattices and complete Boolean algebras

### 52.1 Frames, completely distributive lattices and complete Boolean algebras

*Source:* `Mathlib.Order.CompleteBooleanAlgebra` (881 lines; 53 definitions/instances, 57 results; Johannes Hölzl, Yaël Dillies)

- 52.1.1 Typeclasses

## 53. Cofinal sets

### 53.1 Cofinal sets

*Source:* `Mathlib.Order.Cofinal` (220 lines; 1 definitions/instances, 32 results; Violeta Hernández Palacios)

# Part IV. Bounds

## 54. Definitions about upper/lower bounds

### 54.1 Definitions about upper/lower bounds

*Source:* `Mathlib.Order.Bounds.Defs` (93 lines; 10 definitions/instances, 0 results; Johannes Hölzl, Yury Kudryashov, Yuyang Zhao)

## 55. Upper / lower bounds

### 55.1 Upper / lower bounds

*Source:* `Mathlib.Order.Bounds.Basic` (1033 lines; 7 definitions/instances, 165 results; Johannes Hölzl, Yury Kudryashov)

- 55.1.1 Monotonicity
- 55.1.2 Conversions
- 55.1.3 Union and intersection
- 55.1.4 Specific sets
- 55.1.5 (In)equalities with the least upper bound and the greatest lower bound

## 56. Images of upper/lower bounds under monotone functions

### 56.1 Images of upper/lower bounds under monotone functions

*Source:* `Mathlib.Order.Bounds.Image` (435 lines; 0 definitions/instances, 50 results; Johannes Hölzl, Yury Kudryashov, Paul Lezeau)

## 57. Order isomorphisms and bounds.

### 57.1 Order isomorphisms and bounds.

*Source:* `Mathlib.Order.Bounds.OrderIso` (52 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Yury Kudryashov)

## 58. Unions and intersections of bounds

### 58.1 Unions and intersections of bounds

*Source:* `Mathlib.Order.Bounds.Lattice` (52 lines; 0 definitions/instances, 4 results; Christopher Hoskin)

# Part V. Scott Continuity

## 59. Scott Continuity

### 59.1 Scott continuity

*Source:* `Mathlib.Order.ScottContinuity` (215 lines; 2 definitions/instances, 20 results; Christopher Hoskin) · *cites* [abramsky_gabbay_maibaum_1994], [GierzEtAl1980]

### 59.2 Scott continuity on product spaces

*Source:* `Mathlib.Order.ScottContinuity.Prod` (61 lines; 0 definitions/instances, 3 results; Christopher Hoskin)

### 59.3 Scott continuity on complete lattices

*Source:* `Mathlib.Order.ScottContinuity.Complete` (59 lines; 0 definitions/instances, 4 results; Christopher Hoskin)

# Part VI. Conditionally Complete Lattice

## 60. Definitions of conditionally complete lattices

### 60.1 Definitions of conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Defs` (185 lines; 6 definitions/instances, 0 results; Sébastien Gouëzel)

## 61. Theory of conditionally complete lattices

### 61.1 Theory of conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Basic` (604 lines; 7 definitions/instances, 71 results; Sébastien Gouëzel)

- 61.1.1 Lemmas about a conditionally complete linear order with bottom element
- 61.1.2 Supremum/infimum of `Set.image2`

## 62. Conditionally complete lattice structure on `WithTop` and `WithBot`

### 62.1 Conditionally complete lattice structure on `WithTop` and `WithBot`

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.WithTop` (398 lines; 12 definitions/instances, 36 results; Sébastien Gouëzel)

- 62.1.1 Complete lattice structure on `WithTop (WithBot α)`

## 63. Indexed sup / inf in conditionally complete lattices

### 63.1 Indexed sup / inf in conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Indexed` (531 lines; 0 definitions/instances, 69 results; Sébastian Gouëzel)

- 63.1.1 Lemmas about a conditionally complete linear order with bottom element

## 64. Conditionally complete lattices and groups.

### 64.1 Conditionally complete lattices and groups.

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Group` (78 lines; 0 definitions/instances, 8 results; Sébastien Gouëzel)

## 65. Conditionally complete lattices and finite sets.

### 65.1 Conditionally complete lattices and finite sets.

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Finset` (291 lines; 0 definitions/instances, 35 results; Sébastien Gouëzel)

- 65.1.1 Relation between `sSup` / `sInf` and `Finset.sup'` / `Finset.inf'`

# Part VII. Tooling to make copies of lattice structures, and 8 further short topics

## 66. Tooling to make copies of lattice structures

### 66.1 Tooling to make copies of lattice structures

*Source:* `Mathlib.Order.Copy` (271 lines; 15 definitions/instances, 0 results; Johan Commelin, Yaël Dillies)

## 67. Order continuity

### 67.1 Order continuity

*Source:* `Mathlib.Order.OrdContinuous` (183 lines; 2 definitions/instances, 18 results; Yury Kudryashov, Johannes Hölzl)

## 68. Int

### 68.1 Least upper bound and greatest lower bound properties for integers

*Source:* `Mathlib.Order.Int.LeastGreatest` (119 lines; 2 definitions/instances, 6 results; Jeremy Avigad, Mario Carneiro)

### 68.2 `ℤ` forms a conditionally complete linear order

*Source:* `Mathlib.Order.Int.ConditionallyCompleteOrder` (94 lines; 1 definitions/instances, 8 results; Floris van Doorn)

## 69. Sets closed under join/meet

### 69.1 Sets closed under join/meet

*Source:* `Mathlib.Order.SupClosed` (486 lines; 5 definitions/instances, 75 results; Yaël Dillies, Christopher Hoskin)

- 69.1.1 Closure

## 70. Sublattices

### 70.1 Sublattices

*Source:* `Mathlib.Order.Sublattice` (415 lines; 26 definitions/instances, 92 results; Yaël Dillies)

## 71. Boolean subalgebras

### 71.1 Boolean subalgebras

*Source:* `Mathlib.Order.BooleanSubalgebra` (451 lines; 27 definitions/instances, 100 results; Yaël Dillies)

## 72. Sets closed under countable join/meet

### 72.1 Sets closed under countable join/meet

*Source:* `Mathlib.Order.CountableSupClosed` (333 lines; 3 definitions/instances, 37 results; Rémy Degenne)

- 72.1.1 Closure

## 73. Saddle points of a map

### 73.1 Saddle points of a map

*Source:* `Mathlib.Order.SaddlePoint` (126 lines; 1 definitions/instances, 6 results; Antoine Chambert-Loir, Anatole Dedecker)

## 74. Semiconjugate by `sSup`

### 74.1 Semiconjugate by `sSup`

*Source:* `Mathlib.Order.SemiconjSup` (125 lines; 1 definitions/instances, 10 results; Yury Kudryashov)

# Part VIII. Heyting

## 75. Heyting algebras

### 75.1 Heyting algebras

*Source:* `Mathlib.Order.Heyting.Basic` (976 lines; 41 definitions/instances, 121 results; Yaël Dillies)

## 76. Heyting algebra morphisms

### 76.1 Heyting algebra morphisms

*Source:* `Mathlib.Order.Heyting.Hom` (554 lines; 38 definitions/instances, 46 results; Yaël Dillies)

- 76.1.1 Types of morphisms
- 76.1.2 Typeclasses

## 77. Heyting regular elements

### 77.1 Heyting regular elements

*Source:* `Mathlib.Order.Heyting.Regular` (238 lines; 18 definitions/instances, 24 results; Yaël Dillies)

## 78. Co-Heyting boundary

### 78.1 Co-Heyting boundary

*Source:* `Mathlib.Order.Heyting.Boundary` (153 lines; 1 definitions/instances, 19 results; Yaël Dillies)

# Part IX. Nucleus, and 23 further short topics

## 79. Nucleus

### 79.1 Nucleus

*Source:* `Mathlib.Order.Nucleus` (292 lines; 24 definitions/instances, 25 results; Chriara Cimino, Christian Krause)

## 80. Sublocale

### 80.1 Sublocale

*Source:* `Mathlib.Order.Sublocale` (238 lines; 19 definitions/instances, 23 results; Chriara Cimino, Christian Krause) · *cites* [picado2012]

## 81. Zorn's lemmas

### 81.1 Zorn's lemmas

*Source:* `Mathlib.Order.Zorn` (202 lines; 1 definitions/instances, 16 results; Johannes Hölzl)

- 81.1.1 Variants
- 81.1.2 How-to
- 81.1.3 Notes
- 81.1.4 Flags

## 82. Teichmuller-Tukey

### 82.1 Teichmuller-Tukey

*Source:* `Mathlib.Order.TeichmullerTukey` (59 lines; 1 definitions/instances, 1 results; Ansar Azhdarov)

## 83. Extension

### 83.1 Extend a partial order to a linear order

*Source:* `Mathlib.Order.Extension.Linear` (100 lines; 4 definitions/instances, 2 results; Bhavik Mehta)

### 83.2 Extend a well-founded order to a well-order

*Source:* `Mathlib.Order.Extension.Well` (90 lines; 7 definitions/instances, 2 results; Yaël Dillies, Junyan Xu)

- 83.2.1 Proof idea

## 84. Monotonicity of monadic operations on `Part`

### 84.1 Monotonicity of monadic operations on `Part`

*Source:* `Mathlib.Order.Part` (74 lines; 1 definitions/instances, 6 results; Yaël Dillies)

## 85. Initial and principal segments

### 85.1 Initial and principal segments

*Source:* `Mathlib.Order.InitialSeg` (690 lines; 40 definitions/instances, 79 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 85.1.1 Initial segment embeddings
- 85.1.2 Principal segments
- 85.1.3 Properties of initial and principal segments
- 85.1.4 Initial or principal segments with `<`

## 86. Quotient

### 86.1 Quotient

*Source:* `Mathlib.Order.Quotient` (125 lines; 4 definitions/instances, 6 results; Violeta Hernández Palacios)

- 86.1.1 Order instances on quotients

## 87. The covering relation

### 87.1 The covering relation

*Source:* `Mathlib.Order.Cover` (853 lines; 4 definitions/instances, 137 results; Yaël Dillies, Violeta Hernández Palacios, Grayson Burton, Floris van Doorn, Bhavik Mehta)

## 88. Modular Lattices

### 88.1 Modular Lattices

*Source:* `Mathlib.Order.ModularLattice` (446 lines; 21 definitions/instances, 28 results; Aaron Anderson, Yaël Dillies) · *cites* [stern2009]

- 88.1.1 Typeclasses

## 89. Sets closed under directed suprema

### 89.1 Sets closed under directed suprema

*Source:* `Mathlib.Order.DirSupClosed` (347 lines; 4 definitions/instances, 69 results; Christopher Hoskin, Violeta Hernández Palacios)

## 90. Omega Complete Partial Orders

### 90.1 Omega Complete Partial Orders

*Source:* `Mathlib.Order.OmegaCompletePartialOrder` (806 lines; 39 definitions/instances, 74 results; Simon Hudon, Ira Fesefeldt) · *cites* [markowsky1976], [cadiou1972], [gunter1992]

- 90.1.1 Instances of `OmegaCompletePartialOrder`

## 91. Bourbaki-Witt Theorem

### 91.1 Bourbaki-Witt Theorem

*Source:* `Mathlib.Order.BourbakiWitt` (297 lines; 9 definitions/instances, 16 results; Finn Mortimore)

## 92. Complete Partial Orders

### 92.1 Complete Partial Orders

*Source:* `Mathlib.Order.CompletePartialOrder` (111 lines; 5 definitions/instances, 6 results; Christopher Hoskin)

## 93. Dedekind-MacNeille completion

### 93.1 Dedekind-MacNeille completion

*Source:* `Mathlib.Order.Completion` (300 lines; 13 definitions/instances, 33 results; Violeta Hernández Palacios)

## 94. Subtypes of conditionally complete linear orders

### 94.1 Subtypes of conditionally complete linear orders

*Source:* `Mathlib.Order.CompleteLatticeIntervals` (309 lines; 7 definitions/instances, 25 results; Heather Macbeth)

## 95. Supremum independence

### 95.1 Supremum independence

*Source:* `Mathlib.Order.SupIndep` (592 lines; 4 definitions/instances, 62 results; Aaron Anderson, Kevin Buzzard, Yaël Dillies, Eric Wieser)

- 95.1.1 On lattices with a bottom element, via `Finset.sup`
- 95.1.2 On complete lattices via `sSup`

## 96. Order instances on Shrink

### 96.1 Order instances on Shrink

*Source:* `Mathlib.Order.Shrink` (94 lines; 8 definitions/instances, 6 results; Joël Riou)

## 97. Transfinite iteration of a function `I → I`

### 97.1 Transfinite iteration of a function `I → I`

*Source:* `Mathlib.Order.TransfiniteIteration` (165 lines; 1 definitions/instances, 10 results; Joël Riou, Violeta Hernández Palacios)

- 97.1.1 TODO (@joelriou)

## 98. Definition of direct systems, inverse systems, and cardinalities in specific inverse systems

### 98.1 Definition of direct systems, inverse systems, and cardinalities in specific inverse systems

*Source:* `Mathlib.Order.DirectedInverseSystem` (524 lines; 27 definitions/instances, 31 results; Junyan Xu)

## 99. The radical of a lattice

### 99.1 The radical of a lattice

*Source:* `Mathlib.Order.Radical` (54 lines; 1 definitions/instances, 3 results; Colva Roney-Dougal, Inna Capdeboscq, Susanna Fishel, Kim Morrison)

## 100. Zorn lemma for (co)atoms

### 100.1 Zorn lemma for (co)atoms

*Source:* `Mathlib.Order.ZornAtoms` (48 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 101. Normal functions

### 101.1 Normal functions

*Source:* `Mathlib.Order.IsNormal` (300 lines; 1 definitions/instances, 30 results; Violeta Hernández Palacios)

## 102. Fixed point construction on complete lattices

### 102.1 Fixed point construction on complete lattices

*Source:* `Mathlib.Order.FixedPoints` (290 lines; 8 definitions/instances, 37 results; Johannes Hölzl, Kenny Lau, Yury Kudryashov)

# Part X. Preorder

## 103. Chains and flags

### 103.1 Chains and flags

*Source:* `Mathlib.Order.Preorder.Chain` (436 lines; 15 definitions/instances, 67 results; Johannes Hölzl)

- 103.1.1 Notes
- 103.1.2 Chains
- 103.1.3 Flags

## 104. Pairwise results for chains

### 104.1 Pairwise results for chains

*Source:* `Mathlib.Order.Preorder.PairwiseChain` (46 lines; 0 definitions/instances, 4 results; Edward van de Meent, Jasper Mulder-Sohn)

## 105. Finite preorders and finite sets in a preorder

### 105.1 Finite preorders and finite sets in a preorder

*Source:* `Mathlib.Order.Preorder.Finite` (198 lines; 0 definitions/instances, 19 results; Yaël Dillies)

## 106. Pointwise order on finitely supported functions

### 106.1 Pointwise order on finitely supported functions

*Source:* `Mathlib.Order.Preorder.Finsupp` (116 lines; 8 definitions/instances, 10 results; Johan Commelin, Aaron Anderson)

# Part XI. Circular, and 8 further short topics

## 107. Circular

### 107.1 Circular order hierarchy

*Source:* `Mathlib.Order.Circular` (443 lines; 17 definitions/instances, 36 results; Yaël Dillies)

- 107.1.1 Hierarchy
- 107.1.2 Examples
- 107.1.3 Circular preorders
- 107.1.4 Circular partial orders
- 107.1.5 Circular orders
- 107.1.6 Circular intervals
- 107.1.7 Circularizing instances
- 107.1.8 Dual constructions

### 107.2 The circular order on `ZMod n`

*Source:* `Mathlib.Order.Circular.ZMod` (39 lines; 3 definitions/instances, 4 results; Paul Lezeau, Oliver Nash, Yaël Dillies)

## 108. Order ideals, cofinal sets, and the Rasiowa–Sikorski lemma

### 108.1 Order ideals, cofinal sets, and the Rasiowa–Sikorski lemma

*Source:* `Mathlib.Order.Ideal` (654 lines; 24 definitions/instances, 65 results; David Wärn)

## 109. Order filters

### 109.1 Order filters

*Source:* `Mathlib.Order.PFilter` (168 lines; 10 definitions/instances, 16 results; Mathieu Guay-Paquet)

## 110. The back and forth method and countable dense linear orders

### 110.1 The back and forth method and countable dense linear orders

*Source:* `Mathlib.Order.CountableDenseLinearOrder` (263 lines; 7 definitions/instances, 5 results; David Wärn)

## 111. Prime ideals

### 111.1 Prime ideals

*Source:* `Mathlib.Order.PrimeIdeal` (211 lines; 8 definitions/instances, 15 results; Noam Atar)

## 112. Separating prime filters and ideals

### 112.1 Separating prime filters and ideals

*Source:* `Mathlib.Order.PrimeSeparator` (128 lines; 0 definitions/instances, 2 results; Sam van Gool) · *cites* [Stone1938]

## 113. Graded orders

### 113.1 Graded orders

*Source:* `Mathlib.Order.Grade` (386 lines; 25 definitions/instances, 24 results; Yaël Dillies, Violeta Hernández Palacios, Grayson Burton, Vladimir Ivanov) · *cites* [stanley2012], [engel1997]

- 113.1.1 How to grade your order
- 113.1.2 Instances
- 113.1.3 Grading a flag

## 114. Restriction of a function indexed by a preorder

### 114.1 Restriction of a function indexed by a preorder

*Source:* `Mathlib.Order.Restriction` (126 lines; 4 definitions/instances, 15 results; Etienne Marion)

## 115. Complete Sublattices

### 115.1 Complete Sublattices

*Source:* `Mathlib.Order.CompleteSublattice` (211 lines; 18 definitions/instances, 24 results; Oliver Nash)

# Part XII. Upper Lower

## 116. Properties of relative upper/lower sets

### 116.1 Properties of relative upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Relative` (192 lines; 3 definitions/instances, 36 results; Jeremy Tan)

## 117. Properties of unbundled upper/lower sets

### 117.1 Properties of unbundled upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Basic` (261 lines; 0 definitions/instances, 41 results; Yaël Dillies, Sara Rousta)

## 118. Upper/lower sets and fibrations

### 118.1 Upper/lower sets and fibrations

*Source:* `Mathlib.Order.UpperLower.Fibration` (65 lines; 0 definitions/instances, 8 results; Yaël Dillies, Sara Rousta)

## 119. The complete lattice structure on `UpperSet`/`LowerSet`

### 119.1 The complete lattice structure on `UpperSet`/`LowerSet`

*Source:* `Mathlib.Order.UpperLower.CompleteLattice` (384 lines; 24 definitions/instances, 55 results; Yaël Dillies, Sara Rousta)

- 119.1.1 Notes
- 119.1.2 Complement

## 120. Principal upper/lower sets

### 120.1 Principal upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Principal` (153 lines; 2 definitions/instances, 22 results; Yaël Dillies, Sara Rousta)

## 121. `UpperSet.Ici` etc. as `Sup`/`sSup`/`Inf`/`sInf`-homomorphisms

### 121.1 `UpperSet.Ici` etc. as `Sup`/`sSup`/`Inf`/`sInf`-homomorphisms

*Source:* `Mathlib.Order.UpperLower.Hom` (97 lines; 4 definitions/instances, 8 results; Yaël Dillies)

## 122. Upper and lower closures

### 122.1 Upper and lower closures

*Source:* `Mathlib.Order.UpperLower.Closure` (298 lines; 6 definitions/instances, 48 results; Yaël Dillies, Sara Rousta)

- 122.1.1 Set Difference

## 123. Upper and lower set product

### 123.1 Upper and lower set product

*Source:* `Mathlib.Order.UpperLower.Prod` (236 lines; 4 definitions/instances, 44 results; Yaël Dillies, Sara Rousta)

## 124. Upper and lower sets in a locally finite order

### 124.1 Upper and lower sets in a locally finite order

*Source:* `Mathlib.Order.UpperLower.LocallyFinite` (40 lines; 0 definitions/instances, 2 results; Yaël Dillies)

# Part XIII. Atoms; Kőnig's infinity lemma

## 125. Atoms

### 125.1 Atoms, Coatoms, and Simple Lattices

*Source:* `Mathlib.Order.Atoms` (1142 lines; 47 definitions/instances, 95 results; Aaron Anderson)

- 125.1.1 Atoms and Coatoms
- 125.1.2 Atomic and Atomistic Lattices
- 125.1.3 Simple Lattices

### 125.2 Atoms, Coatoms, Simple Lattices, and Finiteness

*Source:* `Mathlib.Order.Atoms.Finite` (128 lines; 5 definitions/instances, 4 results; Aaron Anderson)

## 126. Kőnig's infinity lemma

### 126.1 Kőnig's infinity lemma

*Source:* `Mathlib.Order.KonigLemma` (156 lines; 0 definitions/instances, 5 results; Peter Nelson)

# Part XIV. Succ Pred

## 127. Successor and predecessor

### 127.1 Successor and predecessor

*Source:* `Mathlib.Order.SuccPred.Basic` (925 lines; 15 definitions/instances, 109 results; Yaël Dillies)

- 127.1.1 Typeclasses
- 127.1.2 Successor and predecessor orders
- 127.1.3 Successor-predecessor orders
- 127.1.4 `WithBot`, `WithTop`

## 128. Archimedean successor and predecessor

### 128.1 Archimedean successor and predecessor

*Source:* `Mathlib.Order.SuccPred.Archimedean` (429 lines; 8 definitions/instances, 30 results; Yaël Dillies)

## 129. Successor function on `WithBot`

### 129.1 Successor function on `WithBot`

*Source:* `Mathlib.Order.SuccPred.WithBot` (92 lines; 1 definitions/instances, 10 results; Yaël Dillies, Andrew Yang)

## 130. Successor and predecessor limits

### 130.1 Successor and predecessor limits

*Source:* `Mathlib.Order.SuccPred.Limit` (766 lines; 8 definitions/instances, 88 results; Violeta Hernández Palacios)

- 130.1.1 Induction principles

## 131. Relations on types with a `SuccOrder`

### 131.1 Relations on types with a `SuccOrder`

*Source:* `Mathlib.Order.SuccPred.Relation` (109 lines; 0 definitions/instances, 7 results; Floris van Doorn)

## 132. Intervals `Ixx (f x) (f (Order.succ x))`

### 132.1 Intervals `Ixx (f x) (f (Order.succ x))`

*Source:* `Mathlib.Order.SuccPred.IntervalSucc` (174 lines; 0 definitions/instances, 17 results; Yury Kudryashov)

## 133. Relation between `IsSuccPrelimit` and `iSup` in (conditionally) complete linear orders.

### 133.1 Relation between `IsSuccPrelimit` and `iSup` in (conditionally) complete linear orders.

*Source:* `Mathlib.Order.SuccPred.CompleteLinearOrder` (190 lines; 0 definitions/instances, 23 results; Andrew Yang)

## 134. `SuccOrder` and `PredOrder` of `Fin n`

### 134.1 `SuccOrder` and `PredOrder` of `Fin n`

*Source:* `Mathlib.Order.SuccPred.Fin` (95 lines; 2 definitions/instances, 10 results; Eric Rodriguez)

## 135. Initial segments and successors

### 135.1 Initial segments and successors

*Source:* `Mathlib.Order.SuccPred.InitialSeg` (92 lines; 0 definitions/instances, 12 results; Violeta Hernández Palacios)

## 136. Rooted trees

### 136.1 Rooted trees

*Source:* `Mathlib.Order.SuccPred.Tree` (233 lines; 12 definitions/instances, 17 results; Daniel Weber)

## 137. Successors and predecessors of naturals

### 137.1 Successors and predecessors of naturals

*Source:* `Mathlib.Order.SuccPred.Nat` (97 lines; 6 definitions/instances, 10 results; Yaël Dillies)

## 138. Successors and predecessors of integers

### 138.1 Successors and predecessors of integers

*Source:* `Mathlib.Order.SuccPred.Int` (64 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 138.1.1 Covering relation

## 139. Order related instances for `ℕ+`

### 139.1 Order related instances for `ℕ+`

*Source:* `Mathlib.Order.SuccPred.PNat` (36 lines; 3 definitions/instances, 1 results; Javier Burroni)

## 140. `SuccOrder` structure on `ENat`

### 140.1 `SuccOrder` structure on `ENat`

*Source:* `Mathlib.Order.SuccPred.ENat` (123 lines; 1 definitions/instances, 20 results; Violeta Hernández Palacios)

## 141. Linear locally finite orders

### 141.1 Linear locally finite orders

*Source:* `Mathlib.Order.SuccPred.LinearLocallyFinite` (426 lines; 14 definitions/instances, 25 results; Rémy Degenne)

# Part XV. Lattice, and 14 further short topics

## 142. Lattice

### 142.1 Basic properties of lattices

*Source:* `Mathlib.Order.Lattice` (820 lines; 39 definitions/instances, 66 results; Johannes Hölzl)

- 142.1.1 Semilattices
- 142.1.2 Lattices
- 142.1.3 Lattices derived from linear orders
- 142.1.4 Dual order
- 142.1.5 Function lattices
- 142.1.6 Monotone functions and lattices
- 142.1.7 Products of (semi-)lattices
- 142.1.8 Subtypes of (semi-)lattices

### 142.2 Lattice Congruences

*Source:* `Mathlib.Order.Lattice.Congruence` (121 lines; 3 definitions/instances, 3 results; Christopher Hoskin) · *cites* [Graetzer2003]

### 142.3 Conditionally complete linear order structure on `ℕ`

*Source:* `Mathlib.Order.Lattice.Nat` (243 lines; 4 definitions/instances, 35 results; Johannes Hölzl, Floris van Doorn, Gabriel Ebner, Yury Kudryashov)

## 143. Dissipate

### 143.1 Dissipate

*Source:* `Mathlib.Order.SetDissipate` (109 lines; 1 definitions/instances, 15 results; Peter Pfaffelhuber)

## 144. Relation embeddings from the naturals

### 144.1 Relation embeddings from the naturals

*Source:* `Mathlib.Order.OrderIsoNat` (330 lines; 6 definitions/instances, 28 results; Mario Carneiro)

## 145. Well quasi-orders

### 145.1 Well quasi-orders

*Source:* `Mathlib.Order.WellQuasiOrder` (215 lines; 6 definitions/instances, 18 results; Violeta Hernández Palacios, Aaron Anderson)

## 146. Well-founded sets

### 146.1 Well-founded sets

*Source:* `Mathlib.Order.WellFoundedSet` (985 lines; 9 definitions/instances, 120 results; Aaron Anderson)

- 146.1.1 Relations well-founded on sets
- 146.1.2 Sets well-founded w.r.t. the strict inequality
- 146.1.3 Partially well-ordered sets

## 147. Series of a relation

### 147.1 Series of a relation

*Source:* `Mathlib.Order.RelSeries` (1093 lines; 44 definitions/instances, 116 results; Jujian Zhang, Fangming Li)

## 148. Jordan-Hölder Theorem

### 148.1 Jordan-Hölder Theorem

*Source:* `Mathlib.Order.JordanHolder` (475 lines; 5 definitions/instances, 39 results; Chris Hughes)

## 149. Krull dimension of a preordered set and height of an element

### 149.1 Krull dimension of a preordered set and height of an element

*Source:* `Mathlib.Order.KrullDimension` (1207 lines; 6 definitions/instances, 144 results; Jujian Zhang, Fangming Li, Joachim Breitner)

- 149.1.1 Design notes
- 149.1.2 Height
- 149.1.3 Krull dimension
- 149.1.4 Concrete calculations

## 150. The monotone sequence of partial supremums of a sequence

### 150.1 The monotone sequence of partial supremums of a sequence

*Source:* `Mathlib.Order.PartialSups` (309 lines; 2 definitions/instances, 32 results; Kim Morrison)

- 150.1.1 Functions out of `ℕ`
- 150.1.2 Functions valued in a distributive lattice
- 150.1.3 Lemmas about the supremum over the whole domain
- 150.1.4 Functions into `Set α`
- 150.1.5 Functions taking values on some `LinearOrder`.

## 151. Accumulate

### 151.1 Accumulate

*Source:* `Mathlib.Order.SetAccumulate` (126 lines; 1 definitions/instances, 17 results; Floris van Doorn)

## 152. Birkhoff representation

### 152.1 Birkhoff representation

*Source:* `Mathlib.Order.Birkhoff` (246 lines; 7 definitions/instances, 14 results; Yaël Dillies, Filippo A. E. Nuccio, Sam van Gool) · *cites* [birkhoff1937]

- 152.1.1 See also

## 153. Making a sequence disjoint

### 153.1 Making a sequence disjoint

*Source:* `Mathlib.Order.Disjointed` (357 lines; 1 definitions/instances, 31 results; Johannes Hölzl, Yaël Dillies, David Loeffler)

- 153.1.1 Linear orders
- 153.1.2 Functions on an arbitrary fintype
- 153.1.3 Complete Boolean algebras
- 153.1.4 Lemmas specific to set-valued functions
- 153.1.5 Functions on `ℕ`

## 154. Generators for Boolean algebras

### 154.1 Generators for Boolean algebras

*Source:* `Mathlib.Order.BooleanGenerators` (193 lines; 3 definitions/instances, 8 results; Johan Commelin)

## 155. Compactly Generated

### 155.1 Compactness properties for complete lattices

*Source:* `Mathlib.Order.CompactlyGenerated.Basic` (808 lines; 7 definitions/instances, 66 results; Oliver Nash)

### 155.2 Results about compactness properties for intervals in complete lattices

*Source:* `Mathlib.Order.CompactlyGenerated.Intervals` (73 lines; 1 definitions/instances, 2 results; Oliver Nash)

## 156. liminfs and limsups of functions and filters

### 156.1 liminfs and limsups of functions and filters

*Source:* `Mathlib.Order.LiminfLimsup` (963 lines; 4 definitions/instances, 105 results; Sébastien Gouëzel, Johannes Hölzl, Rémy Degenne)

# Part XVI. Monotone

## 157. Monotonicity

### 157.1 Monotonicity

*Source:* `Mathlib.Order.Monotone.Defs` (594 lines; 17 definitions/instances, 96 results; Jeremy Avigad, Mario Carneiro, Yaël Dillies)

- 157.1.1 Monotonicity in function spaces
- 157.1.2 Monotonicity hierarchy
- 157.1.3 Monotonicity from and to subsingletons
- 157.1.4 Miscellaneous monotonicity results
- 157.1.5 Monotonicity under composition
- 157.1.6 Monotonicity in linear orders
- 157.1.7 Pi types

## 158. Monotonicity

### 158.1 Monotonicity

*Source:* `Mathlib.Order.Monotone.Basic` (781 lines; 0 definitions/instances, 113 results; Jeremy Avigad, Mario Carneiro, Yaël Dillies)

- 158.1.1 Monotonicity on the dual order
- 158.1.2 Miscellaneous monotonicity results
- 158.1.3 Monotonicity in linear orders
- 158.1.4 Strictly monotone functions and `cmp`
- 158.1.5 Monotonicity in `ℕ` and `ℤ`

## 159. Monovariance of functions

### 159.1 Monovariance of functions

*Source:* `Mathlib.Order.Monotone.Monovary` (369 lines; 4 definitions/instances, 88 results; Yaël Dillies)

## 160. Monotonicity on intervals

### 160.1 Monotonicity on intervals

*Source:* `Mathlib.Order.Monotone.Union` (124 lines; 0 definitions/instances, 8 results; Yury Kudryashov, Sébastien Gouëzel)

## 161. Monotonicity of odd functions

### 161.1 Monotonicity of odd functions

*Source:* `Mathlib.Order.Monotone.Odd` (59 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

## 162. Extension of a monotone function from a set to the whole space

### 162.1 Extension of a monotone function from a set to the whole space

*Source:* `Mathlib.Order.Monotone.Extension` (60 lines; 0 definitions/instances, 2 results; Sébastien Gouëzel, Yury Kudryashov)

## 163. Interpreting monovarying functions as monotone functions

### 163.1 Interpreting monovarying functions as monotone functions

*Source:* `Mathlib.Order.Monotone.MonovaryOrder` (99 lines; 2 definitions/instances, 8 results; Yaël Dillies)

# Part XVII. Types

## 164. Types

### 164.1 Order types

*Source:* `Mathlib.Order.Types.Defs` (291 lines; 16 definitions/instances, 31 results; Yan Yablonovskiy) · *cites* [dauben_1990], [enderton_1977]

- 164.1.1 Basic properties of the order type
- 164.1.2 The order on `OrderType`

### 164.2 Arithmetic on `OrderType`s

*Source:* `Mathlib.Order.Types.Arithmetic` (161 lines; 12 definitions/instances, 7 results; Yan Yablonovskiy) · *cites* [dauben_1990], [enderton_1977]

# Part XVIII. Fin

## 165. `Fin n` forms a bounded linear order

### 165.1 `Fin n` forms a bounded linear order

*Source:* `Mathlib.Order.Fin.Basic` (457 lines; 22 definitions/instances, 71 results; Robert Y. Lewis, Keeley Hoek)

- 165.1.1 Instances
- 165.1.2 Extra instances to short-circuit type class resolution
- 165.1.3 Miscellaneous lemmas
- 165.1.4 Uniqueness of order isomorphisms

## 166. Lemmas about `Fin.clamp`

### 166.1 Lemmas about `Fin.clamp`

*Source:* `Mathlib.Order.Fin.Clamp` (33 lines; 0 definitions/instances, 2 results; Joël Riou)

## 167. Conditions for `Fin.insertNth` to be monotone or strictly monotone

### 167.1 Conditions for `Fin.insertNth` to be monotone or strictly monotone

*Source:* `Mathlib.Order.Fin.InsertNth` (88 lines; 0 definitions/instances, 6 results; Joël Riou)

## 168. Properties of the order on a binary product of `Fin` types

### 168.1 Properties of the order on a binary product of `Fin` types

*Source:* `Mathlib.Order.Fin.Prod` (58 lines; 0 definitions/instances, 3 results; Joël Riou)

## 169. The order isomorphism `Fin (n + 1) ≃o {i}ᶜ`

### 169.1 The order isomorphism `Fin (n + 1) ≃o {i}ᶜ`

*Source:* `Mathlib.Order.Fin.SuccAboveOrderIso` (40 lines; 1 definitions/instances, 0 results; Joël Riou)

## 170. Order properties on tuples

### 170.1 Order properties on tuples

*Source:* `Mathlib.Order.Fin.Tuple` (238 lines; 7 definitions/instances, 27 results; Floris van Doorn, Yury Kudryashov, Sébastien Gouëzel, Chris Hughes)

## 171. Order isomorphisms from Fin to finsets

### 171.1 Order isomorphisms from Fin to finsets

*Source:* `Mathlib.Order.Fin.Finset` (88 lines; 3 definitions/instances, 6 results; Joël Riou)

- 171.1.1 Future works

# Part XIX. Partition; Setoid

## 172. Partition

### 172.1 Partitions

*Source:* `Mathlib.Order.Partition.Basic` (557 lines; 16 definitions/instances, 74 results; Peter Nelson)

- 172.1.1 Representative functions (`IsRepFun`)
- 172.1.2 Induced relation
- 172.1.3 Representative functions

### 172.2 Finite partitions

*Source:* `Mathlib.Order.Partition.Finpartition` (959 lines; 34 definitions/instances, 66 results; Yaël Dillies, Bhavik Mehta)

- 172.2.1 Constructions
- 172.2.2 Refinement order
- 172.2.3 Finite partitions of finsets

### 172.3 Finite equipartitions

*Source:* `Mathlib.Order.Partition.Equipartition` (172 lines; 1 definitions/instances, 15 results; Yaël Dillies, Bhavik Mehta)

- 172.3.1 Discrete and indiscrete finpartitions

## 173. Setoid

### 173.1 Equivalence relations

*Source:* `Mathlib.Order.Setoid.Basic` (620 lines; 27 definitions/instances, 71 results; Amelia Livingston, Bryan Gin-ge Chen)

### 173.2 Equivalence relations: partitions

*Source:* `Mathlib.Order.Setoid.Partition` (545 lines; 23 definitions/instances, 52 results; Amelia Livingston, Bryan Gin-ge Chen, Patrick Massot, Wen Yang, Johan Commelin)

### 173.3 Cardinality of parts of partitions

*Source:* `Mathlib.Order.Setoid.Partition.Card` (69 lines; 0 definitions/instances, 1 results; Antoine Chambert-Loir)

# Part XX. Hom

## 174. Order homomorphisms

### 174.1 Order homomorphisms

*Source:* `Mathlib.Order.Hom.Basic` (1475 lines; 89 definitions/instances, 176 results; Johan Commelin)

## 175. Bounded order homomorphisms

### 175.1 Bounded order homomorphisms

*Source:* `Mathlib.Order.Hom.Bounded` (538 lines; 38 definitions/instances, 41 results; Yaël Dillies)

- 175.1.1 Types of morphisms
- 175.1.2 Typeclasses
- 175.1.3 Top and bot homomorphisms
- 175.1.4 Dual homs

## 176. Unbounded lattice homomorphisms

### 176.1 Unbounded lattice homomorphisms

*Source:* `Mathlib.Order.Hom.Lattice` (623 lines; 42 definitions/instances, 60 results; Yaël Dillies)

- 176.1.1 Types of morphisms
- 176.1.2 Typeclasses
- 176.1.3 Supremum homomorphisms
- 176.1.4 Lattice homomorphisms
- 176.1.5 Dual homs
- 176.1.6 Prod
- 176.1.7 Pi

## 177. Bounded lattice homomorphisms

### 177.1 Bounded lattice homomorphisms

*Source:* `Mathlib.Order.Hom.BoundedLattice` (566 lines; 34 definitions/instances, 58 results; Yaël Dillies)

- 177.1.1 Types of morphisms
- 177.1.2 Typeclasses
- 177.1.3 Finitary supremum homomorphisms
- 177.1.4 Dual homs

## 178. Adjoining `⊤` and `⊥` to order maps and lattice homomorphisms

### 178.1 Adjoining `⊤` and `⊥` to order maps and lattice homomorphisms

*Source:* `Mathlib.Order.Hom.WithTopBot` (336 lines; 17 definitions/instances, 28 results; Yaël Dillies)

## 179. Order homomorphisms and sets

### 179.1 Order homomorphisms and sets

*Source:* `Mathlib.Order.Hom.Set` (295 lines; 18 definitions/instances, 19 results; Johan Commelin)

## 180. Lexicographic order and order isomorphisms

### 180.1 Lexicographic order and order isomorphisms

*Source:* `Mathlib.Order.Hom.Lex` (212 lines; 9 definitions/instances, 18 results; Violeta Hernández Palacios)

- 180.1.1 Relation isomorphism
- 180.1.2 Order isomorphism
- 180.1.3 Degenerate products

## 181. Lattice structure on order homomorphisms

### 181.1 Lattice structure on order homomorphisms

*Source:* `Mathlib.Order.Hom.Order` (148 lines; 12 definitions/instances, 9 results; Johan Commelin, Anne Baanen)

## 182. Complete lattice homomorphisms

### 182.1 Complete lattice homomorphisms

*Source:* `Mathlib.Order.Hom.CompleteLattice` (686 lines; 50 definitions/instances, 65 results; Yaël Dillies)

- 182.1.1 Types of morphisms
- 182.1.2 Typeclasses
- 182.1.3 Concrete homs
- 182.1.4 Supremum and infimum homomorphisms
- 182.1.5 Frame homomorphisms
- 182.1.6 Dual homs
- 182.1.7 Concrete homs

## 183. Finite sets of an ordered type

### 183.1 Finite sets of an ordered type

*Source:* `Mathlib.Order.Hom.PowersetCard` (105 lines; 4 definitions/instances, 5 results; Daniel Morrison)

# Part XXI. Complete Lattice

## 184. Definition of complete lattices

### 184.1 Definition of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Defs` (367 lines; 18 definitions/instances, 25 results; Johannes Hölzl)

- 184.1.1 Naming conventions

## 185. Theory of complete lattices

### 185.1 Theory of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Basic` (953 lines; 10 definitions/instances, 153 results; Johannes Hölzl)

- 185.1.1 Naming conventions
- 185.1.2 `iSup` and `iInf` under `Prop`
- 185.1.3 `iSup` and `iInf` under `Type`
- 185.1.4 Instances

## 186. Theory of complete lattices

### 186.1 Theory of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Lemmas` (219 lines; 3 definitions/instances, 24 results; Johannes Hölzl)

- 186.1.1 Naming conventions
- 186.1.2 `iSup` and `iInf` under `Bool`
- 186.1.3 `iSup` and `iInf` under `ℕ`
- 186.1.4 Instances

## 187. Complete lattices and groups

### 187.1 Complete lattices and groups

*Source:* `Mathlib.Order.CompleteLattice.Group` (44 lines; 0 definitions/instances, 4 results; Jireh Loreaux)

## 188. Hausdorff's maximality principle

### 188.1 Hausdorff's maximality principle

*Source:* `Mathlib.Order.CompleteLattice.Chain` (111 lines; 2 definitions/instances, 9 results; Johannes Hölzl)

- 188.1.1 Notes

## 189. Lattice operations on finsets

### 189.1 Lattice operations on finsets

*Source:* `Mathlib.Order.CompleteLattice.Finset` (238 lines; 0 definitions/instances, 35 results; Mario Carneiro)

- 189.1.1 Interaction with big lattice/set operations

## 190. `SetLike` instance for elements of `CompleteSublattice (Set X)`

### 190.1 `SetLike` instance for elements of `CompleteSublattice (Set X)`

*Source:* `Mathlib.Order.CompleteLattice.SetLike` (63 lines; 0 definitions/instances, 15 results; Sven Manthe)

## 191. Complete linear order instance on lexicographically ordered pi types

### 191.1 Complete linear order instance on lexicographically ordered pi types

*Source:* `Mathlib.Order.CompleteLattice.PiLex` (162 lines; 9 definitions/instances, 14 results; Violeta Hernández Palacios)

- 191.1.1 Lexicographic ordering
- 191.1.2 Colexicographic ordering

## 192. Multicoequalizer diagrams in complete lattices

### 192.1 Multicoequalizer diagrams in complete lattices

*Source:* `Mathlib.Order.CompleteLattice.MulticoequalizerDiagram` (138 lines; 4 definitions/instances, 8 results; Joël Riou)

# Part XXII. Category

## 193. Category of preorders

### 193.1 Category of preorders

*Source:* `Mathlib.Order.Category.Preord` (178 lines; 15 definitions/instances, 16 results; Johan Commelin)

## 194. Category of partial orders

### 194.1 Category of partial orders

*Source:* `Mathlib.Order.Category.PartOrd` (226 lines; 16 definitions/instances, 18 results; Johan Commelin)

## 195. The category of lattices

### 195.1 The category of lattices

*Source:* `Mathlib.Order.Category.Lat` (179 lines; 13 definitions/instances, 18 results; Yaël Dillies)

## 196. The categories of semilattices

### 196.1 The categories of semilattices

*Source:* `Mathlib.Order.Category.Semilat` (184 lines; 17 definitions/instances, 6 results; Yaël Dillies)

- 196.1.1 Order dual

## 197. The category of distributive lattices

### 197.1 The category of distributive lattices

*Source:* `Mathlib.Order.Category.DistLat` (182 lines; 13 definitions/instances, 18 results; Yaël Dillies)

## 198. The category of frames

### 198.1 The category of frames

*Source:* `Mathlib.Order.Category.Frm` (159 lines; 11 definitions/instances, 17 results; Yaël Dillies)

## 199. Category of linear orders

### 199.1 Category of linear orders

*Source:* `Mathlib.Order.Category.LinOrd` (159 lines; 11 definitions/instances, 18 results; Johan Commelin)

## 200. The category of bounded orders

### 200.1 The category of bounded orders

*Source:* `Mathlib.Order.Category.BddOrd` (198 lines; 15 definitions/instances, 19 results; Yaël Dillies)

## 201. The category of finite partial orders

### 201.1 The category of finite partial orders

*Source:* `Mathlib.Order.Category.FinPartOrd` (129 lines; 13 definitions/instances, 8 results; Yaël Dillies)

## 202. The category of bounded lattices

### 202.1 The category of bounded lattices

*Source:* `Mathlib.Order.Category.BddLat` (242 lines; 20 definitions/instances, 18 results; Yaël Dillies)

## 203. The category of complete lattices

### 203.1 The category of complete lattices

*Source:* `Mathlib.Order.Category.CompleteLat` (98 lines; 9 definitions/instances, 2 results; Yaël Dillies)

## 204. The category of bounded distributive lattices

### 204.1 The category of bounded distributive lattices

*Source:* `Mathlib.Order.Category.BddDistLat` (209 lines; 17 definitions/instances, 20 results; Yaël Dillies)

## 205. The category of Heyting algebras

### 205.1 The category of Heyting algebras

*Source:* `Mathlib.Order.Category.HeytAlg` (166 lines; 12 definitions/instances, 17 results; Yaël Dillies)

## 206. The category of Boolean algebras

### 206.1 The category of Boolean algebras

*Source:* `Mathlib.Order.Category.BoolAlg` (208 lines; 16 definitions/instances, 19 results; Yaël Dillies)

## 207. The category of finite bounded distributive lattices

### 207.1 The category of finite bounded distributive lattices

*Source:* `Mathlib.Order.Category.FinBddDistLat` (198 lines; 18 definitions/instances, 17 results; Yaël Dillies)

## 208. The category of finite Boolean algebras

### 208.1 The category of finite Boolean algebras

*Source:* `Mathlib.Order.Category.FinBoolAlg` (132 lines; 16 definitions/instances, 2 results; Yaël Dillies)

## 209. Category of partial orders, with order embeddings as morphisms

### 209.1 Category of partial orders, with order embeddings as morphisms

*Source:* `Mathlib.Order.Category.PartOrdEmb` (393 lines; 30 definitions/instances, 21 results; Joël Riou, Johan Commelin)

## 210. Category of types with an omega complete partial order

### 210.1 Category of types with an omega complete partial order

*Source:* `Mathlib.Order.Category.OmegaCompletePartialOrder` (144 lines; 16 definitions/instances, 1 results; Simon Hudon)

## 211. Nonempty finite linear orders

### 211.1 Nonempty finite linear orders

*Source:* `Mathlib.Order.Category.NonemptyFinLinOrd` (238 lines; 17 definitions/instances, 11 results; Johan Commelin)

# Part XXIII. Nonempty finite chains in a partially ordered type

## 212. Nonempty finite chains in a partially ordered type

### 212.1 Nonempty finite chains in a partially ordered type

*Source:* `Mathlib.Order.NonemptyFiniteChains` (96 lines; 5 definitions/instances, 3 results; Joël Riou)

# Part XXIV. Interval

## 213. Order intervals

### 213.1 Order intervals

*Source:* `Mathlib.Order.Interval.Basic` (699 lines; 44 definitions/instances, 66 results; Yaël Dillies)

## 214. The lexicographic order on intervals

### 214.1 The lexicographic order on intervals

*Source:* `Mathlib.Order.Interval.Lex` (77 lines; 7 definitions/instances, 4 results; Eric Wieser)

## 215. Intervals as multisets

### 215.1 Intervals as multisets

*Source:* `Mathlib.Order.Interval.Multiset` (304 lines; 8 definitions/instances, 55 results; Yaël Dillies)

## 216. Finset

### 216.1 Locally finite orders

*Source:* `Mathlib.Order.Interval.Finset.Defs` (1133 lines; 43 definitions/instances, 82 results; Yaël Dillies)

- 216.1.1 Examples
- 216.1.2 Instances
- 216.1.3 Intervals as finsets
- 216.1.4 Finiteness of `Set` intervals
- 216.1.5 Instances
- 216.1.6 `OrderDual`
- 216.1.7 `Prod`

### 216.2 Intervals as finsets

*Source:* `Mathlib.Order.Interval.Finset.Basic` (1055 lines; 5 definitions/instances, 177 results; Kim Morrison, Yaël Dillies)

- 216.2.1 `⩿`, `⋖` and monotonicity

### 216.3 Linear locally finite orders are densely ordered iff they are trivial

*Source:* `Mathlib.Order.Interval.Finset.DenselyOrdered` (65 lines; 0 definitions/instances, 3 results; Yakov Pechersky)

### 216.4 Finite intervals of naturals

*Source:* `Mathlib.Order.Interval.Finset.Nat` (305 lines; 2 definitions/instances, 43 results; Yaël Dillies)

### 216.5 Finset intervals in a successor-predecessor order

*Source:* `Mathlib.Order.Interval.Finset.SuccPred` (256 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 216.5.1 Notes
- 216.5.2 Two-sided intervals
- 216.5.3 One-sided interval towards `⊥`
- 216.5.4 One-sided interval towards `⊤`

### 216.6 Finite intervals in `Fin n`

*Source:* `Mathlib.Order.Interval.Finset.Fin` (970 lines; 3 definitions/instances, 180 results; Yaël Dillies, Yury Kudryashov)

- 216.6.1 Locally finite order etc. instances
- 216.6.2 Images under `Fin.val`
- 216.6.3 `Finset.map` along `Fin.valEmbedding`
- 216.6.4 Image under `Fin.castLE`
- 216.6.5 `Finset.map` along `Fin.castLEEmb`
- 216.6.6 Images under `Fin.castAdd`
- 216.6.7 `Finset.map` along `Fin.castAddEmb`
- 216.6.8 Images under `Fin.cast`
- 216.6.9 `Finset.map` along `finCongr`
- 216.6.10 Images under `Fin.castSucc`
- 216.6.11 `Finset.map` along `Fin.castSuccEmb`
- 216.6.12 Images under `Fin.natAdd`
- 216.6.13 `Finset.map` along `Fin.natAddEmb`
- 216.6.14 Images under `Fin.addNat`
- 216.6.15 `Finset.map` along `Fin.addNatEmb`
- 216.6.16 Images under `Fin.succ`
- 216.6.17 `Finset.map` along `Fin.succEmb`
- 216.6.18 Images under `Fin.rev`
- 216.6.19 `Finset.map` along `revPerm`
- 216.6.20 Cardinalities of the intervals
- 216.6.21 Perturbations of endpoints by one

### 216.7 Membership in intervals via `Int.floor` / `Nat.floor` / `Int.ceil` / `Nat.ceil`

*Source:* `Mathlib.Order.Interval.Finset.Floor` (86 lines; 0 definitions/instances, 17 results; Terence Tao)

### 216.8 Decomposing a locally finite ordered ring into boxes

*Source:* `Mathlib.Order.Interval.Finset.Box` (114 lines; 1 definitions/instances, 12 results; Yaël Dillies)

- 216.8.1 General locally finite ordered ring
- 216.8.2 Product of locally finite ordered rings
- 216.8.3 `ℤ × ℤ`

### 216.9 Gaps of disjoint closed intervals

*Source:* `Mathlib.Order.Interval.Finset.Gaps` (197 lines; 1 definitions/instances, 12 results; Yizheng Zhu)

## 217. Set

### 217.1 Intervals

*Source:* `Mathlib.Order.Interval.Set.Defs` (99 lines; 7 definitions/instances, 12 results; Johannes Hölzl)

### 217.2 Intervals

*Source:* `Mathlib.Order.Interval.Set.Basic` (780 lines; 15 definitions/instances, 147 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 217.2.1 Closed intervals in `α × β`
- 217.2.2 Lemmas about intervals in dense orders
- 217.2.3 Intervals in `Prop`

### 217.3 Interval properties in linear orders

*Source:* `Mathlib.Order.Interval.Set.LinearOrder` (572 lines; 0 definitions/instances, 122 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 217.3.1 Two infinite intervals
- 217.3.2 A finite and an infinite interval
- 217.3.3 An infinite and a finite interval
- 217.3.4 Two finite intervals, `I?o` and `Ic?`
- 217.3.5 Two finite intervals, `I?c` and `Io?`
- 217.3.6 Two finite intervals with a common point
- 217.3.7 Intersection, difference, complement

### 217.4 Intervals in `WithTop α` and `WithBot α`

*Source:* `Mathlib.Order.Interval.Set.WithBotTop` (148 lines; 0 definitions/instances, 29 results; Yury Kudryashov)

### 217.5 Monotone surjective functions are surjective on intervals

*Source:* `Mathlib.Order.Interval.Set.SurjOn` (85 lines; 0 definitions/instances, 8 results; Heather Macbeth)

### 217.6 Monotone functions on intervals

*Source:* `Mathlib.Order.Interval.Set.Image` (412 lines; 0 definitions/instances, 79 results; Kim Morrison, Yaël Dillies)

### 217.7 Lemmas about images of intervals under order isomorphisms.

*Source:* `Mathlib.Order.Interval.Set.OrderIso` (81 lines; 1 definitions/instances, 10 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

### 217.8 Extra lemmas about intervals

*Source:* `Mathlib.Order.Interval.Set.Disjoint` (285 lines; 0 definitions/instances, 47 results; Floris van Doorn, Yury Kudryashov)

### 217.9 Intervals without endpoints ordering

*Source:* `Mathlib.Order.Interval.Set.UnorderedInterval` (393 lines; 3 definitions/instances, 88 results; Zhouhang Zhou)

### 217.10 Preimages of intervals under order embeddings

*Source:* `Mathlib.Order.Interval.Set.OrderEmbedding` (55 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 217.11 (Pre)images of set intervals under `Fin` operations

*Source:* `Mathlib.Order.Interval.Set.Fin` (843 lines; 0 definitions/instances, 180 results; Yury Kudryashov)

- 217.11.1 (Pre)images under `Fin.val`
- 217.11.2 Preimages under `Fin.castLE`
- 217.11.3 (Pre)images under `Fin.castAdd`
- 217.11.4 (Pre)images under `Fin.cast`
- 217.11.5 `Fin.castSucc`
- 217.11.6 `Fin.natAdd`
- 217.11.7 `Fin.addNat`
- 217.11.8 `Fin.succ`
- 217.11.9 `Fin.rev`

### 217.12 Order-connected sets

*Source:* `Mathlib.Order.Interval.Set.OrdConnected` (354 lines; 9 definitions/instances, 46 results; Yury Kudryashov)

### 217.13 Projection of a line onto a closed interval

*Source:* `Mathlib.Order.Interval.Set.ProjIcc` (291 lines; 6 definitions/instances, 66 results; Yury Kudryashov, Patrick Massot)

### 217.14 Intervals as initial segments

*Source:* `Mathlib.Order.Interval.Set.InitialSeg` (78 lines; 5 definitions/instances, 2 results; Joël Riou)

### 217.15 Intervals in `pi`-space

*Source:* `Mathlib.Order.Interval.Set.Pi` (320 lines; 0 definitions/instances, 44 results; Yury Kudryashov)

### 217.16 Order connected components of a set

*Source:* `Mathlib.Order.Interval.Set.OrdConnectedComponent` (216 lines; 6 definitions/instances, 25 results; Yury Kudryashov)

### 217.17 Set intervals in a successor-predecessor order

*Source:* `Mathlib.Order.Interval.Set.SuccPred` (177 lines; 0 definitions/instances, 22 results; Yaël Dillies)

- 217.17.1 Notes
- 217.17.2 Two-sided intervals
- 217.17.3 One-sided intervals

### 217.18 Successors in intervals

*Source:* `Mathlib.Order.Interval.Set.SuccOrder` (60 lines; 0 definitions/instances, 4 results; Joël Riou)

### 217.19 Limit elements in Set.Ici

*Source:* `Mathlib.Order.Interval.Set.Limit` (47 lines; 0 definitions/instances, 1 results; Joël Riou)

### 217.20 Monotonicity on intervals

*Source:* `Mathlib.Order.Interval.Set.Monotone` (222 lines; 0 definitions/instances, 43 results; Yury Kudryashov)

### 217.21 Extra lemmas about unions of intervals

*Source:* `Mathlib.Order.Interval.Set.Union` (47 lines; 0 definitions/instances, 2 results; Oliver Butterley)

### 217.22 Infinitude of intervals

*Source:* `Mathlib.Order.Interval.Set.Infinite` (95 lines; 6 definitions/instances, 12 results; Reid Barton)

### 217.23 Order isomorphism between a linear ordered field and `(-1, 1)`

*Source:* `Mathlib.Order.Interval.Set.IsoIoo` (47 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 217.24 Order-connected subsets of linear orders

*Source:* `Mathlib.Order.Interval.Set.OrdConnectedLinear` (89 lines; 0 definitions/instances, 5 results; Kevin Buzzard, Bhavik Mehta, Oliver Nash)

### 217.25 Cardinalities of intervals

*Source:* `Mathlib.Order.Interval.Set.Card` (118 lines; 0 definitions/instances, 18 results; Snir Broshi)

### 217.26 Finite intervals of naturals

*Source:* `Mathlib.Order.Interval.Set.Nat` (47 lines; 0 definitions/instances, 7 results; Yael Dillies)

### 217.27 Final functors between intervals

*Source:* `Mathlib.Order.Interval.Set.Final` (26 lines; 1 definitions/instances, 0 results; Joël Riou)

# Part XXV. Filter

## 218. Definitions about filters, and 18 further short topics

### 218.1 Definitions about filters

*Source:* `Mathlib.Order.Filter.Defs` (563 lines; 42 definitions/instances, 24 results; Johannes Hölzl, Jeremy Avigad) · *cites* [bourbaki1966]

### 218.2 Theory of filters on sets

*Source:* `Mathlib.Order.Filter.Basic` (1417 lines; 21 definitions/instances, 276 results; Johannes Hölzl, Jeremy Avigad) · *cites* [bourbaki1966]

- 218.2.1 Lattice equations
- 218.2.2 Eventually
- 218.2.3 Frequently
- 218.2.4 Relation “eventually equal”

### 218.3 Theorems about map and comap on filters.

*Source:* `Mathlib.Order.Filter.Map` (1023 lines; 9 definitions/instances, 192 results; Johannes Hölzl, Jeremy Avigad)

- 218.3.1 Push-forwards, pull-backs, and the monad structure
- 218.3.2 `Filter` as a `Monad`

### 218.4 Kernel of a filter

*Source:* `Mathlib.Order.Filter.Ker` (88 lines; 1 definitions/instances, 19 results; Yaël Dillies)

### 218.5 Convergence in terms of filters

*Source:* `Mathlib.Order.Filter.Tendsto` (315 lines; 0 definitions/instances, 64 results; Johannes Hölzl, Jeremy Avigad)

### 218.6 Product and coproduct filters

*Source:* `Mathlib.Order.Filter.Prod` (562 lines; 1 definitions/instances, 100 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov, Kevin H. Wilson, Heather Macbeth)

- 218.6.1 Coproducts of filters

### 218.7 Curried Filters

*Source:* `Mathlib.Order.Filter.Curry` (90 lines; 1 definitions/instances, 8 results; Kevin H. Wilson)

### 218.8 `Tendsto` for relations and partial functions

*Source:* `Mathlib.Order.Filter.Partial` (263 lines; 9 definitions/instances, 25 results; Jeremy Avigad)

- 218.8.1 Considering functions and partial functions as relations
- 218.8.2 Notes
- 218.8.3 Relations
- 218.8.4 Partial functions

### 218.9 Minimum and maximum w.r.t. a filter and on a set

*Source:* `Mathlib.Order.Filter.Extr` (815 lines; 6 definitions/instances, 127 results; Yury Kudryashov)

- 218.9.1 Change of the filter (set) argument
- 218.9.2 Composition
- 218.9.3 Algebraic operations
- 218.9.4 Miscellaneous definitions
- 218.9.5 Missing features (TODO)
- 218.9.6 Conversion to `IsExtr*`
- 218.9.7 Constant function
- 218.9.8 Order dual
- 218.9.9 Operations on the filter/set
- 218.9.10 Composition with (anti)monotone functions
- 218.9.11 Composition with `Tendsto`
- 218.9.12 Pointwise addition
- 218.9.13 Pointwise negation and subtraction
- 218.9.14 Pointwise `sup`/`inf`
- 218.9.15 Pointwise `min`/`max`
- 218.9.16 Extrema from monotonicity and antitonicity
- 218.9.17 Relation with `eventually` comparisons of two functions
- 218.9.18 `isMaxOn`/`isMinOn` imply `ciSup`/`ciInf`
- 218.9.19 Value of `Finset.sup` / `Finset.inf`

### 218.10 Filters with countable intersection property

*Source:* `Mathlib.Order.Filter.CountableInter` (308 lines; 15 definitions/instances, 19 results; Yury Kudryashov)

### 218.11 Filters with countable intersections and countable separating families

*Source:* `Mathlib.Order.Filter.CountableSeparatingOn` (264 lines; 1 definitions/instances, 18 results; Yury Kudryashov)

- 218.11.1 Filters supported on a (sub)singleton
- 218.11.2 Eventually constant functions
- 218.11.3 Eventually equal functions

### 218.12 Germ of a function at a filter

*Source:* `Mathlib.Order.Filter.Germ.Basic` (764 lines; 89 definitions/instances, 59 results; Yury Kudryashov, Abhimanyu Pallavi Sudhir)

### 218.13 Ordered monoid instances on the space of germs of a function at a filter

*Source:* `Mathlib.Order.Filter.Germ.OrderedMonoid` (52 lines; 3 definitions/instances, 0 results; Yury Kudryashov, Abhimanyu Pallavi Sudhir)

### 218.14 Lemmas about filters and ordered rings.

*Source:* `Mathlib.Order.Filter.Ring` (64 lines; 1 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad)

### 218.15 Results relating filters to finiteness

*Source:* `Mathlib.Order.Filter.Finite` (396 lines; 0 definitions/instances, 44 results; Johannes Hölzl, Jeremy Avigad)

- 218.15.1 Lattice equations
- 218.15.2 Eventually and Frequently
- 218.15.3 Relation “eventually equal”

### 218.16 Basic results on filter bases

*Source:* `Mathlib.Order.Filter.Bases.Basic` (788 lines; 13 definitions/instances, 121 results; Yury Kudryashov, Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 218.17 Finiteness results on filter bases

*Source:* `Mathlib.Order.Filter.Bases.Finite` (139 lines; 1 definitions/instances, 12 results; Yury Kudryashov, Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 218.18 N-ary maps of filter

*Source:* `Mathlib.Order.Filter.NAry` (284 lines; 2 definitions/instances, 50 results; Yaël Dillies)

- 218.18.1 Notes
- 218.18.2 Algebraic replacement rules

### 218.19 Lift filters along filter and set functions

*Source:* `Mathlib.Order.Filter.Lift` (391 lines; 0 definitions/instances, 70 results; Johannes Hölzl)

### 218.20 (Co)product of a family of filters

*Source:* `Mathlib.Order.Filter.Pi` (332 lines; 3 definitions/instances, 46 results; Yury Kudryashov, Alex Kontorovich)

- 218.20.1 `n`-ary coproducts of filters

### 218.21 Countably generated filters

*Source:* `Mathlib.Order.Filter.CountablyGenerated` (239 lines; 13 definitions/instances, 20 results; Gabriel Ebner, Yury Kudryashov, Patrick Massot)

## 219. At Top Bot

### 219.1 Definition of `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Defs` (132 lines; 1 definitions/instances, 13 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.2 Disjointness of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Disjoint` (54 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.3 Map and comap of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Map` (53 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.4 Limits of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Tendsto` (179 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 219.4.1 Sequences

### 219.5 `Filter.atTop` and `Filter.atBot` in (conditionally) complete lattices

*Source:* `Mathlib.Order.Filter.AtTopBot.CompleteLattice` (163 lines; 0 definitions/instances, 11 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.6 Basic results on `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Basic` (411 lines; 1 definitions/instances, 56 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 219.6.1 Sequences

### 219.7 Convergence to ±infinity in ordered commutative monoids

*Source:* `Mathlib.Order.Filter.AtTopBot.Monoid` (179 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

### 219.8 Convergence to ±infinity in ordered commutative groups

*Source:* `Mathlib.Order.Filter.AtTopBot.Group` (162 lines; 0 definitions/instances, 25 results; Yury Kudryashov)

### 219.9 Convergence to ±infinity in ordered rings

*Source:* `Mathlib.Order.Filter.AtTopBot.Ring` (114 lines; 0 definitions/instances, 14 results; Yury Kudryashov)

### 219.10 Convergence to ±infinity in linear ordered (semi)fields

*Source:* `Mathlib.Order.Filter.AtTopBot.Field` (320 lines; 0 definitions/instances, 47 results; Yury Kudryashov)

- 219.10.1 Multiplication by constant: iff lemmas

### 219.11 `Filter.atTop` and `Filter.atBot` filters on products

*Source:* `Mathlib.Order.Filter.AtTopBot.Prod` (88 lines; 0 definitions/instances, 9 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.12 Numbers are frequently ModEq to fixed numbers

*Source:* `Mathlib.Order.Filter.AtTopBot.ModEq` (54 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 219.13 Two lemmas about limit of `Π b ∈ s, f b` along

*Source:* `Mathlib.Order.Filter.AtTopBot.BigOperators` (77 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 219.14 Finiteness and `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Finite` (149 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 219.14.1 Sequences

### 219.15 `Filter.atTop` and `Filter.atBot` filters and finite sets.

*Source:* `Mathlib.Order.Filter.AtTopBot.Finset` (146 lines; 0 definitions/instances, 17 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.16 Convergence to infinity and countably generated filters

*Source:* `Mathlib.Order.Filter.AtTopBot.CountablyGenerated` (153 lines; 3 definitions/instances, 13 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 219.17 `a * c ^ n < (n - d)!` holds true for sufficiently large `n`.

*Source:* `Mathlib.Order.Filter.AtTopBot.Floor` (39 lines; 0 definitions/instances, 1 results; Yuyang Zhao)

### 219.18 `Filter.atTop` filter and archimedean (semi)rings/fields

*Source:* `Mathlib.Order.Filter.AtTopBot.Archimedean` (280 lines; 2 definitions/instances, 35 results; Johannes Hölzl, Yury Kudryashov)

### 219.19 Limits of intervals along filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Interval` (100 lines; 0 definitions/instances, 12 results; Chris Birkbeck, David Loeffler)

## 220. The filter of small sets, and 15 further short topics

### 220.1 The filter of small sets

*Source:* `Mathlib.Order.Filter.SmallSets` (210 lines; 2 definitions/instances, 31 results; Patrick Massot, Floris van Doorn, Yury Kudryashov)

### 220.2 Indicator function and filters

*Source:* `Mathlib.Order.Filter.IndicatorFunction` (148 lines; 0 definitions/instances, 15 results; Zhouhang Zhou, Yury Kudryashov)

### 220.3 Convergence of intervals

*Source:* `Mathlib.Order.Filter.Interval` (272 lines; 31 definitions/instances, 9 results; Yury Kudryashov)

- 220.3.1 Motivation

### 220.4 The cofinite filter

*Source:* `Mathlib.Order.Filter.Cofinite` (338 lines; 2 definitions/instances, 50 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 220.5 Lemmas about `Is(Co)Bounded(Under)`

*Source:* `Mathlib.Order.Filter.IsBounded` (542 lines; 0 definitions/instances, 68 results; Sébastien Gouëzel, Johannes Hölzl, Rémy Degenne)

### 220.6 Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Defs` (401 lines; 19 definitions/instances, 58 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 220.7 Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Basic` (131 lines; 1 definitions/instances, 17 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 220.8 Cardinality of Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Cardinality` (134 lines; 3 definitions/instances, 5 results; Aaron Liu)

### 220.9 Pointwise operations on filters

*Source:* `Mathlib.Order.Filter.Pointwise` (1196 lines; 40 definitions/instances, 158 results; Zhouhang Zhou, Yaël Dillies)

- 220.9.1 `0`/`1` as filters
- 220.9.2 Filter negation/inversion
- 220.9.3 Filter addition/multiplication
- 220.9.4 Filter subtraction/division
- 220.9.5 Scalar addition/multiplication of filters
- 220.9.6 Scalar division of filters
- 220.9.7 Translation/scaling of filters

### 220.10 Ultraproducts

*Source:* `Mathlib.Order.Filter.FilterProduct` (138 lines; 8 definitions/instances, 11 results; Abhimanyu Pallavi Sudhir, Yury Kudryashov)

### 220.11 Subsingleton filters

*Source:* `Mathlib.Order.Filter.Subsingleton` (89 lines; 1 definitions/instances, 12 results; Yury Kudryashov)

### 220.12 Functions that are eventually constant along a filter

*Source:* `Mathlib.Order.Filter.EventuallyConst` (252 lines; 2 definitions/instances, 41 results; Yury Kudryashov, Floris van Doorn)

### 220.13 Filters with a cardinal intersection property

*Source:* `Mathlib.Order.Filter.CardinalInter` (366 lines; 17 definitions/instances, 24 results; Josha Dekker)

### 220.14 The cocardinal filter

*Source:* `Mathlib.Order.Filter.Cocardinal` (105 lines; 3 definitions/instances, 13 results; Josha Dekker)

### 220.15 Limsup and liminf of reals

*Source:* `Mathlib.Order.Filter.ENNReal` (308 lines; 0 definitions/instances, 34 results; Rémy Degenne)

### 220.16 Properties of `Traversable.traverse` on `List`s and `Filter`s

*Source:* `Mathlib.Order.Filter.ListTraverse` (60 lines; 0 definitions/instances, 3 results; Johannes Hölzl)

### 220.17 Functions tending to the cofinite filter

*Source:* `Mathlib.Order.Filter.TendstoCofinite` (145 lines; 10 definitions/instances, 7 results; Riccardo Brasca, Bingyu Xia)

### 220.18 Zero and Bounded at filter

*Source:* `Mathlib.Order.Filter.ZeroAndBoundedAtFilter` (152 lines; 6 definitions/instances, 15 results; Chris Birkbeck, David Loeffler)

# Part XXVI. Northcott Functions

## 221. Northcott Functions

### 221.1 Northcott Functions

*Source:* `Mathlib.Order.Northcott` (73 lines; 1 definitions/instances, 4 results; Thomas Browning) · *cites* [northcott1949]


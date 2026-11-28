# Order — narrative outline

> Linearised from the import graph of `Mathlib/Order` at revision `c3e54ab` by `lean-library-ingest`. 335 modules, 15011 declarations (2347 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Notation classes for lattice operations

### 1.1 Notation classes for lattice operations

*Source:* `Mathlib.Order.Notation` (208 lines; 6 definitions/instances, 0 results; Johannes Hölzl, Yury Kudryashov, Yaël Dillies)

- 1.1.1 `Sup` and `Inf`

## 2. Order-related type synonyms

### 2.1 Order-related type synonyms

*Source:* `Mathlib.Order.TypeTags` (78 lines; 8 definitions/instances, 2 results; Mario Carneiro, Simon Hudon, Yury Kudryashov)

## 3. Defs

### 3.1 Orders

*Source:* `Mathlib.Order.Defs.PartialOrder` (233 lines; 17 definitions/instances, 29 results; Leonardo de Moura)

- 3.1.1 Definition of `Preorder` and lemmas about types with a `Preorder`
- 3.1.2 Definition of `PartialOrder` and lemmas about types with a partial order

### 3.2 Order definitions for propositions

*Source:* `Mathlib.Order.Defs.Prop` (36 lines; 2 definitions/instances, 2 results; Johannes Hölzl, Yury Kudryashov)

### 3.3 Orders

*Source:* `Mathlib.Order.Defs.Unbundled` (420 lines; 37 definitions/instances, 57 results; Leonardo de Moura)

- 3.3.1 Unbundled classes
- 3.3.2 Minimal and maximal
- 3.3.3 Upper and lower sets

### 3.4 Orders

*Source:* `Mathlib.Order.Defs.LinearOrder` (283 lines; 7 definitions/instances, 45 results; Leonardo de Moura)

- 3.4.1 Definition of `LinearOrder` and lemmas about types with a linear order

### 3.5 (Semi-)lattices

*Source:* `Mathlib.Order.Defs.Lattice` (354 lines; 9 definitions/instances, 44 results; Johannes Hölzl)

- 3.5.1 Semilattices
- 3.5.2 Lattices
- 3.5.3 Distributive lattices

## 4. Converting Std order typeclasses into Mathlib ones

### 4.1 Converting Std order typeclasses into Mathlib ones

*Source:* `Mathlib.Order.Std` (290 lines; 8 definitions/instances, 1 results; Sabrina Jewson)

## 5. Basic definitions about `≤` and `<`

### 5.1 Basic definitions about `≤` and `<`

*Source:* `Mathlib.Order.Basic` (1103 lines; 38 definitions/instances, 131 results; Jeremy Avigad, Mario Carneiro)

- 5.1.1 Transferring orders
- 5.1.2 Extra class
- 5.1.3 Notes
- 5.1.4 Bare relations
- 5.1.5 Preorders
- 5.1.6 Partial order
- 5.1.7 Implications
- 5.1.8 Extensionality lemmas
- 5.1.9 `Compl`
- 5.1.10 Order instances on the function space
- 5.1.11 Pullbacks of order instances
- 5.1.12 Lifts of order instances
- 5.1.13 Subtype of an order
- 5.1.14 Pointwise order on `α × β`
- 5.1.15 Additional order classes

## 6. Type synonyms

### 6.1 Type synonyms

*Source:* `Mathlib.Order.Lex` (159 lines; 24 definitions/instances, 16 results; Johan Commelin, Damiano Testa, Yaël Dillies)

- 6.1.1 See also
- 6.1.2 Lexicographic order
- 6.1.3 Colexicographic order

## 7. Ordered structures on `ULift.{v} α`

### 7.1 Ordered structures on `ULift.{v} α`

*Source:* `Mathlib.Order.ULift` (92 lines; 15 definitions/instances, 14 results; Eric Wieser)

## 8. Order dual

### 8.1 Order dual

*Source:* `Mathlib.Order.OrderDual` (241 lines; 29 definitions/instances, 30 results; Jeremy Avigad, Mario Carneiro)

- 8.1.1 `DenselyOrdered` for `OrderDual`
- 8.1.2 Pushing order definitions through `Equiv`

## 9. Comparison

### 9.1 Comparison

*Source:* `Mathlib.Order.Compare` (210 lines; 2 definitions/instances, 34 results; Mario Carneiro)

## 10. Minimal/maximal and bottom/top elements

### 10.1 Minimal/maximal and bottom/top elements

*Source:* `Mathlib.Order.Max` (313 lines; 14 definitions/instances, 35 results; Jeremy Avigad, Yury Kudryashov, Yaël Dillies)

- 10.1.1 Predicates
- 10.1.2 Typeclasses

## 11. Maximal elements of subsets

### 11.1 Maximal elements of subsets

*Source:* `Mathlib.Order.SetIsMax` (38 lines; 0 definitions/instances, 2 results; Joël Riou)

## 12. Unbundled relation classes

### 12.1 Unbundled relation classes

*Source:* `Mathlib.Order.RelClasses` (640 lines; 62 definitions/instances, 37 results; Jeremy Avigad, Mario Carneiro, Yury Kudryashov)

- 12.1.1 Order connection
- 12.1.2 Inverse Image
- 12.1.3 Well-order
- 12.1.4 Strict-non strict relations
- 12.1.5 Conversion of bundled order typeclasses to unbundled relation typeclasses

## 13. `Set.range` on `WithBot` and `WithTop`

### 13.1 `Set.range` on `WithBot` and `WithTop`

*Source:* `Mathlib.Order.Set` (29 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 14. Directed indexed families and sets

### 14.1 Directed indexed families and sets

*Source:* `Mathlib.Order.Directed` (417 lines; 8 definitions/instances, 55 results; Johannes Hölzl, Yaël Dillies) · *cites* [GierzEtAl1980]

## 15. The Galois Connection Induced by a Relation

### 15.1 The Galois Connection Induced by a Relation

*Source:* `Mathlib.Order.Rel.GaloisConnection` (105 lines; 5 definitions/instances, 5 results; Anthony Bordg)

- 15.1.1 Pairs of adjoint maps defined by relations
- 15.1.2 Induced equivalences between fixed points

## 16. Rel Iso

### 16.1 Relation homomorphisms, embeddings, isomorphisms

*Source:* `Mathlib.Order.RelIso.Basic` (1026 lines; 79 definitions/instances, 119 results; Mario Carneiro)

### 16.2 Interactions between relation homomorphisms and sets

*Source:* `Mathlib.Order.RelIso.Set` (159 lines; 15 definitions/instances, 13 results; Mario Carneiro)

## 17. Closure operators between preorders

### 17.1 Closure operators between preorders

*Source:* `Mathlib.Order.Closure` (565 lines; 23 definitions/instances, 61 results; Bhavik Mehta, Yaël Dillies)

- 17.1.1 Closure operator
- 17.1.2 Lower adjoint
- 17.1.3 Translations between `GaloisConnection`, `LowerAdjoint`, `ClosureOperator`

## 18. Formal concept analysis

### 18.1 Formal concept analysis

*Source:* `Mathlib.Order.Concept` (607 lines; 27 definitions/instances, 90 results; Yaël Dillies, Wrenna Robson, Violeta Hernández Palacios) · *cites* [birkhoff1940]

- 18.1.1 Lower and upper polars
- 18.1.2 Intent and extent
- 18.1.3 Concepts

## 19. Irreducible and prime elements in an order

### 19.1 Irreducible and prime elements in an order

*Source:* `Mathlib.Order.Irreducible` (207 lines; 2 definitions/instances, 22 results; Yaël Dillies)

- 19.1.1 Irreducible and prime elements

## 20. Game addition relation

### 20.1 Game addition relation

*Source:* `Mathlib.Order.GameAdd` (212 lines; 4 definitions/instances, 19 results; Junyan Xu)

- 20.1.1 Main definitions and results
- 20.1.2 `Prod.GameAdd`
- 20.1.3 `Sym2.GameAdd`

## 21. Sorting the elements of `Sym2`

### 21.1 Sorting the elements of `Sym2`

*Source:* `Mathlib.Order.Sym2` (61 lines; 3 definitions/instances, 4 results; Eric Wieser)

## 22. Maximal length of chains

### 22.1 Maximal length of chains

*Source:* `Mathlib.Order.Height` (178 lines; 1 definitions/instances, 22 results; Andrew Yang, Vlad Tsyrklevich)

## 23. Notation classes for set supremum and infimum

### 23.1 Notation classes for set supremum and infimum

*Source:* `Mathlib.Order.SetNotation` (249 lines; 8 definitions/instances, 8 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov)

## 24. The natural numbers form a linear order

### 24.1 The natural numbers form a linear order

*Source:* `Mathlib.Order.Nat` (50 lines; 2 definitions/instances, 3 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 24.1.1 Miscellaneous lemmas

## 25. Inequalities on iterates

### 25.1 Inequalities on iterates

*Source:* `Mathlib.Order.Iterate` (239 lines; 0 definitions/instances, 22 results; Yury Kudryashov)

- 25.1.1 Comparison of two sequences
- 25.1.2 Iterates of two functions
- 25.1.3 Comparison of iterations and the identity function
- 25.1.4 Iterates of commuting functions

## 26. `max` and `min`

### 26.1 `max` and `min`

*Source:* `Mathlib.Order.MinMax` (159 lines; 4 definitions/instances, 27 results; Mario Carneiro)

## 27. Bounded Order

### 27.1 ⊤ and ⊥, bounded lattices and variants

*Source:* `Mathlib.Order.BoundedOrder.Basic` (492 lines; 25 definitions/instances, 55 results; Johannes Hölzl)

- 27.1.1 Top, bottom element
- 27.1.2 Bounded order
- 27.1.3 Function lattices
- 27.1.4 Subtype, order dual, product lattices

### 27.2 Monotone functions on bounded orders

*Source:* `Mathlib.Order.BoundedOrder.Monotone` (111 lines; 0 definitions/instances, 17 results; Johannes Hölzl)

- 27.2.1 Top, bottom element

### 27.3 Bounded lattices

*Source:* `Mathlib.Order.BoundedOrder.Lattice` (94 lines; 0 definitions/instances, 13 results; Johannes Hölzl)

- 27.3.1 Common lattices
- 27.3.2 Top, bottom element
- 27.3.3 Induction on `WellFoundedGT` and `WellFoundedLT`

## 28. Disjointness and complements

### 28.1 Disjointness and complements

*Source:* `Mathlib.Order.Disjoint` (593 lines; 13 definitions/instances, 91 results; Johannes Hölzl)

## 29. The order on `Prop`

### 29.1 The order on `Prop`

*Source:* `Mathlib.Order.PropInstances` (131 lines; 10 definitions/instances, 12 results; Johannes Hölzl)

## 30. Lexicographic order on a sigma type

### 30.1 Lexicographic order on a sigma type

*Source:* `Mathlib.Order.PSigma` (197 lines; 15 definitions/instances, 0 results; Kim Morrison, Minchao Wu)

- 30.1.1 See also

## 31. Sigma

### 31.1 Lexicographic order on a sigma type

*Source:* `Mathlib.Order.Sigma.Lex` (180 lines; 10 definitions/instances, 9 results; Yaël Dillies)

- 31.1.1 See also
- 31.1.2 `PSigma`

### 31.2 Orders on a sigma type

*Source:* `Mathlib.Order.Sigma` (262 lines; 22 definitions/instances, 6 results; Yaël Dillies)

- 31.2.1 See also
- 31.2.2 Disjoint sum of orders on `Sigma`
- 31.2.3 Lexicographical order on `Sigma`

## 32. `WithBot`, `WithTop`

### 32.1 `WithBot`, `WithTop`

*Source:* `Mathlib.Order.WithBot` (981 lines; 48 definitions/instances, 141 results; Johannes Hölzl)

- 32.1.1 `(WithBot α)ᵒᵈ ≃ WithTop αᵒᵈ`, `(WithTop α)ᵒᵈ ≃ WithBot αᵒᵈ`

## 33. Adding both `⊥` and `⊤` to a type

### 33.1 Adding both `⊥` and `⊤` to a type

*Source:* `Mathlib.Order.WithBotTop` (86 lines; 5 definitions/instances, 11 results; Joël Riou, Kevin Buzzard)

## 34. Boolean Algebra

### 34.1 (Generalized) Boolean algebras

*Source:* `Mathlib.Order.BooleanAlgebra.Defs` (171 lines; 7 definitions/instances, 3 results; Johannes Hölzl, Bryan Gin-ge Chen) · *cites* [Stone1935], [Gratzer2011]

- 34.1.1 Generalized Boolean algebras
- 34.1.2 Boolean algebras

### 34.2 Basic properties of Boolean algebras

*Source:* `Mathlib.Order.BooleanAlgebra.Basic` (670 lines; 15 definitions/instances, 101 results; Johannes Hölzl, Bryan Gin-ge Chen) · *cites* [Stone1935], [Gratzer2011]

- 34.2.1 Generalized Boolean algebras
- 34.2.2 Boolean algebras

### 34.3 Boolean algebra of sets

*Source:* `Mathlib.Order.BooleanAlgebra.Set` (708 lines; 3 definitions/instances, 155 results; Jeremy Avigad, Leonardo de Moura)

- 34.3.1 Lemmas about complement
- 34.3.2 Lemmas about set difference
- 34.3.3 If-then-else for sets

## 35. Symmetric difference and bi-implication

### 35.1 Symmetric difference and bi-implication

*Source:* `Mathlib.Order.SymmDiff` (618 lines; 4 definitions/instances, 122 results; Adam Topaz, Bryan Gin-ge Chen, Yaël Dillies)

- 35.1.1 Examples
- 35.1.2 Prod
- 35.1.3 Pi

## 36. Turning a preorder into a partial order

### 36.1 Turning a preorder into a partial order

*Source:* `Mathlib.Order.Antisymmetrization` (503 lines; 25 definitions/instances, 67 results; Yaël Dillies)

## 37. Comparability and incomparability relations

### 37.1 Comparability and incomparability relations

*Source:* `Mathlib.Order.Comparable` (201 lines; 7 definitions/instances, 30 results; Violeta Hernández Palacios)

- 37.1.1 Comparability
- 37.1.2 Incomparability relation

## 38. Adding complements to a generalized Boolean algebra

### 38.1 Adding complements to a generalized Boolean algebra

*Source:* `Mathlib.Order.Booleanisation` (283 lines; 22 definitions/instances, 25 results; Yaël Dillies)

## 39. Prod

### 39.1 Lexicographic order

*Source:* `Mathlib.Order.Prod.Lex.Basic` (262 lines; 17 definitions/instances, 18 results; Kim Morrison, Minchao Wu)

- 39.1.1 See also

### 39.2 Order homomorphism for `Prod.Lex`

*Source:* `Mathlib.Order.Prod.Lex.Hom` (26 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

## 40. Sum

### 40.1 Orders on a sum type

*Source:* `Mathlib.Order.Sum.Order` (828 lines; 49 definitions/instances, 85 results; Yaël Dillies)

- 40.1.1 Unbundled relation classes
- 40.1.2 Disjoint sum of two orders
- 40.1.3 Linear sum of two orders
- 40.1.4 Order isomorphisms

### 40.2 Lexicographic sum of lattices

*Source:* `Mathlib.Order.Sum.Lattice` (119 lines; 6 definitions/instances, 4 results; Yaël Dillies)

## 41. Well-founded relations

### 41.1 Well-founded relations

*Source:* `Mathlib.Order.WellFounded` (437 lines; 9 definitions/instances, 49 results; Jeremy Avigad, Mario Carneiro)

## 42. Lexicographic order on Pi types

### 42.1 Lexicographic order on Pi types

*Source:* `Mathlib.Order.PiLex` (373 lines; 21 definitions/instances, 30 results; Chris Hughes)

- 42.1.1 See also

## 43. Minimality and Maximality

### 43.1 Minimality and Maximality

*Source:* `Mathlib.Order.Minimal` (628 lines; 3 definitions/instances, 87 results; Yaël Dillies, Peter Nelson)

## 44. Intervals in Lattices

### 44.1 Intervals in Lattices

*Source:* `Mathlib.Order.LatticeIntervals` (199 lines; 14 definitions/instances, 17 results; Aaron Anderson)

## 45. Galois Connection

### 45.1 Galois connections, insertions and coinsertions

*Source:* `Mathlib.Order.GaloisConnection.Defs` (311 lines; 8 definitions/instances, 30 results; Johannes Hölzl)

### 45.2 Galois connections, insertions and coinsertions

*Source:* `Mathlib.Order.GaloisConnection.Basic` (468 lines; 16 definitions/instances, 39 results; Johannes Hölzl)

## 46. Antichains

### 46.1 Antichains

*Source:* `Mathlib.Order.Antichain` (467 lines; 5 definitions/instances, 85 results; Yaël Dillies)

- 46.1.1 Strong antichains
- 46.1.2 Maximal antichains
- 46.1.3 Weak antichains

## 47. Conditionally Complete Partial Order

### 47.1 Conditionally complete partial orders

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Defs` (102 lines; 3 definitions/instances, 5 results; Jireh Loreaux)

### 47.2 Basic results on conditionally complete partial orders

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Basic` (163 lines; 3 definitions/instances, 18 results; Jireh Loreaux)

### 47.3 Indexed sup / inf in conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompletePartialOrder.Indexed` (261 lines; 0 definitions/instances, 30 results; Jireh Loreaux)

## 48. Frames, completely distributive lattices and complete Boolean algebras

### 48.1 Frames, completely distributive lattices and complete Boolean algebras

*Source:* `Mathlib.Order.CompleteBooleanAlgebra` (881 lines; 53 definitions/instances, 57 results; Johannes Hölzl, Yaël Dillies)

- 48.1.1 Typeclasses

## 49. Cofinal sets

### 49.1 Cofinal sets

*Source:* `Mathlib.Order.Cofinal` (220 lines; 1 definitions/instances, 32 results; Violeta Hernández Palacios)

## 50. Bounds

### 50.1 Definitions about upper/lower bounds

*Source:* `Mathlib.Order.Bounds.Defs` (93 lines; 10 definitions/instances, 0 results; Johannes Hölzl, Yury Kudryashov, Yuyang Zhao)

### 50.2 Upper / lower bounds

*Source:* `Mathlib.Order.Bounds.Basic` (1033 lines; 7 definitions/instances, 165 results; Johannes Hölzl, Yury Kudryashov)

- 50.2.1 Monotonicity
- 50.2.2 Conversions
- 50.2.3 Union and intersection
- 50.2.4 Specific sets
- 50.2.5 (In)equalities with the least upper bound and the greatest lower bound

### 50.3 Images of upper/lower bounds under monotone functions

*Source:* `Mathlib.Order.Bounds.Image` (435 lines; 0 definitions/instances, 50 results; Johannes Hölzl, Yury Kudryashov, Paul Lezeau)

### 50.4 Order isomorphisms and bounds.

*Source:* `Mathlib.Order.Bounds.OrderIso` (52 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Yury Kudryashov)

### 50.5 Unions and intersections of bounds

*Source:* `Mathlib.Order.Bounds.Lattice` (52 lines; 0 definitions/instances, 4 results; Christopher Hoskin)

## 51. Scott Continuity

### 51.1 Scott continuity

*Source:* `Mathlib.Order.ScottContinuity` (215 lines; 2 definitions/instances, 20 results; Christopher Hoskin) · *cites* [abramsky_gabbay_maibaum_1994], [GierzEtAl1980]

### 51.2 Scott continuity on product spaces

*Source:* `Mathlib.Order.ScottContinuity.Prod` (61 lines; 0 definitions/instances, 3 results; Christopher Hoskin)

### 51.3 Scott continuity on complete lattices

*Source:* `Mathlib.Order.ScottContinuity.Complete` (59 lines; 0 definitions/instances, 4 results; Christopher Hoskin)

## 52. Conditionally Complete Lattice

### 52.1 Definitions of conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Defs` (185 lines; 6 definitions/instances, 0 results; Sébastien Gouëzel)

### 52.2 Theory of conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Basic` (604 lines; 7 definitions/instances, 71 results; Sébastien Gouëzel)

- 52.2.1 Lemmas about a conditionally complete linear order with bottom element
- 52.2.2 Supremum/infimum of `Set.image2`

### 52.3 Conditionally complete lattice structure on `WithTop` and `WithBot`

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.WithTop` (398 lines; 12 definitions/instances, 36 results; Sébastien Gouëzel)

- 52.3.1 Complete lattice structure on `WithTop (WithBot α)`

### 52.4 Indexed sup / inf in conditionally complete lattices

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Indexed` (531 lines; 0 definitions/instances, 69 results; Sébastian Gouëzel)

- 52.4.1 Lemmas about a conditionally complete linear order with bottom element

### 52.5 Conditionally complete lattices and groups.

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Group` (78 lines; 0 definitions/instances, 8 results; Sébastien Gouëzel)

### 52.6 Conditionally complete lattices and finite sets.

*Source:* `Mathlib.Order.ConditionallyCompleteLattice.Finset` (291 lines; 0 definitions/instances, 35 results; Sébastien Gouëzel)

- 52.6.1 Relation between `sSup` / `sInf` and `Finset.sup'` / `Finset.inf'`

## 53. Tooling to make copies of lattice structures

### 53.1 Tooling to make copies of lattice structures

*Source:* `Mathlib.Order.Copy` (271 lines; 15 definitions/instances, 0 results; Johan Commelin, Yaël Dillies)

## 54. Order continuity

### 54.1 Order continuity

*Source:* `Mathlib.Order.OrdContinuous` (183 lines; 2 definitions/instances, 18 results; Yury Kudryashov, Johannes Hölzl)

## 55. Int

### 55.1 Least upper bound and greatest lower bound properties for integers

*Source:* `Mathlib.Order.Int.LeastGreatest` (119 lines; 2 definitions/instances, 6 results; Jeremy Avigad, Mario Carneiro)

### 55.2 `ℤ` forms a conditionally complete linear order

*Source:* `Mathlib.Order.Int.ConditionallyCompleteOrder` (94 lines; 1 definitions/instances, 8 results; Floris van Doorn)

## 56. Sets closed under join/meet

### 56.1 Sets closed under join/meet

*Source:* `Mathlib.Order.SupClosed` (486 lines; 5 definitions/instances, 75 results; Yaël Dillies, Christopher Hoskin)

- 56.1.1 Closure

## 57. Sublattices

### 57.1 Sublattices

*Source:* `Mathlib.Order.Sublattice` (415 lines; 26 definitions/instances, 92 results; Yaël Dillies)

## 58. Boolean subalgebras

### 58.1 Boolean subalgebras

*Source:* `Mathlib.Order.BooleanSubalgebra` (451 lines; 27 definitions/instances, 100 results; Yaël Dillies)

## 59. Sets closed under countable join/meet

### 59.1 Sets closed under countable join/meet

*Source:* `Mathlib.Order.CountableSupClosed` (333 lines; 3 definitions/instances, 37 results; Rémy Degenne)

- 59.1.1 Closure

## 60. Saddle points of a map

### 60.1 Saddle points of a map

*Source:* `Mathlib.Order.SaddlePoint` (126 lines; 1 definitions/instances, 6 results; Antoine Chambert-Loir, Anatole Dedecker)

## 61. Semiconjugate by `sSup`

### 61.1 Semiconjugate by `sSup`

*Source:* `Mathlib.Order.SemiconjSup` (125 lines; 1 definitions/instances, 10 results; Yury Kudryashov)

## 62. Heyting

### 62.1 Heyting algebras

*Source:* `Mathlib.Order.Heyting.Basic` (976 lines; 41 definitions/instances, 121 results; Yaël Dillies)

### 62.2 Heyting algebra morphisms

*Source:* `Mathlib.Order.Heyting.Hom` (554 lines; 38 definitions/instances, 46 results; Yaël Dillies)

- 62.2.1 Types of morphisms
- 62.2.2 Typeclasses

### 62.3 Heyting regular elements

*Source:* `Mathlib.Order.Heyting.Regular` (238 lines; 18 definitions/instances, 24 results; Yaël Dillies)

### 62.4 Co-Heyting boundary

*Source:* `Mathlib.Order.Heyting.Boundary` (153 lines; 1 definitions/instances, 19 results; Yaël Dillies)

## 63. Nucleus

### 63.1 Nucleus

*Source:* `Mathlib.Order.Nucleus` (292 lines; 24 definitions/instances, 25 results; Chriara Cimino, Christian Krause)

## 64. Sublocale

### 64.1 Sublocale

*Source:* `Mathlib.Order.Sublocale` (238 lines; 19 definitions/instances, 23 results; Chriara Cimino, Christian Krause) · *cites* [picado2012]

## 65. Zorn's lemmas

### 65.1 Zorn's lemmas

*Source:* `Mathlib.Order.Zorn` (202 lines; 1 definitions/instances, 16 results; Johannes Hölzl)

- 65.1.1 Variants
- 65.1.2 How-to
- 65.1.3 Notes
- 65.1.4 Flags

## 66. Teichmuller-Tukey

### 66.1 Teichmuller-Tukey

*Source:* `Mathlib.Order.TeichmullerTukey` (59 lines; 1 definitions/instances, 1 results; Ansar Azhdarov)

## 67. Extension

### 67.1 Extend a partial order to a linear order

*Source:* `Mathlib.Order.Extension.Linear` (100 lines; 4 definitions/instances, 2 results; Bhavik Mehta)

### 67.2 Extend a well-founded order to a well-order

*Source:* `Mathlib.Order.Extension.Well` (90 lines; 7 definitions/instances, 2 results; Yaël Dillies, Junyan Xu)

- 67.2.1 Proof idea

## 68. Monotonicity of monadic operations on `Part`

### 68.1 Monotonicity of monadic operations on `Part`

*Source:* `Mathlib.Order.Part` (74 lines; 1 definitions/instances, 6 results; Yaël Dillies)

## 69. Initial and principal segments

### 69.1 Initial and principal segments

*Source:* `Mathlib.Order.InitialSeg` (690 lines; 40 definitions/instances, 79 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 69.1.1 Initial segment embeddings
- 69.1.2 Principal segments
- 69.1.3 Properties of initial and principal segments
- 69.1.4 Initial or principal segments with `<`

## 70. Quotient

### 70.1 Quotient

*Source:* `Mathlib.Order.Quotient` (125 lines; 4 definitions/instances, 6 results; Violeta Hernández Palacios)

- 70.1.1 Order instances on quotients

## 71. The covering relation

### 71.1 The covering relation

*Source:* `Mathlib.Order.Cover` (853 lines; 4 definitions/instances, 137 results; Yaël Dillies, Violeta Hernández Palacios, Grayson Burton, Floris van Doorn, Bhavik Mehta)

## 72. Modular Lattices

### 72.1 Modular Lattices

*Source:* `Mathlib.Order.ModularLattice` (446 lines; 21 definitions/instances, 28 results; Aaron Anderson, Yaël Dillies) · *cites* [stern2009]

- 72.1.1 Typeclasses

## 73. Sets closed under directed suprema

### 73.1 Sets closed under directed suprema

*Source:* `Mathlib.Order.DirSupClosed` (347 lines; 4 definitions/instances, 69 results; Christopher Hoskin, Violeta Hernández Palacios)

## 74. Omega Complete Partial Orders

### 74.1 Omega Complete Partial Orders

*Source:* `Mathlib.Order.OmegaCompletePartialOrder` (806 lines; 39 definitions/instances, 74 results; Simon Hudon, Ira Fesefeldt) · *cites* [markowsky1976], [cadiou1972], [gunter1992]

- 74.1.1 Instances of `OmegaCompletePartialOrder`

## 75. Bourbaki-Witt Theorem

### 75.1 Bourbaki-Witt Theorem

*Source:* `Mathlib.Order.BourbakiWitt` (297 lines; 9 definitions/instances, 16 results; Finn Mortimore)

## 76. Complete Partial Orders

### 76.1 Complete Partial Orders

*Source:* `Mathlib.Order.CompletePartialOrder` (111 lines; 5 definitions/instances, 6 results; Christopher Hoskin)

## 77. Dedekind-MacNeille completion

### 77.1 Dedekind-MacNeille completion

*Source:* `Mathlib.Order.Completion` (300 lines; 13 definitions/instances, 33 results; Violeta Hernández Palacios)

## 78. Subtypes of conditionally complete linear orders

### 78.1 Subtypes of conditionally complete linear orders

*Source:* `Mathlib.Order.CompleteLatticeIntervals` (309 lines; 7 definitions/instances, 25 results; Heather Macbeth)

## 79. Supremum independence

### 79.1 Supremum independence

*Source:* `Mathlib.Order.SupIndep` (592 lines; 4 definitions/instances, 62 results; Aaron Anderson, Kevin Buzzard, Yaël Dillies, Eric Wieser)

- 79.1.1 On lattices with a bottom element, via `Finset.sup`
- 79.1.2 On complete lattices via `sSup`

## 80. Order instances on Shrink

### 80.1 Order instances on Shrink

*Source:* `Mathlib.Order.Shrink` (94 lines; 8 definitions/instances, 6 results; Joël Riou)

## 81. Transfinite iteration of a function `I → I`

### 81.1 Transfinite iteration of a function `I → I`

*Source:* `Mathlib.Order.TransfiniteIteration` (165 lines; 1 definitions/instances, 10 results; Joël Riou, Violeta Hernández Palacios)

- 81.1.1 TODO (@joelriou)

## 82. Definition of direct systems, inverse systems, and cardinalities in specific inverse systems

### 82.1 Definition of direct systems, inverse systems, and cardinalities in specific inverse systems

*Source:* `Mathlib.Order.DirectedInverseSystem` (524 lines; 27 definitions/instances, 31 results; Junyan Xu)

## 83. The radical of a lattice

### 83.1 The radical of a lattice

*Source:* `Mathlib.Order.Radical` (54 lines; 1 definitions/instances, 3 results; Colva Roney-Dougal, Inna Capdeboscq, Susanna Fishel, Kim Morrison)

## 84. Zorn lemma for (co)atoms

### 84.1 Zorn lemma for (co)atoms

*Source:* `Mathlib.Order.ZornAtoms` (48 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 85. Normal functions

### 85.1 Normal functions

*Source:* `Mathlib.Order.IsNormal` (300 lines; 1 definitions/instances, 30 results; Violeta Hernández Palacios)

## 86. Fixed point construction on complete lattices

### 86.1 Fixed point construction on complete lattices

*Source:* `Mathlib.Order.FixedPoints` (290 lines; 8 definitions/instances, 37 results; Johannes Hölzl, Kenny Lau, Yury Kudryashov)

## 87. Preorder

### 87.1 Chains and flags

*Source:* `Mathlib.Order.Preorder.Chain` (436 lines; 15 definitions/instances, 67 results; Johannes Hölzl)

- 87.1.1 Notes
- 87.1.2 Chains
- 87.1.3 Flags

### 87.2 Pairwise results for chains

*Source:* `Mathlib.Order.Preorder.PairwiseChain` (46 lines; 0 definitions/instances, 4 results; Edward van de Meent, Jasper Mulder-Sohn)

### 87.3 Finite preorders and finite sets in a preorder

*Source:* `Mathlib.Order.Preorder.Finite` (198 lines; 0 definitions/instances, 19 results; Yaël Dillies)

### 87.4 Pointwise order on finitely supported functions

*Source:* `Mathlib.Order.Preorder.Finsupp` (116 lines; 8 definitions/instances, 10 results; Johan Commelin, Aaron Anderson)

## 88. Circular

### 88.1 Circular order hierarchy

*Source:* `Mathlib.Order.Circular` (443 lines; 17 definitions/instances, 36 results; Yaël Dillies)

- 88.1.1 Hierarchy
- 88.1.2 Examples
- 88.1.3 Circular preorders
- 88.1.4 Circular partial orders
- 88.1.5 Circular orders
- 88.1.6 Circular intervals
- 88.1.7 Circularizing instances
- 88.1.8 Dual constructions

### 88.2 The circular order on `ZMod n`

*Source:* `Mathlib.Order.Circular.ZMod` (39 lines; 3 definitions/instances, 4 results; Paul Lezeau, Oliver Nash, Yaël Dillies)

## 89. Order ideals, cofinal sets, and the Rasiowa–Sikorski lemma

### 89.1 Order ideals, cofinal sets, and the Rasiowa–Sikorski lemma

*Source:* `Mathlib.Order.Ideal` (654 lines; 24 definitions/instances, 65 results; David Wärn)

## 90. Order filters

### 90.1 Order filters

*Source:* `Mathlib.Order.PFilter` (168 lines; 10 definitions/instances, 16 results; Mathieu Guay-Paquet)

## 91. The back and forth method and countable dense linear orders

### 91.1 The back and forth method and countable dense linear orders

*Source:* `Mathlib.Order.CountableDenseLinearOrder` (263 lines; 7 definitions/instances, 5 results; David Wärn)

## 92. Prime ideals

### 92.1 Prime ideals

*Source:* `Mathlib.Order.PrimeIdeal` (211 lines; 8 definitions/instances, 15 results; Noam Atar)

## 93. Separating prime filters and ideals

### 93.1 Separating prime filters and ideals

*Source:* `Mathlib.Order.PrimeSeparator` (128 lines; 0 definitions/instances, 2 results; Sam van Gool) · *cites* [Stone1938]

## 94. Graded orders

### 94.1 Graded orders

*Source:* `Mathlib.Order.Grade` (386 lines; 25 definitions/instances, 24 results; Yaël Dillies, Violeta Hernández Palacios, Grayson Burton, Vladimir Ivanov) · *cites* [stanley2012], [engel1997]

- 94.1.1 How to grade your order
- 94.1.2 Instances
- 94.1.3 Grading a flag

## 95. Restriction of a function indexed by a preorder

### 95.1 Restriction of a function indexed by a preorder

*Source:* `Mathlib.Order.Restriction` (126 lines; 4 definitions/instances, 15 results; Etienne Marion)

## 96. Complete Sublattices

### 96.1 Complete Sublattices

*Source:* `Mathlib.Order.CompleteSublattice` (211 lines; 18 definitions/instances, 24 results; Oliver Nash)

## 97. Upper Lower

### 97.1 Properties of relative upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Relative` (192 lines; 3 definitions/instances, 36 results; Jeremy Tan)

### 97.2 Properties of unbundled upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Basic` (261 lines; 0 definitions/instances, 41 results; Yaël Dillies, Sara Rousta)

### 97.3 Upper/lower sets and fibrations

*Source:* `Mathlib.Order.UpperLower.Fibration` (65 lines; 0 definitions/instances, 8 results; Yaël Dillies, Sara Rousta)

### 97.4 The complete lattice structure on `UpperSet`/`LowerSet`

*Source:* `Mathlib.Order.UpperLower.CompleteLattice` (384 lines; 24 definitions/instances, 55 results; Yaël Dillies, Sara Rousta)

- 97.4.1 Notes
- 97.4.2 Complement

### 97.5 Principal upper/lower sets

*Source:* `Mathlib.Order.UpperLower.Principal` (153 lines; 2 definitions/instances, 22 results; Yaël Dillies, Sara Rousta)

### 97.6 `UpperSet.Ici` etc. as `Sup`/`sSup`/`Inf`/`sInf`-homomorphisms

*Source:* `Mathlib.Order.UpperLower.Hom` (97 lines; 4 definitions/instances, 8 results; Yaël Dillies)

### 97.7 Upper and lower closures

*Source:* `Mathlib.Order.UpperLower.Closure` (298 lines; 6 definitions/instances, 48 results; Yaël Dillies, Sara Rousta)

- 97.7.1 Set Difference

### 97.8 Upper and lower set product

*Source:* `Mathlib.Order.UpperLower.Prod` (236 lines; 4 definitions/instances, 44 results; Yaël Dillies, Sara Rousta)

### 97.9 Upper and lower sets in a locally finite order

*Source:* `Mathlib.Order.UpperLower.LocallyFinite` (40 lines; 0 definitions/instances, 2 results; Yaël Dillies)

## 98. Atoms

### 98.1 Atoms, Coatoms, and Simple Lattices

*Source:* `Mathlib.Order.Atoms` (1142 lines; 47 definitions/instances, 95 results; Aaron Anderson)

- 98.1.1 Atoms and Coatoms
- 98.1.2 Atomic and Atomistic Lattices
- 98.1.3 Simple Lattices

### 98.2 Atoms, Coatoms, Simple Lattices, and Finiteness

*Source:* `Mathlib.Order.Atoms.Finite` (128 lines; 5 definitions/instances, 4 results; Aaron Anderson)

## 99. Kőnig's infinity lemma

### 99.1 Kőnig's infinity lemma

*Source:* `Mathlib.Order.KonigLemma` (156 lines; 0 definitions/instances, 5 results; Peter Nelson)

## 100. Succ Pred

### 100.1 Successor and predecessor

*Source:* `Mathlib.Order.SuccPred.Basic` (925 lines; 15 definitions/instances, 109 results; Yaël Dillies)

- 100.1.1 Typeclasses
- 100.1.2 Successor and predecessor orders
- 100.1.3 Successor-predecessor orders
- 100.1.4 `WithBot`, `WithTop`

### 100.2 Archimedean successor and predecessor

*Source:* `Mathlib.Order.SuccPred.Archimedean` (429 lines; 8 definitions/instances, 30 results; Yaël Dillies)

### 100.3 Successor function on `WithBot`

*Source:* `Mathlib.Order.SuccPred.WithBot` (92 lines; 1 definitions/instances, 10 results; Yaël Dillies, Andrew Yang)

### 100.4 Successor and predecessor limits

*Source:* `Mathlib.Order.SuccPred.Limit` (766 lines; 8 definitions/instances, 88 results; Violeta Hernández Palacios)

- 100.4.1 Induction principles

### 100.5 Relations on types with a `SuccOrder`

*Source:* `Mathlib.Order.SuccPred.Relation` (109 lines; 0 definitions/instances, 7 results; Floris van Doorn)

### 100.6 Intervals `Ixx (f x) (f (Order.succ x))`

*Source:* `Mathlib.Order.SuccPred.IntervalSucc` (174 lines; 0 definitions/instances, 17 results; Yury Kudryashov)

### 100.7 Relation between `IsSuccPrelimit` and `iSup` in (conditionally) complete linear orders.

*Source:* `Mathlib.Order.SuccPred.CompleteLinearOrder` (190 lines; 0 definitions/instances, 23 results; Andrew Yang)

### 100.8 `SuccOrder` and `PredOrder` of `Fin n`

*Source:* `Mathlib.Order.SuccPred.Fin` (95 lines; 2 definitions/instances, 10 results; Eric Rodriguez)

### 100.9 Initial segments and successors

*Source:* `Mathlib.Order.SuccPred.InitialSeg` (92 lines; 0 definitions/instances, 12 results; Violeta Hernández Palacios)

### 100.10 Rooted trees

*Source:* `Mathlib.Order.SuccPred.Tree` (233 lines; 12 definitions/instances, 17 results; Daniel Weber)

### 100.11 Successors and predecessors of naturals

*Source:* `Mathlib.Order.SuccPred.Nat` (97 lines; 6 definitions/instances, 10 results; Yaël Dillies)

### 100.12 Successors and predecessors of integers

*Source:* `Mathlib.Order.SuccPred.Int` (64 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 100.12.1 Covering relation

### 100.13 Order related instances for `ℕ+`

*Source:* `Mathlib.Order.SuccPred.PNat` (36 lines; 3 definitions/instances, 1 results; Javier Burroni)

### 100.14 `SuccOrder` structure on `ENat`

*Source:* `Mathlib.Order.SuccPred.ENat` (123 lines; 1 definitions/instances, 20 results; Violeta Hernández Palacios)

### 100.15 Linear locally finite orders

*Source:* `Mathlib.Order.SuccPred.LinearLocallyFinite` (426 lines; 14 definitions/instances, 25 results; Rémy Degenne)

## 101. Lattice

### 101.1 Basic properties of lattices

*Source:* `Mathlib.Order.Lattice` (820 lines; 39 definitions/instances, 66 results; Johannes Hölzl)

- 101.1.1 Semilattices
- 101.1.2 Lattices
- 101.1.3 Lattices derived from linear orders
- 101.1.4 Dual order
- 101.1.5 Function lattices
- 101.1.6 Monotone functions and lattices
- 101.1.7 Products of (semi-)lattices
- 101.1.8 Subtypes of (semi-)lattices

### 101.2 Lattice Congruences

*Source:* `Mathlib.Order.Lattice.Congruence` (121 lines; 3 definitions/instances, 3 results; Christopher Hoskin) · *cites* [Graetzer2003]

### 101.3 Conditionally complete linear order structure on `ℕ`

*Source:* `Mathlib.Order.Lattice.Nat` (243 lines; 4 definitions/instances, 35 results; Johannes Hölzl, Floris van Doorn, Gabriel Ebner, Yury Kudryashov)

## 102. Dissipate

### 102.1 Dissipate

*Source:* `Mathlib.Order.SetDissipate` (109 lines; 1 definitions/instances, 15 results; Peter Pfaffelhuber)

## 103. Relation embeddings from the naturals

### 103.1 Relation embeddings from the naturals

*Source:* `Mathlib.Order.OrderIsoNat` (330 lines; 6 definitions/instances, 28 results; Mario Carneiro)

## 104. Well quasi-orders

### 104.1 Well quasi-orders

*Source:* `Mathlib.Order.WellQuasiOrder` (215 lines; 6 definitions/instances, 18 results; Violeta Hernández Palacios, Aaron Anderson)

## 105. Well-founded sets

### 105.1 Well-founded sets

*Source:* `Mathlib.Order.WellFoundedSet` (985 lines; 9 definitions/instances, 120 results; Aaron Anderson)

- 105.1.1 Relations well-founded on sets
- 105.1.2 Sets well-founded w.r.t. the strict inequality
- 105.1.3 Partially well-ordered sets

## 106. Series of a relation

### 106.1 Series of a relation

*Source:* `Mathlib.Order.RelSeries` (1093 lines; 44 definitions/instances, 116 results; Jujian Zhang, Fangming Li)

## 107. Jordan-Hölder Theorem

### 107.1 Jordan-Hölder Theorem

*Source:* `Mathlib.Order.JordanHolder` (475 lines; 5 definitions/instances, 39 results; Chris Hughes)

## 108. Krull dimension of a preordered set and height of an element

### 108.1 Krull dimension of a preordered set and height of an element

*Source:* `Mathlib.Order.KrullDimension` (1207 lines; 6 definitions/instances, 144 results; Jujian Zhang, Fangming Li, Joachim Breitner)

- 108.1.1 Design notes
- 108.1.2 Height
- 108.1.3 Krull dimension
- 108.1.4 Concrete calculations

## 109. The monotone sequence of partial supremums of a sequence

### 109.1 The monotone sequence of partial supremums of a sequence

*Source:* `Mathlib.Order.PartialSups` (309 lines; 2 definitions/instances, 32 results; Kim Morrison)

- 109.1.1 Functions out of `ℕ`
- 109.1.2 Functions valued in a distributive lattice
- 109.1.3 Lemmas about the supremum over the whole domain
- 109.1.4 Functions into `Set α`
- 109.1.5 Functions taking values on some `LinearOrder`.

## 110. Accumulate

### 110.1 Accumulate

*Source:* `Mathlib.Order.SetAccumulate` (126 lines; 1 definitions/instances, 17 results; Floris van Doorn)

## 111. Birkhoff representation

### 111.1 Birkhoff representation

*Source:* `Mathlib.Order.Birkhoff` (246 lines; 7 definitions/instances, 14 results; Yaël Dillies, Filippo A. E. Nuccio, Sam van Gool) · *cites* [birkhoff1937]

- 111.1.1 See also

## 112. Making a sequence disjoint

### 112.1 Making a sequence disjoint

*Source:* `Mathlib.Order.Disjointed` (357 lines; 1 definitions/instances, 31 results; Johannes Hölzl, Yaël Dillies, David Loeffler)

- 112.1.1 Linear orders
- 112.1.2 Functions on an arbitrary fintype
- 112.1.3 Complete Boolean algebras
- 112.1.4 Lemmas specific to set-valued functions
- 112.1.5 Functions on `ℕ`

## 113. Generators for Boolean algebras

### 113.1 Generators for Boolean algebras

*Source:* `Mathlib.Order.BooleanGenerators` (193 lines; 3 definitions/instances, 8 results; Johan Commelin)

## 114. Compactly Generated

### 114.1 Compactness properties for complete lattices

*Source:* `Mathlib.Order.CompactlyGenerated.Basic` (808 lines; 7 definitions/instances, 66 results; Oliver Nash)

### 114.2 Results about compactness properties for intervals in complete lattices

*Source:* `Mathlib.Order.CompactlyGenerated.Intervals` (73 lines; 1 definitions/instances, 2 results; Oliver Nash)

## 115. liminfs and limsups of functions and filters

### 115.1 liminfs and limsups of functions and filters

*Source:* `Mathlib.Order.LiminfLimsup` (963 lines; 4 definitions/instances, 105 results; Sébastien Gouëzel, Johannes Hölzl, Rémy Degenne)

## 116. Monotone

### 116.1 Monotonicity

*Source:* `Mathlib.Order.Monotone.Defs` (594 lines; 17 definitions/instances, 96 results; Jeremy Avigad, Mario Carneiro, Yaël Dillies)

- 116.1.1 Monotonicity in function spaces
- 116.1.2 Monotonicity hierarchy
- 116.1.3 Monotonicity from and to subsingletons
- 116.1.4 Miscellaneous monotonicity results
- 116.1.5 Monotonicity under composition
- 116.1.6 Monotonicity in linear orders
- 116.1.7 Pi types

### 116.2 Monotonicity

*Source:* `Mathlib.Order.Monotone.Basic` (781 lines; 0 definitions/instances, 113 results; Jeremy Avigad, Mario Carneiro, Yaël Dillies)

- 116.2.1 Monotonicity on the dual order
- 116.2.2 Miscellaneous monotonicity results
- 116.2.3 Monotonicity in linear orders
- 116.2.4 Strictly monotone functions and `cmp`
- 116.2.5 Monotonicity in `ℕ` and `ℤ`

### 116.3 Monovariance of functions

*Source:* `Mathlib.Order.Monotone.Monovary` (369 lines; 4 definitions/instances, 88 results; Yaël Dillies)

### 116.4 Monotonicity on intervals

*Source:* `Mathlib.Order.Monotone.Union` (124 lines; 0 definitions/instances, 8 results; Yury Kudryashov, Sébastien Gouëzel)

### 116.5 Monotonicity of odd functions

*Source:* `Mathlib.Order.Monotone.Odd` (59 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 116.6 Extension of a monotone function from a set to the whole space

*Source:* `Mathlib.Order.Monotone.Extension` (60 lines; 0 definitions/instances, 2 results; Sébastien Gouëzel, Yury Kudryashov)

### 116.7 Interpreting monovarying functions as monotone functions

*Source:* `Mathlib.Order.Monotone.MonovaryOrder` (99 lines; 2 definitions/instances, 8 results; Yaël Dillies)

## 117. Types

### 117.1 Order types

*Source:* `Mathlib.Order.Types.Defs` (291 lines; 16 definitions/instances, 31 results; Yan Yablonovskiy) · *cites* [dauben_1990], [enderton_1977]

- 117.1.1 Basic properties of the order type
- 117.1.2 The order on `OrderType`

### 117.2 Arithmetic on `OrderType`s

*Source:* `Mathlib.Order.Types.Arithmetic` (161 lines; 12 definitions/instances, 7 results; Yan Yablonovskiy) · *cites* [dauben_1990], [enderton_1977]

## 118. Fin

### 118.1 `Fin n` forms a bounded linear order

*Source:* `Mathlib.Order.Fin.Basic` (457 lines; 22 definitions/instances, 71 results; Robert Y. Lewis, Keeley Hoek)

- 118.1.1 Instances
- 118.1.2 Extra instances to short-circuit type class resolution
- 118.1.3 Miscellaneous lemmas
- 118.1.4 Uniqueness of order isomorphisms

### 118.2 Lemmas about `Fin.clamp`

*Source:* `Mathlib.Order.Fin.Clamp` (33 lines; 0 definitions/instances, 2 results; Joël Riou)

### 118.3 Conditions for `Fin.insertNth` to be monotone or strictly monotone

*Source:* `Mathlib.Order.Fin.InsertNth` (88 lines; 0 definitions/instances, 6 results; Joël Riou)

### 118.4 Properties of the order on a binary product of `Fin` types

*Source:* `Mathlib.Order.Fin.Prod` (58 lines; 0 definitions/instances, 3 results; Joël Riou)

### 118.5 The order isomorphism `Fin (n + 1) ≃o {i}ᶜ`

*Source:* `Mathlib.Order.Fin.SuccAboveOrderIso` (40 lines; 1 definitions/instances, 0 results; Joël Riou)

### 118.6 Order properties on tuples

*Source:* `Mathlib.Order.Fin.Tuple` (238 lines; 7 definitions/instances, 27 results; Floris van Doorn, Yury Kudryashov, Sébastien Gouëzel, Chris Hughes)

### 118.7 Order isomorphisms from Fin to finsets

*Source:* `Mathlib.Order.Fin.Finset` (88 lines; 3 definitions/instances, 6 results; Joël Riou)

- 118.7.1 Future works

## 119. Partition

### 119.1 Partitions

*Source:* `Mathlib.Order.Partition.Basic` (557 lines; 16 definitions/instances, 74 results; Peter Nelson)

- 119.1.1 Representative functions (`IsRepFun`)
- 119.1.2 Induced relation
- 119.1.3 Representative functions

### 119.2 Finite partitions

*Source:* `Mathlib.Order.Partition.Finpartition` (959 lines; 34 definitions/instances, 66 results; Yaël Dillies, Bhavik Mehta)

- 119.2.1 Constructions
- 119.2.2 Refinement order
- 119.2.3 Finite partitions of finsets

### 119.3 Finite equipartitions

*Source:* `Mathlib.Order.Partition.Equipartition` (172 lines; 1 definitions/instances, 15 results; Yaël Dillies, Bhavik Mehta)

- 119.3.1 Discrete and indiscrete finpartitions

## 120. Setoid

### 120.1 Equivalence relations

*Source:* `Mathlib.Order.Setoid.Basic` (620 lines; 27 definitions/instances, 71 results; Amelia Livingston, Bryan Gin-ge Chen)

### 120.2 Equivalence relations: partitions

*Source:* `Mathlib.Order.Setoid.Partition` (545 lines; 23 definitions/instances, 52 results; Amelia Livingston, Bryan Gin-ge Chen, Patrick Massot, Wen Yang, Johan Commelin)

### 120.3 Cardinality of parts of partitions

*Source:* `Mathlib.Order.Setoid.Partition.Card` (69 lines; 0 definitions/instances, 1 results; Antoine Chambert-Loir)

## 121. Hom

### 121.1 Order homomorphisms

*Source:* `Mathlib.Order.Hom.Basic` (1475 lines; 89 definitions/instances, 176 results; Johan Commelin)

### 121.2 Bounded order homomorphisms

*Source:* `Mathlib.Order.Hom.Bounded` (538 lines; 38 definitions/instances, 41 results; Yaël Dillies)

- 121.2.1 Types of morphisms
- 121.2.2 Typeclasses
- 121.2.3 Top and bot homomorphisms
- 121.2.4 Dual homs

### 121.3 Unbounded lattice homomorphisms

*Source:* `Mathlib.Order.Hom.Lattice` (623 lines; 42 definitions/instances, 60 results; Yaël Dillies)

- 121.3.1 Types of morphisms
- 121.3.2 Typeclasses
- 121.3.3 Supremum homomorphisms
- 121.3.4 Lattice homomorphisms
- 121.3.5 Dual homs
- 121.3.6 Prod
- 121.3.7 Pi

### 121.4 Bounded lattice homomorphisms

*Source:* `Mathlib.Order.Hom.BoundedLattice` (566 lines; 34 definitions/instances, 58 results; Yaël Dillies)

- 121.4.1 Types of morphisms
- 121.4.2 Typeclasses
- 121.4.3 Finitary supremum homomorphisms
- 121.4.4 Dual homs

### 121.5 Adjoining `⊤` and `⊥` to order maps and lattice homomorphisms

*Source:* `Mathlib.Order.Hom.WithTopBot` (336 lines; 17 definitions/instances, 28 results; Yaël Dillies)

### 121.6 Order homomorphisms and sets

*Source:* `Mathlib.Order.Hom.Set` (295 lines; 18 definitions/instances, 19 results; Johan Commelin)

### 121.7 Lexicographic order and order isomorphisms

*Source:* `Mathlib.Order.Hom.Lex` (212 lines; 9 definitions/instances, 18 results; Violeta Hernández Palacios)

- 121.7.1 Relation isomorphism
- 121.7.2 Order isomorphism
- 121.7.3 Degenerate products

### 121.8 Lattice structure on order homomorphisms

*Source:* `Mathlib.Order.Hom.Order` (148 lines; 12 definitions/instances, 9 results; Johan Commelin, Anne Baanen)

### 121.9 Complete lattice homomorphisms

*Source:* `Mathlib.Order.Hom.CompleteLattice` (686 lines; 50 definitions/instances, 65 results; Yaël Dillies)

- 121.9.1 Types of morphisms
- 121.9.2 Typeclasses
- 121.9.3 Concrete homs
- 121.9.4 Supremum and infimum homomorphisms
- 121.9.5 Frame homomorphisms
- 121.9.6 Dual homs
- 121.9.7 Concrete homs

### 121.10 Finite sets of an ordered type

*Source:* `Mathlib.Order.Hom.PowersetCard` (105 lines; 4 definitions/instances, 5 results; Daniel Morrison)

## 122. Complete Lattice

### 122.1 Definition of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Defs` (367 lines; 18 definitions/instances, 25 results; Johannes Hölzl)

- 122.1.1 Naming conventions

### 122.2 Theory of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Basic` (953 lines; 10 definitions/instances, 153 results; Johannes Hölzl)

- 122.2.1 Naming conventions
- 122.2.2 `iSup` and `iInf` under `Prop`
- 122.2.3 `iSup` and `iInf` under `Type`
- 122.2.4 Instances

### 122.3 Theory of complete lattices

*Source:* `Mathlib.Order.CompleteLattice.Lemmas` (219 lines; 3 definitions/instances, 24 results; Johannes Hölzl)

- 122.3.1 Naming conventions
- 122.3.2 `iSup` and `iInf` under `Bool`
- 122.3.3 `iSup` and `iInf` under `ℕ`
- 122.3.4 Instances

### 122.4 Complete lattices and groups

*Source:* `Mathlib.Order.CompleteLattice.Group` (44 lines; 0 definitions/instances, 4 results; Jireh Loreaux)

### 122.5 Hausdorff's maximality principle

*Source:* `Mathlib.Order.CompleteLattice.Chain` (111 lines; 2 definitions/instances, 9 results; Johannes Hölzl)

- 122.5.1 Notes

### 122.6 Lattice operations on finsets

*Source:* `Mathlib.Order.CompleteLattice.Finset` (238 lines; 0 definitions/instances, 35 results; Mario Carneiro)

- 122.6.1 Interaction with big lattice/set operations

### 122.7 `SetLike` instance for elements of `CompleteSublattice (Set X)`

*Source:* `Mathlib.Order.CompleteLattice.SetLike` (63 lines; 0 definitions/instances, 15 results; Sven Manthe)

### 122.8 Complete linear order instance on lexicographically ordered pi types

*Source:* `Mathlib.Order.CompleteLattice.PiLex` (162 lines; 9 definitions/instances, 14 results; Violeta Hernández Palacios)

- 122.8.1 Lexicographic ordering
- 122.8.2 Colexicographic ordering

### 122.9 Multicoequalizer diagrams in complete lattices

*Source:* `Mathlib.Order.CompleteLattice.MulticoequalizerDiagram` (138 lines; 4 definitions/instances, 8 results; Joël Riou)

## 123. Category

### 123.1 Category of preorders

*Source:* `Mathlib.Order.Category.Preord` (178 lines; 15 definitions/instances, 16 results; Johan Commelin)

### 123.2 Category of partial orders

*Source:* `Mathlib.Order.Category.PartOrd` (226 lines; 16 definitions/instances, 18 results; Johan Commelin)

### 123.3 The category of lattices

*Source:* `Mathlib.Order.Category.Lat` (179 lines; 13 definitions/instances, 18 results; Yaël Dillies)

### 123.4 The categories of semilattices

*Source:* `Mathlib.Order.Category.Semilat` (184 lines; 17 definitions/instances, 6 results; Yaël Dillies)

- 123.4.1 Order dual

### 123.5 The category of distributive lattices

*Source:* `Mathlib.Order.Category.DistLat` (182 lines; 13 definitions/instances, 18 results; Yaël Dillies)

### 123.6 The category of frames

*Source:* `Mathlib.Order.Category.Frm` (159 lines; 11 definitions/instances, 17 results; Yaël Dillies)

### 123.7 Category of linear orders

*Source:* `Mathlib.Order.Category.LinOrd` (159 lines; 11 definitions/instances, 18 results; Johan Commelin)

### 123.8 The category of bounded orders

*Source:* `Mathlib.Order.Category.BddOrd` (198 lines; 15 definitions/instances, 19 results; Yaël Dillies)

### 123.9 The category of finite partial orders

*Source:* `Mathlib.Order.Category.FinPartOrd` (129 lines; 13 definitions/instances, 8 results; Yaël Dillies)

### 123.10 The category of bounded lattices

*Source:* `Mathlib.Order.Category.BddLat` (242 lines; 20 definitions/instances, 18 results; Yaël Dillies)

### 123.11 The category of complete lattices

*Source:* `Mathlib.Order.Category.CompleteLat` (98 lines; 9 definitions/instances, 2 results; Yaël Dillies)

### 123.12 The category of bounded distributive lattices

*Source:* `Mathlib.Order.Category.BddDistLat` (209 lines; 17 definitions/instances, 20 results; Yaël Dillies)

### 123.13 The category of Heyting algebras

*Source:* `Mathlib.Order.Category.HeytAlg` (166 lines; 12 definitions/instances, 17 results; Yaël Dillies)

### 123.14 The category of Boolean algebras

*Source:* `Mathlib.Order.Category.BoolAlg` (208 lines; 16 definitions/instances, 19 results; Yaël Dillies)

### 123.15 The category of finite bounded distributive lattices

*Source:* `Mathlib.Order.Category.FinBddDistLat` (198 lines; 18 definitions/instances, 17 results; Yaël Dillies)

### 123.16 The category of finite Boolean algebras

*Source:* `Mathlib.Order.Category.FinBoolAlg` (132 lines; 16 definitions/instances, 2 results; Yaël Dillies)

### 123.17 Category of partial orders, with order embeddings as morphisms

*Source:* `Mathlib.Order.Category.PartOrdEmb` (393 lines; 30 definitions/instances, 21 results; Joël Riou, Johan Commelin)

### 123.18 Category of types with an omega complete partial order

*Source:* `Mathlib.Order.Category.OmegaCompletePartialOrder` (144 lines; 16 definitions/instances, 1 results; Simon Hudon)

### 123.19 Nonempty finite linear orders

*Source:* `Mathlib.Order.Category.NonemptyFinLinOrd` (238 lines; 17 definitions/instances, 11 results; Johan Commelin)

## 124. Nonempty finite chains in a partially ordered type

### 124.1 Nonempty finite chains in a partially ordered type

*Source:* `Mathlib.Order.NonemptyFiniteChains` (96 lines; 5 definitions/instances, 3 results; Joël Riou)

## 125. Interval

### 125.1 Intervals

*Source:* `Mathlib.Order.Interval.Set.Defs` (99 lines; 7 definitions/instances, 12 results; Johannes Hölzl)

### 125.2 Intervals

*Source:* `Mathlib.Order.Interval.Set.Basic` (780 lines; 15 definitions/instances, 147 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 125.2.1 Closed intervals in `α × β`
- 125.2.2 Lemmas about intervals in dense orders
- 125.2.3 Intervals in `Prop`

### 125.3 Interval properties in linear orders

*Source:* `Mathlib.Order.Interval.Set.LinearOrder` (572 lines; 0 definitions/instances, 122 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 125.3.1 Two infinite intervals
- 125.3.2 A finite and an infinite interval
- 125.3.3 An infinite and a finite interval
- 125.3.4 Two finite intervals, `I?o` and `Ic?`
- 125.3.5 Two finite intervals, `I?c` and `Io?`
- 125.3.6 Two finite intervals with a common point
- 125.3.7 Intersection, difference, complement

### 125.4 Intervals in `WithTop α` and `WithBot α`

*Source:* `Mathlib.Order.Interval.Set.WithBotTop` (148 lines; 0 definitions/instances, 29 results; Yury Kudryashov)

### 125.5 Monotone surjective functions are surjective on intervals

*Source:* `Mathlib.Order.Interval.Set.SurjOn` (85 lines; 0 definitions/instances, 8 results; Heather Macbeth)

### 125.6 Monotone functions on intervals

*Source:* `Mathlib.Order.Interval.Set.Image` (412 lines; 0 definitions/instances, 79 results; Kim Morrison, Yaël Dillies)

### 125.7 Lemmas about images of intervals under order isomorphisms.

*Source:* `Mathlib.Order.Interval.Set.OrderIso` (81 lines; 1 definitions/instances, 10 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

### 125.8 Extra lemmas about intervals

*Source:* `Mathlib.Order.Interval.Set.Disjoint` (285 lines; 0 definitions/instances, 47 results; Floris van Doorn, Yury Kudryashov)

### 125.9 Order intervals

*Source:* `Mathlib.Order.Interval.Basic` (699 lines; 44 definitions/instances, 66 results; Yaël Dillies)

### 125.10 The lexicographic order on intervals

*Source:* `Mathlib.Order.Interval.Lex` (77 lines; 7 definitions/instances, 4 results; Eric Wieser)

### 125.11 Intervals without endpoints ordering

*Source:* `Mathlib.Order.Interval.Set.UnorderedInterval` (393 lines; 3 definitions/instances, 88 results; Zhouhang Zhou)

### 125.12 Preimages of intervals under order embeddings

*Source:* `Mathlib.Order.Interval.Set.OrderEmbedding` (55 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 125.13 (Pre)images of set intervals under `Fin` operations

*Source:* `Mathlib.Order.Interval.Set.Fin` (843 lines; 0 definitions/instances, 180 results; Yury Kudryashov)

- 125.13.1 (Pre)images under `Fin.val`
- 125.13.2 Preimages under `Fin.castLE`
- 125.13.3 (Pre)images under `Fin.castAdd`
- 125.13.4 (Pre)images under `Fin.cast`
- 125.13.5 `Fin.castSucc`
- 125.13.6 `Fin.natAdd`
- 125.13.7 `Fin.addNat`
- 125.13.8 `Fin.succ`
- 125.13.9 `Fin.rev`

### 125.14 Order-connected sets

*Source:* `Mathlib.Order.Interval.Set.OrdConnected` (354 lines; 9 definitions/instances, 46 results; Yury Kudryashov)

### 125.15 Projection of a line onto a closed interval

*Source:* `Mathlib.Order.Interval.Set.ProjIcc` (291 lines; 6 definitions/instances, 66 results; Yury Kudryashov, Patrick Massot)

### 125.16 Intervals as initial segments

*Source:* `Mathlib.Order.Interval.Set.InitialSeg` (78 lines; 5 definitions/instances, 2 results; Joël Riou)

### 125.17 Intervals in `pi`-space

*Source:* `Mathlib.Order.Interval.Set.Pi` (320 lines; 0 definitions/instances, 44 results; Yury Kudryashov)

### 125.18 Order connected components of a set

*Source:* `Mathlib.Order.Interval.Set.OrdConnectedComponent` (216 lines; 6 definitions/instances, 25 results; Yury Kudryashov)

### 125.19 Set intervals in a successor-predecessor order

*Source:* `Mathlib.Order.Interval.Set.SuccPred` (177 lines; 0 definitions/instances, 22 results; Yaël Dillies)

- 125.19.1 Notes
- 125.19.2 Two-sided intervals
- 125.19.3 One-sided intervals

### 125.20 Successors in intervals

*Source:* `Mathlib.Order.Interval.Set.SuccOrder` (60 lines; 0 definitions/instances, 4 results; Joël Riou)

### 125.21 Limit elements in Set.Ici

*Source:* `Mathlib.Order.Interval.Set.Limit` (47 lines; 0 definitions/instances, 1 results; Joël Riou)

### 125.22 Monotonicity on intervals

*Source:* `Mathlib.Order.Interval.Set.Monotone` (222 lines; 0 definitions/instances, 43 results; Yury Kudryashov)

### 125.23 Extra lemmas about unions of intervals

*Source:* `Mathlib.Order.Interval.Set.Union` (47 lines; 0 definitions/instances, 2 results; Oliver Butterley)

### 125.24 Infinitude of intervals

*Source:* `Mathlib.Order.Interval.Set.Infinite` (95 lines; 6 definitions/instances, 12 results; Reid Barton)

### 125.25 Locally finite orders

*Source:* `Mathlib.Order.Interval.Finset.Defs` (1133 lines; 43 definitions/instances, 82 results; Yaël Dillies)

- 125.25.1 Examples
- 125.25.2 Instances
- 125.25.3 Intervals as finsets
- 125.25.4 Finiteness of `Set` intervals
- 125.25.5 Instances
- 125.25.6 `OrderDual`
- 125.25.7 `Prod`

### 125.26 Intervals as finsets

*Source:* `Mathlib.Order.Interval.Finset.Basic` (1055 lines; 5 definitions/instances, 177 results; Kim Morrison, Yaël Dillies)

- 125.26.1 `⩿`, `⋖` and monotonicity

### 125.27 Linear locally finite orders are densely ordered iff they are trivial

*Source:* `Mathlib.Order.Interval.Finset.DenselyOrdered` (65 lines; 0 definitions/instances, 3 results; Yakov Pechersky)

### 125.28 Intervals as multisets

*Source:* `Mathlib.Order.Interval.Multiset` (304 lines; 8 definitions/instances, 55 results; Yaël Dillies)

### 125.29 Finite intervals of naturals

*Source:* `Mathlib.Order.Interval.Finset.Nat` (305 lines; 2 definitions/instances, 43 results; Yaël Dillies)

### 125.30 Finset intervals in a successor-predecessor order

*Source:* `Mathlib.Order.Interval.Finset.SuccPred` (256 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 125.30.1 Notes
- 125.30.2 Two-sided intervals
- 125.30.3 One-sided interval towards `⊥`
- 125.30.4 One-sided interval towards `⊤`

### 125.31 Finite intervals in `Fin n`

*Source:* `Mathlib.Order.Interval.Finset.Fin` (970 lines; 3 definitions/instances, 180 results; Yaël Dillies, Yury Kudryashov)

- 125.31.1 Locally finite order etc. instances
- 125.31.2 Images under `Fin.val`
- 125.31.3 `Finset.map` along `Fin.valEmbedding`
- 125.31.4 Image under `Fin.castLE`
- 125.31.5 `Finset.map` along `Fin.castLEEmb`
- 125.31.6 Images under `Fin.castAdd`
- 125.31.7 `Finset.map` along `Fin.castAddEmb`
- 125.31.8 Images under `Fin.cast`
- 125.31.9 `Finset.map` along `finCongr`
- 125.31.10 Images under `Fin.castSucc`
- 125.31.11 `Finset.map` along `Fin.castSuccEmb`
- 125.31.12 Images under `Fin.natAdd`
- 125.31.13 `Finset.map` along `Fin.natAddEmb`
- 125.31.14 Images under `Fin.addNat`
- 125.31.15 `Finset.map` along `Fin.addNatEmb`
- 125.31.16 Images under `Fin.succ`
- 125.31.17 `Finset.map` along `Fin.succEmb`
- 125.31.18 Images under `Fin.rev`
- 125.31.19 `Finset.map` along `revPerm`
- 125.31.20 Cardinalities of the intervals
- 125.31.21 Perturbations of endpoints by one

### 125.32 Order isomorphism between a linear ordered field and `(-1, 1)`

*Source:* `Mathlib.Order.Interval.Set.IsoIoo` (47 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 125.33 Order-connected subsets of linear orders

*Source:* `Mathlib.Order.Interval.Set.OrdConnectedLinear` (89 lines; 0 definitions/instances, 5 results; Kevin Buzzard, Bhavik Mehta, Oliver Nash)

### 125.34 Membership in intervals via `Int.floor` / `Nat.floor` / `Int.ceil` / `Nat.ceil`

*Source:* `Mathlib.Order.Interval.Finset.Floor` (86 lines; 0 definitions/instances, 17 results; Terence Tao)

### 125.35 Decomposing a locally finite ordered ring into boxes

*Source:* `Mathlib.Order.Interval.Finset.Box` (114 lines; 1 definitions/instances, 12 results; Yaël Dillies)

- 125.35.1 General locally finite ordered ring
- 125.35.2 Product of locally finite ordered rings
- 125.35.3 `ℤ × ℤ`

### 125.36 Cardinalities of intervals

*Source:* `Mathlib.Order.Interval.Set.Card` (118 lines; 0 definitions/instances, 18 results; Snir Broshi)

### 125.37 Finite intervals of naturals

*Source:* `Mathlib.Order.Interval.Set.Nat` (47 lines; 0 definitions/instances, 7 results; Yael Dillies)

### 125.38 Gaps of disjoint closed intervals

*Source:* `Mathlib.Order.Interval.Finset.Gaps` (197 lines; 1 definitions/instances, 12 results; Yizheng Zhu)

### 125.39 Final functors between intervals

*Source:* `Mathlib.Order.Interval.Set.Final` (26 lines; 1 definitions/instances, 0 results; Joël Riou)

## 126. Filter

### 126.1 Definitions about filters

*Source:* `Mathlib.Order.Filter.Defs` (563 lines; 42 definitions/instances, 24 results; Johannes Hölzl, Jeremy Avigad) · *cites* [bourbaki1966]

### 126.2 Theory of filters on sets

*Source:* `Mathlib.Order.Filter.Basic` (1417 lines; 21 definitions/instances, 276 results; Johannes Hölzl, Jeremy Avigad) · *cites* [bourbaki1966]

- 126.2.1 Lattice equations
- 126.2.2 Eventually
- 126.2.3 Frequently
- 126.2.4 Relation “eventually equal”

### 126.3 Definition of `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Defs` (132 lines; 1 definitions/instances, 13 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.4 Theorems about map and comap on filters.

*Source:* `Mathlib.Order.Filter.Map` (1023 lines; 9 definitions/instances, 192 results; Johannes Hölzl, Jeremy Avigad)

- 126.4.1 Push-forwards, pull-backs, and the monad structure
- 126.4.2 `Filter` as a `Monad`

### 126.5 Disjointness of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Disjoint` (54 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.6 Kernel of a filter

*Source:* `Mathlib.Order.Filter.Ker` (88 lines; 1 definitions/instances, 19 results; Yaël Dillies)

### 126.7 Convergence in terms of filters

*Source:* `Mathlib.Order.Filter.Tendsto` (315 lines; 0 definitions/instances, 64 results; Johannes Hölzl, Jeremy Avigad)

### 126.8 Product and coproduct filters

*Source:* `Mathlib.Order.Filter.Prod` (562 lines; 1 definitions/instances, 100 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov, Kevin H. Wilson, Heather Macbeth)

- 126.8.1 Coproducts of filters

### 126.9 Curried Filters

*Source:* `Mathlib.Order.Filter.Curry` (90 lines; 1 definitions/instances, 8 results; Kevin H. Wilson)

### 126.10 Map and comap of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Map` (53 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.11 Basic results on filter bases

*Source:* `Mathlib.Order.Filter.Bases.Basic` (788 lines; 13 definitions/instances, 121 results; Yury Kudryashov, Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 126.12 `Tendsto` for relations and partial functions

*Source:* `Mathlib.Order.Filter.Partial` (263 lines; 9 definitions/instances, 25 results; Jeremy Avigad)

- 126.12.1 Considering functions and partial functions as relations
- 126.12.2 Notes
- 126.12.3 Relations
- 126.12.4 Partial functions

### 126.13 Limits of `Filter.atTop` and `Filter.atBot`

*Source:* `Mathlib.Order.Filter.AtTopBot.Tendsto` (179 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 126.13.1 Sequences

### 126.14 N-ary maps of filter

*Source:* `Mathlib.Order.Filter.NAry` (284 lines; 2 definitions/instances, 50 results; Yaël Dillies)

- 126.14.1 Notes
- 126.14.2 Algebraic replacement rules

### 126.15 `Filter.atTop` and `Filter.atBot` in (conditionally) complete lattices

*Source:* `Mathlib.Order.Filter.AtTopBot.CompleteLattice` (163 lines; 0 definitions/instances, 11 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.16 Lift filters along filter and set functions

*Source:* `Mathlib.Order.Filter.Lift` (391 lines; 0 definitions/instances, 70 results; Johannes Hölzl)

### 126.17 Basic results on `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Basic` (411 lines; 1 definitions/instances, 56 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 126.17.1 Sequences

### 126.18 The filter of small sets

*Source:* `Mathlib.Order.Filter.SmallSets` (210 lines; 2 definitions/instances, 31 results; Patrick Massot, Floris van Doorn, Yury Kudryashov)

### 126.19 Convergence to ±infinity in ordered commutative monoids

*Source:* `Mathlib.Order.Filter.AtTopBot.Monoid` (179 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

### 126.20 Convergence to ±infinity in ordered commutative groups

*Source:* `Mathlib.Order.Filter.AtTopBot.Group` (162 lines; 0 definitions/instances, 25 results; Yury Kudryashov)

### 126.21 Convergence to ±infinity in ordered rings

*Source:* `Mathlib.Order.Filter.AtTopBot.Ring` (114 lines; 0 definitions/instances, 14 results; Yury Kudryashov)

### 126.22 Convergence to ±infinity in linear ordered (semi)fields

*Source:* `Mathlib.Order.Filter.AtTopBot.Field` (320 lines; 0 definitions/instances, 47 results; Yury Kudryashov)

- 126.22.1 Multiplication by constant: iff lemmas

### 126.23 Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Defs` (401 lines; 19 definitions/instances, 58 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 126.24 Minimum and maximum w.r.t. a filter and on a set

*Source:* `Mathlib.Order.Filter.Extr` (815 lines; 6 definitions/instances, 127 results; Yury Kudryashov)

- 126.24.1 Change of the filter (set) argument
- 126.24.2 Composition
- 126.24.3 Algebraic operations
- 126.24.4 Miscellaneous definitions
- 126.24.5 Missing features (TODO)
- 126.24.6 Conversion to `IsExtr*`
- 126.24.7 Constant function
- 126.24.8 Order dual
- 126.24.9 Operations on the filter/set
- 126.24.10 Composition with (anti)monotone functions
- 126.24.11 Composition with `Tendsto`
- 126.24.12 Pointwise addition
- 126.24.13 Pointwise negation and subtraction
- 126.24.14 Pointwise `sup`/`inf`
- 126.24.15 Pointwise `min`/`max`
- 126.24.16 Extrema from monotonicity and antitonicity
- 126.24.17 Relation with `eventually` comparisons of two functions
- 126.24.18 `isMaxOn`/`isMinOn` imply `ciSup`/`ciInf`
- 126.24.19 Value of `Finset.sup` / `Finset.inf`

### 126.25 Filters with countable intersection property

*Source:* `Mathlib.Order.Filter.CountableInter` (308 lines; 15 definitions/instances, 19 results; Yury Kudryashov)

### 126.26 Filters with countable intersections and countable separating families

*Source:* `Mathlib.Order.Filter.CountableSeparatingOn` (264 lines; 1 definitions/instances, 18 results; Yury Kudryashov)

- 126.26.1 Filters supported on a (sub)singleton
- 126.26.2 Eventually constant functions
- 126.26.3 Eventually equal functions

### 126.27 Pointwise operations on filters

*Source:* `Mathlib.Order.Filter.Pointwise` (1196 lines; 40 definitions/instances, 158 results; Zhouhang Zhou, Yaël Dillies)

- 126.27.1 `0`/`1` as filters
- 126.27.2 Filter negation/inversion
- 126.27.3 Filter addition/multiplication
- 126.27.4 Filter subtraction/division
- 126.27.5 Scalar addition/multiplication of filters
- 126.27.6 Scalar division of filters
- 126.27.7 Translation/scaling of filters

### 126.28 Indicator function and filters

*Source:* `Mathlib.Order.Filter.IndicatorFunction` (148 lines; 0 definitions/instances, 15 results; Zhouhang Zhou, Yury Kudryashov)

### 126.29 Germ of a function at a filter

*Source:* `Mathlib.Order.Filter.Germ.Basic` (764 lines; 89 definitions/instances, 59 results; Yury Kudryashov, Abhimanyu Pallavi Sudhir)

### 126.30 `Filter.atTop` and `Filter.atBot` filters on products

*Source:* `Mathlib.Order.Filter.AtTopBot.Prod` (88 lines; 0 definitions/instances, 9 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.31 Ordered monoid instances on the space of germs of a function at a filter

*Source:* `Mathlib.Order.Filter.Germ.OrderedMonoid` (52 lines; 3 definitions/instances, 0 results; Yury Kudryashov, Abhimanyu Pallavi Sudhir)

### 126.32 Numbers are frequently ModEq to fixed numbers

*Source:* `Mathlib.Order.Filter.AtTopBot.ModEq` (54 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 126.33 Lemmas about filters and ordered rings.

*Source:* `Mathlib.Order.Filter.Ring` (64 lines; 1 definitions/instances, 4 results; Johannes Hölzl, Jeremy Avigad)

### 126.34 Results relating filters to finiteness

*Source:* `Mathlib.Order.Filter.Finite` (396 lines; 0 definitions/instances, 44 results; Johannes Hölzl, Jeremy Avigad)

- 126.34.1 Lattice equations
- 126.34.2 Eventually and Frequently
- 126.34.3 Relation “eventually equal”

### 126.35 Finiteness results on filter bases

*Source:* `Mathlib.Order.Filter.Bases.Finite` (139 lines; 1 definitions/instances, 12 results; Yury Kudryashov, Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 126.36 Two lemmas about limit of `Π b ∈ s, f b` along

*Source:* `Mathlib.Order.Filter.AtTopBot.BigOperators` (77 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 126.37 (Co)product of a family of filters

*Source:* `Mathlib.Order.Filter.Pi` (332 lines; 3 definitions/instances, 46 results; Yury Kudryashov, Alex Kontorovich)

- 126.37.1 `n`-ary coproducts of filters

### 126.38 Finiteness and `Filter.atTop` and `Filter.atBot` filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Finite` (149 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

- 126.38.1 Sequences

### 126.39 Ultraproducts

*Source:* `Mathlib.Order.Filter.FilterProduct` (138 lines; 8 definitions/instances, 11 results; Abhimanyu Pallavi Sudhir, Yury Kudryashov)

### 126.40 Countably generated filters

*Source:* `Mathlib.Order.Filter.CountablyGenerated` (239 lines; 13 definitions/instances, 20 results; Gabriel Ebner, Yury Kudryashov, Patrick Massot)

### 126.41 `Filter.atTop` and `Filter.atBot` filters and finite sets.

*Source:* `Mathlib.Order.Filter.AtTopBot.Finset` (146 lines; 0 definitions/instances, 17 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.42 Convergence of intervals

*Source:* `Mathlib.Order.Filter.Interval` (272 lines; 31 definitions/instances, 9 results; Yury Kudryashov)

- 126.42.1 Motivation

### 126.43 Convergence to infinity and countably generated filters

*Source:* `Mathlib.Order.Filter.AtTopBot.CountablyGenerated` (153 lines; 3 definitions/instances, 13 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov, Patrick Massot)

### 126.44 The cofinite filter

*Source:* `Mathlib.Order.Filter.Cofinite` (338 lines; 2 definitions/instances, 50 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 126.45 Subsingleton filters

*Source:* `Mathlib.Order.Filter.Subsingleton` (89 lines; 1 definitions/instances, 12 results; Yury Kudryashov)

### 126.46 Functions that are eventually constant along a filter

*Source:* `Mathlib.Order.Filter.EventuallyConst` (252 lines; 2 definitions/instances, 41 results; Yury Kudryashov, Floris van Doorn)

### 126.47 Lemmas about `Is(Co)Bounded(Under)`

*Source:* `Mathlib.Order.Filter.IsBounded` (542 lines; 0 definitions/instances, 68 results; Sébastien Gouëzel, Johannes Hölzl, Rémy Degenne)

### 126.48 Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Basic` (131 lines; 1 definitions/instances, 17 results; Johannes Hölzl, Jeremy Avigad, Yury Kudryashov)

### 126.49 `a * c ^ n < (n - d)!` holds true for sufficiently large `n`.

*Source:* `Mathlib.Order.Filter.AtTopBot.Floor` (39 lines; 0 definitions/instances, 1 results; Yuyang Zhao)

### 126.50 Cardinality of Ultrafilters

*Source:* `Mathlib.Order.Filter.Ultrafilter.Cardinality` (134 lines; 3 definitions/instances, 5 results; Aaron Liu)

### 126.51 `Filter.atTop` filter and archimedean (semi)rings/fields

*Source:* `Mathlib.Order.Filter.AtTopBot.Archimedean` (280 lines; 2 definitions/instances, 35 results; Johannes Hölzl, Yury Kudryashov)

### 126.52 Limits of intervals along filters

*Source:* `Mathlib.Order.Filter.AtTopBot.Interval` (100 lines; 0 definitions/instances, 12 results; Chris Birkbeck, David Loeffler)

### 126.53 Filters with a cardinal intersection property

*Source:* `Mathlib.Order.Filter.CardinalInter` (366 lines; 17 definitions/instances, 24 results; Josha Dekker)

### 126.54 The cocardinal filter

*Source:* `Mathlib.Order.Filter.Cocardinal` (105 lines; 3 definitions/instances, 13 results; Josha Dekker)

### 126.55 Limsup and liminf of reals

*Source:* `Mathlib.Order.Filter.ENNReal` (308 lines; 0 definitions/instances, 34 results; Rémy Degenne)

### 126.56 Properties of `Traversable.traverse` on `List`s and `Filter`s

*Source:* `Mathlib.Order.Filter.ListTraverse` (60 lines; 0 definitions/instances, 3 results; Johannes Hölzl)

### 126.57 Functions tending to the cofinite filter

*Source:* `Mathlib.Order.Filter.TendstoCofinite` (145 lines; 10 definitions/instances, 7 results; Riccardo Brasca, Bingyu Xia)

### 126.58 Zero and Bounded at filter

*Source:* `Mathlib.Order.Filter.ZeroAndBoundedAtFilter` (152 lines; 6 definitions/instances, 15 results; Chris Birkbeck, David Loeffler)

## 127. Northcott Functions

### 127.1 Northcott Functions

*Source:* `Mathlib.Order.Northcott` (73 lines; 1 definitions/instances, 4 results; Thomas Browning) · *cites* [northcott1949]


# Algebra — narrative outline

> Linearised from the import graph of `Mathlib/Algebra` at revision `76aee2b` by `lean-library-ingest`. 1395 modules, 42668 declarations (8573 with docstrings), in 44 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Documentation of the algebraic hierarchy, and 7 further short topics

## 1. Documentation of the algebraic hierarchy

### 1.1 Documentation of the algebraic hierarchy

*Source:* `Mathlib.Algebra.HierarchyDesign` (325 lines; 6 definitions/instances, 1 results; Kim Morrison, Eric Wieser)

## 2. `NeZero` typeclass

### 2.1 `NeZero` typeclass

*Source:* `Mathlib.Algebra.NeZero` (67 lines; 0 definitions/instances, 14 results; Eric Rodriguez)

## 3. Class of grading-preserving functions and isomorphisms

### 3.1 Class of grading-preserving functions and isomorphisms

*Source:* `Mathlib.Algebra.GradedFunLike` (78 lines; 5 definitions/instances, 2 results; Kenny Lau)

## 4. Algebraic quotients

### 4.1 Algebraic quotients

*Source:* `Mathlib.Algebra.Quotient` (54 lines; 1 definitions/instances, 0 results; Anne Baanen)

## 5. Squarefree elements of monoids

### 5.1 Squarefree elements of monoids

*Source:* `Mathlib.Algebra.Squarefree.Basic` (343 lines; 1 definitions/instances, 39 results; Aaron Anderson)

## 6. Helpers to invoke functions involving algebra at tactic time

### 6.1 Helpers to invoke functions involving algebra at tactic time

*Source:* `Mathlib.Algebra.Expr` (40 lines; 4 definitions/instances, 0 results; Eric Wieser)

## 7. Quadratic discriminants and roots of a quadratic

### 7.1 Quadratic discriminants and roots of a quadratic

*Source:* `Mathlib.Algebra.QuadraticDiscriminant` (167 lines; 1 definitions/instances, 13 results; Zhouhang Zhou)

## 8. Vertex

### 8.1 Vertex operators

*Source:* `Mathlib.Algebra.Vertex.HVertexOperator` (166 lines; 5 definitions/instances, 8 results; Scott Carnahan)

### 8.2 Vertex operators

*Source:* `Mathlib.Algebra.Vertex.VertexOperator` (102 lines; 3 definitions/instances, 7 results; Scott Carnahan) · *cites* [mason2017], [matsuo1997]

# Part II. Lie Rinehart Algebra

## 9. Lie-Rinehart algebras

### 9.1 Lie-Rinehart algebras

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Defs` (151 lines; 10 definitions/instances, 8 results; Sven Holtrop, Leonid Ryvkin) · *cites* [rinehart_1963]

## 10. Lie-Rinehart subalgebras

### 10.1 Lie-Rinehart subalgebras

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Subalgebra` (278 lines; 20 definitions/instances, 32 results; Leonid Ryvkin)

- 10.1.1 Main definitions/ statements:
- 10.1.2 Remark:

## 11. Lie-Rinehart ideals

### 11.1 Lie-Rinehart ideals

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.StrictIdeal` (273 lines; 19 definitions/instances, 22 results; Yaël Dillies, Leonid Ryvkin) · *cites* [castiglioni_garcia-martinez_ladra_2018], [albuquerque_barreiro_calderon_sanchez_2021]

- 11.1.1 Main definitions/statements
- 11.1.2 Remark on strictness

## 12. Quotients of Lie-Rinehart algebras by strict Lie-Rinehart ideals

### 12.1 Quotients of Lie-Rinehart algebras by strict Lie-Rinehart ideals

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Quotient` (123 lines; 12 definitions/instances, 8 results; Yaël Dillies, Leonid Ryvkin) · *cites* [huebschmann_1999]

- 12.1.1 Main statements:

# Part III. Exact, and 5 further short topics

## 13. Exact

### 13.1 Exactness of a pair

*Source:* `Mathlib.Algebra.Exact.Basic` (594 lines; 4 definitions/instances, 48 results; Antoine Chambert-Loir)

- 13.1.1 TODO :

### 13.2 Exactness of sequences

*Source:* `Mathlib.Algebra.Exact.Sequence` (136 lines; 0 definitions/instances, 4 results; Oliver Nash, Jon Bannon)

- 13.2.1 Main definitions / results:

## 14. The five lemma in terms of modules

### 14.1 The five lemma in terms of modules

*Source:* `Mathlib.Algebra.FiveLemma` (263 lines; 0 definitions/instances, 14 results; Christian Merten)

- 14.1.1 Explanation of the variables

## 15. Multiplicative opposite and algebraic operations on it

### 15.1 Multiplicative opposite and algebraic operations on it

*Source:* `Mathlib.Algebra.Opposites` (301 lines; 30 definitions/instances, 49 results; Kenny Lau)

## 16. Free constructions

### 16.1 Free constructions

*Source:* `Mathlib.Algebra.Free` (720 lines; 47 definitions/instances, 55 results; Kenny Lau)

## 17. Prime

### 17.1 Prime elements

*Source:* `Mathlib.Algebra.Prime.Defs` (172 lines; 1 definitions/instances, 24 results; Johannes Hölzl, Jens Wagemaker)

### 17.2 Associated, prime, and irreducible elements.

*Source:* `Mathlib.Algebra.Prime.Lemmas` (212 lines; 0 definitions/instances, 22 results; Johannes Hölzl, Jens Wagemaker)

## 18. Defining a monoid given by generators and relations

### 18.1 Defining a monoid given by generators and relations

*Source:* `Mathlib.Algebra.PresentedMonoid.Basic` (151 lines; 5 definitions/instances, 10 results; Hannah Fechtner)

# Part IV. Divisibility

## 19. Divisibility

### 19.1 Divisibility

*Source:* `Mathlib.Algebra.Divisibility.Basic` (294 lines; 8 definitions/instances, 44 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

## 20. Mapping divisibility across multiplication-preserving homomorphisms

### 20.1 Mapping divisibility across multiplication-preserving homomorphisms

*Source:* `Mathlib.Algebra.Divisibility.Hom` (55 lines; 0 definitions/instances, 9 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

## 21. Divisibility and units

### 21.1 Divisibility and units

*Source:* `Mathlib.Algebra.Divisibility.Units` (268 lines; 2 definitions/instances, 48 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

## 22. Lemmas about the divisibility relation in product (semi)groups

### 22.1 Lemmas about the divisibility relation in product (semi)groups

*Source:* `Mathlib.Algebra.Divisibility.Prod` (50 lines; 2 definitions/instances, 3 results; Johan Commelin)

## 23. Divisibility in finite types

### 23.1 Divisibility in finite types

*Source:* `Mathlib.Algebra.Divisibility.Finite` (24 lines; 1 definitions/instances, 0 results; Johan Commelin)

# Part V. Euclidean Domain

## 24. Euclidean domains

### 24.1 Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Defs` (261 lines; 9 definitions/instances, 16 results; Louis Carlin, Mario Carneiro) · *cites* [MR32592], [MR399081], [MR541021]

## 25. Instances for Euclidean domains

### 25.1 Instances for Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Field` (58 lines; 1 definitions/instances, 4 results; Louis Carlin, Mario Carneiro)

## 26. Instances for Euclidean domains

### 26.1 Instances for Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Int` (39 lines; 1 definitions/instances, 0 results; Louis Carlin, Mario Carneiro)

## 27. Lemmas about Euclidean domains

### 27.1 Lemmas about Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Basic` (444 lines; 4 definitions/instances, 56 results; Louis Carlin, Mario Carneiro)

# Part VI. Prime powers; Racks and Quandles; Finite Support

## 28. Prime powers

### 28.1 Prime powers

*Source:* `Mathlib.Algebra.IsPrimePow` (139 lines; 2 definitions/instances, 19 results; Bhavik Mehta)

## 29. Racks and Quandles

### 29.1 Racks and Quandles

*Source:* `Mathlib.Algebra.Quandle` (721 lines; 36 definitions/instances, 38 results; Kyle Miller) · *cites* [Joyce1982], [FennRourke1992], [crans2017]

- 29.1.1 Universal enveloping group of a rack

## 30. Finite Support

### 30.1 Make `fun_prop` work for finite (multiplicative) support

*Source:* `Mathlib.Algebra.FiniteSupport.Defs` (40 lines; 1 definitions/instances, 1 results; Michael Stoll)

### 30.2 Make `fun_prop` work for finite (multiplicative) support

*Source:* `Mathlib.Algebra.FiniteSupport.Basic` (247 lines; 0 definitions/instances, 31 results; Michael Stoll)

# Part VII. Notation

## 31. Introduction

### 31.1 Notations for operations involving order and algebraic structure

*Source:* `Mathlib.Algebra.Notation` (54 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

## 32. Bracket Notation

### 32.1 Bracket Notation

*Source:* `Mathlib.Algebra.Notation.Bracket` (45 lines; 1 definitions/instances, 0 results; Patrick Lutz, Oliver Nash)

## 33. Typeclasses for algebraic operations

### 33.1 Typeclasses for algebraic operations

*Source:* `Mathlib.Algebra.Notation.Defs` (178 lines; 6 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

## 34. Pi

### 34.1 Notation for algebraic operators on pi types

*Source:* `Mathlib.Algebra.Notation.Pi.Defs` (160 lines; 6 definitions/instances, 23 results; Simon Hudon, Patrick Massot, Eric Wieser)

### 34.2 Very basic algebraic operations on pi types

*Source:* `Mathlib.Algebra.Notation.Pi.Basic` (156 lines; 1 definitions/instances, 21 results; Simon Hudon, Patrick Massot, Eric Wieser)

## 35. Arithmetic operators on (pairwise) product types

### 35.1 Arithmetic operators on (pairwise) product types

*Source:* `Mathlib.Algebra.Notation.Prod` (176 lines; 6 definitions/instances, 28 results; Simon Hudon, Patrick Massot, Yury Kudryashov)

## 36. Support of a function

### 36.1 Support of a function

*Source:* `Mathlib.Algebra.Notation.Support` (239 lines; 1 definitions/instances, 43 results; Yury Kudryashov)

## 37. Indicator function

### 37.1 Indicator function

*Source:* `Mathlib.Algebra.Notation.Indicator` (288 lines; 1 definitions/instances, 43 results; Zhouhang Zhou)

## 38. Finiteness of support

### 38.1 Finiteness of support

*Source:* `Mathlib.Algebra.Notation.FiniteSupport` (30 lines; 0 definitions/instances, 1 results; Oliver Nash)

## 39. Lemmas about inequalities with `1`.

### 39.1 Lemmas about inequalities with `1`.

*Source:* `Mathlib.Algebra.Notation.Lemmas` (60 lines; 0 definitions/instances, 8 results; Yael Dillies)

# Part VIII. Total Monoid Algebras

## 40. Total Monoid Algebras

### 40.1 Total Monoid Algebras

*Source:* `Mathlib.Algebra.TotalMonoidAlgebra.Defs` (569 lines; 28 definitions/instances, 62 results; Yaël Dillies, Bingyu Xia)

- 40.1.1 The multiplication in a total monoid algebra.

# Part IX. Free Monoid

## 41. Free monoid over a given alphabet

### 41.1 Free monoid over a given alphabet

*Source:* `Mathlib.Algebra.FreeMonoid.Basic` (534 lines; 19 definitions/instances, 69 results; Simon Hudon, Yury Kudryashov)

- 41.1.1 Length
- 41.1.2 Induction
- 41.1.3 map
- 41.1.4 reverse

## 42. `List.count` as a bundled homomorphism

### 42.1 `List.count` as a bundled homomorphism

*Source:* `Mathlib.Algebra.FreeMonoid.Count` (95 lines; 5 definitions/instances, 10 results; Yury Kudryashov)

## 43. Relation between the free semigroup and the free monoid

### 43.1 Relation between the free semigroup and the free monoid

*Source:* `Mathlib.Algebra.FreeMonoid.FreeSemigroup` (99 lines; 2 definitions/instances, 6 results; Bhavik Mehta)

## 44. The finite set of symbols in a FreeMonoid element

### 44.1 The finite set of symbols in a FreeMonoid element

*Source:* `Mathlib.Algebra.FreeMonoid.Symbols` (45 lines; 1 definitions/instances, 4 results; Hannah Fechtner)

## 45. Free monoids have unique products

### 45.1 Free monoids have unique products

*Source:* `Mathlib.Algebra.FreeMonoid.UniqueProds` (37 lines; 2 definitions/instances, 0 results; Damiano Testa)

# Part X. Additively-graded multiplicative structures; Additively-graded multiplicative action structures; Tropical

## 46. Additively-graded multiplicative structures

### 46.1 Additively-graded multiplicative structures

*Source:* `Mathlib.Algebra.GradedMonoid` (695 lines; 42 definitions/instances, 43 results; Eric Wieser)

- 46.1.1 Dependent graded products
- 46.1.2 Internally graded monoids
- 46.1.3 Actions
- 46.1.4 Typeclasses
- 46.1.5 Instances for `A 0`
- 46.1.6 Dependent products of graded elements
- 46.1.7 Concrete instances
- 46.1.8 Shorthands for creating instance of the above typeclasses for collections of subobjects

## 47. Additively-graded multiplicative action structures

### 47.1 Additively-graded multiplicative action structures

*Source:* `Mathlib.Algebra.GradedMulAction` (143 lines; 9 definitions/instances, 3 results; Jujian Zhang, Eric Wieser)

- 47.1.1 Internally graded multiplicative actions
- 47.1.2 Typeclasses
- 47.1.3 Shorthands for creating instance of the above typeclasses for collections of subobjects

## 48. Tropical

### 48.1 Tropical algebraic structures

*Source:* `Mathlib.Algebra.Tropical.Basic` (607 lines; 51 definitions/instances, 59 results; Yakov Pechersky)

- 48.1.1 References followed

### 48.2 Order on tropical algebraic structure

*Source:* `Mathlib.Algebra.Tropical.Lattice` (89 lines; 7 definitions/instances, 0 results; Yakov Pechersky)

### 48.3 Tropicalization of finitary operations

*Source:* `Mathlib.Algebra.Tropical.BigOperators` (152 lines; 0 definitions/instances, 16 results; Yakov Pechersky)

# Part XI. Char Zero

## 49. Characteristic zero

### 49.1 Characteristic zero

*Source:* `Mathlib.Algebra.CharZero.Defs` (127 lines; 4 definitions/instances, 13 results; Mario Carneiro)

## 50. Transporting `CharZero` across injective `AddMonoidHom`s

### 50.1 Transporting `CharZero` across injective `AddMonoidHom`s

*Source:* `Mathlib.Algebra.CharZero.AddMonoidHom` (25 lines; 0 definitions/instances, 1 results; Paul Lezeau)

## 51. A characteristic-zero semiring is infinite

### 51.1 A characteristic-zero semiring is infinite

*Source:* `Mathlib.Algebra.CharZero.Infinite` (23 lines; 1 definitions/instances, 0 results; Johan Commelin)

## 52. Lemmas about quotients in characteristic zero

### 52.1 Lemmas about quotients in characteristic zero

*Source:* `Mathlib.Algebra.CharZero.Quotient` (78 lines; 0 definitions/instances, 4 results; Eric Wieser)

# Part XII. Type synonym for linear map convolutive ring and intrinsic star, and 4 further short topics

## 53. Type synonym for linear map convolutive ring and intrinsic star

### 53.1 Type synonym for linear map convolutive ring and intrinsic star

*Source:* `Mathlib.Algebra.WithConv` (182 lines; 17 definitions/instances, 40 results; Monica Omar)

## 54. Non Assoc

### 54.1 Pre-Lie rings and algebras

*Source:* `Mathlib.Algebra.NonAssoc.PreLie.Basic` (128 lines; 8 definitions/instances, 2 results; Nikolas Tapia) · *cites* [chapoton_livernet_2001], [manchon_2011], [oudom_guin_2008]

### 54.2 Lie admissible rings and algebras

*Source:* `Mathlib.Algebra.NonAssoc.LieAdmissible.Defs` (162 lines; 10 definitions/instances, 0 results; Nikolas Tapia) · *cites* [munthe-kaas_lundervold_2013]

- 54.2.1 Main definitions and results

## 55. Quotients of semirings

### 55.1 Quotients of semirings

*Source:* `Mathlib.Algebra.RingQuot` (560 lines; 36 definitions/instances, 29 results; Kim Morrison)

## 56. Free algebras

### 56.1 Free algebras

*Source:* `Mathlib.Algebra.FreeNonUnitalNonAssocAlgebra` (107 lines; 3 definitions/instances, 6 results; Oliver Nash)

## 57. No Zero SMul Divisors

### 57.1 `NoZeroSMulDivisors`

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Defs` (85 lines; 5 definitions/instances, 2 results; Anne Baanen, Yury Kudryashov, Joseph Myers, Heather Macbeth, Kim Morrison, Yaël Dillies)

- 57.1.1 Usage notes

### 57.2 `NoZeroSMulDivisors`

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Basic` (38 lines; 1 definitions/instances, 0 results; Anne Baanen, Yury Kudryashov, Joseph Myers, Heather Macbeth, Kim Morrison, Yaël Dillies)

### 57.3 Pi instances for NoZeroSMulDivisors

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Pi` (42 lines; 2 definitions/instances, 0 results; Anne Baanen, Yaël Dillies)

# Part XIII. Regular

## 58. Regular elements

### 58.1 Regular elements

*Source:* `Mathlib.Algebra.Regular.Basic` (251 lines; 0 definitions/instances, 31 results; Damiano Testa)

## 59. Action of regular elements on a module

### 59.1 Action of regular elements on a module

*Source:* `Mathlib.Algebra.Regular.SMul` (285 lines; 1 definitions/instances, 28 results; Damiano Testa)

## 60. Results about `IsRegular` and `MulOpposite`

### 60.1 Results about `IsRegular` and `MulOpposite`

*Source:* `Mathlib.Algebra.Regular.Opposite` (53 lines; 0 definitions/instances, 6 results; Eric Wieser)

## 61. Results about `IsRegular` and pi types

### 61.1 Results about `IsRegular` and pi types

*Source:* `Mathlib.Algebra.Regular.Pi` (47 lines; 0 definitions/instances, 4 results; Eric Wieser)

## 62. Results about `IsRegular` and `Prod`

### 62.1 Results about `IsRegular` and `Prod`

*Source:* `Mathlib.Algebra.Regular.Prod` (57 lines; 0 definitions/instances, 7 results; Eric Wieser)

## 63. Results about `IsRegular` and `ULift`

### 63.1 Results about `IsRegular` and `ULift`

*Source:* `Mathlib.Algebra.Regular.ULift` (61 lines; 0 definitions/instances, 7 results; Eric Wieser)

## 64. Product of regular elements

### 64.1 Product of regular elements

*Source:* `Mathlib.Algebra.Regular.Pow` (46 lines; 0 definitions/instances, 3 results; Damiano Testa)

## 65. Regular elements

### 65.1 Regular elements

*Source:* `Mathlib.Algebra.Regular.Defs` (65 lines; 4 definitions/instances, 1 results; Damiano Testa)

# Part XIV. Torsor; Add Const Map

## 66. Torsor

### 66.1 Torsors of group actions

*Source:* `Mathlib.Algebra.Torsor.Defs` (292 lines; 7 definitions/instances, 31 results; Joseph Myers, Yury Kudryashov)

### 66.2 Torsors of group actions

*Source:* `Mathlib.Algebra.Torsor.Basic` (295 lines; 6 definitions/instances, 33 results; Joseph Myers, Yury Kudryashov)

## 67. Add Const Map

### 67.1 Maps (semi)conjugating a shift to a shift

*Source:* `Mathlib.Algebra.AddConstMap.Basic` (517 lines; 23 definitions/instances, 56 results; Yury Kudryashov)

- 67.1.1 Properties of `AddConstMapClass` maps
- 67.1.2 Coercion to function
- 67.1.3 Constructions about `G →+c[a, b] H`
- 67.1.4 Additive action on `G →+c[a, b] H`
- 67.1.5 Monoid structure on endomorphisms `G →+c[a, a] G`
- 67.1.6 Multiplicative action on `(b : H) × (G →+c[a, b] H)`

### 67.2 Equivalences conjugating `(· + a)` to `(· + b)`

*Source:* `Mathlib.Algebra.AddConstMap.Equiv` (174 lines; 17 definitions/instances, 17 results; Yury Kudryashov)

# Part XV. Group With Zero

## 68. Typeclasses for groups with an adjoined zero element, and 17 further short topics

### 68.1 Typeclasses for groups with an adjoined zero element

*Source:* `Mathlib.Algebra.GroupWithZero.Defs` (332 lines; 15 definitions/instances, 39 results; Johan Commelin)

### 68.2 The natural numbers form a cancellative `CommMonoidWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Nat` (55 lines; 7 definitions/instances, 0 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 68.3 Results about `IsRegular` and `0`

*Source:* `Mathlib.Algebra.GroupWithZero.Regular` (113 lines; 0 definitions/instances, 18 results; Damiano Testa)

### 68.4 `NeZero 1` in a nontrivial `MulZeroOneClass`.

*Source:* `Mathlib.Algebra.GroupWithZero.NeZero` (62 lines; 1 definitions/instances, 3 results; Johan Commelin)

### 68.5 Lifting groups with zero along injective/surjective maps

*Source:* `Mathlib.Algebra.GroupWithZero.InjSurj` (213 lines; 14 definitions/instances, 4 results; Johan Commelin)

### 68.6 Groups with an adjoined zero element

*Source:* `Mathlib.Algebra.GroupWithZero.Basic` (547 lines; 11 definitions/instances, 80 results; Johan Commelin)

### 68.7 Pi instances for groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pi` (81 lines; 6 definitions/instances, 5 results; Eric Wieser)

### 68.8 Idempotent elements of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Idempotent` (48 lines; 1 definitions/instances, 3 results; Christopher Hoskin)

### 68.9 Monoid with zero and group with zero homomorphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Hom` (270 lines; 15 definitions/instances, 31 results; Eric Wieser)

### 68.10 `ULift` instances for groups and monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.ULift` (50 lines; 5 definitions/instances, 0 results; Kim Morrison)

### 68.11 Isomorphisms of monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Equiv` (70 lines; 4 definitions/instances, 6 results; Yaël Dillies)

### 68.12 Opposites of groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Opposite` (112 lines; 15 definitions/instances, 3 results; Kenny Lau)

### 68.13 Indicator functions and support of a function in groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Indicator` (181 lines; 0 definitions/instances, 31 results; Zhouhang Zhou, Yury Kudryashov)

### 68.14 Associated elements.

*Source:* `Mathlib.Algebra.GroupWithZero.Associated` (774 lines; 24 definitions/instances, 120 results; Johannes Hölzl, Jens Wagemaker)

### 68.15 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.GroupWithZero.TransferInstance` (63 lines; 5 definitions/instances, 0 results; Johannes Hölzl)

### 68.16 Torsion-free monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Torsion` (55 lines; 1 definitions/instances, 1 results; Kenny Lau, Xavier Roblot)

### 68.17 Lemmas about semiconjugate elements in a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Semiconj` (89 lines; 0 definitions/instances, 14 results; Johan Commelin)

### 68.18 Lemmas about commuting elements in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Commute` (112 lines; 0 definitions/instances, 16 results; Johan Commelin)

## 69. Units

### 69.1 Lemmas about units in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Basic` (540 lines; 6 definitions/instances, 110 results; Johan Commelin)

### 69.2 Further lemmas about units in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Lemmas` (186 lines; 3 definitions/instances, 16 results; Johan Commelin)

### 69.3 Multiplication by a nonzero element in a `GroupWithZero` is a permutation.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Equiv` (77 lines; 5 definitions/instances, 2 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 69.4 Fintype instances relating to units

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Fintype` (61 lines; 3 definitions/instances, 6 results; Mario Carneiro)

## 70. Theorems about invertible elements in a `GroupWithZero`, and 8 further short topics

### 70.1 Theorems about invertible elements in a `GroupWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Invertible` (97 lines; 4 definitions/instances, 9 results; Anne Baanen)

### 70.2 Center of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Center` (64 lines; 0 definitions/instances, 6 results; Eric Wieser, Jireh Loreaux)

### 70.3 Divisibility in groups with zero.

*Source:* `Mathlib.Algebra.GroupWithZero.Divisibility` (209 lines; 3 definitions/instances, 23 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

### 70.4 Adjoining a zero to a group

*Source:* `Mathlib.Algebra.GroupWithZero.WithZero` (548 lines; 37 definitions/instances, 59 results; Mario Carneiro, Johan Commelin)

- 70.4.1 Exponential and logarithm

### 70.5 Products of monoids with zero, groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Prod` (81 lines; 7 definitions/instances, 1 results; Eric Wieser, Yaël Dillies)

- 70.5.1 Multiplication and division as homomorphisms

### 70.6 Homomorphisms for products of groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.ProdHom` (172 lines; 4 definitions/instances, 20 results; Yakov Pechersky)

### 70.7 Conjugacy in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Conj` (38 lines; 0 definitions/instances, 2 results; Aaron Anderson)

### 70.8 Group with zero instances for `FunLike` types

*Source:* `Mathlib.Algebra.GroupWithZero.FunLike` (106 lines; 8 definitions/instances, 0 results; Moritz Doll)

### 70.9 Transfer group with zero structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.GroupWithZero.Shrink` (37 lines; 4 definitions/instances, 0 results; Kim Morrison)

## 71. Submonoid

### 71.1 Submagmas with zero inherit cancellations

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.CancelMulZero` (37 lines; 3 definitions/instances, 0 results; Dexin Zhang)

### 71.2 Submonoid of primal elements

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Primal` (28 lines; 1 definitions/instances, 0 results; Junyan Xu)

### 71.3 Instances for the range submonoid of a monoid with zero hom

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Instances` (65 lines; 5 definitions/instances, 2 results; Yakov Pechersky)

### 71.4 Submonoids in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Pointwise` (155 lines; 1 definitions/instances, 25 results; Eric Wieser)

## 72. The range of a MonoidWithZeroHom; Subgroups in a group with zero; Pointwise

### 72.1 The range of a MonoidWithZeroHom

*Source:* `Mathlib.Algebra.GroupWithZero.Range` (348 lines; 9 definitions/instances, 32 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 72.2 Subgroups in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Subgroup` (152 lines; 2 definitions/instances, 23 results; Eric Wieser)

### 72.3 Pointwise operations of sets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Set.Basic` (67 lines; 0 definitions/instances, 9 results; Johan Commelin, Floris van Doorn)

### 72.4 Pointwise operations of finsets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Finset` (82 lines; 0 definitions/instances, 12 results; Yaël Dillies, Bhavik Mehta)

### 72.5 Cardinality of sets under pointwise group with zero operations

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Set.Card` (37 lines; 0 definitions/instances, 2 results; Yaël Dillies)

## 73. Action

### 73.1 Definitions of group actions

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Defs` (454 lines; 37 definitions/instances, 21 results; Chris Hughes, Yury Kudryashov)

### 73.2 Scalar actions on and by `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Opposite` (84 lines; 6 definitions/instances, 0 results; Eric Wieser)

- 73.2.1 Actions _on_ the opposite type
- 73.2.2 Actions _by_ the opposite type (right actions)

### 73.3 Zero-related `•` instances on group-like morphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Hom` (109 lines; 12 definitions/instances, 6 results; Eric Wieser)

### 73.4 Results about `IsSMulRegular` for `MonoidWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Regular` (67 lines; 0 definitions/instances, 7 results; Damiano Testa)

### 73.5 Multiplicative actions with zero on and by `Mˣ`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Units` (129 lines; 6 definitions/instances, 10 results; Eric Wieser)

- 73.5.1 See also
- 73.5.2 Action of the units of `M` on a type `α`

### 73.6 Group actions and (endo)morphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Action.End` (86 lines; 6 definitions/instances, 1 results; Chris Hughes, Yury Kudryashov)

### 73.7 Prod instances for multiplicative actions with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Prod` (107 lines; 8 definitions/instances, 2 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 73.7.1 See also
- 73.7.2 Scalar multiplication as a homomorphism

### 73.8 Pi instances for multiplicative actions with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pi` (124 lines; 12 definitions/instances, 3 results; Simon Hudon, Patrick Massot)

- 73.8.1 See also

### 73.9 `SMul` instances for `FunLike` types

*Source:* `Mathlib.Algebra.GroupWithZero.Action.FunLike` (40 lines; 2 definitions/instances, 0 results; Moritz Doll)

### 73.10 Transfer algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Algebra.GroupWithZero.Action.TransferInstance` (71 lines; 5 definitions/instances, 0 results; Yaël Dillies)

### 73.11 Definitions of group actions

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Basic` (122 lines; 3 definitions/instances, 6 results; Chris Hughes, Yury Kudryashov)

### 73.12 The center of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Center` (36 lines; 1 definitions/instances, 0 results; Kexing Ying)

### 73.13 Pointwise operations of sets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pointwise.Set` (190 lines; 5 definitions/instances, 26 results; Yaël Dillies)

### 73.14 Conjugation action of a group with zero on itself

*Source:* `Mathlib.Algebra.GroupWithZero.Action.ConjAct` (46 lines; 4 definitions/instances, 2 results; Eric Wieser)

### 73.15 Pointwise operations of finsets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pointwise.Finset` (199 lines; 5 definitions/instances, 27 results; Yaël Dillies, Bhavik Mehta)

## 74. Non-zero divisors and smul-divisors

### 74.1 Non-zero divisors and smul-divisors

*Source:* `Mathlib.Algebra.GroupWithZero.NonZeroDivisors` (464 lines; 11 definitions/instances, 67 results; Kenny Lau, Devon Tuma, Oliver Nash)

# Part XVI. Stabilizer of a set under a pointwise action; Free Abelian Group; Dual numbers

## 75. Stabilizer of a set under a pointwise action

### 75.1 Stabilizer of a set under a pointwise action

*Source:* `Mathlib.Algebra.Pointwise.Stabilizer` (261 lines; 0 definitions/instances, 32 results; Yaël Dillies)

- 75.1.1 Stabilizer of a set
- 75.1.2 Stabilizer of a subgroup
- 75.1.3 Stabilizer of a finset
- 75.1.4 Stabilizer of a finite set
- 75.1.5 Stabilizer in a commutative group

## 76. Free Abelian Group

### 76.1 Isomorphism between `FreeAddCommGroup X` and `X →₀ ℤ`

*Source:* `Mathlib.Algebra.FreeAbelianGroup.Finsupp` (227 lines; 5 definitions/instances, 22 results; Johan Commelin)

### 76.2 Free abelian groups have unique sums

*Source:* `Mathlib.Algebra.FreeAbelianGroup.UniqueSums` (24 lines; 1 definitions/instances, 0 results; Yaël Dillies, Paul Lezeau)

## 77. Dual numbers

### 77.1 Dual numbers

*Source:* `Mathlib.Algebra.DualNumber` (233 lines; 4 definitions/instances, 22 results; Eric Wieser)

# Part XVII. Skew Monoid Algebra

## 78. Skew Monoid Algebras

### 78.1 Skew Monoid Algebras

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Basic` (1279 lines; 56 definitions/instances, 122 results; María Inés de Frutos Fernández, Xavier Généreux)

## 79. Modifying skew monoid algebra at exactly one point

### 79.1 Modifying skew monoid algebra at exactly one point

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Single` (132 lines; 2 definitions/instances, 14 results; María Inés de Frutos Fernández, Xavier Généreux)

## 80. Lemmas about the support of an element of a skew monoid algebra

### 80.1 Lemmas about the support of an element of a skew monoid algebra

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Support` (144 lines; 0 definitions/instances, 14 results; Xavier Généreux, María Inés de Frutos Fernández)

## 81. Lemmas about different kinds of "lifts" to `SkewMonoidAlgebra`.

### 81.1 Lemmas about different kinds of "lifts" to `SkewMonoidAlgebra`.

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Lift` (236 lines; 8 definitions/instances, 18 results; María Inés de Frutos Fernández, Xavier Généreux)

# Part XVIII. Univariate skew polynomials

## 82. Univariate skew polynomials

### 82.1 Univariate skew polynomials

*Source:* `Mathlib.Algebra.SkewPolynomial.Basic` (737 lines; 13 definitions/instances, 128 results; Xavier Généreux, María Inés de Frutos-Fernández) · *cites* [Papikian2023]

# Part XIX. Continued Fractions

## 83. Basic Definitions/Theorems for Continued Fractions

### 83.1 Basic Definitions/Theorems for Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Basic` (343 lines; 35 definitions/instances, 2 results; Kevin Kappelmann)

- 83.1.1 Summary
- 83.1.2 Computation of Convergents

## 84. Basic Translation Lemmas Between Functions Defined for Continued Fractions

### 84.1 Basic Translation Lemmas Between Functions Defined for Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Translations` (160 lines; 0 definitions/instances, 31 results; Kevin Kappelmann)

- 84.1.1 Summary
- 84.1.2 Translations Between General Access Functions
- 84.1.3 Translations Between Computational Functions

## 85. Recurrence Lemmas for the Continuants (`conts`) Function of Continued Fractions

### 85.1 Recurrence Lemmas for the Continuants (`conts`) Function of Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.ContinuantsRecurrence` (72 lines; 0 definitions/instances, 5 results; Kevin Kappelmann)

- 85.1.1 Summary

## 86. Stabilisation of gcf Computations Under Termination

### 86.1 Stabilisation of gcf Computations Under Termination

*Source:* `Mathlib.Algebra.ContinuedFractions.TerminatedStable` (93 lines; 0 definitions/instances, 10 results; Kevin Kappelmann)

- 86.1.1 Summary

## 87. Equivalence of Recursive and Direct Computations of Convergents of Generalized Continued Fractions

### 87.1 Equivalence of Recursive and Direct Computations of Convergents of Generalized Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.ConvergentsEquiv` (388 lines; 2 definitions/instances, 12 results; Kevin Kappelmann)

- 87.1.1 Summary

## 88. Determinant Formula for Generalized Continued Fraction

### 88.1 Determinant Formula for Generalized Continued Fraction

*Source:* `Mathlib.Algebra.ContinuedFractions.Determinant` (92 lines; 0 definitions/instances, 3 results; Kevin Kappelmann)

## 89. Euler continued fraction

### 89.1 Euler continued fraction

*Source:* `Mathlib.Algebra.ContinuedFractions.Euler` (357 lines; 3 definitions/instances, 28 results; Emlis)

## 90. Computation

### 90.1 Computable Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Basic` (192 lines; 10 definitions/instances, 2 results; Kevin Kappelmann)

- 90.1.1 Summary

### 90.2 Basic Translation Lemmas Between Structures Defined for Computing Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Translations` (333 lines; 0 definitions/instances, 24 results; Kevin Kappelmann)

- 90.2.1 Summary
- 90.2.2 Recurrences and Inversion Lemmas for `IntFractPair.stream`
- 90.2.3 Translation of the Head Term
- 90.2.4 Translation of the Sequences

### 90.3 Correctness of Terminating Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.CorrectnessTerminating` (243 lines; 1 definitions/instances, 6 results; Kevin Kappelmann)

- 90.3.1 Summary

### 90.4 Approximations for Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Approximations` (490 lines; 2 definitions/instances, 21 results; Kevin Kappelmann)

- 90.4.1 Summary
- 90.4.2 Approximation of Error Term

### 90.5 Termination of Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.TerminatesIffRat` (321 lines; 0 definitions/instances, 20 results; Kevin Kappelmann)

- 90.5.1 Terminating Continued Fractions Are Rational
- 90.5.2 Technical Translation Lemmas
- 90.5.3 Continued Fractions of Rationals Terminate

### 90.6 Corollaries From Approximation Lemmas (`Algebra.ContinuedFractions.Computation.Approximations`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.ApproximationCorollaries` (124 lines; 0 definitions/instances, 4 results; Kevin Kappelmann)

- 90.6.1 Summary
- 90.6.2 Convergence

# Part XX. Big Operators

## 91. Results about big operators over intervals

### 91.1 Results about big operators over intervals

*Source:* `Mathlib.Algebra.BigOperators.Intervals` (275 lines; 0 definitions/instances, 31 results; Johannes Hölzl)

## 92. Summation by parts

### 92.1 Summation by parts

*Source:* `Mathlib.Algebra.BigOperators.Module` (87 lines; 0 definitions/instances, 4 results; Dylan MacKenzie)

## 93. Group

### 93.1 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Defs` (113 lines; 2 definitions/instances, 6 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 93.2 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Basic` (528 lines; 0 definitions/instances, 65 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 93.3 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Lemmas` (231 lines; 0 definitions/instances, 21 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 93.4 Sums and products over multisets

*Source:* `Mathlib.Algebra.BigOperators.Group.Multiset.Defs` (127 lines; 1 definitions/instances, 15 results; Mario Carneiro)

### 93.5 Sums and products over multisets

*Source:* `Mathlib.Algebra.BigOperators.Group.Multiset.Basic` (242 lines; 2 definitions/instances, 36 results; Mario Carneiro)

### 93.6 Sums/products over integer intervals

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Interval` (61 lines; 0 definitions/instances, 4 results; Chris Birkbeck)

### 93.7 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Defs` (911 lines; 3 definitions/instances, 77 results; Johannes Hölzl)

- 93.7.1 `Additive`, `Multiplicative`

### 93.8 Products over `univ.pi`

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Pi` (43 lines; 0 definitions/instances, 1 results; Johannes Hölzl)

### 93.9 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Basic` (1178 lines; 0 definitions/instances, 155 results; Johannes Hölzl)

### 93.10 Interaction of big operators with piecewise functions

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Piecewise` (332 lines; 0 definitions/instances, 42 results; Johannes Hölzl)

### 93.11 Interaction of big operators with indicator functions

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Indicator` (92 lines; 0 definitions/instances, 7 results; Johannes Hölzl)

### 93.12 Product and sums indexed by finite sets in sigma types.

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Sigma` (138 lines; 0 definitions/instances, 14 results; Johannes Hölzl)

### 93.13 Sums and products over preimages of finite sets.

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Preimage` (49 lines; 0 definitions/instances, 3 results; Johannes Hölzl)

### 93.14 Miscellaneous lemmas on big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Lemmas` (65 lines; 0 definitions/instances, 4 results; Johannes Hölzl)

### 93.15 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Powerset` (69 lines; 0 definitions/instances, 4 results; Johannes Hölzl)

### 93.16 Sum of gaps

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Gaps` (75 lines; 0 definitions/instances, 3 results; Yizheng Zhu)

## 94. Lemmas about products and sums over finite sets in `Option α`

### 94.1 Lemmas about products and sums over finite sets in `Option α`

*Source:* `Mathlib.Algebra.BigOperators.Option` (48 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

## 95. Big operators for `NatAntidiagonal`

### 95.1 Big operators for `NatAntidiagonal`

*Source:* `Mathlib.Algebra.BigOperators.NatAntidiagonal` (68 lines; 0 definitions/instances, 6 results; Aaron Anderson)

## 96. Results about mapping big operators across ring equivalences

### 96.1 Results about mapping big operators across ring equivalences

*Source:* `Mathlib.Algebra.BigOperators.RingEquiv` (55 lines; 0 definitions/instances, 7 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

## 97. Lemmas on `Finset.sum` and `Finset.prod` involving `Finset.sym2` or `Finset.sym`.

### 97.1 Lemmas on `Finset.sum` and `Finset.prod` involving `Finset.sym2` or `Finset.sym`.

*Source:* `Mathlib.Algebra.BigOperators.Sym` (38 lines; 0 definitions/instances, 2 results; Eric Wieser)

## 98. Sums in `WithTop`

### 98.1 Sums in `WithTop`

*Source:* `Mathlib.Algebra.BigOperators.WithTop` (126 lines; 0 definitions/instances, 16 results; Zhouhang Zhou, Yaël Dillies)

## 99. Products of associated, prime, and irreducible elements.

### 99.1 Products of associated, prime, and irreducible elements.

*Source:* `Mathlib.Algebra.BigOperators.Associated` (235 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Jens Wagemaker, Anne Baanen)

## 100. Results about big operators with values in a field

### 100.1 Results about big operators with values in a field

*Source:* `Mathlib.Algebra.BigOperators.Field` (61 lines; 0 definitions/instances, 7 results; Bhavik Mehta, Daniel Weber)

## 101. Finite products and sums over types and sets

### 101.1 Finite products and sums over types and sets

*Source:* `Mathlib.Algebra.BigOperators.Finprod` (1413 lines; 1 definitions/instances, 154 results; Kexing Ying, Kevin Buzzard, Yury Kudryashov)

- 101.1.1 Definition and relation to `Finset.sum` and `Finset.prod`
- 101.1.2 Distributivity w.r.t. addition, subtraction, and (scalar) multiplication
- 101.1.3 `∏ᶠ x ∈ s, f x` and set operations
- 101.1.4 Some API for `fun a ↦ f a ^ count a s` on multisets

## 102. Group With Zero

### 102.1 Big operators on a finset in groups with zero

*Source:* `Mathlib.Algebra.BigOperators.GroupWithZero.Finset` (88 lines; 0 definitions/instances, 11 results; Johannes Hölzl)

### 102.2 Lemmas about group actions on big operators

*Source:* `Mathlib.Algebra.BigOperators.GroupWithZero.Action` (144 lines; 0 definitions/instances, 14 results; Yury Kudryashov)

## 103. Big operators for Pi Types

### 103.1 Big operators for Pi Types

*Source:* `Mathlib.Algebra.BigOperators.Pi` (242 lines; 1 definitions/instances, 23 results; Simon Hudon, Patrick Massot)

## 104. Ring

### 104.1 Big operators on a list in rings

*Source:* `Mathlib.Algebra.BigOperators.Ring.List` (107 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 104.2 Lemmas about `Multiset.sum` and `Multiset.prod` requiring extra algebra imports

*Source:* `Mathlib.Algebra.BigOperators.Ring.Multiset` (103 lines; 0 definitions/instances, 11 results; Chris Hughes, Bhavik Mehta, Eric Wieser)

### 104.3 Results about big operators with values in a (semi)ring

*Source:* `Mathlib.Algebra.BigOperators.Ring.Finset` (394 lines; 0 definitions/instances, 48 results; Johannes Hölzl)

### 104.4 Big operators on a finset in the natural numbers

*Source:* `Mathlib.Algebra.BigOperators.Ring.Nat` (61 lines; 0 definitions/instances, 3 results; Pim Otte)

## 105. Average over a finset

### 105.1 Average over a finset

*Source:* `Mathlib.Algebra.BigOperators.Expect` (453 lines; 1 definitions/instances, 60 results; Yaël Dillies, Bhavik Mehta)

## 106. Balancing a function

### 106.1 Balancing a function

*Source:* `Mathlib.Algebra.BigOperators.Balance` (64 lines; 1 definitions/instances, 9 results; Yaël Dillies, Bhavik Mehta)

## 107. Big operators and `Fin`

### 107.1 Big operators and `Fin`

*Source:* `Mathlib.Algebra.BigOperators.Fin` (796 lines; 4 definitions/instances, 86 results; Yury Kudryashov, Anne Baanen)

- 107.1.1 Products over intervals: `Fin.cast`
- 107.1.2 Products over intervals: `Fin.castLE`
- 107.1.3 Products over intervals: `Fin.castAdd`
- 107.1.4 Products over intervals: `Fin.castSucc`
- 107.1.5 Products over intervals: `Fin.succ`

## 108. Finsupp

### 108.1 Big operators for finsupps

*Source:* `Mathlib.Algebra.BigOperators.Finsupp.Basic` (663 lines; 2 definitions/instances, 90 results; Kenny Lau)

- 108.1.1 Declarations about `Finsupp.sum` and `Finsupp.prod`

### 108.2 `Finsupp.sum` and `Finsupp.prod` over `Fin`

*Source:* `Mathlib.Algebra.BigOperators.Finsupp.Fin` (66 lines; 1 definitions/instances, 5 results; Bolton Bailey)

## 109. Congruence modulo natural and integer numbers for big operators

### 109.1 Congruence modulo natural and integer numbers for big operators

*Source:* `Mathlib.Algebra.BigOperators.ModEq` (215 lines; 0 definitions/instances, 40 results; Yury Kudryashov)

# Part XXI. Ring

## 110. Semirings and rings, and 40 further short topics

### 110.1 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Defs` (589 lines; 47 definitions/instances, 34 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

- 110.1.1 `Distrib` class
- 110.1.2 Classes of semirings and rings
- 110.1.3 Semirings
- 110.1.4 Rings

### 110.2 `PUnit` is a commutative ring

*Source:* `Mathlib.Algebra.Ring.PUnit` (41 lines; 2 definitions/instances, 0 results; Kenny Lau)

### 110.3 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Semiconj` (92 lines; 0 definitions/instances, 10 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.4 Extensionality lemmas for rings and similar structures

*Source:* `Mathlib.Algebra.Ring.Ext` (460 lines; 0 definitions/instances, 39 results; Raghuram Sundararajan)

- 110.4.1 Distrib
- 110.4.2 NonUnitalNonAssocSemiring
- 110.4.3 NonUnitalSemiring
- 110.4.4 NonAssocSemiring and its ancestors
- 110.4.5 NonUnitalNonAssocRing
- 110.4.6 NonUnitalRing
- 110.4.7 NonAssocRing and its ancestors
- 110.4.8 Semiring
- 110.4.9 Ring
- 110.4.10 NonUnitalNonAssocCommSemiring
- 110.4.11 NonUnitalCommSemiring
- 110.4.12 NonUnitalNonAssocCommRing
- 110.4.13 NonUnitalCommRing
- 110.4.14 CommSemiring
- 110.4.15 CommRing

### 110.5 The natural numbers form a semiring

*Source:* `Mathlib.Algebra.Ring.Nat` (66 lines; 10 definitions/instances, 0 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 110.6 Lemmas about regular elements in rings.

*Source:* `Mathlib.Algebra.Ring.Regular` (83 lines; 0 definitions/instances, 7 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.7 Instances for `grind`.

*Source:* `Mathlib.Algebra.Ring.GrindInstances` (115 lines; 4 definitions/instances, 1 results; Kim Morrison)

### 110.8 Idempotent elements of a ring

*Source:* `Mathlib.Algebra.Ring.Idempotent` (151 lines; 1 definitions/instances, 19 results; Christopher Hoskin)

### 110.9 Pulling back rings along injective maps, and pushing them forward along surjective maps

*Source:* `Mathlib.Algebra.Ring.InjSurj` (524 lines; 45 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.10 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Basic` (308 lines; 11 definitions/instances, 37 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.11 Pulling back rings along injective maps, and pushing them forward along surjective maps

*Source:* `Mathlib.Algebra.Ring.Hom.InjSurj` (31 lines; 0 definitions/instances, 1 results; Amelia Livingston, Jireh Loreaux)

### 110.12 Homomorphisms of semirings and rings

*Source:* `Mathlib.Algebra.Ring.Hom.Defs` (682 lines; 30 definitions/instances, 78 results; Amelia Livingston, Jireh Loreaux)

### 110.13 Theorems about additively and multiplicatively invertible elements in rings

*Source:* `Mathlib.Algebra.Ring.Invertible` (142 lines; 3 definitions/instances, 17 results; Anne Baanen)

### 110.14 Units in semirings and rings

*Source:* `Mathlib.Algebra.Ring.Units` (142 lines; 2 definitions/instances, 20 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.15 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Commute` (266 lines; 1 definitions/instances, 43 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.16 Torsion-free rings

*Source:* `Mathlib.Algebra.Ring.Torsion` (47 lines; 0 definitions/instances, 3 results; Kim Morrison)

### 110.17 Centralizers of rings

*Source:* `Mathlib.Algebra.Ring.Centralizer` (37 lines; 0 definitions/instances, 2 results; Thomas Browning, Jireh Loreaux)

### 110.18 (Semi)ring equivs

*Source:* `Mathlib.Algebra.Ring.Equiv` (1026 lines; 39 definitions/instances, 118 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 110.19 Propositional typeclasses on several ring homs

*Source:* `Mathlib.Algebra.Ring.CompTypeclasses` (186 lines; 14 definitions/instances, 8 results; Frédéric Dupuis, Heather Macbeth)

### 110.20 `ULift` instances for ring

*Source:* `Mathlib.Algebra.Ring.ULift` (140 lines; 22 definitions/instances, 9 results; Kim Morrison)

### 110.21 Pi instances for ring

*Source:* `Mathlib.Algebra.Ring.Pi` (199 lines; 26 definitions/instances, 2 results; Simon Hudon, Patrick Massot)

### 110.22 Ring structures on the multiplicative opposite

*Source:* `Mathlib.Algebra.Ring.Opposite` (286 lines; 44 definitions/instances, 6 results; Kenny Lau)

### 110.23 Adjoining a zero to a semiring

*Source:* `Mathlib.Algebra.Ring.WithZero` (44 lines; 4 definitions/instances, 0 results; Mario Carneiro, Johan Commelin)

### 110.24 Associated elements in rings

*Source:* `Mathlib.Algebra.Ring.Associated` (38 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Jens Wagemaker)

### 110.25 Even and odd elements in rings

*Source:* `Mathlib.Algebra.Ring.Parity` (462 lines; 2 definitions/instances, 108 results; Damiano Testa)

- 110.25.1 See also

### 110.26 Ring automorphisms

*Source:* `Mathlib.Algebra.Ring.Aut` (98 lines; 6 definitions/instances, 6 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 110.27 Ring instances for `FunLike` types

*Source:* `Mathlib.Algebra.Ring.FunLike` (235 lines; 20 definitions/instances, 0 results; Moritz Doll)

### 110.28 Rings and `Fin`

*Source:* `Mathlib.Algebra.Ring.Fin` (35 lines; 1 definitions/instances, 0 results; Anne Baanen)

### 110.29 Centers of rings

*Source:* `Mathlib.Algebra.Ring.Center` (78 lines; 0 definitions/instances, 5 results; Eric Wieser, Jireh Loreaux)

### 110.30 Characteristic zero rings

*Source:* `Mathlib.Algebra.Ring.CharZero` (126 lines; 3 definitions/instances, 13 results; Mario Carneiro)

### 110.31 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Ring.TransferInstance` (175 lines; 15 definitions/instances, 3 results; Johannes Hölzl)

### 110.32 Semiring, ring etc. structures on `R × S`

*Source:* `Mathlib.Algebra.Ring.Prod` (353 lines; 28 definitions/instances, 28 results; Johannes Hölzl, Chris Hughes, Mario Carneiro, Yury Kudryashov)

### 110.33 Transfer ring structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Ring.Shrink` (66 lines; 16 definitions/instances, 0 results; Kim Morrison)

### 110.34 Multiplication on the left/right as additive automorphisms

*Source:* `Mathlib.Algebra.Ring.AddAut` (51 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

### 110.35 Associator in a ring

*Source:* `Mathlib.Algebra.Ring.Associator` (137 lines; 4 definitions/instances, 12 results; Bernhard Reinke)

### 110.36 Identities

*Source:* `Mathlib.Algebra.Ring.Identities` (76 lines; 0 definitions/instances, 6 results; Bryan Gin-ge Chen, Kevin Lacker)

### 110.37 Boolean rings

*Source:* `Mathlib.Algebra.Ring.BooleanRing` (580 lines; 33 definitions/instances, 67 results; Bryan Gin-ge Chen, Yaël Dillies)

- 110.37.1 Turning a Boolean ring into a Boolean algebra
- 110.37.2 Turning a Boolean algebra into a Boolean ring
- 110.37.3 Equivalence between Boolean rings and Boolean algebras

### 110.38 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Pointwise.Set` (57 lines; 1 definitions/instances, 2 results; Johan Commelin, Floris van Doorn)

### 110.39 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Pointwise.Finset` (64 lines; 1 definitions/instances, 2 results; Yaël Dillies)

### 110.40 Lemmas about additive closures of `Subsemigroup`.

*Source:* `Mathlib.Algebra.Ring.Submonoid.Basic` (50 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 110.41 Elementwise monoid structure of additive submonoids

*Source:* `Mathlib.Algebra.Ring.Submonoid.Pointwise` (289 lines; 7 definitions/instances, 34 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 110.42 Additive subgroups of rings

*Source:* `Mathlib.Algebra.Ring.Subgroup` (53 lines; 1 definitions/instances, 2 results; Junyan Xu)

### 110.43 Partial sums of geometric series in a ring

*Source:* `Mathlib.Algebra.Ring.GeomSum` (369 lines; 0 definitions/instances, 54 results; Neil Strickland)

### 110.44 Lemmas about divisibility in rings

*Source:* `Mathlib.Algebra.Ring.Divisibility.Basic` (184 lines; 1 definitions/instances, 19 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 110.45 Lemmas about divisibility in rings

*Source:* `Mathlib.Algebra.Ring.Divisibility.Lemmas` (145 lines; 0 definitions/instances, 16 results; Oliver Nash)

## 111. Int

### 111.1 The integers are a ring

*Source:* `Mathlib.Algebra.Ring.Int.Defs` (94 lines; 9 definitions/instances, 3 results; Jeremy Avigad)

- 111.1.1 Extra instances to short-circuit type class resolution

### 111.2 Basic lemmas for `ℤˣ`.

*Source:* `Mathlib.Algebra.Ring.Int.Units` (39 lines; 0 definitions/instances, 2 results; Jeremy Avigad)

### 111.3 Basic parity lemmas for the ring `ℤ`

*Source:* `Mathlib.Algebra.Ring.Int.Parity` (174 lines; 1 definitions/instances, 45 results; Jeremy Avigad)

### 111.4 `ℤ` is not a field

*Source:* `Mathlib.Algebra.Ring.Int.Field` (18 lines; 0 definitions/instances, 1 results; Andrew Yang)

## 112. The rational numbers are a commutative ring, and 4 further short topics

### 112.1 The rational numbers are a commutative ring

*Source:* `Mathlib.Algebra.Ring.Rat` (97 lines; 6 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro)

- 112.1.1 Instances
- 112.1.2 Extra instances to short-circuit type class resolution
- 112.1.3 Miscellaneous lemmas

### 112.2 Non-zero divisors in a ring

*Source:* `Mathlib.Algebra.Ring.NonZeroDivisors` (141 lines; 0 definitions/instances, 24 results; Yakov Pechersky)

### 112.3 Minimal Axioms for a Ring

*Source:* `Mathlib.Algebra.Ring.MinimalAxioms` (92 lines; 2 definitions/instances, 0 results; Chris Hughes)

### 112.4 Integer powers of (-1)

*Source:* `Mathlib.Algebra.Ring.NegOnePow` (126 lines; 1 definitions/instances, 20 results; Joël Riou, Johan Commelin)

### 112.5 Periodicity

*Source:* `Mathlib.Algebra.Ring.Periodic` (424 lines; 3 definitions/instances, 90 results; Benjamin Davidson)

- 112.5.1 Antiperiodicity

## 113. Action

### 113.1 Actions by nonnegative rational numbers

*Source:* `Mathlib.Algebra.Ring.Action.Rat` (46 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

- 113.1.1 Scalar multiplication

### 113.2 Group action on rings

*Source:* `Mathlib.Algebra.Ring.Action.Basic` (107 lines; 5 definitions/instances, 2 results; Kenny Lau)

- 113.2.1 Note

### 113.3 Group action on fields

*Source:* `Mathlib.Algebra.Ring.Action.Field` (29 lines; 0 definitions/instances, 1 results; Kenny Lau)

### 113.4 Instances of `MulSemiringAction` for subobjects

*Source:* `Mathlib.Algebra.Ring.Action.Subobjects` (45 lines; 3 definitions/instances, 0 results; Eric Wieser)

### 113.5 Subrings invariant under an action

*Source:* `Mathlib.Algebra.Ring.Action.Invariant` (66 lines; 3 definitions/instances, 2 results; Eric Wieser)

### 113.6 The subgroup of fixed points of an action

*Source:* `Mathlib.Algebra.Ring.Action.Submonoid` (55 lines; 2 definitions/instances, 3 results; David Ang)

### 113.7 If a group acts multiplicatively on a semiring, each group element acts by a ring automorphism.

*Source:* `Mathlib.Algebra.Ring.Action.Group` (52 lines; 2 definitions/instances, 0 results; Kenny Lau)

### 113.8 Ring automorphisms

*Source:* `Mathlib.Algebra.Ring.Action.End` (70 lines; 3 definitions/instances, 1 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 113.9 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Action.Pointwise.Set` (86 lines; 0 definitions/instances, 7 results; Yaël Dillies)

### 113.10 Conjugation action of a ring on itself

*Source:* `Mathlib.Algebra.Ring.Action.ConjAct` (31 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 113.11 Pointwise actions on sets in a ring

*Source:* `Mathlib.Algebra.Ring.Action.Pointwise.Finset` (57 lines; 0 definitions/instances, 4 results; Yaël Dillies)

## 114. Sums of squares; Semireal rings

### 114.1 Sums of squares

*Source:* `Mathlib.Algebra.Ring.SumsOfSquares` (237 lines; 4 definitions/instances, 26 results; Florent Schaffhauser, Artie Khovanov)

### 114.2 Semireal rings

*Source:* `Mathlib.Algebra.Ring.Semireal.Defs` (69 lines; 3 definitions/instances, 2 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

- 114.2.1 Main declaration

## 115. Subsemiring

### 115.1 Bundled subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Defs` (439 lines; 32 definitions/instances, 49 results; Yury Kudryashov)

### 115.2 `Order`ed instances for `SubsemiringClass` and `Subsemiring`.

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Order` (72 lines; 5 definitions/instances, 2 results; Damiano Testa)

### 115.3 Bundled subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Basic` (1070 lines; 52 definitions/instances, 138 results; Yury Kudryashov)

- 115.3.1 Actions by `Subsemiring`s

### 115.4 Subsemiring of opposite semirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.MulOpposite` (169 lines; 6 definitions/instances, 34 results; Jz Pan)

- 115.4.1 Lattice results

### 115.5 Pointwise instances on `Subsemiring`s

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Pointwise` (168 lines; 3 definitions/instances, 21 results; Eric Wieser)

### 115.6 Supports of subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Support` (88 lines; 1 definitions/instances, 8 results; Artie Khovanov)

## 116. Formally real rings; Centroid homomorphisms

### 116.1 Formally real rings

*Source:* `Mathlib.Algebra.Ring.IsFormallyReal` (171 lines; 5 definitions/instances, 13 results; Artie Khovanov)

- 116.1.1 Main declaration

### 116.2 Centroid homomorphisms

*Source:* `Mathlib.Algebra.Ring.CentroidHom` (626 lines; 41 definitions/instances, 54 results; Yaël Dillies, Christopher Hoskin) · *cites* [Jacobson1956], [mccrimmon2004]

- 116.2.1 Types of morphisms
- 116.2.2 Typeclasses

## 117. Subring

### 117.1 Subrings

*Source:* `Mathlib.Algebra.Ring.Subring.Defs` (424 lines; 27 definitions/instances, 49 results; Ashvni Narayanan)

- 117.1.1 Partial order

### 117.2 Subrings of ordered rings

*Source:* `Mathlib.Algebra.Ring.Subring.Order` (50 lines; 3 definitions/instances, 1 results; Damiano Testa)

- 117.2.1 Main definitions and results

### 117.3 Subrings

*Source:* `Mathlib.Algebra.Ring.Subring.Basic` (1180 lines; 37 definitions/instances, 148 results; Ashvni Narayanan)

- 117.3.1 top
- 117.3.2 comap
- 117.3.3 map
- 117.3.4 range
- 117.3.5 bot
- 117.3.6 inf
- 117.3.7 Center of a ring
- 117.3.8 subring closure of a subset
- 117.3.9 Actions by `Subring`s

### 117.4 Subring of opposite rings

*Source:* `Mathlib.Algebra.Ring.Subring.MulOpposite` (159 lines; 6 definitions/instances, 34 results; Jz Pan)

- 117.4.1 Lattice results

### 117.5 Unit subgroups of a ring

*Source:* `Mathlib.Algebra.Ring.Subring.Units` (54 lines; 3 definitions/instances, 3 results; Chris Birkbeck)

### 117.6 Pointwise instances on `Subring`s

*Source:* `Mathlib.Algebra.Ring.Subring.Pointwise` (171 lines; 3 definitions/instances, 22 results; Eric Wieser)

### 117.7 Polynomials over subrings.

*Source:* `Mathlib.Algebra.Ring.Subring.IntPolynomial` (66 lines; 1 definitions/instances, 5 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

# Part XXII. Field

## 118. Division (semi)rings and (semi)fields

### 118.1 Division (semi)rings and (semi)fields

*Source:* `Mathlib.Algebra.Field.Defs` (220 lines; 10 definitions/instances, 8 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro, Yaël Dillies)

## 119. Lemmas about division (semi)rings and (semi)fields

### 119.1 Lemmas about division (semi)rings and (semi)fields

*Source:* `Mathlib.Algebra.Field.Basic` (324 lines; 20 definitions/instances, 43 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 119.1.1 Order dual
- 119.1.2 Lexicographic order

## 120. Congruence modulo multiples of an element in a (semi)field

### 120.1 Congruence modulo multiples of an element in a (semi)field

*Source:* `Mathlib.Algebra.Field.ModEq` (44 lines; 0 definitions/instances, 3 results; Yaël Dillies)

## 121. Field instances for `ULift`

### 121.1 Field instances for `ULift`

*Source:* `Mathlib.Algebra.Field.ULift` (59 lines; 6 definitions/instances, 4 results; Yaël Dillies)

## 122. Field structure on the multiplicative/additive opposite

### 122.1 Field structure on the multiplicative/additive opposite

*Source:* `Mathlib.Algebra.Field.Opposite` (96 lines; 10 definitions/instances, 4 results; Kenny Lau)

## 123. The rational numbers form a field

### 123.1 The rational numbers form a field

*Source:* `Mathlib.Algebra.Field.Rat` (119 lines; 6 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro)

- 123.1.1 Extra instances to short-circuit type class resolution

## 124. Transfer algebraic structures across `Equiv`s

### 124.1 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Field.TransferInstance` (64 lines; 4 definitions/instances, 0 results; Johannes Hölzl)

## 125. Transfer field structures from `α` to `Shrink α`

### 125.1 Transfer field structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Field.Shrink` (33 lines; 4 definitions/instances, 0 results; Kim Morrison)

## 126. Conjugation action of a field on itself

### 126.1 Conjugation action of a field on itself

*Source:* `Mathlib.Algebra.Field.Action.ConjAct` (31 lines; 1 definitions/instances, 0 results; Eric Wieser)

## 127. Partial sums of geometric series in a field

### 127.1 Partial sums of geometric series in a field

*Source:* `Mathlib.Algebra.Field.GeomSum` (89 lines; 0 definitions/instances, 8 results; Neil Strickland)

## 128. `IsField` predicate

### 128.1 `IsField` predicate

*Source:* `Mathlib.Algebra.Field.IsField` (108 lines; 4 definitions/instances, 6 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

## 129. If a semiring is a field, any isomorphic semiring is also a field.

### 129.1 If a semiring is a field, any isomorphic semiring is also a field.

*Source:* `Mathlib.Algebra.Field.Equiv` (40 lines; 0 definitions/instances, 3 results; Junyan Xu)

## 130. Subfield

### 130.1 Subfields

*Source:* `Mathlib.Algebra.Field.Subfield.Defs` (341 lines; 22 definitions/instances, 46 results; Anne Baanen)

- 130.1.1 Partial order

### 130.2 Subfields

*Source:* `Mathlib.Algebra.Field.Subfield.Basic` (766 lines; 34 definitions/instances, 93 results; Anne Baanen)

- 130.2.1 top
- 130.2.2 comap
- 130.2.3 map
- 130.2.4 range
- 130.2.5 inf
- 130.2.6 subfield closure of a subset
- 130.2.7 Actions by `Subfield`s

## 131. Minimal Axioms for a Field

### 131.1 Minimal Axioms for a Field

*Source:* `Mathlib.Algebra.Field.MinimalAxioms` (50 lines; 1 definitions/instances, 0 results; Chris Hughes)

## 132. `ZMod p` is a field

### 132.1 `ZMod p` is a field

*Source:* `Mathlib.Algebra.Field.ZMod` (42 lines; 2 definitions/instances, 1 results; Chris Hughes)

## 133. Integer powers of `-1` in a field

### 133.1 Integer powers of `-1` in a field

*Source:* `Mathlib.Algebra.Field.NegOnePow` (27 lines; 0 definitions/instances, 1 results; Joël Riou, Johan Commelin)

## 134. Periodic functions

### 134.1 Periodic functions

*Source:* `Mathlib.Algebra.Field.Periodic` (175 lines; 0 definitions/instances, 26 results; Benjamin Davidson)

- 134.1.1 Periodicity
- 134.1.2 Antiperiodicity

# Part XXIII. Triv Sq Zero Ext

## 135. Triv Sq Zero Ext

### 135.1 Trivial Square-Zero Extension

*Source:* `Mathlib.Algebra.TrivSqZeroExt.Basic` (1124 lines; 57 definitions/instances, 111 results; Kenny Lau, Eric Wieser, Antoine Chambert-Loir, María-Inés de Frutos-Fernández)

- 135.1.1 Structures inherited from `Prod`
- 135.1.2 Multiplicative structure

### 135.2 The square zero ideal of the trivial square-zero extension

*Source:* `Mathlib.Algebra.TrivSqZeroExt.Ideal` (45 lines; 1 definitions/instances, 2 results; Antoine Chambert-Loir, María-Inés de Frutos-Fernández)

# Part XXIV. Monoid Algebra

## 136. Monoid algebras

### 136.1 Monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Defs` (1033 lines; 48 definitions/instances, 112 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 136.1.1 Basic scalar multiplication instances
- 136.1.2 Additive monoids

## 137. Division of `AddMonoidAlgebra` by monomials

### 137.1 Division of `AddMonoidAlgebra` by monomials

*Source:* `Mathlib.Algebra.MonoidAlgebra.Division` (188 lines; 3 definitions/instances, 19 results; Eric Wieser)

## 138. Lifting monoid algebras

### 138.1 Lifting monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Lift` (180 lines; 4 definitions/instances, 8 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 138.1.1 Multiplicative monoids
- 138.1.2 Additive monoids

## 139. Maps of monoid algebras

### 139.1 Maps of monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.MapDomain` (487 lines; 14 definitions/instances, 62 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

## 140. Monoid algebras and the opposite ring

### 140.1 Monoid algebras and the opposite ring

*Source:* `Mathlib.Algebra.MonoidAlgebra.Opposite` (52 lines; 1 definitions/instances, 2 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

## 141. Variations on non-zero divisors in `AddMonoidAlgebra`s

### 141.1 Variations on non-zero divisors in `AddMonoidAlgebra`s

*Source:* `Mathlib.Algebra.MonoidAlgebra.NoZeroDivisors` (134 lines; 5 definitions/instances, 1 results; Damiano Testa)

## 142. Cardinality of monoid algebras

### 142.1 Cardinality of monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Cardinal` (87 lines; 4 definitions/instances, 6 results; Yaël Dillies)

## 143. Lemmas about ideals of `MonoidAlgebra` and `AddMonoidAlgebra`

### 143.1 Lemmas about ideals of `MonoidAlgebra` and `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Ideal` (98 lines; 0 definitions/instances, 2 results; Eric Wieser)

## 144. Module structure on monoid algebras

### 144.1 Module structure on monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Module` (364 lines; 18 definitions/instances, 27 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 144.1.1 Multiplicative monoids
- 144.1.2 Additive monoids

## 145. Lemmas about the support of a finitely supported function

### 145.1 Lemmas about the support of a finitely supported function

*Source:* `Mathlib.Algebra.MonoidAlgebra.Support` (147 lines; 0 definitions/instances, 12 results; Damiano Testa)

## 146. Lemmas about the `sup` and `inf` of the support of `AddMonoidAlgebra`

### 146.1 Lemmas about the `sup` and `inf` of the support of `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Degree` (641 lines; 4 definitions/instances, 60 results; Damiano Testa)

- 146.1.1 sup-degree and inf-degree of an `AddMonoidAlgebra`
- 146.1.2 Shorthands for special cases

## 147. Algebra structure on monoid algebras

### 147.1 Algebra structure on monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Basic` (753 lines; 29 definitions/instances, 71 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 147.1.1 Multiplicative monoids

## 148. Scalar multiplication by (additive) monoid rings on formal functions.

### 148.1 Scalar multiplication by (additive) monoid rings on formal functions.

*Source:* `Mathlib.Algebra.MonoidAlgebra.PointwiseSMul` (78 lines; 0 definitions/instances, 3 results; Scott Carnahan)

## 149. Conversion between `AddMonoidAlgebra` and homogeneous `DirectSum`

### 149.1 Conversion between `AddMonoidAlgebra` and homogeneous `DirectSum`

*Source:* `Mathlib.Algebra.MonoidAlgebra.ToDirectSum` (273 lines; 6 definitions/instances, 24 results; Eric Wieser)

- 149.1.1 Theorems
- 149.1.2 Basic definitions and lemmas
- 149.1.3 Lemmas about arithmetic operations
- 149.1.4 Bundled `Equiv`s

## 150. Internal grading of an `AddMonoidAlgebra`

### 150.1 Internal grading of an `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Grading` (198 lines; 7 definitions/instances, 15 results; Eric Wieser)

# Part XXV. Group

## 151. Typeclasses for `FunLike` and algebraic operations, and 23 further short topics

### 151.1 Typeclasses for `FunLike` and algebraic operations

*Source:* `Mathlib.Algebra.Group.IsApply` (310 lines; 19 definitions/instances, 15 results; Moritz Doll)

### 151.2 Typeclasses for power-associative structures

*Source:* `Mathlib.Algebra.Group.PNatPowAssoc` (95 lines; 3 definitions/instances, 7 results; Scott Carnahan)

- 151.2.1 Instances

### 151.3 Forward difference operators and Newton series

*Source:* `Mathlib.Algebra.Group.ForwardDiff` (302 lines; 3 definitions/instances, 28 results; Giulio Caflisch, David Loeffler, Yu Shao, Weijie Jiang, BeiBei Xiong)

- 151.3.1 Forward-difference and shift operators as linear endomorphisms
- 151.3.2 Forward differences of polynomials

### 151.4 Semigroups and algebraic structures without identities

*Source:* `Mathlib.Algebra.Group.Semigroup` (366 lines; 22 definitions/instances, 27 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 151.5 The embedding of a cancellative semigroup into itself by multiplication by a fixed element.

*Source:* `Mathlib.Algebra.Group.Embedding` (49 lines; 2 definitions/instances, 1 results; Damiano Testa)

### 151.6 Monoids

*Source:* `Mathlib.Algebra.Group.Monoid` (698 lines; 44 definitions/instances, 38 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 151.6.1 Design note on `AddMonoid` and `Monoid`

### 151.7 Powers on monoid of functions

*Source:* `Mathlib.Algebra.Group.PowIterate` (42 lines; 2 definitions/instances, 1 results; Moritz Doll)

### 151.8 Division monoids

*Source:* `Mathlib.Algebra.Group.DivInvMonoid` (366 lines; 20 definitions/instances, 20 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 151.8.1 Design note on `DivInvMonoid`/`SubNegMonoid` and `DivisionMonoid`/`SubtractionMonoid`

### 151.9 Groups

*Source:* `Mathlib.Algebra.Group.Defs` (156 lines; 8 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 151.10 `PUnit` is a commutative group

*Source:* `Mathlib.Algebra.Group.PUnit` (55 lines; 5 definitions/instances, 4 results; Kenny Lau)

### 151.11 The bracket on a group given by commutator.

*Source:* `Mathlib.Algebra.Group.Commutator` (51 lines; 1 definitions/instances, 1 results; Thomas Browning)

### 151.12 Lifting algebraic data classes along injective/surjective maps

*Source:* `Mathlib.Algebra.Group.InjSurj` (435 lines; 30 definitions/instances, 3 results; Johan Commelin)

- 151.12.1 Injective
- 151.12.2 Surjective

### 151.13 Basic lemmas about semigroups, monoids, and groups

*Source:* `Mathlib.Algebra.Group.Basic` (1100 lines; 6 definitions/instances, 216 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 151.13.1 Instances for `grind`.

### 151.14 Self-inverse elements

*Source:* `Mathlib.Algebra.Group.SelfInv` (94 lines; 2 definitions/instances, 11 results; Justus Springer)

### 151.15 Support of a function

*Source:* `Mathlib.Algebra.Group.Support` (72 lines; 0 definitions/instances, 7 results; Yury Kudryashov)

### 151.16 Fin is a group

*Source:* `Mathlib.Algebra.Group.Fin.Basic` (157 lines; 8 definitions/instances, 14 results; Yakov Pechersky)

- 151.16.1 Instances
- 151.16.2 Miscellaneous lemmas

### 151.17 Algebraic properties of tuples

*Source:* `Mathlib.Algebra.Group.Fin.Tuple` (145 lines; 0 definitions/instances, 29 results; Floris van Doorn, Yury Kudryashov, Sébastien Gouëzel, Chris Hughes)

### 151.18 Minimal Axioms for a Group

*Source:* `Mathlib.Algebra.Group.MinimalAxioms` (83 lines; 2 definitions/instances, 0 results; Chris Hughes)

### 151.19 Extensionality lemmas for monoid and group structures

*Source:* `Mathlib.Algebra.Group.Ext` (169 lines; 0 definitions/instances, 17 results; Bryan Gin-ge Chen, Yury Kudryashov)

### 151.20 Torsion-free monoids and groups

*Source:* `Mathlib.Algebra.Group.Torsion` (206 lines; 2 definitions/instances, 29 results; Yaël Dillies, Patrick Luo)

### 151.21 Idempotents

*Source:* `Mathlib.Algebra.Group.Idempotent` (126 lines; 2 definitions/instances, 15 results; Christopher Hoskin)

### 151.22 Equality modulo an element

*Source:* `Mathlib.Algebra.Group.ModEq` (354 lines; 4 definitions/instances, 54 results; Yaël Dillies)

- 151.22.1 See also

### 151.23 `ULift` instances for groups and monoids

*Source:* `Mathlib.Algebra.Group.ULift` (145 lines; 21 definitions/instances, 5 results; Kim Morrison)

### 151.24 Group instances for `FunLike` types

*Source:* `Mathlib.Algebra.Group.FunLike` (302 lines; 22 definitions/instances, 11 results; Moritz Doll)

### 151.25 Group structures on the multiplicative and additive opposites

*Source:* `Mathlib.Algebra.Group.Opposite` (315 lines; 46 definitions/instances, 18 results; Kenny Lau)

- 151.25.1 Additive structures on `αᵐᵒᵖ`
- 151.25.2 Multiplicative structures on `αᵐᵒᵖ`
- 151.25.3 Multiplicative structures on `αᵃᵒᵖ`

## 152. Hom

### 152.1 Monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Group.Hom.Defs` (1137 lines; 58 definitions/instances, 105 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 152.2 Propositional typeclasses on several monoid homs

*Source:* `Mathlib.Algebra.Group.Hom.CompTypeclasses` (109 lines; 7 definitions/instances, 4 results; Antoine Chambert-Loir)

### 152.3 Additional lemmas about monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Group.Hom.Basic` (351 lines; 17 definitions/instances, 34 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 152.4 Instances on spaces of monoid and group morphisms

*Source:* `Mathlib.Algebra.Group.Hom.Instances` (314 lines; 28 definitions/instances, 17 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

- 152.4.1 Morphisms of morphisms

### 152.5 Instances on spaces of monoid and group morphisms

*Source:* `Mathlib.Algebra.Group.Hom.End` (67 lines; 3 definitions/instances, 2 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

## 153. Invertible, and 3 further short topics

### 153.1 Invertible elements

*Source:* `Mathlib.Algebra.Group.Invertible.Defs` (276 lines; 13 definitions/instances, 30 results; Anne Baanen)

- 153.1.1 Typeclass search vs. unification for `simp` lemmas

### 153.2 Theorems about invertible elements

*Source:* `Mathlib.Algebra.Group.Invertible.Basic` (169 lines; 12 definitions/instances, 9 results; Anne Baanen)

### 153.3 Monoid, group etc. structures on `M × N`

*Source:* `Mathlib.Algebra.Group.Prod` (709 lines; 52 definitions/instances, 55 results; Simon Hudon, Patrick Massot, Yury Kudryashov)

- 153.3.1 Multiplication and division as homomorphisms

### 153.4 Typeclasses for power-associative structures

*Source:* `Mathlib.Algebra.Group.NatPowAssoc` (135 lines; 4 definitions/instances, 10 results; Scott Carnahan)

- 153.4.1 Instances

### 153.5 Even and odd functions

*Source:* `Mathlib.Algebra.Group.EvenFunction` (170 lines; 2 definitions/instances, 24 results; David Loeffler)

## 154. Units

### 154.1 Units (i.e., invertible elements) of a monoid

*Source:* `Mathlib.Algebra.Group.Units.Defs` (662 lines; 26 definitions/instances, 81 results; Kenny Lau, Mario Carneiro, Johannes Hölzl, Chris Hughes, Jens Wagemaker, Jon Eugster)

- 154.1.1 `IsUnit` predicate

### 154.2 Units (i.e., invertible elements) of a monoid

*Source:* `Mathlib.Algebra.Group.Units.Basic` (434 lines; 2 definitions/instances, 74 results; Kenny Lau, Mario Carneiro, Johannes Hölzl, Chris Hughes, Jens Wagemaker, Jon Eugster)

- 154.2.1 `IsUnit` predicate

### 154.3 Monoid homomorphisms and units

*Source:* `Mathlib.Algebra.Group.Units.Hom` (306 lines; 7 definitions/instances, 33 results; Johan Commelin, Chris Hughes, Kevin Buzzard)

### 154.4 Units in multiplicative and additive opposites

*Source:* `Mathlib.Algebra.Group.Units.Opposite` (62 lines; 1 definitions/instances, 6 results; Eric Wieser)

### 154.5 Multiplicative and additive equivalence acting on units.

*Source:* `Mathlib.Algebra.Group.Units.Equiv` (222 lines; 10 definitions/instances, 22 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

## 155. Semiconj

### 155.1 Semiconjugate elements of a semigroup

*Source:* `Mathlib.Algebra.Group.Semiconj.Defs` (135 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 155.2 Lemmas about semiconjugate elements of a group

*Source:* `Mathlib.Algebra.Group.Semiconj.Basic` (63 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 155.3 Semiconjugate elements of a semigroup

*Source:* `Mathlib.Algebra.Group.Semiconj.Units` (108 lines; 0 definitions/instances, 11 results; Yury Kudryashov)

## 156. Commute

### 156.1 Commuting pairs of elements in monoids

*Source:* `Mathlib.Algebra.Group.Commute.Defs` (217 lines; 3 definitions/instances, 28 results; Neil Strickland, Yury Kudryashov)

### 156.2 Multiplicative homomorphisms respect semiconjugation and commutation.

*Source:* `Mathlib.Algebra.Group.Commute.Hom` (57 lines; 0 definitions/instances, 6 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 156.3 Additional lemmas about commuting pairs of elements in monoids

*Source:* `Mathlib.Algebra.Group.Commute.Basic` (143 lines; 0 definitions/instances, 24 results; Neil Strickland, Yury Kudryashov)

### 156.4 Lemmas about commuting pairs of elements involving units.

*Source:* `Mathlib.Algebra.Group.Commute.Units` (176 lines; 4 definitions/instances, 24 results; Neil Strickland, Yury Kudryashov)

## 157. Squares and even elements, and 3 further short topics

### 157.1 Squares and even elements

*Source:* `Mathlib.Algebra.Group.Even` (184 lines; 4 definitions/instances, 20 results; Damiano Testa)

- 157.1.1 Note
- 157.1.2 See also

### 157.2 Centers of magmas and semigroups

*Source:* `Mathlib.Algebra.Group.Center` (356 lines; 6 definitions/instances, 40 results; Eric Wieser, Jireh Loreaux)

- 157.2.1 See also
- 157.2.2 Center

### 157.3 Indicator function

*Source:* `Mathlib.Algebra.Group.Indicator` (237 lines; 1 definitions/instances, 26 results; Zhouhang Zhou)

- 157.3.1 Relationship with `Pi.mulSingle`/`Pi.single`

### 157.4 Adjoining a zero/one to semigroups and related algebraic structures

*Source:* `Mathlib.Algebra.Group.WithOne.Defs` (230 lines; 20 definitions/instances, 20 results; Mario Carneiro, Johan Commelin)

### 157.5 Adjoining a zero/one to semigroups and mapping

*Source:* `Mathlib.Algebra.Group.WithOne.Map` (69 lines; 2 definitions/instances, 8 results; Ruben Van de Velde)

### 157.6 More operations on `WithOne` and `WithZero`

*Source:* `Mathlib.Algebra.Group.WithOne.Basic` (161 lines; 5 definitions/instances, 15 results; Mario Carneiro, Johan Commelin)

## 158. Pi

### 158.1 Instances and theorems on pi types

*Source:* `Mathlib.Algebra.Group.Pi.Basic` (257 lines; 26 definitions/instances, 15 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 158.1.1 Porting note

### 158.2 Extra definitions about products of monoids and groups

*Source:* `Mathlib.Algebra.Group.Pi.Hom` (176 lines; 10 definitions/instances, 3 results; Simon Hudon, Patrick Massot)

### 158.3 Torsion of products

*Source:* `Mathlib.Algebra.Group.Pi.Torsion` (40 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 158.4 Units in pi types

*Source:* `Mathlib.Algebra.Group.Pi.Units` (49 lines; 2 definitions/instances, 2 results; Andrew Yang)

### 158.5 Extra lemmas about products of monoids and groups

*Source:* `Mathlib.Algebra.Group.Pi.Lemmas` (380 lines; 5 definitions/instances, 45 results; Simon Hudon, Patrick Massot)

## 159. Int

### 159.1 The integers form a group

*Source:* `Mathlib.Algebra.Group.Int.Defs` (89 lines; 11 definitions/instances, 2 results; Jeremy Avigad)

- 159.1.1 Instances
- 159.1.2 Extra instances to short-circuit type class resolution

### 159.2 Units in the integers

*Source:* `Mathlib.Algebra.Group.Int.Units` (96 lines; 0 definitions/instances, 17 results; Jeremy Avigad)

### 159.3 Lemmas about `Multiplicative ℤ`.

*Source:* `Mathlib.Algebra.Group.Int.TypeTags` (38 lines; 0 definitions/instances, 3 results; Jeremy Avigad)

### 159.4 Parity of integers

*Source:* `Mathlib.Algebra.Group.Int.Even` (102 lines; 2 definitions/instances, 19 results; Jeremy Avigad)

## 160. Monoids of endomorphisms, groups of automorphisms, and 4 further short topics

### 160.1 Monoids of endomorphisms, groups of automorphisms

*Source:* `Mathlib.Algebra.Group.End` (870 lines; 29 definitions/instances, 118 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 160.1.1 Type endomorphisms
- 160.1.2 Monoid endomorphisms

### 160.2 Conjugacy of group elements

*Source:* `Mathlib.Algebra.Group.Conj` (299 lines; 11 definitions/instances, 31 results; Patrick Massot, Chris Hughes, Michael Howes)

### 160.3 Conjugacy of elements of finite groups

*Source:* `Mathlib.Algebra.Group.ConjFinite` (50 lines; 5 definitions/instances, 0 results; Eric Rodriguez)

### 160.4 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Group.TransferInstance` (211 lines; 13 definitions/instances, 11 results; Johannes Hölzl)

### 160.5 Transfer group structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Group.Shrink` (124 lines; 17 definitions/instances, 9 results; Kim Morrison)

## 161. Equiv

### 161.1 Multiplicative and additive equivs

*Source:* `Mathlib.Algebra.Group.Equiv.Defs` (616 lines; 23 definitions/instances, 67 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 161.1.1 Monoids
- 161.1.2 Groups

### 161.2 Multiplicative and additive equivs

*Source:* `Mathlib.Algebra.Group.Equiv.Basic` (253 lines; 11 definitions/instances, 18 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 161.2.1 Monoids

### 161.3 Finite types with addition/multiplications

*Source:* `Mathlib.Algebra.Group.Equiv.Finite` (47 lines; 1 definitions/instances, 0 results; Mario Carneiro)

### 161.4 Additive and multiplicative equivalences associated to `Multiplicative` and `Additive`.

*Source:* `Mathlib.Algebra.Group.Equiv.TypeTags` (213 lines; 16 definitions/instances, 0 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 161.5 Group isomorphism between a group and its opposite

*Source:* `Mathlib.Algebra.Group.Equiv.Opposite` (246 lines; 21 definitions/instances, 5 results; Yury Kudryashov)

## 162. Additive monoid structure on `ι →₀ M`

### 162.1 Additive monoid structure on `ι →₀ M`

*Source:* `Mathlib.Algebra.Group.Finsupp` (514 lines; 26 definitions/instances, 61 results; Johannes Hölzl, Kim Morrison)

## 163. Nat

### 163.1 The natural numbers form a monoid

*Source:* `Mathlib.Algebra.Group.Nat.Defs` (88 lines; 13 definitions/instances, 1 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 163.1.1 Instances
- 163.1.2 Extra instances to short-circuit type class resolution
- 163.1.3 Miscellaneous lemmas

### 163.2 `Finset.range` and addition of natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Range` (42 lines; 0 definitions/instances, 3 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

### 163.3 The unit of the natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Units` (44 lines; 2 definitions/instances, 4 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 163.4 Lemmas about `Multiplicative ℕ`

*Source:* `Mathlib.Algebra.Group.Nat.TypeTags` (31 lines; 0 definitions/instances, 2 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 163.5 Extensionality of monoid homs from `ℕ`

*Source:* `Mathlib.Algebra.Group.Nat.Hom` (126 lines; 4 definitions/instances, 13 results; Yury Kudryashov)

### 163.6 `IsSquare` and `Even` for natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Even` (90 lines; 2 definitions/instances, 20 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

## 164. Vertical line test for group homs

### 164.1 Vertical line test for group homs

*Source:* `Mathlib.Algebra.Group.Graph` (232 lines; 2 definitions/instances, 12 results; Yaël Dillies, David Loeffler)

## 165. Type Tags

### 165.1 Type tags that turn additive structures into multiplicative, and vice versa

*Source:* `Mathlib.Algebra.Group.TypeTags.Basic` (528 lines; 72 definitions/instances, 56 results; Mario Carneiro)

- 165.1.1 See also

### 165.2 Transport algebra morphisms between additive and multiplicative types.

*Source:* `Mathlib.Algebra.Group.TypeTags.Hom` (177 lines; 10 definitions/instances, 11 results; Mario Carneiro)

### 165.3 Lemmas about pointwise operations in the presence of `Multiplicative` and `Additive`.

*Source:* `Mathlib.Algebra.Group.TypeTags.Pointwise` (53 lines; 0 definitions/instances, 4 results; Andrew Yang)

### 165.4 `Finite`, `Infinite` and `Fintype` are preserved by `Additive` and `Multiplicative`.

*Source:* `Mathlib.Algebra.Group.TypeTags.Finite` (47 lines; 6 definitions/instances, 2 results; Mario Carneiro)

## 166. Subsemigroup

### 166.1 Subsemigroups: definition

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Defs` (371 lines; 25 definitions/instances, 28 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 166.2 Subsemigroups: `CompleteLattice` structure

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Basic` (304 lines; 5 definitions/instances, 25 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 166.3 Subsemigroups: membership criteria

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Membership` (171 lines; 1 definitions/instances, 14 results; Jireh Loreaux)

### 166.4 Subsemigroup of opposite semigroups

*Source:* `Mathlib.Algebra.Group.Subsemigroup.MulOpposite` (178 lines; 4 definitions/instances, 34 results; Sven Manthe)

- 166.4.1 Lattice results

### 166.5 Subsemigroup lemmas

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Lemmas` (35 lines; 0 definitions/instances, 1 results; Snir Broshi)

### 166.6 Operations on `Subsemigroup`s

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Operations` (762 lines; 22 definitions/instances, 88 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

- 166.6.1 Conversion between multiplicative and additive definitions
- 166.6.2 (Commutative) semigroup structure on a subsemigroup
- 166.6.3 Operations on subsemigroups
- 166.6.4 Semigroup homomorphisms between subsemigroups
- 166.6.5 Operations on `MulHom`s
- 166.6.6 Conversion to/from `Additive`/`Multiplicative`
- 166.6.7 `comap` and `map`

## 167. Semigroup ideals

### 167.1 Semigroup ideals

*Source:* `Mathlib.Algebra.Group.Ideal` (123 lines; 3 definitions/instances, 11 results; Dexin Zhang) · *cites* [eilenberg1969]

## 168. Submonoid

### 168.1 Connection between `Submonoid.closure` and `Finsupp.prod`

*Source:* `Mathlib.Algebra.Group.Submonoid.Finsupp` (71 lines; 0 definitions/instances, 6 results; Andrew Yang)

### 168.2 Submonoids: definition

*Source:* `Mathlib.Algebra.Group.Submonoid.Defs` (514 lines; 33 definitions/instances, 45 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 168.3 Submonoids: `CompleteLattice` structure

*Source:* `Mathlib.Algebra.Group.Submonoid.Basic` (423 lines; 7 definitions/instances, 35 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 168.4 Submonoid of opposite monoids

*Source:* `Mathlib.Algebra.Group.Submonoid.MulOpposite` (222 lines; 7 definitions/instances, 36 results; Eric Wieser, Jujian Zhang)

- 168.4.1 Lattice results

### 168.5 Saturation of a submonoid

*Source:* `Mathlib.Algebra.Group.Submonoid.Saturation` (342 lines; 13 definitions/instances, 31 results; Kenny Lau)

### 168.6 Submonoids: membership criteria for products and sums

*Source:* `Mathlib.Algebra.Group.Submonoid.BigOperators` (188 lines; 0 definitions/instances, 16 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 168.7 Actions by `Submonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.MulAction` (127 lines; 13 definitions/instances, 2 results; Eric Wieser)

### 168.8 Distributive actions by submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.DistribMulAction` (47 lines; 4 definitions/instances, 0 results; Yaël Dillies)

### 168.9 Operations on `Submonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.Operations` (1201 lines; 31 definitions/instances, 150 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

- 168.9.1 Conversion between multiplicative and additive definitions
- 168.9.2 (Commutative) monoid structure on a submonoid
- 168.9.3 Group actions by submonoids
- 168.9.4 Operations on submonoids
- 168.9.5 Monoid homomorphisms between submonoid
- 168.9.6 Operations on `MonoidHom`s
- 168.9.7 Conversion to/from `Additive`/`Multiplicative`
- 168.9.8 `comap` and `map`

### 168.10 Submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.Finite` (86 lines; 0 definitions/instances, 4 results; Monica Omar)

### 168.11 Submonoids: membership criteria

*Source:* `Mathlib.Algebra.Group.Submonoid.Membership` (576 lines; 9 definitions/instances, 60 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 168.12 Pointwise instances on `Submonoid`s and `AddSubmonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.Pointwise` (305 lines; 5 definitions/instances, 41 results; Eric Wieser)

### 168.13 Submonoid of units

*Source:* `Mathlib.Algebra.Group.Submonoid.Units` (359 lines; 11 definitions/instances, 54 results; Wrenna Robson)

### 168.14 Supports of submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.Support` (187 lines; 4 definitions/instances, 22 results; Artie Khovanov)

## 169. Irreducible; Translation operator; Characters from additive to multiplicative monoids

### 169.1 Irreducible elements in a monoid

*Source:* `Mathlib.Algebra.Group.Irreducible.Defs` (75 lines; 2 definitions/instances, 6 results; Johannes Hölzl, Jens Wagemaker, Yaël Dillies)

### 169.2 More lemmas about irreducible elements

*Source:* `Mathlib.Algebra.Group.Irreducible.Lemmas` (113 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Jens Wagemaker, Yaël Dillies)

### 169.3 Indecomposable elements of monoids

*Source:* `Mathlib.Algebra.Group.Irreducible.Indecomposable` (228 lines; 2 definitions/instances, 13 results; Oliver Nash) · *cites* [serre1965]

### 169.4 Translation operator

*Source:* `Mathlib.Algebra.Group.Translate` (100 lines; 1 definitions/instances, 17 results; Yaël Dillies)

- 169.4.1 See also

### 169.5 Characters from additive to multiplicative monoids

*Source:* `Mathlib.Algebra.Group.AddChar` (514 lines; 23 definitions/instances, 84 results; Michael Stoll)

- 169.5.1 Definitions related to and results on additive characters
- 169.5.2 Additive characters of additive abelian groups
- 169.5.3 Additive characters of rings

## 170. Action

### 170.1 Definitions of group actions

*Source:* `Mathlib.Algebra.Group.Action.Defs` (718 lines; 35 definitions/instances, 54 results; Chris Hughes, Yury Kudryashov)

- 170.1.1 Scalar tower and commuting actions

### 170.2 Additive and Multiplicative for group actions

*Source:* `Mathlib.Algebra.Group.Action.TypeTags` (65 lines; 6 definitions/instances, 4 results; Chris Hughes, Yury Kudryashov)

### 170.3 Pretransitive group actions

*Source:* `Mathlib.Algebra.Group.Action.Pretransitive` (138 lines; 7 definitions/instances, 5 results; Chris Hughes, Yury Kudryashov)

- 170.3.1 (Pre)transitive action
- 170.3.2 `Additive`, `Multiplicative`

### 170.4 Scalar actions on and by `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Group.Action.Opposite` (181 lines; 10 definitions/instances, 4 results; Eric Wieser)

- 170.4.1 Actions _on_ the opposite type
- 170.4.2 Right actions
- 170.4.3 Actions _by_ the opposite type (right actions)

### 170.5 Homomorphisms and group actions

*Source:* `Mathlib.Algebra.Group.Action.Hom` (111 lines; 4 definitions/instances, 3 results; Chris Hughes, Yury Kudryashov)

### 170.6 Faithful group actions

*Source:* `Mathlib.Algebra.Group.Action.Faithful` (125 lines; 8 definitions/instances, 6 results; Chris Hughes, Yury Kudryashov)

- 170.6.1 Faithful actions

### 170.7 Group actions on and by `Mˣ`

*Source:* `Mathlib.Algebra.Group.Action.Units` (165 lines; 11 definitions/instances, 10 results; Eric Wieser)

- 170.7.1 Action of a group `G` on units of `M`

### 170.8 Prod instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Prod` (158 lines; 12 definitions/instances, 0 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 170.8.1 See also
- 170.8.2 Porting notes
- 170.8.3 Scalar multiplication as a homomorphism

### 170.9 More lemmas about group actions

*Source:* `Mathlib.Algebra.Group.Action.Basic` (217 lines; 8 definitions/instances, 20 results; Chris Hughes)

### 170.10 Pointwise actions on sets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Set.Basic` (424 lines; 11 definitions/instances, 54 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 170.10.1 Translation/scaling of sets

### 170.11 Interaction between actions and endomorphisms/automorphisms

*Source:* `Mathlib.Algebra.Group.Action.End` (246 lines; 18 definitions/instances, 8 results; Chris Hughes, Yury Kudryashov)

- 170.11.1 Tautological actions
- 170.11.2 Converting actions to and from homs to the monoid/group of endomorphisms/automorphisms

### 170.12 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Group.Action.TransferInstance` (93 lines; 2 definitions/instances, 4 results; Johannes Hölzl)

### 170.13 Finiteness lemmas for pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Set.Finite` (35 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 170.14 Option instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Option` (86 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 170.14.1 See also

### 170.15 Pi instances for multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Pi` (154 lines; 13 definitions/instances, 6 results; Simon Hudon, Patrick Massot)

- 170.15.1 See also

### 170.16 `SMul` instances for `FunLike` types

*Source:* `Mathlib.Algebra.Group.Action.FunLike` (57 lines; 1 definitions/instances, 3 results; Moritz Doll)

### 170.17 Sigma instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Sigma` (93 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 170.17.1 See also

### 170.18 Sum instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Sum` (97 lines; 7 definitions/instances, 4 results; Yaël Dillies)

- 170.18.1 See also

### 170.19 Equidecompositions

*Source:* `Mathlib.Algebra.Group.Action.Equidecomp` (230 lines; 8 definitions/instances, 21 results; Felix Weilacher)

### 170.20 Pointwise actions of finsets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Finset` (322 lines; 12 definitions/instances, 37 results; Floris van Doorn, Yaël Dillies)

- 170.20.1 Instances

## 171. Pointwise

### 171.1 Pointwise scalar operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Scalar` (337 lines; 3 definitions/instances, 70 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 171.1.1 Translation/scaling of sets

### 171.2 Pointwise operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Basic` (1090 lines; 19 definitions/instances, 168 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 171.2.1 `0`/`1` as sets
- 171.2.2 Set negation/inversion
- 171.2.3 Set addition/multiplication
- 171.2.4 Set subtraction/division

### 171.3 Indexed unions and intersections of pointwise operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Lattice` (348 lines; 0 definitions/instances, 67 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 171.3.1 Set negation/inversion
- 171.3.2 Set addition/multiplication
- 171.3.3 Set subtraction/division
- 171.3.4 Translation/scaling of sets

### 171.4 Self-inverse sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.SelfInv` (148 lines; 0 definitions/instances, 20 results; Justus Springer)

### 171.5 Small instances for pointwise operations

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Small` (37 lines; 7 definitions/instances, 0 results; Violeta Hernández Palacios)

### 171.6 Pointwise operations with lists of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.ListOfFn` (59 lines; 0 definitions/instances, 3 results; Eric Wieser)

### 171.7 Results about pointwise operations on sets and big operators.

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.BigOperators` (179 lines; 0 definitions/instances, 17 results; Eric Wieser)

### 171.8 Finiteness lemmas for pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Finite` (195 lines; 4 definitions/instances, 14 results; Yaël Dillies)

### 171.9 Pointwise operations of finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Scalar` (426 lines; 3 definitions/instances, 77 results; Floris van Doorn, Yaël Dillies)

- 171.9.1 Scalar addition/multiplication of finsets
- 171.9.2 Translation/scaling of finsets
- 171.9.3 Instances
- 171.9.4 Scalar division and subtraction of finsets

### 171.10 Pointwise operations of finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Basic` (1311 lines; 23 definitions/instances, 216 results; Floris van Doorn, Yaël Dillies)

- 171.10.1 `0`/`1` as finsets
- 171.10.2 Finset negation/inversion
- 171.10.3 Finset addition/multiplication
- 171.10.4 Finset subtraction/division
- 171.10.5 Instances

### 171.11 Self-inverse finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.SelfInv` (46 lines; 0 definitions/instances, 2 results; Justus Springer)

### 171.12 Pointwise operations on intervals

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Interval` (100 lines; 0 definitions/instances, 11 results; Eric Wieser)

- 171.12.1 Binary pointwise operations

### 171.13 Pointwise big operators on finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.BigOperators` (58 lines; 0 definitions/instances, 3 results; Floris van Doorn, Yaël Dillies)

### 171.14 Cardinalities of pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Card` (101 lines; 0 definitions/instances, 12 results; Yaël Dillies)

### 171.15 Theorems about the density of pointwise operations on finsets.

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Density` (35 lines; 0 definitions/instances, 2 results; Floris van Doorn, Yaël Dillies)

## 172. Unique Prods

### 172.1 Unique products and related notions

*Source:* `Mathlib.Algebra.Group.UniqueProds.Basic` (629 lines; 26 definitions/instances, 30 results; Damiano Testa) · *cites* [Strojnowski1980], [Okninski1991]

- 172.1.1 Use in `(Add)MonoidAlgebra`s

### 172.2 A `ℚ`-vector space has `TwoUniqueSums`.

*Source:* `Mathlib.Algebra.Group.UniqueProds.VectorSpace` (27 lines; 1 definitions/instances, 0 results; Damiano Testa)

## 173. Subgroup

### 173.1 Subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Defs` (717 lines; 36 definitions/instances, 72 results; Kexing Ying)

### 173.2 Squares and even elements

*Source:* `Mathlib.Algebra.Group.Subgroup.Even` (95 lines; 3 definitions/instances, 8 results; Artie Khovanov)

### 173.3 Mul-opposite subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.MulOpposite` (163 lines; 7 definitions/instances, 18 results; Alex Kontorovich, Eric Wieser)

- 173.3.1 Lattice results

### 173.4 Actions by `Subgroup`s

*Source:* `Mathlib.Algebra.Group.Subgroup.Actions` (86 lines; 9 definitions/instances, 3 results; Eric Wieser)

### 173.5 Lattice structure of subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Lattice` (696 lines; 18 definitions/instances, 81 results; Kexing Ying)

- 173.5.1 Conversion to/from `Additive`/`Multiplicative`

### 173.6 `map` and `comap` for subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Map` (603 lines; 14 definitions/instances, 80 results; Kexing Ying)

### 173.7 Kernel and range of group homomorphisms

*Source:* `Mathlib.Algebra.Group.Subgroup.Ker` (645 lines; 10 definitions/instances, 97 results; Kexing Ying)

### 173.8 Subgroups generated by an element

*Source:* `Mathlib.Algebra.Group.Subgroup.ZPowers.Basic` (163 lines; 3 definitions/instances, 24 results; Chris Hughes)

### 173.9 Basic results on subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Basic` (1231 lines; 37 definitions/instances, 129 results; Kexing Ying)

### 173.10 Mul-opposite subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.MulOppositeLemmas` (150 lines; 5 definitions/instances, 25 results; Alex Kontorovich, Eric Wieser)

- 173.10.1 Lattice results

### 173.11 Facts about ordered structures and ordered instances on subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Order` (107 lines; 2 definitions/instances, 8 results; Damiano Testa, Ruben Van de Velde)

### 173.12 Connection between `Subgroup.closure` and `Finsupp.prod`

*Source:* `Mathlib.Algebra.Group.Subgroup.Finsupp` (72 lines; 0 definitions/instances, 5 results; Kim Morrison)

### 173.13 Pointwise instances on `Subgroup` and `AddSubgroup`s

*Source:* `Mathlib.Algebra.Group.Subgroup.Pointwise` (586 lines; 6 definitions/instances, 75 results; Eric Wieser)

- 173.13.1 Pointwise action

### 173.14 Subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Finite` (280 lines; 6 definitions/instances, 31 results; Kexing Ying)

- 173.14.1 Conversion to/from `Additive`/`Multiplicative`

### 173.15 Subgroups generated by an element

*Source:* `Mathlib.Algebra.Group.Subgroup.ZPowers.Lemmas` (137 lines; 2 definitions/instances, 15 results; Chris Hughes, Snir Broshi)

# Part XXVI. Affine Monoid

## 174. Affine monoids

### 174.1 Affine monoids

*Source:* `Mathlib.Algebra.AffineMonoid.Basic` (30 lines; 2 definitions/instances, 0 results; Yaël Dillies)

## 175. An affine monoid with no non-trivial unit is generated by its irreducible elements

### 175.1 An affine monoid with no non-trivial unit is generated by its irreducible elements

*Source:* `Mathlib.Algebra.AffineMonoid.Irreducible` (136 lines; 0 definitions/instances, 5 results; Yaël Dillies, Patrick Luo)

## 176. Affine monoids embed into `ℤⁿ`

### 176.1 Affine monoids embed into `ℤⁿ`

*Source:* `Mathlib.Algebra.AffineMonoid.Embedding` (48 lines; 2 definitions/instances, 1 results; Yaël Dillies, Patrick Luo)

## 177. Affine monoids have unique sums

### 177.1 Affine monoids have unique sums

*Source:* `Mathlib.Algebra.AffineMonoid.UniqueSums` (36 lines; 2 definitions/instances, 0 results; Yaël Dillies)

# Part XXVII. Colimit

## 178. Direct limit of algebraic structures

### 178.1 Direct limit of algebraic structures

*Source:* `Mathlib.Algebra.Colimit.DirectLimit` (942 lines; 74 definitions/instances, 57 results; Junyan Xu)

## 179. Direct limit of modules and abelian groups

### 179.1 Direct limit of modules and abelian groups

*Source:* `Mathlib.Algebra.Colimit.Module` (444 lines; 20 definitions/instances, 32 results; Kenny Lau, Chris Hughes, Jujian Zhang)

## 180. Modules as direct limits of finitely generated submodules

### 180.1 Modules as direct limits of finitely generated submodules

*Source:* `Mathlib.Algebra.Colimit.Finiteness` (66 lines; 4 definitions/instances, 1 results; Junyan Xu)

## 181. Tensor product with direct limit of finitely generated submodules

### 181.1 Tensor product with direct limit of finitely generated submodules

*Source:* `Mathlib.Algebra.Colimit.TensorProduct` (42 lines; 0 definitions/instances, 1 results; Junyan Xu)

## 182. Direct limit of rings, and fields

### 182.1 Direct limit of rings, and fields

*Source:* `Mathlib.Algebra.Colimit.Ring` (354 lines; 9 definitions/instances, 22 results; Kenny Lau, Chris Hughes, Jujian Zhang)

# Part XXVIII. Free Algebra, and 7 further short topics

## 183. Free Algebra

### 183.1 Free Algebras

*Source:* `Mathlib.Algebra.FreeAlgebra` (586 lines; 34 definitions/instances, 22 results; Kim Morrison, Adam Topaz, Eric Wieser)

- 183.1.1 Theorems

### 183.2 Cardinality of free algebras

*Source:* `Mathlib.Algebra.FreeAlgebra.Cardinality` (85 lines; 0 definitions/instances, 9 results; Jz Pan)

## 184. Linear recurrence

### 184.1 Linear recurrence

*Source:* `Mathlib.Algebra.LinearRecurrence` (240 lines; 9 definitions/instances, 13 results; Anatole Dedecker)

## 185. Cubics and discriminants

### 185.1 Cubics and discriminants

*Source:* `Mathlib.Algebra.CubicDiscriminant` (498 lines; 8 definitions/instances, 89 results; David Kurniadi Angdinata)

- 185.1.1 Coefficients
- 185.1.2 Degrees
- 185.1.3 Map across a homomorphism
- 185.1.4 Roots over an extension
- 185.1.5 Roots over a splitting field
- 185.1.6 Discriminant over a splitting field

## 186. Quaternions

### 186.1 Quaternions

*Source:* `Mathlib.Algebra.Quaternion` (1275 lines; 57 definitions/instances, 252 results; Yury Kudryashov) · *cites* [bourbaki1989]

## 187. Dual quaternions

### 187.1 Dual quaternions

*Source:* `Mathlib.Algebra.DualQuaternion` (135 lines; 1 definitions/instances, 16 results; Eric Wieser)

## 188. Basis on a quaternion-like algebra

### 188.1 Basis on a quaternion-like algebra

*Source:* `Mathlib.Algebra.QuaternionBasis` (213 lines; 7 definitions/instances, 14 results; Eric Wieser)

## 189. Jordan rings

### 189.1 Jordan rings

*Source:* `Mathlib.Algebra.Jordan.Basic` (239 lines; 5 definitions/instances, 11 results; Christopher Hoskin) · *cites* [mccrimmon2004], [alfsenshultz2003], [chu2012], [friedmanscarr2005], [iordanescu2003], [upmeier1987], [cabreragarciarodriguezpalacios2014], [hancheolsenstormer1984]

- 189.1.1 Motivation

## 190. Symmetrized algebra

### 190.1 Symmetrized algebra

*Source:* `Mathlib.Algebra.Symmetrized` (316 lines; 25 definitions/instances, 35 results; Christopher Hoskin) · *cites* [hancheolsenstormer1984]

- 190.1.1 Note

# Part XXIX. Char P

## 191. Characteristic of semirings

### 191.1 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Defs` (449 lines; 9 definitions/instances, 54 results; Kenny Lau, Joey van Langen, Casper Putz)

- 191.1.1 Exponential characteristic

## 192. Characteristic of the order type synonyms

### 192.1 Characteristic of the order type synonyms

*Source:* `Mathlib.Algebra.CharP.Synonym` (57 lines; 6 definitions/instances, 2 results; Noah Walker)

- 192.1.1 Order dual
- 192.1.2 Lexicographical order

## 193. Invertibility of elements given a characteristic

### 193.1 Invertibility of elements given a characteristic

*Source:* `Mathlib.Algebra.CharP.Invertible` (135 lines; 7 definitions/instances, 9 results; Anne Baanen)

## 194. Characteristic of semirings of functions

### 194.1 Characteristic of semirings of functions

*Source:* `Mathlib.Algebra.CharP.Pi` (49 lines; 3 definitions/instances, 1 results; Kenny Lau)

## 195. Characteristic of semirings

### 195.1 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Basic` (224 lines; 9 definitions/instances, 15 results; Kenny Lau, Joey van Langen, Casper Putz)

## 196. Lemmas about rings of characteristic two

### 196.1 Lemmas about rings of characteristic two

*Source:* `Mathlib.Algebra.CharP.Two` (245 lines; 1 definitions/instances, 38 results; Eric Wieser)

## 197. Characteristic of semirings

### 197.1 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Lemmas` (358 lines; 2 definitions/instances, 51 results; Kenny Lau, Joey van Langen, Casper Putz)

## 198. The Frobenius endomorphism

### 198.1 The Frobenius endomorphism

*Source:* `Mathlib.Algebra.CharP.Frobenius` (135 lines; 2 definitions/instances, 25 results; Jakob Scholbach)

## 199. Results about characteristic p reduced rings

### 199.1 Results about characteristic p reduced rings

*Source:* `Mathlib.Algebra.CharP.Reduced` (50 lines; 0 definitions/instances, 4 results; Kenny Lau, Joey van Langen, Casper Putz)

## 200. Characteristics of algebras

### 200.1 Characteristics of algebras

*Source:* `Mathlib.Algebra.CharP.Algebra` (225 lines; 6 definitions/instances, 21 results; Jon Eugster, Eric Wieser)

## 201. Characteristic of subrings

### 201.1 Characteristic of subrings

*Source:* `Mathlib.Algebra.CharP.Subring` (58 lines; 2 definitions/instances, 4 results; Kenny Lau)

## 202. Characteristic of quotient rings

### 202.1 Characteristic of quotient rings

*Source:* `Mathlib.Algebra.CharP.Quotient` (80 lines; 0 definitions/instances, 7 results; Kenny Lau, Eric Wieser)

## 203. Characteristic of intermediate fields

### 203.1 Characteristic of intermediate fields

*Source:* `Mathlib.Algebra.CharP.IntermediateField` (45 lines; 5 definitions/instances, 0 results; Jz Pan)

## 204. Characteristic and cardinality

### 204.1 Characteristic and cardinality

*Source:* `Mathlib.Algebra.CharP.CharAndCard` (97 lines; 0 definitions/instances, 6 results; Michael Stoll)

## 205. Characteristics of local rings

### 205.1 Characteristics of local rings

*Source:* `Mathlib.Algebra.CharP.LocalRing` (67 lines; 0 definitions/instances, 1 results; Jon Eugster)

## 206. Equal and mixed characteristic

### 206.1 Equal and mixed characteristic

*Source:* `Mathlib.Algebra.CharP.MixedCharZero` (369 lines; 4 definitions/instances, 15 results; Jon Eugster)

- 206.1.1 Mixed characteristic
- 206.1.2 Equal characteristic zero
- 206.1.3 Splitting statements into different characteristic

## 207. Characteristic of the ring of linear Maps

### 207.1 Characteristic of the ring of linear Maps

*Source:* `Mathlib.Algebra.CharP.LinearMaps` (65 lines; 2 definitions/instances, 1 results; Wanyi He, Huanyu Zheng)

# Part XXX. Central

## 208. Central Algebras

### 208.1 Central Algebras

*Source:* `Mathlib.Algebra.Central.Defs` (70 lines; 2 definitions/instances, 0 results; Jujian Zhang)

- 208.1.1 Central Simple Algebras

## 209. Central Algebras

### 209.1 Central Algebras

*Source:* `Mathlib.Algebra.Central.Basic` (78 lines; 2 definitions/instances, 4 results; Kevin Buzzard, Jujian Zhang, Yunzhou Xie)

## 210. The matrix algebra is a central algebra

### 210.1 The matrix algebra is a central algebra

*Source:* `Mathlib.Algebra.Central.Matrix` (39 lines; 1 definitions/instances, 1 results; Jujian Zhang, Yunzhou Xie)

## 211. `Module.End R M` is a central algebra

### 211.1 `Module.End R M` is a central algebra

*Source:* `Mathlib.Algebra.Central.End` (73 lines; 1 definitions/instances, 4 results; Monica Omar)

## 212. Lemmas about tensor products of central algebras

### 212.1 Lemmas about tensor products of central algebras

*Source:* `Mathlib.Algebra.Central.TensorProduct` (87 lines; 0 definitions/instances, 6 results; Jujian Zhang, Yunzhou Xie)

# Part XXXI. Azumaya; Cardinality of algebraic numbers

## 213. Azumaya

### 213.1 Azumaya Algebras

*Source:* `Mathlib.Algebra.Azumaya.Defs` (62 lines; 3 definitions/instances, 1 results; Yunzhou Xie, Jujian Zhang) · *cites* [bensonfarb1993]

### 213.2 Matrix algebra is an Azumaya algebra over R

*Source:* `Mathlib.Algebra.Azumaya.Matrix` (76 lines; 1 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang)

### 213.3 Basic properties of Azumaya algebras

*Source:* `Mathlib.Algebra.Azumaya.Basic` (90 lines; 3 definitions/instances, 4 results; Yunzhou Xie, Jujian Zhang)

## 214. Cardinality of algebraic numbers

### 214.1 Cardinality of algebraic numbers

*Source:* `Mathlib.Algebra.AlgebraicCard` (108 lines; 0 definitions/instances, 10 results; Violeta Hernández Palacios)

# Part XXXII. Algebra

## 215. Algebras over commutative semirings

### 215.1 Algebras over commutative semirings

*Source:* `Mathlib.Algebra.Algebra.Defs` (432 lines; 13 definitions/instances, 39 results; Kenny Lau, Yury Kudryashov)

## 216. Facts about `algebraMap` when the coefficient ring is a field.

### 216.1 Facts about `algebraMap` when the coefficient ring is a field.

*Source:* `Mathlib.Algebra.Algebra.Field` (52 lines; 0 definitions/instances, 4 results; Kenny Lau, Yury Kudryashov)

## 217. Further basic results about `Algebra`'s over `ℚ`.

### 217.1 Further basic results about `Algebra`'s over `ℚ`.

*Source:* `Mathlib.Algebra.Algebra.Rat` (86 lines; 10 definitions/instances, 1 results; Kenny Lau, Yury Kudryashov)

## 218. Further basic results about `Algebra`.

### 218.1 Further basic results about `Algebra`.

*Source:* `Mathlib.Algebra.Algebra.Basic` (618 lines; 26 definitions/instances, 53 results; Kenny Lau, Yury Kudryashov)

## 219. Facts about algebras when the coefficient ring is a simple ring

### 219.1 Facts about algebras when the coefficient ring is a simple ring

*Source:* `Mathlib.Algebra.Algebra.IsSimpleRing` (23 lines; 1 definitions/instances, 0 results; Paul Lezeau, Eric Wieser)

## 220. Unitization of a non-unital algebra

### 220.1 Unitization of a non-unital algebra

*Source:* `Mathlib.Algebra.Algebra.Unitization` (993 lines; 58 definitions/instances, 93 results; Jireh Loreaux)

- 220.1.1 Structures inherited from `Prod`
- 220.1.2 Multiplicative structure
- 220.1.3 Star structure
- 220.1.4 Algebra structure

## 221. The `ZMod n`-algebra structure on rings whose characteristic divides `n`

### 221.1 The `ZMod n`-algebra structure on rings whose characteristic divides `n`

*Source:* `Mathlib.Algebra.Algebra.ZMod` (72 lines; 5 definitions/instances, 0 results; Johan Commelin)

## 222. Algebras which are commutative ring epimorphisms

### 222.1 Algebras which are commutative ring epimorphisms

*Source:* `Mathlib.Algebra.Algebra.Epi` (172 lines; 3 definitions/instances, 7 results; Oliver Nash)

## 223. Morphisms of non-unital algebras

### 223.1 Morphisms of non-unital algebras

*Source:* `Mathlib.Algebra.Algebra.NonUnitalHom` (496 lines; 31 definitions/instances, 44 results; Oliver Nash)

- 223.1.1 Operations on the product type
- 223.1.2 Interaction with `AlgHom`

## 224. Non-unital Subalgebras over Commutative Semirings

### 224.1 Non-unital Subalgebras over Commutative Semirings

*Source:* `Mathlib.Algebra.Algebra.NonUnitalSubalgebra` (1266 lines; 57 definitions/instances, 148 results; Jireh Loreaux)

- 224.1.1 `NonUnitalSubalgebra`s inherit structure from their `Submodule` coercions.

## 225. Facts about algebras involving bilinear maps and tensor products

### 225.1 Facts about algebras involving bilinear maps and tensor products

*Source:* `Mathlib.Algebra.Algebra.Bilinear` (212 lines; 5 definitions/instances, 18 results; Kenny Lau, Yury Kudryashov)

## 226. Isomorphisms of `R`-algebras

### 226.1 Isomorphisms of `R`-algebras

*Source:* `Mathlib.Algebra.Algebra.Equiv` (1088 lines; 53 definitions/instances, 119 results; Kenny Lau, Yury Kudryashov)

## 227. Hom

### 227.1 Homomorphisms of `R`-algebras

*Source:* `Mathlib.Algebra.Algebra.Hom` (593 lines; 29 definitions/instances, 72 results; Kenny Lau, Yury Kudryashov)

### 227.2 Homomorphisms of `ℚ`-algebras

*Source:* `Mathlib.Algebra.Algebra.Hom.Rat` (94 lines; 4 definitions/instances, 9 results; Kenny Lau, Yury Kudryashov)

## 228. Algebra structures on the multiplicative opposite

### 228.1 Algebra structures on the multiplicative opposite

*Source:* `Mathlib.Algebra.Algebra.Opposite` (210 lines; 13 definitions/instances, 14 results; Eric Wieser)

## 229. The R-algebra structure on products of R-algebras

### 229.1 The R-algebra structure on products of R-algebras

*Source:* `Mathlib.Algebra.Algebra.Prod` (165 lines; 9 definitions/instances, 10 results; Kenny Lau, Yury Kudryashov)

## 230. The R-algebra structure on families of R-algebras

### 230.1 The R-algebra structure on families of R-algebras

*Source:* `Mathlib.Algebra.Algebra.Pi` (284 lines; 15 definitions/instances, 20 results; Kenny Lau, Yury Kudryashov)

## 231. Transfer algebraic structures across `Equiv`s

### 231.1 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Algebra.TransferInstance` (75 lines; 2 definitions/instances, 3 results; Johannes Hölzl)

## 232. Transfer module and algebra structures from `α` to `Shrink α`

### 232.1 Transfer module and algebra structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Algebra.Shrink` (36 lines; 2 definitions/instances, 0 results; Kim Morrison)

## 233. Towers of algebras

### 233.1 Towers of algebras

*Source:* `Mathlib.Algebra.Algebra.Tower` (470 lines; 11 definitions/instances, 46 results; Kenny Lau, Anne Baanen)

## 234. The `RestrictScalars` type alias

### 234.1 The `RestrictScalars` type alias

*Source:* `Mathlib.Algebra.Algebra.RestrictScalars` (233 lines; 19 definitions/instances, 8 results; Kenny Lau, Yury Kudryashov)

- 234.1.1 See also

## 235. Multiplication and division of submodules of an algebra.

### 235.1 Multiplication and division of submodules of an algebra.

*Source:* `Mathlib.Algebra.Algebra.Operations` (944 lines; 25 definitions/instances, 116 results; Kenny Lau) · *cites* [Weibel2013], [RobertsSingh1993]

## 236. Subalgebra

### 236.1 Subalgebras over Commutative Semiring

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Basic` (1105 lines; 67 definitions/instances, 137 results; Kenny Lau, Yury Kudryashov)

- 236.1.1 Actions by `Subalgebra`s

### 236.2 Order instances on subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Order` (33 lines; 2 definitions/instances, 0 results; Damiano Testa)

### 236.3 Matrix subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Matrix` (44 lines; 1 definitions/instances, 0 results; Bryan Wang)

### 236.4 Complete lattice structure of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Lattice` (997 lines; 21 definitions/instances, 123 results; Kenny Lau, Yury Kudryashov)

### 236.5 Subalgebras and directed Unions of sets

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Directed` (128 lines; 2 definitions/instances, 7 results; Chris Hughes)

### 236.6 Products of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Prod` (74 lines; 1 definitions/instances, 8 results; Riccardo Brasca)

### 236.7 Subalgebras of opposite rings

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.MulOpposite` (173 lines; 6 definitions/instances, 28 results; Jz Pan)

- 236.7.1 Lattice results

### 236.8 Pointwise actions on subalgebras.

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Pointwise` (114 lines; 2 definitions/instances, 8 results; Eric Wieser)

### 236.9 Subalgebras in towers of algebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Tower` (164 lines; 4 definitions/instances, 11 results; Kenny Lau, Anne Baanen)

### 236.10 Products of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Pi` (55 lines; 1 definitions/instances, 5 results; Yaël Dillies, Andrew Yang)

### 236.11 Relating unital and non-unital substructures

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Unitization` (278 lines; 6 definitions/instances, 16 results; Jireh Loreaux)

- 236.11.1 Subalgebras
- 236.11.2 Subsemirings
- 236.11.3 Subrings
- 236.11.4 Star subalgebras

### 236.12 More operations on subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Operations` (119 lines; 6 definitions/instances, 4 results; Andrew Yang, Antoine Chambert-Loir)

### 236.13 Properties of centers and centralizers

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Centralizer` (196 lines; 0 definitions/instances, 11 results; Jujian Zhang)

### 236.14 Some results on the ranks of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Rank` (74 lines; 0 definitions/instances, 6 results; Jz Pan)

### 236.15 Subalgebras of an algebra of prime dimension

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.IsSimpleOrder` (40 lines; 0 definitions/instances, 1 results; Kenny Lau)

## 237. Spectrum

### 237.1 Spectrum of an element in an algebra

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Basic` (473 lines; 4 definitions/instances, 54 results; Jireh Loreaux)

### 237.2 Quasiregularity and quasispectrum

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Quasispectrum` (719 lines; 15 definitions/instances, 72 results; Jireh Loreaux)

- 237.2.1 Restriction of the spectrum

### 237.3 Spectrum and quasispectrum of products

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Pi` (109 lines; 2 definitions/instances, 7 results; Frédéric Dupuis)

## 238. Strictly positive elements of an algebra

### 238.1 Strictly positive elements of an algebra

*Source:* `Mathlib.Algebra.Algebra.StrictPositivity` (142 lines; 1 definitions/instances, 16 results; Frédéric Dupuis)

# Part XXXIII. Mv Polynomial

## 239. Multivariate polynomials

### 239.1 Multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Basic` (1089 lines; 18 definitions/instances, 166 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 239.1.1 Important definitions

## 240. Multivariate polynomials

### 240.1 Multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Eval` (903 lines; 11 definitions/instances, 135 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 240.1.1 The algebra of multivariate polynomials

## 241. Counit morphisms for multivariate polynomials

### 241.1 Counit morphisms for multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Counit` (97 lines; 3 definitions/instances, 9 results; Johan Commelin)

## 242. Renaming variables of polynomials

### 242.1 Renaming variables of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Rename` (463 lines; 3 definitions/instances, 54 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

## 243. `comap` operation on `MvPolynomial`

### 243.1 `comap` operation on `MvPolynomial`

*Source:* `Mathlib.Algebra.MvPolynomial.Comap` (118 lines; 2 definitions/instances, 9 results; Johan Commelin)

## 244. Degrees of polynomials

### 244.1 Degrees of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Degrees` (655 lines; 4 definitions/instances, 86 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 244.1.1 `degrees`
- 244.1.2 `degreeOf`
- 244.1.3 `totalDegree`

## 245. Division of `MvPolynomial` by monomials

### 245.1 Division of `MvPolynomial` by monomials

*Source:* `Mathlib.Algebra.MvPolynomial.Division` (382 lines; 3 definitions/instances, 37 results; Eric Wieser)

- 245.1.1 Some results about dvd (`∣`) on `monomial` and `X`

## 246. Invertible polynomials

### 246.1 Invertible polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Invertible` (34 lines; 2 definitions/instances, 0 results; Johan Commelin, Robert Y. Lewis)

## 247. Variables of polynomials

### 247.1 Variables of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Variables` (361 lines; 1 definitions/instances, 37 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 247.1.1 `vars`
- 247.1.2 `vars` and `eval`

## 248. Multivariate polynomials over a ring

### 248.1 Multivariate polynomials over a ring

*Source:* `Mathlib.Algebra.MvPolynomial.CommRing` (233 lines; 1 definitions/instances, 25 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

## 249. Monad operations on `MvPolynomial`

### 249.1 Monad operations on `MvPolynomial`

*Source:* `Mathlib.Algebra.MvPolynomial.Monad` (341 lines; 4 definitions/instances, 50 results; Johan Commelin, Robert Y. Lewis)

## 250. Polynomials supported by a set of variables

### 250.1 Polynomials supported by a set of variables

*Source:* `Mathlib.Algebra.MvPolynomial.Supported` (132 lines; 2 definitions/instances, 14 results; Chris Hughes)

## 251. Formulas for coefficients of multivariate polynomials

### 251.1 Formulas for coefficients of multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Coeff` (119 lines; 0 definitions/instances, 7 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

## 252. Cardinality of Multivariate Polynomial Ring

### 252.1 Cardinality of Multivariate Polynomial Ring

*Source:* `Mathlib.Algebra.MvPolynomial.Cardinal` (74 lines; 0 definitions/instances, 7 results; Chris Hughes, Junyan Xu)

## 253. Equivalences between polynomial rings

### 253.1 Equivalences between polynomial rings

*Source:* `Mathlib.Algebra.MvPolynomial.Equiv` (896 lines; 15 definitions/instances, 97 results; Johannes Hölzl, Johan Commelin, Mario Carneiro, Elias Judin)

## 254. Some lemmas relating polynomials and multivariable polynomials.

### 254.1 Some lemmas relating polynomials and multivariable polynomials.

*Source:* `Mathlib.Algebra.MvPolynomial.Polynomial` (47 lines; 0 definitions/instances, 2 results; Kim Morrison)

## 255. Derivations of multivariate polynomials

### 255.1 Derivations of multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Derivation` (151 lines; 3 definitions/instances, 12 results; Yury Kudryashov)

## 256. Partial derivatives of polynomials

### 256.1 Partial derivatives of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.PDeriv` (199 lines; 1 definitions/instances, 21 results; Shing Tak Lam, Yury Kudryashov)

## 257. Function extensionality for multivariate polynomials

### 257.1 Function extensionality for multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Funext` (95 lines; 0 definitions/instances, 5 results; Johan Commelin)

- 257.1.1 Main declaration

## 258. The Schwartz-Zippel lemma

### 258.1 The Schwartz-Zippel lemma

*Source:* `Mathlib.Algebra.MvPolynomial.SchwartzZippel` (205 lines; 0 definitions/instances, 3 results; Bolton Bailey, Yaël Dillies, Andrew Yang) · *cites* [demillo_lipton_1978], [schwartz_1980], [zippel_1979]

## 259. Multivariate polynomials over integral domains

### 259.1 Multivariate polynomials over integral domains

*Source:* `Mathlib.Algebra.MvPolynomial.NoZeroDivisors` (205 lines; 0 definitions/instances, 12 results; Antoine Chambert-Loir, Bolton Bailey)

## 260. Nilpotents and units in multivariate polynomial rings

### 260.1 Nilpotents and units in multivariate polynomial rings

*Source:* `Mathlib.Algebra.MvPolynomial.Nilpotent` (96 lines; 3 definitions/instances, 5 results; Andrew Yang)

## 261. Expand multivariate polynomials

### 261.1 Expand multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Expand` (240 lines; 1 definitions/instances, 35 results; Johan Commelin, Robert Y. Lewis)

- 261.1.1 Main declaration

# Part XXXIV. Star

## 262. Star monoids, rings, and modules

### 262.1 Star monoids, rings, and modules

*Source:* `Mathlib.Algebra.Star.Basic` (694 lines; 49 definitions/instances, 65 results; Kim Morrison)

- 262.1.1 Instances

## 263. Morphisms of star monoids

### 263.1 Morphisms of star monoids

*Source:* `Mathlib.Algebra.Star.MonoidHom` (359 lines; 24 definitions/instances, 33 results; Jireh Loreaux)

- 263.1.1 Star monoid homomorphisms
- 263.1.2 Star monoid equivalences

## 264. Morphisms of star rings

### 264.1 Morphisms of star rings

*Source:* `Mathlib.Algebra.Star.StarRingHom` (477 lines; 33 definitions/instances, 41 results; Christopher Hoskin)

- 264.1.1 Implementation
- 264.1.2 Non-unital star ring homomorphisms
- 264.1.3 Star ring equivalences

## 265. Basic Results about Star on Pi Types

### 265.1 Basic Results about Star on Pi Types

*Source:* `Mathlib.Algebra.Star.Pi` (90 lines; 6 definitions/instances, 6 results; Eric Wieser)

## 266. Basic Results about Star on Product Type

### 266.1 Basic Results about Star on Product Type

*Source:* `Mathlib.Algebra.Star.Prod` (71 lines; 6 definitions/instances, 3 results; Eric Wieser)

## 267. Transfer star (algebraic) structures across `Equiv`s

### 267.1 Transfer star (algebraic) structures across `Equiv`s

*Source:* `Mathlib.Algebra.Star.TransferInstance` (71 lines; 5 definitions/instances, 1 results; Jireh Loreaux)

## 268. \*-ring structure on `ℚ` and `ℚ≥0`.

### 268.1 \*-ring structure on `ℚ` and `ℚ≥0`.

*Source:* `Mathlib.Algebra.Star.Rat` (37 lines; 4 definitions/instances, 2 results; Yaël Dillies)

## 269. Self-adjoint, skew-adjoint and normal elements of a star additive group

### 269.1 Self-adjoint, skew-adjoint and normal elements of a star additive group

*Source:* `Mathlib.Algebra.Star.SelfAdjoint` (753 lines; 45 definitions/instances, 77 results; Frédéric Dupuis)

## 270. Star projections

### 270.1 Star projections

*Source:* `Mathlib.Algebra.Star.StarProjection` (149 lines; 1 definitions/instances, 18 results; Monica Omar)

## 271. Pointwise star operation on sets

### 271.1 Pointwise star operation on sets

*Source:* `Mathlib.Algebra.Star.Pointwise` (156 lines; 3 definitions/instances, 23 results; Jireh Loreaux)

## 272. `Set.center`, `Set.centralizer` and the `star` operation

### 272.1 `Set.center`, `Set.centralizer` and the `star` operation

*Source:* `Mathlib.Algebra.Star.Center` (52 lines; 0 definitions/instances, 5 results; Jireh Loreaux)

## 273. Non-unital Star Subsemirings

### 273.1 Non-unital Star Subsemirings

*Source:* `Mathlib.Algebra.Star.NonUnitalSubsemiring` (131 lines; 9 definitions/instances, 3 results; Christopher Hoskin)

- 273.1.1 Implementation

## 274. Star subrings

### 274.1 Star subrings

*Source:* `Mathlib.Algebra.Star.Subsemiring` (164 lines; 12 definitions/instances, 10 results; Christopher Hoskin)

## 275. Big-operators lemmas about `star` algebraic operations

### 275.1 Big-operators lemmas about `star` algebraic operations

*Source:* `Mathlib.Algebra.Star.BigOperators` (44 lines; 0 definitions/instances, 5 results; Eric Wieser)

## 276. Star-orthogonality

### 276.1 Star-orthogonality

*Source:* `Mathlib.Algebra.Star.Orthogonal` (458 lines; 0 definitions/instances, 73 results; Jireh Loreaux)

- 276.1.1 Multiplication

## 277. The Clauser-Horne-Shimony-Holt inequality and Tsirelson's inequality.

### 277.1 The Clauser-Horne-Shimony-Holt inequality and Tsirelson's inequality.

*Source:* `Mathlib.Algebra.Star.CHSH` (200 lines; 1 definitions/instances, 4 results; Kim Morrison) · *cites* [zbMATH06785026], [MR3790629], [MR577178]

## 278. Conjugation-negation operator

### 278.1 Conjugation-negation operator

*Source:* `Mathlib.Algebra.Star.Conjneg` (94 lines; 2 definitions/instances, 23 results; Yaël Dillies)

## 279. Morphisms of star algebras

### 279.1 Morphisms of star algebras

*Source:* `Mathlib.Algebra.Star.StarAlgHom` (1094 lines; 58 definitions/instances, 108 results; Jireh Loreaux)

- 279.1.1 Non-unital star algebra homomorphisms
- 279.1.2 Unital star algebra homomorphisms
- 279.1.3 Operations on the product type
- 279.1.4 Star algebra equivalences

## 280. The star operation, bundled as a star-linear equiv

### 280.1 The star operation, bundled as a star-linear equiv

*Source:* `Mathlib.Algebra.Star.Module` (277 lines; 8 definitions/instances, 24 results; Eric Wieser, Frédéric Dupuis)

## 281. Non-unital Star Subalgebras

### 281.1 Non-unital Star Subalgebras

*Source:* `Mathlib.Algebra.Star.NonUnitalSubalgebra` (1302 lines; 60 definitions/instances, 149 results; Jireh Loreaux)

- 281.1.1 The star closure of a subalgebra

## 282. The \*-ring structure on suitable quotients of a \*-ring.

### 282.1 The \*-ring structure on suitable quotients of a \*-ring.

*Source:* `Mathlib.Algebra.Star.RingQuot` (66 lines; 2 definitions/instances, 2 results; Eric Wieser)

## 283. The star structure on tensor products

### 283.1 The star structure on tensor products

*Source:* `Mathlib.Algebra.Star.TensorProduct` (53 lines; 4 definitions/instances, 2 results; Monica Omar)

## 284. Centroid homomorphisms on Star Rings

### 284.1 Centroid homomorphisms on Star Rings

*Source:* `Mathlib.Algebra.Star.CentroidHom` (145 lines; 10 definitions/instances, 5 results; Christopher Hoskin)

## 285. Star subalgebras

### 285.1 Star subalgebras

*Source:* `Mathlib.Algebra.Star.Subalgebra` (950 lines; 36 definitions/instances, 118 results; Kim Morrison, Jireh Loreaux)

- 285.1.1 The star closure of a subalgebra
- 285.1.2 The star subalgebra generated by a set
- 285.1.3 Complete lattice structure

## 286. A \*-algebra structure on the free algebra.

### 286.1 A \*-algebra structure on the free algebra.

*Source:* `Mathlib.Algebra.Star.Free` (79 lines; 3 definitions/instances, 4 results; Eric Wieser)

## 287. Unitary elements of a star monoid

### 287.1 Unitary elements of a star monoid

*Source:* `Mathlib.Algebra.Star.Unitary` (503 lines; 21 definitions/instances, 65 results; Shing Tak Lam, Frédéric Dupuis)

## 288. The ⋆-algebra automorphism given by a unitary element

### 288.1 The ⋆-algebra automorphism given by a unitary element

*Source:* `Mathlib.Algebra.Star.UnitaryStarAlgAut` (110 lines; 1 definitions/instances, 10 results; Monica Omar)

## 289. Intrinsic star operation on linear maps

### 289.1 Intrinsic star operation on linear maps

*Source:* `Mathlib.Algebra.Star.LinearMap` (310 lines; 7 definitions/instances, 32 results; Monica Omar)

# Part XXXV. Quadratic Algebra

## 290. Quadratic Algebra

### 290.1 Quadratic Algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Defs` (494 lines; 38 definitions/instances, 63 results; Yunzhou Xie, Kenny Lau, Jiayang Hong) · *cites* [bourbaki1989]

## 291. Quadratic algebras: involution, norm, trace, change of generator, etc.

### 291.1 Quadratic algebras: involution, norm, trace, change of generator, etc.

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Basic` (655 lines; 18 definitions/instances, 65 results; Antoine Chambert-Loir)

## 292. Quadratic algebras are stable under base change

### 292.1 Quadratic algebras are stable under base change

*Source:* `Mathlib.Algebra.QuadraticAlgebra.BaseChange` (83 lines; 3 definitions/instances, 2 results; Xavier Roblot)

## 293. Algebra homomorphisms between quadratic algebras

### 293.1 Algebra homomorphisms between quadratic algebras

*Source:* `Mathlib.Algebra.QuadraticAlgebra.AlgHom` (124 lines; 0 definitions/instances, 12 results; Xavier Roblot)

## 294. Discriminant of a quadratic algebra

### 294.1 Discriminant of a quadratic algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Discriminant` (280 lines; 4 definitions/instances, 26 results; Xavier Roblot)

## 295. Quadratic algebras over `ℚ`

### 295.1 Quadratic algebras over `ℚ`

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Rat` (59 lines; 0 definitions/instances, 2 results; Xavier Roblot)

## 296. Quadratic Algebra

### 296.1 Quadratic Algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.NormDeterminant` (48 lines; 0 definitions/instances, 1 results; Snir Broshi)

## 297. Integral elements of quadratic algebras

### 297.1 Integral elements of quadratic algebras

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Integral` (100 lines; 0 definitions/instances, 7 results; Xavier Roblot)

## 298. Quadratic algebras over `ℤ`

### 298.1 Quadratic algebras over `ℤ`

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Int` (310 lines; 8 definitions/instances, 20 results; Xavier Roblot)

- 298.1.1 Maximality of the order

## 299. Quadratic algebras and quadratic extensions

### 299.1 Quadratic algebras and quadratic extensions

*Source:* `Mathlib.Algebra.QuadraticAlgebra.IsQuadraticExtension` (68 lines; 1 definitions/instances, 1 results; Xavier Roblot)

# Part XXXVI. Definition of Brauer group of a field K

## 300. Definition of Brauer group of a field K

### 300.1 Definition of Brauer group of a field K

*Source:* `Mathlib.Algebra.BrauerGroup.Defs` (104 lines; 5 definitions/instances, 4 results; Yunzhou Xie, Jujian Zhang)

# Part XXXVII. Direct Sum

## 301. Direct sum

### 301.1 Direct sum

*Source:* `Mathlib.Algebra.DirectSum.Basic` (505 lines; 23 definitions/instances, 51 results; Kenny Lau)

## 302. Direct sum of additive characters

### 302.1 Direct sum of additive characters

*Source:* `Mathlib.Algebra.DirectSum.AddChar` (43 lines; 1 definitions/instances, 1 results; Yaël Dillies)

## 303. Additively-graded multiplicative structures on `⨁ i, A i`

### 303.1 Additively-graded multiplicative structures on `⨁ i, A i`

*Source:* `Mathlib.Algebra.DirectSum.Ring` (647 lines; 24 definitions/instances, 25 results; Eric Wieser)

- 303.1.1 Direct sums of subobjects
- 303.1.2 Typeclasses
- 303.1.3 Instances for `⨁ i, A i`
- 303.1.4 Instances for `A 0`
- 303.1.5 Concrete instances

## 304. Direct sum of modules

### 304.1 Direct sum of modules

*Source:* `Mathlib.Algebra.DirectSum.Module` (607 lines; 22 definitions/instances, 71 results; Kenny Lau)

## 305. Decompositions of additive monoids, groups, and modules into direct sums

### 305.1 Decompositions of additive monoids, groups, and modules into direct sums

*Source:* `Mathlib.Algebra.DirectSum.Decomposition` (301 lines; 9 definitions/instances, 29 results; Eric Wieser, Jujian Zhang)

## 306. Results on direct sums and finitely supported functions.

### 306.1 Results on direct sums and finitely supported functions.

*Source:* `Mathlib.Algebra.DirectSum.Finsupp` (67 lines; 1 definitions/instances, 4 results; Johannes Hölzl)

## 307. Additively-graded algebra structures on `⨁ i, A i`

### 307.1 Additively-graded algebra structures on `⨁ i, A i`

*Source:* `Mathlib.Algebra.DirectSum.Algebra` (165 lines; 8 definitions/instances, 4 results; Eric Wieser)

- 307.1.1 Concrete instances

## 308. Internally graded rings and algebras

### 308.1 Internally graded rings and algebras

*Source:* `Mathlib.Algebra.DirectSum.Internal` (514 lines; 18 definitions/instances, 36 results; Eric Wieser, Kevin Buzzard, Jujian Zhang, Fangming Li)

- 308.1.1 Facts about grade zero
- 308.1.2 Gradings by canonically linearly ordered additive monoids

## 309. Decomposition of the identity of a semiring into orthogonal idempotents

### 309.1 Decomposition of the identity of a semiring into orthogonal idempotents

*Source:* `Mathlib.Algebra.DirectSum.Idempotents` (62 lines; 1 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang, Andrew Yang)

## 310. Linear maps between direct sums

### 310.1 Linear maps between direct sums

*Source:* `Mathlib.Algebra.DirectSum.LinearMap` (163 lines; 0 definitions/instances, 8 results; Oliver Nash)

# Part XXXVIII. GCDMonoid

## 311. Monoids with normalization functions, `gcd`, and `lcm`

### 311.1 Monoids with normalization functions, `gcd`, and `lcm`

*Source:* `Mathlib.Algebra.GCDMonoid.Basic` (1419 lines; 41 definitions/instances, 147 results; Johannes Hölzl, Jens Wagemaker)

## 312. `PUnit` is a GCD monoid

### 312.1 `PUnit` is a GCD monoid

*Source:* `Mathlib.Algebra.GCDMonoid.PUnit` (57 lines; 2 definitions/instances, 3 results; Kenny Lau)

## 313. ℕ and ℤ are normalized GCD monoids.

### 313.1 ℕ and ℤ are normalized GCD monoids.

*Source:* `Mathlib.Algebra.GCDMonoid.Nat` (180 lines; 6 definitions/instances, 21 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 314. GCD and LCM operations on multisets

### 314.1 GCD and LCM operations on multisets

*Source:* `Mathlib.Algebra.GCDMonoid.Multiset` (238 lines; 2 definitions/instances, 32 results; Aaron Anderson)

- 314.1.1 LCM
- 314.1.2 GCD

## 315. GCD and LCM operations on finsets

### 315.1 GCD and LCM operations on finsets

*Source:* `Mathlib.Algebra.GCDMonoid.Finset` (305 lines; 2 definitions/instances, 44 results; Aaron Anderson)

- 315.1.1 lcm
- 315.1.2 gcd

## 316. `Finset.lcm` lemmas

### 316.1 `Finset.lcm` lemmas

*Source:* `Mathlib.Algebra.GCDMonoid.FinsetLemmas` (77 lines; 0 definitions/instances, 7 results; Snir Broshi)

## 317. GCD domains are integrally closed

### 317.1 GCD domains are integrally closed

*Source:* `Mathlib.Algebra.GCDMonoid.IntegrallyClosed` (54 lines; 1 definitions/instances, 1 results; Andrew Yang)

# Part XXXIX. Homology

## 318. Shapes of homological complexes, and 26 further short topics

### 318.1 Shapes of homological complexes

*Source:* `Mathlib.Algebra.Homology.ComplexShape` (208 lines; 11 definitions/instances, 7 results; Johan Commelin, Kim Morrison)

### 318.2 Complex shapes with no loop

*Source:* `Mathlib.Algebra.Homology.HasNoLoop` (73 lines; 6 definitions/instances, 5 results; Joël Riou)

### 318.3 Signs in constructions on homological complexes

*Source:* `Mathlib.Algebra.Homology.ComplexShapeSigns` (392 lines; 22 definitions/instances, 25 results; Joël Riou)

### 318.4 Image-to-kernel comparison maps

*Source:* `Mathlib.Algebra.Homology.ImageToKernel` (184 lines; 5 definitions/instances, 13 results; Kim Morrison)

### 318.5 The alternating constant complex

*Source:* `Mathlib.Algebra.Homology.AlternatingConst` (217 lines; 13 definitions/instances, 5 results; Andrew Yang)

### 318.6 Relation between pullback/pushout squares and kernel/cokernel sequences

*Source:* `Mathlib.Algebra.Homology.CommSq` (200 lines; 8 definitions/instances, 2 results; Joël Riou)

### 318.7 Relation between pullback/pushout squares and kernel/cokernel sequences

*Source:* `Mathlib.Algebra.Homology.Square` (77 lines; 6 definitions/instances, 0 results; Joël Riou)

### 318.8 Homological complexes.

*Source:* `Mathlib.Algebra.Homology.HomologicalComplex` (883 lines; 41 definitions/instances, 67 results; Johan Commelin, Kim Morrison)

### 318.9 Homological complexes in full subcategories

*Source:* `Mathlib.Algebra.Homology.FullSubcategory` (47 lines; 2 definitions/instances, 0 results; Joël Riou)

### 318.10 Bicomplexes

*Source:* `Mathlib.Algebra.Homology.HomologicalBicomplex` (217 lines; 13 definitions/instances, 8 results; Kim Morrison, Joël Riou)

### 318.11 Homological complexes supported in a single degree

*Source:* `Mathlib.Algebra.Homology.Single` (326 lines; 15 definitions/instances, 21 results; Kim Morrison)

### 318.12 Augmentation and truncation of `ℕ`-indexed (co)chain complexes.

*Source:* `Mathlib.Algebra.Homology.Augment` (323 lines; 12 definitions/instances, 22 results; Kim Morrison)

### 318.13 Homological complexes are differential graded objects.

*Source:* `Mathlib.Algebra.Homology.DifferentialObject` (145 lines; 6 definitions/instances, 5 results; Kim Morrison)

### 318.14 A homological complex lying in two degrees

*Source:* `Mathlib.Algebra.Homology.Double` (219 lines; 9 definitions/instances, 8 results; Joël Riou)

### 318.15 Limits and colimits in the category of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexLimits` (230 lines; 24 definitions/instances, 2 results; Joël Riou)

### 318.16 Kernels and cokernels in categories of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexKernels` (55 lines; 0 definitions/instances, 4 results; Joël Riou)

### 318.17 Homology is an additive functor

*Source:* `Mathlib.Algebra.Homology.Additive` (347 lines; 23 definitions/instances, 19 results; Kim Morrison)

### 318.18 Binary biproducts of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexBiprod` (155 lines; 6 definitions/instances, 17 results; Joël Riou)

### 318.19 The category of homological complexes is linear

*Source:* `Mathlib.Algebra.Homology.Linear` (59 lines; 4 definitions/instances, 2 results; Joël Riou)

### 318.20 The total complex of a bicomplex

*Source:* `Mathlib.Algebra.Homology.TotalComplex` (462 lines; 12 definitions/instances, 38 results; Joël Riou)

### 318.21 The action of a bifunctor on homological complexes

*Source:* `Mathlib.Algebra.Homology.Bifunctor` (300 lines; 14 definitions/instances, 17 results; Joël Riou)

### 318.22 The symmetry of the total complex of a bicomplex

*Source:* `Mathlib.Algebra.Homology.TotalComplexSymmetry` (156 lines; 4 definitions/instances, 8 results; Joël Riou)

### 318.23 Action of the flip of a bifunctor on homological complexes

*Source:* `Mathlib.Algebra.Homology.BifunctorFlip` (84 lines; 2 definitions/instances, 5 results; Joël Riou)

### 318.24 The associator for actions of bifunctors on homological complexes

*Source:* `Mathlib.Algebra.Homology.BifunctorAssociator` (816 lines; 25 definitions/instances, 35 results; Joël Riou)

### 318.25 The monoidal category structure on homological complexes

*Source:* `Mathlib.Algebra.Homology.Monoidal` (332 lines; 24 definitions/instances, 6 results; Joël Riou, Kim Morrison)

### 318.26 Exact sequences

*Source:* `Mathlib.Algebra.Homology.ExactSequence` (338 lines; 12 definitions/instances, 30 results; Joël Riou)

### 318.27 Exact sequences with four terms

*Source:* `Mathlib.Algebra.Homology.ExactSequenceFour` (224 lines; 8 definitions/instances, 9 results; Joël Riou)

## 319. Short Complex

### 319.1 Short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Basic` (325 lines; 30 definitions/instances, 14 results; Joël Riou)

### 319.2 Short complexes in functor categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.FunctorEquivalence` (85 lines; 5 definitions/instances, 0 results; Joël Riou)

### 319.3 Left Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.LeftHomology` (1094 lines; 77 definitions/instances, 73 results; Joël Riou)

### 319.4 Right Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.RightHomology` (1387 lines; 93 definitions/instances, 101 results; Joël Riou)

### 319.5 Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Homology` (1268 lines; 84 definitions/instances, 83 results; Joël Riou)

### 319.6 Quasi-isomorphisms of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.QuasiIso` (192 lines; 4 definitions/instances, 18 results; Joël Riou)

### 319.7 Quasi-isomorphisms of short complexes are stable under retracts

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Retract` (45 lines; 0 definitions/instances, 1 results; Joël Riou)

### 319.8 The homology functor as a cokernel and as a kernel

*Source:* `Mathlib.Algebra.Homology.ShortComplex.HomologyCofork` (104 lines; 8 definitions/instances, 0 results; Joël Riou)

### 319.9 Functors which preserves homology

*Source:* `Mathlib.Algebra.Homology.ShortComplex.PreservesHomology` (865 lines; 40 definitions/instances, 46 results; Joël Riou)

### 319.10 Limits and colimits in the category of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Limits` (304 lines; 42 definitions/instances, 0 results; Joël Riou)

### 319.11 Homology of preadditive categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Preadditive` (750 lines; 38 definitions/instances, 54 results; Joël Riou)

### 319.12 Homology of linear categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Linear` (226 lines; 12 definitions/instances, 13 results; Joël Riou)

### 319.13 Abelian categories have homology

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Abelian` (351 lines; 19 definitions/instances, 12 results; Joël Riou)

### 319.14 Exact short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Exact` (1009 lines; 34 definitions/instances, 86 results; Joël Riou)

### 319.15 Short exact short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ShortExact` (234 lines; 7 definitions/instances, 15 results; Joël Riou)

### 319.16 Pulling back a short complex

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Pullback` (72 lines; 3 definitions/instances, 1 results; Joël Riou, Blake Farman)

### 319.17 Pushing out a short complex

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Pushout` (72 lines; 3 definitions/instances, 1 results; Joël Riou, Blake Farman)

### 319.18 The snake lemma

*Source:* `Mathlib.Algebra.Homology.ShortComplex.SnakeLemma` (546 lines; 44 definitions/instances, 43 results; Joël Riou)

### 319.19 Exact functors

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ExactFunctor` (255 lines; 0 definitions/instances, 9 results; Joël Riou, Jujian Zhang)

### 319.20 The short complexes attached to homological complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.HomologicalComplex` (965 lines; 76 definitions/instances, 77 results; Joël Riou)

### 319.21 Homology and exactness of short complexes of abelian groups

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Ab` (174 lines; 4 definitions/instances, 12 results; Joël Riou)

### 319.22 Exactness of short complexes in concrete abelian categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ConcreteCategory` (193 lines; 1 definitions/instances, 12 results; Joël Riou)

### 319.23 Homology and exactness of short complexes of modules

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ModuleCat` (278 lines; 11 definitions/instances, 27 results; Joël Riou)

## 320. THe category of homological complexes is abelian, and 13 further short topics

### 320.1 THe category of homological complexes is abelian

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexAbelian` (131 lines; 9 definitions/instances, 4 results; Joël Riou)

### 320.2 The homology of single complexes

*Source:* `Mathlib.Algebra.Homology.SingleHomology` (204 lines; 5 definitions/instances, 21 results; Joël Riou)

### 320.3 Refinements

*Source:* `Mathlib.Algebra.Homology.Refinements` (106 lines; 0 definitions/instances, 9 results; Joël Riou)

### 320.4 Complex shapes for pages of spectral sequences

*Source:* `Mathlib.Algebra.Homology.SpectralSequence.ComplexShape` (56 lines; 2 definitions/instances, 2 results; Joël Riou)

### 320.5 Spectral sequences

*Source:* `Mathlib.Algebra.Homology.SpectralSequence.Basic` (138 lines; 12 definitions/instances, 1 results; Joël Riou)

### 320.6 Chain homotopies

*Source:* `Mathlib.Algebra.Homology.Homotopy` (902 lines; 42 definitions/instances, 52 results; Kim Morrison)

### 320.7 Left resolutions

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Basic` (193 lines; 7 definitions/instances, 10 results; Joël Riou)

### 320.8 Transport left resolutions along equivalences

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Transport` (61 lines; 2 definitions/instances, 0 results; Joël Riou)

### 320.9 Left resolutions which preserve the zero object

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Reduced` (132 lines; 13 definitions/instances, 1 results; Joël Riou)

### 320.10 The homology sequence

*Source:* `Mathlib.Algebra.Homology.HomologySequence` (362 lines; 9 definitions/instances, 19 results; Joël Riou)

### 320.11 The homotopy cofiber of a morphism of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCofiber` (767 lines; 33 definitions/instances, 49 results; Joël Riou)

### 320.12 Quasi-isomorphisms

*Source:* `Mathlib.Algebra.Homology.QuasiIso` (363 lines; 19 definitions/instances, 27 results; Kim Morrison, Joël Riou)

### 320.13 Limits of degreewise eventually constant systems

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexLimitsEventuallyConstant` (61 lines; 0 definitions/instances, 2 results; Joël Riou)

### 320.14 Opposite categories of complexes

*Source:* `Mathlib.Algebra.Homology.Opposite` (457 lines; 37 definitions/instances, 21 results; Johan Commelin, Amelia Livingston, Joël Riou)

### 320.15 Complexes in functor categories

*Source:* `Mathlib.Algebra.Homology.Functor` (117 lines; 2 definitions/instances, 3 results; Johan Commelin, Joël Riou)

### 320.16 The homotopy fiber of a morphism of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyFiber` (207 lines; 16 definitions/instances, 7 results; Joël Riou)

### 320.17 Consequences of the homology sequence

*Source:* `Mathlib.Algebra.Homology.HomologySequenceLemmas` (239 lines; 5 definitions/instances, 13 results; Joël Riou)

## 321. Spectral Object

### 321.1 Spectral objects in abelian categories

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Basic` (241 lines; 8 definitions/instances, 16 results; Joël Riou) · *cites* [verdier1996]

### 321.2 Shapes of spectral sequences obtained from a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.HasSpectralSequence` (476 lines; 12 definitions/instances, 15 results; Joël Riou)

### 321.3 Kernel and cokernel of the differential of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Cycles` (500 lines; 28 definitions/instances, 32 results; Joël Riou) · *cites* [verdier1996]

### 321.4 Spectral objects in abelian categories

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Page` (888 lines; 37 definitions/instances, 49 results; Joël Riou) · *cites* [verdier1996]

### 321.5 Differentials of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Differentials` (248 lines; 3 definitions/instances, 13 results; Joël Riou) · *cites* [verdier1996]

### 321.6 Induced morphisms that are epi or mono

*Source:* `Mathlib.Algebra.Homology.SpectralObject.EpiMono` (270 lines; 7 definitions/instances, 18 results; Joël Riou) · *cites* [verdier1996]

### 321.7 The homology of the differentials of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Homology` (161 lines; 7 definitions/instances, 3 results; Joël Riou)

### 321.8 The spectral sequence of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.SpectralSequence` (694 lines; 23 definitions/instances, 17 results; Joël Riou)

- 321.8.1 Outline of the construction
- 321.8.2 Spectral objects indexed by `EInt`.

### 321.9 The first page of the spectral sequence of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.FirstPage` (137 lines; 5 definitions/instances, 3 results; Joël Riou)

## 322. Precylinder and pre-path objects in the category of homological complexes, and 8 further short topics

### 322.1 Precylinder and pre-path objects in the category of homological complexes

*Source:* `Mathlib.Algebra.Homology.Precylinder` (52 lines; 2 definitions/instances, 0 results; Joël Riou)

### 322.2 Homological complexes in a Grothendieck abelian category

*Source:* `Mathlib.Algebra.Homology.GrothendieckAbelian` (81 lines; 5 definitions/instances, 0 results; Joël Riou)

### 322.3 The action of a bifunctor on homological complexes factors through homotopies

*Source:* `Mathlib.Algebra.Homology.BifunctorHomotopy` (225 lines; 4 definitions/instances, 5 results; Joël Riou)

### 322.4 Euler characteristic of homological complexes

*Source:* `Mathlib.Algebra.Homology.EulerCharacteristic` (178 lines; 10 definitions/instances, 7 results; Jesse Alama)

- 322.4.1 Junk values

### 322.5 Homology of complexes in concrete categories

*Source:* `Mathlib.Algebra.Homology.ConcreteCategory` (130 lines; 1 definitions/instances, 4 results; Joël Riou)

### 322.6 Opposite categories of cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexOpposite` (199 lines; 9 definitions/instances, 4 results; Joël Riou)

### 322.7 The category of homological complexes up to quasi-isomorphisms

*Source:* `Mathlib.Algebra.Homology.Localization` (423 lines; 24 definitions/instances, 15 results; Joël Riou)

### 322.8 Behaviour of the total complex with respect to shifts

*Source:* `Mathlib.Algebra.Homology.TotalComplexShift` (379 lines; 13 definitions/instances, 14 results; Joël Riou)

### 322.9 Behavior of the action of a bifunctor on cochain complexes with respect to shifts

*Source:* `Mathlib.Algebra.Homology.BifunctorShift` (311 lines; 14 definitions/instances, 9 results; Joël Riou)

## 323. Embedding

### 323.1 Embeddings of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Basic` (281 lines; 29 definitions/instances, 11 results; Joël Riou)

- 323.1.1 Description of the API

### 323.2 Boundary of an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Boundary` (206 lines; 2 definitions/instances, 18 results; Joël Riou)

### 323.3 The restriction functor of an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Restriction` (96 lines; 6 definitions/instances, 4 results; Joël Riou)

### 323.4 The homology of a restriction

*Source:* `Mathlib.Algebra.Homology.Embedding.RestrictionHomology` (179 lines; 4 definitions/instances, 9 results; Joël Riou)

### 323.5 Connecting a chain complex and a cochain complex

*Source:* `Mathlib.Algebra.Homology.Embedding.Connect` (248 lines; 9 definitions/instances, 15 results; Joël Riou)

### 323.6 Support of homological complexes

*Source:* `Mathlib.Algebra.Homology.Embedding.IsSupported` (170 lines; 8 definitions/instances, 12 results; Joël Riou)

### 323.7 The extension of a homological complex by an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Extend` (393 lines; 20 definitions/instances, 23 results; Joël Riou)

### 323.8 Homology of the extension of a homological complex

*Source:* `Mathlib.Algebra.Homology.Embedding.ExtendHomology` (428 lines; 18 definitions/instances, 22 results; Joël Riou)

### 323.9 Extension of degreewise splittings

*Source:* `Mathlib.Algebra.Homology.Embedding.Splitting` (48 lines; 1 definitions/instances, 1 results; Joël Riou)

### 323.10 The stupid truncation of homological complexes

*Source:* `Mathlib.Algebra.Homology.Embedding.StupidTrunc` (323 lines; 20 definitions/instances, 20 results; Joël Riou)

### 323.11 Relations between `extend` and `restriction`

*Source:* `Mathlib.Algebra.Homology.Embedding.HomEquiv` (222 lines; 7 definitions/instances, 14 results; Joël Riou)

### 323.12 The canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncGE` (437 lines; 26 definitions/instances, 19 results; Joël Riou)

### 323.13 The canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncLE` (253 lines; 22 definitions/instances, 12 results; Joël Riou)

### 323.14 The extension functor on the homotopy categories

*Source:* `Mathlib.Algebra.Homology.Embedding.ExtendHomotopy` (236 lines; 9 definitions/instances, 8 results; Joël Riou)

### 323.15 The homology of a canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncGEHomology` (244 lines; 6 definitions/instances, 10 results; Joël Riou)

### 323.16 The homology of a canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncLEHomology` (169 lines; 7 definitions/instances, 12 results; Joël Riou)

### 323.17 Complementary embeddings

*Source:* `Mathlib.Algebra.Homology.Embedding.AreComplementary` (333 lines; 12 definitions/instances, 27 results; Joël Riou)

### 323.18 Truncations on cochain complexes indexed by the integers.

*Source:* `Mathlib.Algebra.Homology.Embedding.CochainComplex` (507 lines; 32 definitions/instances, 42 results; Joël Riou)

## 324. Bounded above cochain complexes; Bounded below cochain complexes

### 324.1 Bounded above cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexMinus` (245 lines; 22 definitions/instances, 8 results; Joël Riou)

### 324.2 Bounded below cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexPlus` (245 lines; 22 definitions/instances, 8 results; Joël Riou)

## 325. Homotopy Category

### 325.1 The homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory` (352 lines; 34 definitions/instances, 15 results; Kim Morrison)

### 325.2 The shift on cochain complexes and on the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Shift` (323 lines; 23 definitions/instances, 18 results; Joël Riou)

### 325.3 Single functors from the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.SingleFunctors` (151 lines; 13 definitions/instances, 2 results; Joël Riou)

### 325.4 Compatibilities of the homology functor with the shift

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ShiftSequence` (210 lines; 7 definitions/instances, 11 results; Joël Riou)

### 325.5 The cochain complex of homomorphisms between cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplex` (993 lines; 34 definitions/instances, 101 results; Joël Riou) · *cites* [conrad2000]

### 325.6 Construction of cochains by induction

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexInduction` (86 lines; 3 definitions/instances, 2 results; Joël Riou)

### 325.7 The mapping cone of a morphism of cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.MappingCone` (661 lines; 17 definitions/instances, 58 results; Joël Riou)

### 325.8 Shifting cochains

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexShift` (610 lines; 20 definitions/instances, 53 results; Joël Riou) · *cites* [conrad2000]

### 325.9 The pretriangulated structure on the homotopy category of complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Pretriangulated` (505 lines; 18 definitions/instances, 20 results; Joël Riou) · *cites* [verdier1996], [conrad2000]

### 325.10 Degreewise split exact sequences of cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.DegreewiseSplit` (263 lines; 12 definitions/instances, 8 results; Joël Riou)

### 325.11 The mapping cocone

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.MappingCocone` (323 lines; 13 definitions/instances, 22 results; Joël Riou)

### 325.12 The triangulated structure on the homotopy category of complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Triangulated` (214 lines; 7 definitions/instances, 7 results; Joël Riou)

### 325.13 Cohomology of the hom complex

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexCohomology` (319 lines; 17 definitions/instances, 15 results; Joël Riou)

### 325.14 Cochains from or to single complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexSingle` (437 lines; 8 definitions/instances, 46 results; Joël Riou)

### 325.15 Homotopy equivalences between chain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ChainComplex` (61 lines; 0 definitions/instances, 2 results; Joël Riou)

### 325.16 Conditions under which the complex of morphisms is bounded below

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexIsStrictlyGE` (54 lines; 1 definitions/instances, 2 results; Joël Riou)

### 325.17 The spectral object with values in the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.SpectralObject` (64 lines; 2 definitions/instances, 0 results; Joël Riou)

### 325.18 The homological functor

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomologicalFunctor` (44 lines; 1 definitions/instances, 0 results; Joël Riou)

### 325.19 The triangulated subcategory of acyclic complex in the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Acyclic` (82 lines; 4 definitions/instances, 4 results; Joël Riou)

### 325.20 The mapping cone of a monomorphism, up to a quasi-isomorphism

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ShortExact` (187 lines; 1 definitions/instances, 9 results; Joël Riou)

### 325.21 K-injective cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.KInjective` (195 lines; 4 definitions/instances, 10 results; Joël Riou) · *cites* [spaltenstein1988]

- 325.21.1 TODO (@joelriou)

### 325.22 K-projective cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.KProjective` (131 lines; 4 definitions/instances, 8 results; Joël Riou) · *cites* [spaltenstein1988]

- 325.22.1 TODO (@joelriou)

### 325.23 The triangulated subcategory of bounded below cochain complexes up to homotopy

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Plus` (427 lines; 36 definitions/instances, 11 results; Joël Riou)

## 326. Computing `Ext` groups using a projective resolution; Factorizations; Model Category

### 326.1 Computing `Ext` groups using a projective resolution

*Source:* `Mathlib.Algebra.Homology.LinearYonedaObj` (153 lines; 6 definitions/instances, 1 results; Kim Morrison, Adam Topaz, Joël Riou)

### 326.2 Basic definitions for factorization lemmas

*Source:* `Mathlib.Algebra.Homology.Factorizations.Basic` (71 lines; 3 definitions/instances, 2 results; Joël Riou)

### 326.3 Factorization lemma

*Source:* `Mathlib.Algebra.Homology.Factorizations.CM5b` (134 lines; 11 definitions/instances, 4 results; Joël Riou)

### 326.4 Factorization lemma

*Source:* `Mathlib.Algebra.Homology.Factorizations.CM5a` (694 lines; 39 definitions/instances, 40 results; Joël Riou)

### 326.5 Lifting properties in cochain complexes

*Source:* `Mathlib.Algebra.Homology.ModelCategory.Lifting` (177 lines; 4 definitions/instances, 6 results; Joël Riou)

### 326.6 The model category structure on bounded below complexes

*Source:* `Mathlib.Algebra.Homology.ModelCategory.Injective` (208 lines; 9 definitions/instances, 5 results; Joël Riou) · *cites* [Quillen1967]

## 327. Derived Category

### 327.1 The derived category of an abelian category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Basic` (290 lines; 36 definitions/instances, 9 results; Joël Riou) · *cites* [verdier1996], [hovey-2001]

- 327.1.1 TODO (@joelriou)

### 327.2 The homology sequence

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.HomologySequence` (282 lines; 7 definitions/instances, 24 results; Joël Riou)

### 327.3 The distinguished triangle attached to a short exact sequence of cochain complexes

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.ShortExact` (122 lines; 4 definitions/instances, 3 results; Joël Riou)

### 327.4 The distinguished triangle of a short exact sequence in an abelian category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.SingleTriangle` (106 lines; 4 definitions/instances, 2 results; Joël Riou)

### 327.5 The derived category of a linear abelian category is linear

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Linear` (46 lines; 5 definitions/instances, 0 results; Joël Riou)

### 327.6 An exact functor induces a functor on derived categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.ExactFunctor` (318 lines; 23 definitions/instances, 12 results; Joël Riou)

### 327.7 Calculus of fractions in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Fractions` (198 lines; 2 definitions/instances, 7 results; Joël Riou)

### 327.8 Cohomology of `HomComplex` and morphisms in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.SmallShiftedHom` (94 lines; 2 definitions/instances, 3 results; Joël Riou)

### 327.9 The fully faithful embedding of the abelian category in its derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.FullyFaithful` (65 lines; 3 definitions/instances, 0 results; Joël Riou)

### 327.10 Ext groups in abelian categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Basic` (565 lines; 24 definitions/instances, 39 results; Joël Riou)

### 327.11 The canonical t-structure on the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.TStructure` (218 lines; 13 definitions/instances, 10 results; Joël Riou)

### 327.12 The Ext class of a short exact sequence

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.ExtClass` (136 lines; 2 definitions/instances, 9 results; Joël Riou)

### 327.13 Ext-modules in linear categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Linear` (198 lines; 12 definitions/instances, 9 results; Joël Riou)

### 327.14 Morphisms between bounded complexes are small

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.TStructure` (69 lines; 1 definitions/instances, 1 results; Joël Riou)

### 327.15 Map between Ext groups induced by an exact functor

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Map` (281 lines; 4 definitions/instances, 19 results; Nailin Guan, Jingting Wang, Joël Riou)

- 327.15.1 Main definitions and results

### 327.16 Adjunctions between exact functors and Ext-groups

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.MapAdjunction` (150 lines; 2 definitions/instances, 12 results; Joël Riou)

### 327.17 Morphisms to K-injective complexes in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.KInjective` (106 lines; 1 definitions/instances, 4 results; Joël Riou)

### 327.18 Morphisms from K-projective complexes in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.KProjective` (111 lines; 1 definitions/instances, 4 results; Joël Riou)

### 327.19 Long exact sequences of `Ext`-groups

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.ExactSequences` (359 lines; 3 definitions/instances, 24 results; Joël Riou) · *cites* [conrad2000]

### 327.20 Smallness of Ext-groups from the existence of enough injectives

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.EnoughInjectives` (145 lines; 0 definitions/instances, 5 results; Joël Riou)

### 327.21 Smallness of Ext-groups from the existence of enough projectives

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.EnoughProjectives` (157 lines; 0 definitions/instances, 6 results; Joël Riou)

### 327.22 Bijections Between Ext

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.MapBijective` (86 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 327.23 The bounded below derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Plus` (287 lines; 32 definitions/instances, 8 results; Joël Riou)

### 327.24 The injective derivability structure

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.DerivabilityStructureInjectives` (380 lines; 28 definitions/instances, 5 results; Joël Riou)

### 327.25 The right derived functor on the bounded below derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.RightDerivedFunctorPlus` (247 lines; 13 definitions/instances, 11 results; Joël Riou)

## 328. Local cohomology.

### 328.1 Local cohomology.

*Source:* `Mathlib.Algebra.Homology.LocalCohomology` (271 lines; 20 definitions/instances, 0 results; Emily Witt, Kim Morrison, Jake Levinson, Sam van Gool)

# Part XL. Polynomial

## 329. Theory of univariate polynomials, and 10 further short topics

### 329.1 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Basic` (1080 lines; 13 definitions/instances, 207 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

- 329.1.1 Implementation
- 329.1.2 Conversions to and from `AddMonoidAlgebra`

### 329.2 Basis of a polynomial ring

*Source:* `Mathlib.Algebra.Polynomial.Basis` (36 lines; 1 definitions/instances, 1 results; Jz Pan)

### 329.3 Univariate monomials

*Source:* `Mathlib.Algebra.Polynomial.Monomial` (69 lines; 1 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 329.4 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Coeff` (368 lines; 5 definitions/instances, 58 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 329.5 Cancel the leading terms of two polynomials

*Source:* `Mathlib.Algebra.Polynomial.CancelLeads` (93 lines; 1 definitions/instances, 4 results; Aaron Anderson)

- 329.5.1 Definition

### 329.6 Cardinality of Polynomial Ring

*Source:* `Mathlib.Algebra.Polynomial.Cardinal` (40 lines; 0 definitions/instances, 2 results; Chris Hughes, Junyan Xu)

### 329.7 Polynomial sequences

*Source:* `Mathlib.Algebra.Polynomial.Sequence` (218 lines; 3 definitions/instances, 12 results; Aaron Hill, Julian Berman, Austin Letson, Matej Penciak)

### 329.8 Homogenize a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Homogenize` (301 lines; 3 definitions/instances, 33 results; Yury Kudryashov)

### 329.9 Bivariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Bivariate` (393 lines; 8 definitions/instances, 59 results; Junyan Xu)

### 329.10 The derivative map on polynomials

*Source:* `Mathlib.Algebra.Polynomial.Derivative` (808 lines; 2 definitions/instances, 103 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 329.11 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Identities` (118 lines; 5 definitions/instances, 2 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

## 330. Eval

### 330.1 Evaluating a polynomial

*Source:* `Mathlib.Algebra.Polynomial.Eval.Defs` (793 lines; 12 definitions/instances, 143 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.2 Evaluation of polynomials in an algebra

*Source:* `Mathlib.Algebra.Polynomial.Eval.Algebra` (66 lines; 0 definitions/instances, 3 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.3 Evaluation of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Eval.Coeff` (237 lines; 1 definitions/instances, 29 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.4 Evaluating polynomials and scalar multiplication

*Source:* `Mathlib.Algebra.Polynomial.Eval.SMul` (98 lines; 1 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.5 Evaluation of polynomials in subrings

*Source:* `Mathlib.Algebra.Polynomial.Eval.Subring` (61 lines; 0 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.6 Evaluation of polynomials and degrees

*Source:* `Mathlib.Algebra.Polynomial.Eval.Degree` (255 lines; 1 definitions/instances, 23 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 330.7 Mapping irreducible polynomials

*Source:* `Mathlib.Algebra.Polynomial.Eval.Irreducible` (58 lines; 0 definitions/instances, 1 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

## 331. Theory of univariate polynomials; Scalar-multiple polynomial evaluation

### 331.1 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.AlgebraMap` (780 lines; 14 definitions/instances, 109 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 331.2 Scalar-multiple polynomial evaluation

*Source:* `Mathlib.Algebra.Polynomial.Smeval` (329 lines; 3 definitions/instances, 35 results; Scott Carnahan)

## 332. Module

### 332.1 Action of the polynomial ring on module induced by an algebra element.

*Source:* `Mathlib.Algebra.Polynomial.Module.AEval` (216 lines; 15 definitions/instances, 14 results; Richard M. Hill)

### 332.2 Polynomial module

*Source:* `Mathlib.Algebra.Polynomial.Module.Basic` (397 lines; 20 definitions/instances, 48 results; Andrew Yang)

### 332.3 PolynomialModule is isomorphic to a tensor product

*Source:* `Mathlib.Algebra.Polynomial.Module.TensorProduct` (49 lines; 1 definitions/instances, 0 results; George McNinch)

### 332.4 Polynomial modules in finite dimensions

*Source:* `Mathlib.Algebra.Polynomial.Module.FiniteDimensional` (52 lines; 0 definitions/instances, 2 results; Oliver Nash)

## 333. Derivations of univariate polynomials, and 23 further short topics

### 333.1 Derivations of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Derivation` (155 lines; 4 definitions/instances, 11 results; Kevin Buzzard, Richard M. Hill)

### 333.2 Erase the leading term of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.EraseLead` (486 lines; 1 definitions/instances, 52 results; Damiano Testa, Alex Meiburg)

- 333.2.1 Definition

### 333.3 Induction on polynomials

*Source:* `Mathlib.Algebra.Polynomial.Inductions` (244 lines; 4 definitions/instances, 17 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Damiano Testa, Jens Wagemaker)

### 333.4 Denominators of evaluation of polynomials at ratios

*Source:* `Mathlib.Algebra.Polynomial.DenomsClearable` (109 lines; 1 definitions/instances, 6 results; Damiano Testa)

### 333.5 Reverse of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Reverse` (362 lines; 4 definitions/instances, 52 results; Damiano Testa)

### 333.6 A list of coefficients of a polynomial

*Source:* `Mathlib.Algebra.Polynomial.CoeffList` (300 lines; 2 definitions/instances, 25 results; Alex Meiburg)

- 333.6.1 Definition
- 333.6.2 Polynomials from coefficient lists

### 333.7 "Mirror" of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Mirror` (220 lines; 1 definitions/instances, 22 results; Thomas Browning)

### 333.8 Theory of monic polynomials

*Source:* `Mathlib.Algebra.Polynomial.Monic` (597 lines; 3 definitions/instances, 74 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 333.9 Lemmas for the interaction between polynomials and `∑` and `∏`.

*Source:* `Mathlib.Algebra.Polynomial.BigOperators` (420 lines; 0 definitions/instances, 41 results; Aaron Anderson, Jalex Stark)

### 333.10 Unit Trinomials

*Source:* `Mathlib.Algebra.Polynomial.UnitTrinomial` (315 lines; 2 definitions/instances, 25 results; Thomas Browning)

### 333.11 Division of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Div` (859 lines; 4 definitions/instances, 94 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 333.12 Hasse derivative of polynomials

*Source:* `Mathlib.Algebra.Polynomial.HasseDeriv` (253 lines; 1 definitions/instances, 18 results; Johan Commelin)

### 333.13 Partial fractions

*Source:* `Mathlib.Algebra.Polynomial.PartialFractions` (514 lines; 0 definitions/instances, 12 results; Kevin Buzzard, Sidharth Hariharan, Aaron Liu)

- 333.13.1 Naming

### 333.14 Bounding the coefficients of the quotient and remainder of polynomials

*Source:* `Mathlib.Algebra.Polynomial.CoeffMem` (125 lines; 0 definitions/instances, 4 results; Yaël Dillies, Andrew Yang)

### 333.15 Polynomials that lift

*Source:* `Mathlib.Algebra.Polynomial.Lifts` (240 lines; 2 definitions/instances, 23 results; Riccardo Brasca)

### 333.16 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.RingDivision` (371 lines; 2 definitions/instances, 39 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Johan Commelin)

### 333.17 Taylor expansions of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Taylor` (228 lines; 3 definitions/instances, 35 results; Johan Commelin)

### 333.18 Group action on rings applied to polynomials

*Source:* `Mathlib.Algebra.Polynomial.GroupRingAction` (136 lines; 3 definitions/instances, 10 results; Kenny Lau)

### 333.19 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Roots` (1052 lines; 9 definitions/instances, 155 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Johan Commelin)

### 333.20 Descartes' Rule of Signs

*Source:* `Mathlib.Algebra.Polynomial.RuleOfSigns` (362 lines; 1 definitions/instances, 14 results; Alex Meiburg)

- 333.20.1 Main theorem

### 333.21 Laurent polynomials

*Source:* `Mathlib.Algebra.Polynomial.Laurent` (697 lines; 16 definitions/instances, 88 results; Damiano Testa)

- 333.21.1 The functions `C` and `T`.

### 333.22 Roots of Laurent polynomials

*Source:* `Mathlib.Algebra.Polynomial.Laurent.Roots` (59 lines; 0 definitions/instances, 2 results; Riccardo Brasca)

### 333.23 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.FieldDivision` (813 lines; 7 definitions/instances, 111 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 333.24 Polynomials of specific degree

*Source:* `Mathlib.Algebra.Polynomial.SpecificDegree` (73 lines; 0 definitions/instances, 3 results; Anne Baanen, Alex J. Best)

### 333.25 Sturm sequences

*Source:* `Mathlib.Algebra.Polynomial.Sturm.Sequence` (148 lines; 1 definitions/instances, 10 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira) · *cites* [basu2006], [li2014]

## 334. Degree

### 334.1 Degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Defs` (573 lines; 6 definitions/instances, 113 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.2 Degree of univariate monomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Monomial` (52 lines; 0 definitions/instances, 3 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.3 Lemmas for calculating the degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Operations` (823 lines; 3 definitions/instances, 136 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.4 Univariate polynomials form a domain

*Source:* `Mathlib.Algebra.Polynomial.Degree.Domain` (97 lines; 0 definitions/instances, 10 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.5 Degree and support of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Support` (139 lines; 0 definitions/instances, 20 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.6 Results on polynomials of specific small degrees

*Source:* `Mathlib.Algebra.Polynomial.Degree.SmallDegree` (155 lines; 0 definitions/instances, 28 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.7 Trailing degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.TrailingDegree` (474 lines; 6 definitions/instances, 76 results; Damiano Testa)

### 334.8 Degree of polynomials that are units

*Source:* `Mathlib.Algebra.Polynomial.Degree.Units` (101 lines; 0 definitions/instances, 13 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.9 Theory of degrees of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Lemmas` (509 lines; 0 definitions/instances, 70 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 334.10 Monic polynomials of given degree

*Source:* `Mathlib.Algebra.Polynomial.Degree.IsMonicOfDegree` (294 lines; 1 definitions/instances, 31 results; Michael Stoll)

### 334.11 Absolute value on polynomials over a finite field.

*Source:* `Mathlib.Algebra.Polynomial.Degree.CardPowDegree` (103 lines; 1 definitions/instances, 4 results; Anne Baanen)

## 335. `Polynomial.ofFn` and `Polynomial.toFn`, and 3 further short topics

### 335.1 `Polynomial.ofFn` and `Polynomial.toFn`

*Source:* `Mathlib.Algebra.Polynomial.OfFn` (116 lines; 2 definitions/instances, 13 results; Fabrizio Barroero)

### 335.2 Sum of iterated derivatives

*Source:* `Mathlib.Algebra.Polynomial.SumIteratedDerivative` (266 lines; 1 definitions/instances, 16 results; Yuyang Zhao)

### 335.3 Split polynomials

*Source:* `Mathlib.Algebra.Polynomial.Splits` (675 lines; 2 definitions/instances, 99 results; Thomas Browning, Chris Hughes)

### 335.4 Expand a polynomial by a factor of p, so `∑ aₙ xⁿ` becomes `∑ aₙ xⁿᵖ`.

*Source:* `Mathlib.Algebra.Polynomial.Expand` (332 lines; 2 definitions/instances, 43 results; Kenny Lau)

# Part XLI. Order

## 336. Interaction between `Sum.elim`, `≤`, and `0` or `1`, and 5 further short topics

### 336.1 Interaction between `Sum.elim`, `≤`, and `0` or `1`

*Source:* `Mathlib.Algebra.Order.Sum` (35 lines; 0 definitions/instances, 2 results; Martin Dvorak)

### 336.2 Typeclass expressing `0 ≤ 1`.

*Source:* `Mathlib.Algebra.Order.ZeroLEOne` (69 lines; 8 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 336.3 Typeclasses expressing `IsBot 1` and `IsBot 0`

*Source:* `Mathlib.Algebra.Order.IsBotOne` (221 lines; 8 definitions/instances, 28 results; Violeta Hernández Palacios)

### 336.4 Lemmas about `invOf` in ordered (semi)rings.

*Source:* `Mathlib.Algebra.Order.Invertible` (48 lines; 0 definitions/instances, 7 results; Yury Kudryashov)

### 336.5 Linearly ordered commutative additive groups and monoids with a top element adjoined

*Source:* `Mathlib.Algebra.Order.AddGroupWithTop` (275 lines; 8 definitions/instances, 46 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 336.6 Instances on PUnit

*Source:* `Mathlib.Algebra.Order.PUnit` (40 lines; 3 definitions/instances, 0 results; Kenny Lau)

## 337. Sub

### 337.1 Ordered Subtraction

*Source:* `Mathlib.Algebra.Order.Sub.Defs` (412 lines; 1 definitions/instances, 65 results; Floris van Doorn)

- 337.1.1 Preorder
- 337.1.2 Lemmas where addition is order-reflecting
- 337.1.3 Partial order
- 337.1.4 Lemmas that assume that an element is `AddLECancellable`.
- 337.1.5 Lemmas in a linearly ordered monoid.

### 337.2 Products of `OrderedSub` types.

*Source:* `Mathlib.Algebra.Order.Sub.Prod` (35 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 337.3 Lemmas about subtraction in an unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Unbundled.Basic` (272 lines; 0 definitions/instances, 57 results; Floris van Doorn)

- 337.3.1 Lemmas where addition is order-reflecting.

### 337.4 Lemma about subtraction in ordered monoids with a top element adjoined.

*Source:* `Mathlib.Algebra.Order.Sub.WithTop` (90 lines; 3 definitions/instances, 6 results; Floris van Doorn)

### 337.5 Lemmas about subtraction in unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Basic` (233 lines; 2 definitions/instances, 33 results; Floris van Doorn)

- 337.5.1 Lemmas in a linearly canonically ordered monoid.
- 337.5.2 Lemmas about `max` and `min`.
- 337.5.3 `Sub` structure in linearly canonically ordered monoid using choice.

### 337.6 Lemmas about subtraction in unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Unbundled.Hom` (72 lines; 0 definitions/instances, 6 results; Floris van Doorn)

- 337.6.1 Preorder

## 338. Theory of quantales, and 6 further short topics

### 338.1 Theory of quantales

*Source:* `Mathlib.Algebra.Order.Quantale` (190 lines; 8 definitions/instances, 10 results; Pieter Cuijpers) · *cites* [Vickers1989], [Mulvey1986]

### 338.2 Algebraic structures on the set of positive numbers

*Source:* `Mathlib.Algebra.Order.Positive.Ring` (137 lines; 21 definitions/instances, 4 results; Yury Kudryashov)

### 338.3 Algebraic structures on the set of positive numbers

*Source:* `Mathlib.Algebra.Order.Positive.Field` (48 lines; 3 definitions/instances, 2 results; Yury Kudryashov)

### 338.4 Kleene algebras

*Source:* `Mathlib.Algebra.Order.Kleene` (380 lines; 18 definitions/instances, 34 results; Siddhartha Prasad, Yaël Dillies) · *cites* [kozen1994]

### 338.5 Algebraic operations on upper/lower sets

*Source:* `Mathlib.Algebra.Order.UpperLower` (271 lines; 14 definitions/instances, 34 results; Yaël Dillies)

### 338.6 Conversion from WithTop to Base Type

*Source:* `Mathlib.Algebra.Order.WithTop.Untop0` (150 lines; 1 definitions/instances, 18 results; Stefan Kebekus)

- 338.6.1 Simplifying Lemmas in cases where α is an Instance of Zero
- 338.6.2 Simplifying Lemmas involving addition and negation

### 338.7 Monovarying functions and algebraic operations

*Source:* `Mathlib.Algebra.Order.Monovary` (471 lines; 0 definitions/instances, 88 results; Yaël Dillies)

- 338.7.1 See also
- 338.7.2 Algebraic operations on monovarying functions
- 338.7.3 Rearrangement inequality characterisation

### 338.8 Absolute values

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Basic` (573 lines; 23 definitions/instances, 50 results; Mario Carneiro, Anne Baanen)

### 338.9 Euclidean absolute values

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Euclidean` (78 lines; 1 definitions/instances, 3 results; Anne Baanen)

### 338.10 Absolute values and the integers

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Int` (39 lines; 0 definitions/instances, 3 results; Anne Baanen)

## 339. Nonneg

### 339.1 Lattice structures on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Lattice` (66 lines; 8 definitions/instances, 1 results; Floris van Doorn)

### 339.2 The type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Basic` (306 lines; 24 definitions/instances, 21 results; Floris van Doorn)

### 339.3 Modules over nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Module` (98 lines; 6 definitions/instances, 2 results; Apurva Nakade)

### 339.4 Nonnegative elements are archimedean

*Source:* `Mathlib.Algebra.Order.Nonneg.Floor` (56 lines; 1 definitions/instances, 2 results; Floris van Doorn)

### 339.5 Bundled ordered algebra instance on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Ring` (105 lines; 11 definitions/instances, 0 results; Floris van Doorn)

### 339.6 Semifield structure on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Field` (135 lines; 9 definitions/instances, 12 results; Floris van Doorn)

## 340. Ordered algebras

### 340.1 Ordered algebras

*Source:* `Mathlib.Algebra.Order.Algebra` (142 lines; 0 definitions/instances, 8 results; Yaël Dillies, Kim Morrison)

- 340.1.1 Implementation

## 341. Hom

### 341.1 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.Basic` (138 lines; 5 definitions/instances, 5 results; Yaël Dillies)

- 341.1.1 Typeclasses
- 341.1.2 Basics

### 341.2 Ordered monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.Monoid` (767 lines; 28 definitions/instances, 86 results; Yaël Dillies)

- 341.2.1 Types of morphisms
- 341.2.2 Removed typeclasses

### 341.3 Isomorphism of ordered monoids descends to units

*Source:* `Mathlib.Algebra.Order.Hom.Units` (26 lines; 1 definitions/instances, 1 results; Kenny Lau)

### 341.4 Order Monoid Isomorphisms on `Additive` and `Multiplicative`.

*Source:* `Mathlib.Algebra.Order.Hom.TypeTags` (111 lines; 12 definitions/instances, 0 results; Yakov Pechersky)

### 341.5 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.GroupNorm` (170 lines; 6 definitions/instances, 9 results; Yaël Dillies)

- 341.5.1 Typeclasses
- 341.5.2 Group (semi)norms

### 341.6 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.RingNorm` (101 lines; 7 definitions/instances, 1 results; Yaël Dillies)

- 341.6.1 Typeclasses
- 341.6.2 Ring (semi)norms

### 341.7 Isomorphism of submonoids of ordered monoids

*Source:* `Mathlib.Algebra.Order.Hom.Submonoid` (25 lines; 1 definitions/instances, 0 results; Kenny Lau)

### 341.8 Ordered monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.MonoidWithZero` (322 lines; 16 definitions/instances, 29 results; Yaël Dillies)

- 341.8.1 Types of morphisms

### 341.9 Ordered ring homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.Ring` (494 lines; 26 definitions/instances, 54 results; Alex J. Best, Yaël Dillies)

- 341.9.1 Ordered ring isomorphisms

### 341.10 Results on order homomorphism classes and lattice operations

*Source:* `Mathlib.Algebra.Order.Hom.Lattice` (32 lines; 0 definitions/instances, 1 results; Michael Stoll)

## 342. Rearrangement inequality; Chebyshev's sum inequality and Abel's inequality

### 342.1 Rearrangement inequality

*Source:* `Mathlib.Algebra.Order.Rearrangement` (518 lines; 0 definitions/instances, 48 results; Mantas Bakšys)

- 342.1.1 Scalar multiplication versions
- 342.1.2 Multiplication versions

### 342.2 Chebyshev's sum inequality and Abel's inequality

*Source:* `Mathlib.Algebra.Order.Chebyshev` (255 lines; 0 definitions/instances, 17 results; Mantas Bakšys, Yaël Dillies)

- 342.2.1 Scalar multiplication versions
- 342.2.2 Multiplication versions

## 343. Succ Pred

### 343.1 Interaction between successors and arithmetic

*Source:* `Mathlib.Algebra.Order.SuccPred` (380 lines; 2 definitions/instances, 66 results; Violeta Hernández Palacios, Yaël Dillies)

### 343.2 Successor and predecessor on type tags

*Source:* `Mathlib.Algebra.Order.SuccPred.TypeTags` (63 lines; 8 definitions/instances, 8 results; Yakov Pechersky)

### 343.3 Algebraic properties of the successor function on `WithBot`

*Source:* `Mathlib.Algebra.Order.SuccPred.WithBot` (41 lines; 0 definitions/instances, 5 results; Yaël Dillies, Andrew Yang)

### 343.4 `PartialSups` in a `SuccAddOrder`

*Source:* `Mathlib.Algebra.Order.SuccPred.PartialSups` (46 lines; 0 definitions/instances, 3 results; Kim Morrison, Oliver Butterley, Lua Viana Reis)

## 344. `Disjointed` for functions on a `SuccAddOrder`

### 344.1 `Disjointed` for functions on a `SuccAddOrder`

*Source:* `Mathlib.Algebra.Order.Disjointed` (90 lines; 1 definitions/instances, 5 results; David Loeffler)

## 345. Interval

### 345.1 Images of intervals under `(+ d)`

*Source:* `Mathlib.Algebra.Order.Interval.Set.Monoid` (118 lines; 0 definitions/instances, 18 results; Yury Kudryashov, Patrick Massot)

- 345.1.1 Images under `x ↦ x + a`
- 345.1.2 Images under `x ↦ a + x`

### 345.2 Algebraic instances for unit intervals

*Source:* `Mathlib.Algebra.Order.Interval.Set.Instances` (492 lines; 57 definitions/instances, 44 results; Stuart Presnell, Eric Wieser, Yaël Dillies, Patrick Massot, Kim Morrison)

- 345.2.1 Instances for `↥(Set.Icc 0 1)`
- 345.2.2 Instances for `↥(Set.Ico 0 1)`
- 345.2.3 Instances for `↥(Set.Ioc 0 1)`
- 345.2.4 Instances for `↥(Set.Ioo 0 1)`

### 345.3 Lemmas about arithmetic operations and intervals

*Source:* `Mathlib.Algebra.Order.Interval.Set.Group` (245 lines; 0 definitions/instances, 38 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 345.3.1 Lemmas about disjointness of translates of intervals

### 345.4 Set intervals in an additive successor-predecessor order

*Source:* `Mathlib.Algebra.Order.Interval.Set.SuccPred` (266 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 345.4.1 Notes
- 345.4.2 Two-sided intervals
- 345.4.3 One-sided interval towards `⊥`
- 345.4.4 One-sided interval towards `⊤`

### 345.5 Algebraic properties of finset intervals

*Source:* `Mathlib.Algebra.Order.Interval.Finset.Basic` (98 lines; 0 definitions/instances, 16 results; Yaël Dillies)

### 345.6 Algebraic properties of multiset intervals

*Source:* `Mathlib.Algebra.Order.Interval.Multiset` (61 lines; 0 definitions/instances, 8 results; Yaël Dillies)

### 345.7 Finset intervals in an additive successor-predecessor order

*Source:* `Mathlib.Algebra.Order.Interval.Finset.SuccPred` (277 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 345.7.1 Notes
- 345.7.2 Two-sided intervals
- 345.7.3 One-sided interval towards `⊥`
- 345.7.4 One-sided interval towards `⊤`

### 345.8 Interval arithmetic

*Source:* `Mathlib.Algebra.Order.Interval.Basic` (682 lines; 22 definitions/instances, 65 results; Yaël Dillies)

- 345.8.1 One/zero
- 345.8.2 Addition/multiplication
- 345.8.3 Powers
- 345.8.4 Semiring structure
- 345.8.5 Subtraction
- 345.8.6 Division in ordered groups
- 345.8.7 Negation/inversion

## 346. Rounding; Conditionally complete linear ordered fields

### 346.1 Rounding

*Source:* `Mathlib.Algebra.Order.Round` (234 lines; 1 definitions/instances, 30 results; Mario Carneiro, Kevin Kappelmann)

- 346.1.1 Round

### 346.2 Conditionally complete linear ordered fields

*Source:* `Mathlib.Algebra.Order.CompleteField` (318 lines; 5 definitions/instances, 24 results; Alex J. Best, Yaël Dillies)

- 346.2.1 Rational cut map
- 346.2.2 Induced map

## 347. Group With Zero

### 347.1 Group with zero structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Synonym` (87 lines; 22 definitions/instances, 0 results; Johan Commelin)

- 347.1.1 Order dual
- 347.1.2 Lexicographic order

### 347.2 (Strict) monotonicity of multiplication by nonnegative (positive) elements

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Defs` (474 lines; 26 definitions/instances, 50 results; Damiano Testa, Yuyang Zhao)

- 347.2.1 Implications

### 347.3 Lemmas on the monotone multiplication typeclasses

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Basic` (1491 lines; 4 definitions/instances, 308 results; Damiano Testa, Yuyang Zhao)

### 347.4 Actions by and on order synonyms

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Action.Synonym` (93 lines; 18 definitions/instances, 0 results; Yaël Dillies)

- 347.4.1 See also

### 347.5 The submonoid of positive elements

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Submonoid` (38 lines; 1 definitions/instances, 1 results; Chris Birkbeck)

### 347.6 Multiplication by a positive element as an order isomorphism

*Source:* `Mathlib.Algebra.Order.GroupWithZero.OrderIso` (95 lines; 3 definitions/instances, 6 results; Eric Wieser)

### 347.7 Lemmas about `BddAbove`

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Bounds` (43 lines; 0 definitions/instances, 2 results; María Inés de Frutos-Fernández)

### 347.8 Order on associates of a monoid with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Associated` (79 lines; 5 definitions/instances, 7 results; Johannes Hölzl, Jens Wagemaker, Paul Lezeau)

### 347.9 Linearly ordered commutative groups and monoids with a zero element adjoined

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Canonical` (655 lines; 41 definitions/instances, 80 results; Kenny Lau, Johan Commelin, Patrick Massot)

- 347.9.1 Exponential and logarithm

### 347.10 Covariant instances on `WithZero`

*Source:* `Mathlib.Algebra.Order.GroupWithZero.WithZero` (91 lines; 6 definitions/instances, 2 results; Kevin Buzzard)

- 347.10.1 Example
- 347.10.2 Application

### 347.11 Order homomorphisms for products of linearly ordered groups with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Lex` (146 lines; 3 definitions/instances, 10 results; Yakov Pechersky)

### 347.12 `Finset.sup` in a group with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Finset` (81 lines; 0 definitions/instances, 8 results; Eric Wieser, Yaël Dillies, Andrew Yang)

### 347.13 The range of a MonoidWithZeroHom

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Range` (67 lines; 3 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 348. Big Operators

### 348.1 Big operators on a list in ordered groups with zeros

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.List` (101 lines; 0 definitions/instances, 6 results; Stuart Presnell, Daniel Weber)

### 348.2 Big operators on a list in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.List` (300 lines; 0 definitions/instances, 26 results; Yakov Pechersky)

### 348.3 Big operators on a multiset in ordered groups with zeros

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.Multiset` (80 lines; 0 definitions/instances, 8 results; Ruben Van de Velde, Daniel Weber)

### 348.4 Big operators on a multiset in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.Multiset` (199 lines; 0 definitions/instances, 23 results; Johannes Hölzl)

### 348.5 Big operators on a list in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.List` (30 lines; 0 definitions/instances, 1 results; Stuart Presnell)

### 348.6 Big operators on a multiset in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.Multiset` (70 lines; 0 definitions/instances, 4 results; Ruben Van de Velde)

### 348.7 Big operators on a finset in groups with zero involving order

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.Finset` (187 lines; 0 definitions/instances, 19 results; Michael Stoll, Floris van Doorn)

### 348.8 Big operators on a finset in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.Finset` (838 lines; 0 definitions/instances, 89 results; Johannes Hölzl)

### 348.9 Big operators indexed by intervals

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.LocallyFinite` (171 lines; 0 definitions/instances, 20 results; Yaël Dillies)

### 348.10 Big operators on a finset in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.Finset` (283 lines; 0 definitions/instances, 19 results; Floris van Doorn)

- 348.10.1 Named inequalities
- 348.10.2 Absolute values
- 348.10.3 Positivity extension

### 348.11 Order properties of the average over a finset

*Source:* `Mathlib.Algebra.Order.BigOperators.Expect` (260 lines; 0 definitions/instances, 25 results; Yaël Dillies)

## 349. Cau Seq

### 349.1 Cauchy sequences

*Source:* `Mathlib.Algebra.Order.CauSeq.Basic` (881 lines; 41 definitions/instances, 122 results; Mario Carneiro)

- 349.1.1 Important definitions

### 349.2 Cauchy completion

*Source:* `Mathlib.Algebra.Order.CauSeq.Completion` (415 lines; 27 definitions/instances, 45 results; Mario Carneiro, Robert Y. Lewis)

### 349.3 Cauchy sequences and big operators

*Source:* `Mathlib.Algebra.Order.CauSeq.BigOperators` (235 lines; 0 definitions/instances, 8 results; Chris Hughes, Yaël Dillies)

## 350. Archimedean

### 350.1 Definitions of Archimedean monoids

*Source:* `Mathlib.Algebra.Order.Archimedean.Defs` (106 lines; 2 definitions/instances, 8 results; Mario Carneiro)

### 350.2 Archimedean groups and fields

*Source:* `Mathlib.Algebra.Order.Archimedean.Basic` (518 lines; 17 definitions/instances, 39 results; Mario Carneiro)

### 350.3 Submonoids of archimedean monoids

*Source:* `Mathlib.Algebra.Order.Archimedean.Submonoid` (43 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

### 350.4 Uniqueness of ring homomorphisms to archimedean fields

*Source:* `Mathlib.Algebra.Order.Archimedean.Hom` (69 lines; 3 definitions/instances, 4 results; Alex J. Best, Yaël Dillies)

### 350.5 The real numbers are an Archimedean floor ring, and a conditionally complete linear order.

*Source:* `Mathlib.Algebra.Order.Archimedean.Real.Basic` (410 lines; 6 definitions/instances, 52 results; Mario Carneiro, Floris van Doorn)

### 350.6 Cardinality and limit of sum of indicators

*Source:* `Mathlib.Algebra.Order.Archimedean.IndicatorCard` (87 lines; 0 definitions/instances, 3 results; Damien Thomine)

### 350.7 Uniqueness of ring homomorphisms to the real numbers

*Source:* `Mathlib.Algebra.Order.Archimedean.Real.Hom` (52 lines; 2 definitions/instances, 2 results; Alex J. Best)

### 350.8 Archimedean classes of a linearly ordered group

*Source:* `Mathlib.Algebra.Order.Archimedean.Class` (917 lines; 40 definitions/instances, 90 results; Weiyi Wang)

## 351. Reducing to an interval modulo its length

### 351.1 Reducing to an interval modulo its length

*Source:* `Mathlib.Algebra.Order.ToIntervalMod` (1475 lines; 9 definitions/instances, 258 results; Joseph Myers)

- 351.1.1 Links between the `Ico` and `Ioc` variants applied to the same element
- 351.1.2 The circular order structure on `α ⧸ AddSubgroup.zmultiples p`
- 351.1.3 `simp` confluence lemmas for rings
- 351.1.4 Connections to `Int.floor` and `Int.fract`
- 351.1.5 Lemmas about unions of translates of intervals

## 352. Monoid

### 352.1 Covariants and contravariants

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Defs` (581 lines; 35 definitions/instances, 37 results; Damiano Testa)

- 352.1.1 Formalization notes

### 352.2 Unbundled ordered monoid structures on the order dual.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.OrderDual` (61 lines; 8 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.3 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Basic` (1224 lines; 7 definitions/instances, 165 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Damiano Testa,)

- 352.3.1 Remark

### 352.4 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Defs` (143 lines; 10 definitions/instances, 8 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 352.5 Unbundled and weaker forms of canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.ExistsOfLE` (97 lines; 3 definitions/instances, 8 results; Peter Nelson, Yaël Dillies)

### 352.6 Lemmas about `min` and `max` in an ordered monoid.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.MinMax` (135 lines; 0 definitions/instances, 16 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.7 Order of numerals in an `AddMonoidWithOne`.

*Source:* `Mathlib.Algebra.Order.Monoid.NatCast` (106 lines; 3 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 352.8 Ordered monoid structures on the order dual.

*Source:* `Mathlib.Algebra.Order.Monoid.OrderDual` (35 lines; 2 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.9 Lemmas about the interaction of power operations with order in terms of `CovariantClass`

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Pow` (331 lines; 1 definitions/instances, 42 results; Jeremy Avigad, Robert Y. Lewis, Yury Kudryashov)

### 352.10 Units in ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Units` (77 lines; 7 definitions/instances, 5 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.11 Ordered monoid structures on `Multiplicative α` and `Additive α`.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.TypeTags` (175 lines; 18 definitions/instances, 24 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.12 Lemmas for units in an ordered monoid

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Units` (117 lines; 0 definitions/instances, 16 results; Kenny Lau)

### 352.13 Canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Canonical.Defs` (240 lines; 5 definitions/instances, 17 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 352.14 Bundled ordered monoid structures on `Multiplicative α` and `Additive α`.

*Source:* `Mathlib.Algebra.Order.Monoid.TypeTags` (49 lines; 6 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.15 Adjoining top/bottom elements to ordered monoids.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.WithTop` (765 lines; 43 definitions/instances, 138 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.16 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Basic` (82 lines; 2 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.17 Adjoining top/bottom elements to ordered monoids.

*Source:* `Mathlib.Algebra.Order.Monoid.WithTop` (76 lines; 2 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.18 Products of ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Prod` (75 lines; 6 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.19 Ordered instances on submonoids

*Source:* `Mathlib.Algebra.Order.Monoid.Submonoid` (80 lines; 5 definitions/instances, 1 results; Damiano Testa)

### 352.20 Order homomorphisms for products of ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Lex` (160 lines; 7 definitions/instances, 15 results; Yakov Pechersky)

### 352.21 Order on associates of a monoid

*Source:* `Mathlib.Algebra.Order.Monoid.Associated` (64 lines; 3 definitions/instances, 9 results; Johannes Hölzl, Jens Wagemaker)

### 352.22 Multisets as ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Multiset` (36 lines; 2 definitions/instances, 0 results; Mario Carneiro)

### 352.23 `WithZero (Multiplicative α)` is equivalent to `Multiplicative (WithBot α)`

*Source:* `Mathlib.Algebra.Order.Monoid.ToMulBot` (67 lines; 1 definitions/instances, 7 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 352.24 Locally Finite Linearly Ordered Abelian Groups

*Source:* `Mathlib.Algebra.Order.Monoid.LocallyFiniteOrder` (211 lines; 7 definitions/instances, 9 results; Andrew Yang)

### 352.25 Extra lemmas about canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Canonical.Basic` (114 lines; 0 definitions/instances, 13 results; Yaël Dillies)

### 352.26 Equivalence between `ℕ+` and `nonZeroDivisors ℕ`

*Source:* `Mathlib.Algebra.Order.Monoid.PNat` (28 lines; 1 definitions/instances, 0 results; Weiyi Wang)

## 353. Ordered scalar multiplication and vector addition

### 353.1 Ordered scalar multiplication and vector addition

*Source:* `Mathlib.Algebra.Order.AddTorsor` (151 lines; 9 definitions/instances, 4 results; Scott Carnahan)

- 353.1.1 Instances

## 354. Antidiag

### 354.1 Antidiagonal with values in general types

*Source:* `Mathlib.Algebra.Order.Antidiag.Prod` (314 lines; 8 definitions/instances, 17 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Bhavik Mehta, Eric Wieser)

### 354.2 Antidiagonal tendsto

*Source:* `Mathlib.Algebra.Order.Antidiag.Tendsto` (41 lines; 0 definitions/instances, 1 results; William Coram)

### 354.3 Antidiagonal of functions as finsets

*Source:* `Mathlib.Algebra.Order.Antidiag.Pi` (259 lines; 3 definitions/instances, 16 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Eric Wieser, Bhavik Mehta,)

- 354.3.1 See also
- 354.3.2 `Fin d → μ`
- 354.3.3 `ι → μ`

### 354.4 Antidiagonal of finitely supported functions as finsets

*Source:* `Mathlib.Algebra.Order.Antidiag.Finsupp` (164 lines; 1 definitions/instances, 11 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Eric Wieser, Bhavik Mehta,)

### 354.5 Equivalence between `Finset.finsuppAntidiag` and `Sym`

*Source:* `Mathlib.Algebra.Order.Antidiag.FinsuppEquiv` (85 lines; 2 definitions/instances, 4 results; Weiyi Wang)

### 354.6 Sets of tuples with a fixed product

*Source:* `Mathlib.Algebra.Order.Antidiag.Nat` (319 lines; 4 definitions/instances, 21 results; Arend Mellendijk)

## 355. Field

### 355.1 Ordered instances on subfields

*Source:* `Mathlib.Algebra.Order.Field.Subfield` (30 lines; 1 definitions/instances, 0 results; Damiano Testa)

### 355.2 Lemmas about (finite domain) functions into fields.

*Source:* `Mathlib.Algebra.Order.Field.Pi` (39 lines; 0 definitions/instances, 1 results; Yaël Dillies)

### 355.3 Canonically ordered semifields

*Source:* `Mathlib.Algebra.Order.Field.Canonical` (37 lines; 1 definitions/instances, 1 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn)

### 355.4 Lemmas about powers in ordered fields.

*Source:* `Mathlib.Algebra.Order.Field.Power` (197 lines; 0 definitions/instances, 21 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn, Sabbir Rahman)

- 355.4.1 Bernoulli's inequality

### 355.5 Lemmas about (linear) ordered (semi)fields

*Source:* `Mathlib.Algebra.Order.Field.Basic` (816 lines; 1 definitions/instances, 143 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn)

- 355.5.1 Relating one division and involving `1`
- 355.5.2 Relating two divisions, involving `1`
- 355.5.3 Results about halving.
- 355.5.4 Miscellaneous lemmas
- 355.5.5 Results about `IsGLB`
- 355.5.6 Results about `IsLUB`
- 355.5.7 Lemmas about pos, nonneg, nonpos, neg
- 355.5.8 Relating one division with another term
- 355.5.9 Bi-implications of inequalities using inversions
- 355.5.10 Monotonicity results involving inversion
- 355.5.11 Relating two divisions
- 355.5.12 Relating one division and involving `1`
- 355.5.13 Relating two divisions, involving `1`
- 355.5.14 Results about halving
- 355.5.15 Miscellaneous lemmas

### 355.6 The rational numbers form a linear ordered field

*Source:* `Mathlib.Algebra.Order.Field.Rat` (39 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro)

### 355.7 Partial sums of geometric series in an ordered field

*Source:* `Mathlib.Algebra.Order.Field.GeomSum` (65 lines; 0 definitions/instances, 6 results; Neil Strickland)

### 355.8 Pointwise operations on ordered algebraic objects

*Source:* `Mathlib.Algebra.Order.Field.Pointwise` (45 lines; 0 definitions/instances, 8 results; Alex J. Best, Yaël Dillies)

## 356. Group

### 356.1 Group structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.Group.Synonym` (485 lines; 78 definitions/instances, 60 results; Yury Kudryashov, Yaël Dillies)

- 356.1.1 `OrderDual`
- 356.1.2 Lexicographical order
- 356.1.3 Colexicographical order

### 356.2 Actions by and on order synonyms

*Source:* `Mathlib.Algebra.Order.Group.Action.Synonym` (98 lines; 16 definitions/instances, 0 results; Yaël Dillies)

- 356.2.1 See also

### 356.3 Add/Mul equivalence for order type synonyms

*Source:* `Mathlib.Algebra.Order.Group.Equiv` (51 lines; 2 definitions/instances, 6 results; Weiyi Wang)

### 356.4 Ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Basic` (799 lines; 1 definitions/instances, 103 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.5 The integers form a linear ordered group

*Source:* `Mathlib.Algebra.Order.Group.Int` (27 lines; 1 definitions/instances, 0 results; Jeremy Avigad)

### 356.6 Ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Defs` (153 lines; 3 definitions/instances, 12 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

- 356.6.1 Linearly ordered commutative groups

### 356.7 Lemmas about the interaction of power operations with order

*Source:* `Mathlib.Algebra.Order.Group.Basic` (123 lines; 0 definitions/instances, 15 results; Jeremy Avigad, Robert Y. Lewis)

### 356.8 Order instances for `MulOpposite`/`AddOpposite`

*Source:* `Mathlib.Algebra.Order.Group.Opposite` (81 lines; 5 definitions/instances, 14 results; Yaël Dillies)

### 356.9 Lemmas about densely linearly ordered groups.

*Source:* `Mathlib.Algebra.Order.Group.DenselyOrdered` (136 lines; 0 definitions/instances, 12 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.10 The naturals form a linear ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Nat` (56 lines; 4 definitions/instances, 2 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 356.10.1 Instances
- 356.10.2 Miscellaneous lemmas

### 356.11 The units of an ordered commutative monoid form an ordered commutative group

*Source:* `Mathlib.Algebra.Order.Group.Units` (30 lines; 1 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.12 Inverse and multiplication as order isomorphisms in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.OrderIso` (118 lines; 5 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.13 Lattice ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Lattice` (132 lines; 1 definitions/instances, 12 results; Christopher Hoskin, Yaël Dillies) · *cites* [birkhoff1942], [fuchs1963], [bourbaki1981], [zaanen1966]

### 356.14 Absolute values in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Abs` (318 lines; 3 definitions/instances, 55 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.15 Positive & negative parts

*Source:* `Mathlib.Algebra.Order.Group.PosPart` (301 lines; 2 definitions/instances, 55 results; Christopher Hoskin, Yaël Dillies) · *cites* [birkhoff1942], [bourbaki1981], [fuchs1963], [zaanen1966]

### 356.16 Facts about `ℤ` as an (unbundled) ordered group

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Int` (145 lines; 0 definitions/instances, 24 results; Jeremy Avigad)

- 356.16.1 Recursors
- 356.16.2 Miscellaneous lemmas
- 356.16.3 properties of `/` and `%`

### 356.17 Least upper bound and the greatest lower bound in linear ordered additive commutative groups

*Source:* `Mathlib.Algebra.Order.Group.Bounds` (41 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Yury Kudryashov)

### 356.18 Absolute values in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Abs` (262 lines; 0 definitions/instances, 42 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.19 `min` and `max` in linearly ordered groups.

*Source:* `Mathlib.Algebra.Order.Group.MinMax` (102 lines; 0 definitions/instances, 13 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 356.20 Results about `CovariantClass G α HSMul.hSMul LE.le`

*Source:* `Mathlib.Algebra.Order.Group.Action` (87 lines; 0 definitions/instances, 9 results; Eric Wieser)

### 356.21 Distributivity of group operations over supremum/infimum

*Source:* `Mathlib.Algebra.Order.Group.CompleteLattice` (57 lines; 0 definitions/instances, 6 results; Yury G. Kudryashov)

### 356.22 Upper/lower bounds in ordered monoids and groups

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.Bounds` (150 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

### 356.23 Infima/suprema in ordered monoids and groups

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.CompleteLattice` (125 lines; 0 definitions/instances, 16 results; Yury Kudryashov)

### 356.24 Support of a function in an order

*Source:* `Mathlib.Algebra.Order.Group.Indicator` (241 lines; 0 definitions/instances, 29 results; Yury Kudryashov)

### 356.25 Multisets form an ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Multiset` (210 lines; 10 definitions/instances, 21 results; Mario Carneiro)

- 356.25.1 Additive monoid
- 356.25.2 Cardinality
- 356.25.3 `Multiset.replicate`
- 356.25.4 `Multiset.map`
- 356.25.5 Subtraction
- 356.25.6 `Multiset.filter`
- 356.25.7 countP
- 356.25.8 Multiplicity of an element

### 356.26 Linearly ordered subgroups

*Source:* `Mathlib.Algebra.Order.Group.Subgroup` (31 lines; 1 definitions/instances, 0 results; María Inés de Frutos-Fernández, Xavier Généreux)

### 356.27 `Finset.sup` in a group

*Source:* `Mathlib.Algebra.Order.Group.Finset` (124 lines; 0 definitions/instances, 13 results; Yaël Dillies, Andrew Yang)

### 356.28 (Pre)images of intervals

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.Interval` (916 lines; 0 definitions/instances, 162 results; Yury Kudryashov, Patrick Massot)

- 356.28.1 Binary pointwise operations
- 356.28.2 Preimages under `x ↦ a * x`
- 356.28.3 Preimages under `x ↦ x * a`
- 356.28.4 Preimages under `x ↦ x / a`
- 356.28.5 Preimages under `x ↦ a / x`
- 356.28.6 Images under `x ↦ a * x`
- 356.28.7 Images under `x ↦ x * a`
- 356.28.8 Images under `x ↦ x⁻¹`
- 356.28.9 Images under `x ↦ a / x`
- 356.28.10 Images under `x ↦ x / a`
- 356.28.11 Bijections
- 356.28.12 Commutative group with zero
- 356.28.13 Images under `x ↦ a * x + b` in a semifield
- 356.28.14 Multiplication and inverse in a field

### 356.29 Results about `partialSups` of functions taking values in a `Group`

*Source:* `Mathlib.Algebra.Order.Group.PartialSups` (32 lines; 0 definitions/instances, 2 results; Lua Viana Reis)

### 356.30 Sharp bounds for sums of bounded finsets of integers

*Source:* `Mathlib.Algebra.Order.Group.Int.Sum` (87 lines; 0 definitions/instances, 4 results; Jeremy Tan)

### 356.31 Construct ordered groups from groups with a specified positive cone.

*Source:* `Mathlib.Algebra.Order.Group.Cone` (197 lines; 13 definitions/instances, 9 results; Mario Carneiro, Kim Morrison, Artie Khovanov)

### 356.32 Semigroup ideals in a canonically ordered and well-quasi-ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Ideal` (73 lines; 1 definitions/instances, 1 results; Dexin Zhang) · *cites* [eilenberg1969]

### 356.33 Lexicographic product of algebraic order structures

*Source:* `Mathlib.Algebra.Order.Group.PiLex` (40 lines; 1 definitions/instances, 0 results; Chris Hughes)

### 356.34 Relation isomorphisms form a group

*Source:* `Mathlib.Algebra.Order.Group.End` (119 lines; 8 definitions/instances, 22 results; Mario Carneiro)

### 356.35 Tautological action by relation automorphisms

*Source:* `Mathlib.Algebra.Order.Group.Action.End` (66 lines; 6 definitions/instances, 3 results; Yaël Dillies)

### 356.36 Action on flags

*Source:* `Mathlib.Algebra.Order.Group.Action.Flag` (38 lines; 2 definitions/instances, 1 results; Yaël Dillies)

### 356.37 Cyclic linearly ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Cyclic` (128 lines; 2 definitions/instances, 10 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 357. Pi instances for ordered groups and monoids

### 357.1 Pi instances for ordered groups and monoids

*Source:* `Mathlib.Algebra.Order.Pi` (168 lines; 5 definitions/instances, 12 results; Simon Hudon, Patrick Massot)

## 358. Floor

### 358.1 Floor and ceil

*Source:* `Mathlib.Algebra.Order.Floor.Defs` (414 lines; 16 definitions/instances, 46 results; Mario Carneiro, Kevin Kappelmann)

- 358.1.1 Floor semiring
- 358.1.2 Floor rings

### 358.2 Lemmas on `Nat.floor` and `Nat.ceil` for semirings

*Source:* `Mathlib.Algebra.Order.Floor.Semiring` (450 lines; 0 definitions/instances, 84 results; Mario Carneiro, Kevin Kappelmann)

### 358.3 Flooring, ceiling division

*Source:* `Mathlib.Algebra.Order.Floor.Div` (283 lines; 8 definitions/instances, 35 results; Yaël Dillies)

### 358.4 Lemmas on `Nat.floor` and `Nat.ceil` for semifields

*Source:* `Mathlib.Algebra.Order.Floor.Semifield` (160 lines; 0 definitions/instances, 13 results; Mario Carneiro, Kevin Kappelmann)

- 358.4.1 `norm_num` extension for `Nat.floor`

### 358.5 Lemmas on `Int.floor`, `Int.ceil` and `Int.fract`

*Source:* `Mathlib.Algebra.Order.Floor.Ring` (991 lines; 0 definitions/instances, 174 results; Mario Carneiro, Kevin Kappelmann)

- 358.5.1 Floor rings

### 358.6 Results about big operators with values in floor rings

*Source:* `Mathlib.Algebra.Order.Floor.BigOperators` (58 lines; 0 definitions/instances, 2 results; Seewoo Lee)

### 358.7 Extended floor and ceil

*Source:* `Mathlib.Algebra.Order.Floor.Extended` (276 lines; 2 definitions/instances, 73 results; Yaël Dillies)

## 359. Star

### 359.1 Star ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Basic` (610 lines; 13 definitions/instances, 62 results; Kim Morrison) · *cites* [kelleyVaught1953]

### 359.2 Pi-types of star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Pi` (45 lines; 1 definitions/instances, 0 results; Monica Omar)

### 359.3 Star ordered ring structure on `ℤ`

*Source:* `Mathlib.Algebra.Order.Star.Int` (45 lines; 1 definitions/instances, 2 results; Yaël Dillies)

### 359.4 Products of star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Prod` (37 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 359.5 Star ordered ring structures on `ℚ` and `ℚ≥0`

*Source:* `Mathlib.Algebra.Order.Star.Rat` (69 lines; 2 definitions/instances, 4 results; Jireh Loreaux, Yaël Dillies)

### 359.6 Ordering star projections in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Projection` (150 lines; 0 definitions/instances, 10 results; Monica Omar, Jireh Loreaux)

### 359.7 Star-orthogonality in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Orthogonal` (157 lines; 0 definitions/instances, 18 results; Jireh Loreaux)

### 359.8 `ℝ` and `ℝ≥0` are \*-ordered rings.

*Source:* `Mathlib.Algebra.Order.Star.Real` (47 lines; 3 definitions/instances, 0 results; Kim Morrison)

### 359.9 The star order on `Unitization R A`

*Source:* `Mathlib.Algebra.Order.Star.Unitization` (124 lines; 4 definitions/instances, 12 results; Jireh Loreaux)

### 359.10 Conjugation in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Conjugate` (148 lines; 5 definitions/instances, 11 results; Jireh Loreaux)

### 359.11 Order properties of conjugation-negation

*Source:* `Mathlib.Algebra.Order.Star.Conjneg` (47 lines; 0 definitions/instances, 4 results; Yaël Dillies)

## 360. Ring

### 360.1 Ring structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.Ring.Synonym` (184 lines; 46 definitions/instances, 12 results; Yury Kudryashov, Yaël Dillies)

- 360.1.1 Order dual
- 360.1.2 Lexicographical order

### 360.2 Boolean algebra structure on idempotents in a commutative (semi)ring

*Source:* `Mathlib.Algebra.Order.Ring.Idempotent` (163 lines; 10 definitions/instances, 3 results; Junyan Xu)

### 360.3 Basic facts for ordered rings and semirings

*Source:* `Mathlib.Algebra.Order.Ring.Unbundled.Basic` (791 lines; 1 definitions/instances, 115 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Yaël Dillies)

- 360.3.1 Generality

### 360.4 Ordered rings and semirings

*Source:* `Mathlib.Algebra.Order.Ring.Defs` (192 lines; 11 definitions/instances, 8 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Yaël Dillies, Yuyang Zhao)

- 360.4.1 Typeclasses
- 360.4.2 Hierarchy

### 360.5 Pulling back ordered rings along injective maps

*Source:* `Mathlib.Algebra.Order.Ring.InjSurj` (53 lines; 0 definitions/instances, 2 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 360.6 Ordered ring instances for `MulOpposite`/`AddOpposite`

*Source:* `Mathlib.Algebra.Order.Ring.Opposite` (42 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 360.7 The rational numbers possess a linear order

*Source:* `Mathlib.Algebra.Order.Ring.Unbundled.Rat` (147 lines; 11 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro)

- 360.7.1 Extra instances to short-circuit type class resolution
- 360.7.2 Miscellaneous lemmas

### 360.8 The rational numbers form a linear ordered commutative ring

*Source:* `Mathlib.Algebra.Order.Ring.Rat` (41 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 360.9 Basic lemmas about ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Basic` (229 lines; 1 definitions/instances, 25 results; Jeremy Avigad, Robert Y. Lewis)

- 360.9.1 Lemmas for canonically linear ordered semirings or linear ordered rings

### 360.10 Canonically ordered rings and semirings.

*Source:* `Mathlib.Algebra.Order.Ring.Canonical` (156 lines; 3 definitions/instances, 15 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 360.11 Products of ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Prod` (30 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 360.12 Structures involving `*` and `0` on `WithTop` and `WithBot`

*Source:* `Mathlib.Algebra.Order.Ring.WithTop` (442 lines; 23 definitions/instances, 26 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 360.13 The integers form a linear ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.Int` (97 lines; 1 definitions/instances, 5 results; Jeremy Avigad, Emirhan Duysak, Adem Alp Gök, Junyan Xu)

- 360.13.1 Recursors
- 360.13.2 Miscellaneous lemmas

### 360.14 The natural numbers form an ordered semiring

*Source:* `Mathlib.Algebra.Order.Ring.Nat` (42 lines; 2 definitions/instances, 1 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 360.14.1 Instances
- 360.14.2 Miscellaneous lemmas

### 360.15 Order properties of cast of integers

*Source:* `Mathlib.Algebra.Order.Ring.Cast` (111 lines; 0 definitions/instances, 16 results; Mario Carneiro)

### 360.16 Absolute values in linear ordered rings.

*Source:* `Mathlib.Algebra.Order.Ring.Abs` (288 lines; 2 definitions/instances, 57 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 360.17 Bernoulli's inequality

*Source:* `Mathlib.Algebra.Order.Ring.Pow` (109 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 360.18 The nonnegative rational numbers form a linear ordered commutative semiring

*Source:* `Mathlib.Algebra.Order.Ring.NNRat` (39 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 360.19 `Finset.sup` and ring operations

*Source:* `Mathlib.Algebra.Order.Ring.Finset` (70 lines; 0 definitions/instances, 5 results; Eric Wieser, Yaël Dillies, Andrew Yang)

### 360.20 Commutative star-ordered rings are ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Star` (44 lines; 1 definitions/instances, 0 results; Jireh Loreaux)

### 360.21 Intervals of integers in strict ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Interval` (39 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 360.22 Construct ordered rings from rings with a specified positive cone.

*Source:* `Mathlib.Algebra.Order.Ring.Cone` (124 lines; 7 definitions/instances, 10 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Artie Khovanov)

### 360.23 Partial sums of geometric series in an ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.GeomSum` (203 lines; 0 definitions/instances, 14 results; Neil Strickland)

- 360.23.1 Geometric sum with `ℕ`-division

### 360.24 Nonarchimedean functions

*Source:* `Mathlib.Algebra.Order.Ring.IsNonarchimedean` (268 lines; 0 definitions/instances, 19 results; María Inés de Frutos-Fernández, Fabrizio Barroero)

### 360.25 Ring orderings

*Source:* `Mathlib.Algebra.Order.Ring.Ordering.Defs` (292 lines; 12 definitions/instances, 27 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

### 360.26 Ring orderings

*Source:* `Mathlib.Algebra.Order.Ring.Ordering.Basic` (280 lines; 4 definitions/instances, 29 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

### 360.27 Lemmas about units of ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Units` (25 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 360.28 Archimedean classes of a linearly ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.Archimedean` (338 lines; 11 definitions/instances, 42 results; Weiyi Wang, Violeta Hernández Palacios)

### 360.29 Standard part function

*Source:* `Mathlib.Algebra.Order.Ring.StandardPart` (475 lines; 13 definitions/instances, 64 results; Violeta Hernández Palacios)

- 360.29.1 Finite residue field
- 360.29.2 Standard part

## 361. Module

### 361.1 Action instances for `OrderDual`

*Source:* `Mathlib.Algebra.Order.Module.Synonym` (50 lines; 4 definitions/instances, 0 results; Yaël Dillies)

- 361.1.1 See also

### 361.2 Monotonicity of scalar multiplication by positive elements

*Source:* `Mathlib.Algebra.Order.Module.Defs` (1367 lines; 66 definitions/instances, 136 results; Yaël Dillies)

- 361.2.1 Constructors
- 361.2.2 Implications

### 361.3 Positive linear maps

*Source:* `Mathlib.Algebra.Order.Module.PositiveLinearMap` (218 lines; 15 definitions/instances, 20 results; Frédéric Dupuis)

- 361.3.1 Notes

### 361.4 Further lemmas about monotonicity of scalar multiplication

*Source:* `Mathlib.Algebra.Order.Module.Basic` (65 lines; 0 definitions/instances, 5 results; Weiyi Wang)

### 361.5 Linear equivalence for order type synonyms

*Source:* `Mathlib.Algebra.Order.Module.Equiv` (35 lines; 2 definitions/instances, 4 results; Weiyi Wang)

### 361.6 Ordered vector spaces

*Source:* `Mathlib.Algebra.Order.Module.Field` (140 lines; 3 definitions/instances, 9 results; Yaël Dillies)

### 361.7 Bounds on scalar multiplication of set

*Source:* `Mathlib.Algebra.Order.Module.Pointwise` (108 lines; 0 definitions/instances, 16 results; Yaël Dillies)

### 361.8 Monotonicity of the action by rational numbers

*Source:* `Mathlib.Algebra.Order.Module.Rat` (65 lines; 4 definitions/instances, 1 results; Yaël Dillies)

### 361.9 Archimedean classes for ordered module

*Source:* `Mathlib.Algebra.Order.Module.Archimedean` (100 lines; 3 definitions/instances, 9 results; Weiyi Wang)

### 361.10 Hahn embedding theorem on ordered modules

*Source:* `Mathlib.Algebra.Order.Module.HahnEmbedding` (980 lines; 21 definitions/instances, 49 results; Weiyi Wang) · *cites* [hausnerwendel1952]

- 361.10.1 Main theorem
- 361.10.2 Step 1: base embedding
- 361.10.3 Step 2: characterize partial embedding
- 361.10.4 Step 3: extend the embedding
- 361.10.5 Step 4: use Zorn's lemma

# Part XLII. Category

## 362. Category instances for `Mul`, `Add`, `Semigroup` and `AddSemigroup`

### 362.1 Category instances for `Mul`, `Add`, `Semigroup` and `AddSemigroup`

*Source:* `Mathlib.Algebra.Category.Semigrp.Basic` (477 lines; 34 definitions/instances, 34 results; Julian Kuelshammer)

## 363. Mon Cat

### 363.1 Category instances for `Monoid`, `AddMonoid`, `CommMonoid`, and `AddCommMonoid`.

*Source:* `Mathlib.Algebra.Category.MonCat.Basic` (549 lines; 42 definitions/instances, 40 results; Kim Morrison)

### 363.2 The forgetful functor is corepresentable

*Source:* `Mathlib.Algebra.Category.MonCat.ForgetCorepresentable` (87 lines; 10 definitions/instances, 0 results; Sophie Morel)

- 363.2.1 `(ULift ℕ →+ G) ≃ G`

### 363.3 Yoneda embeddings

*Source:* `Mathlib.Algebra.Category.MonCat.Yoneda` (60 lines; 3 definitions/instances, 0 results; Yaël Dillies, Andrew Yang)

### 363.4 Adjunctions regarding the category of monoids

*Source:* `Mathlib.Algebra.Category.MonCat.Adjunctions` (122 lines; 11 definitions/instances, 0 results; Julian Kuelshammer)

### 363.5 Shrinking a functor to `MonCat`

*Source:* `Mathlib.Algebra.Category.MonCat.Shrink` (54 lines; 3 definitions/instances, 0 results; Christian Merten)

### 363.6 The category of monoids has all colimits.

*Source:* `Mathlib.Algebra.Category.MonCat.Colimits` (234 lines; 17 definitions/instances, 4 results; Kim Morrison)

### 363.7 The category of (commutative) (additive) monoids has all limits

*Source:* `Mathlib.Algebra.Category.MonCat.Limits` (349 lines; 37 definitions/instances, 0 results; Kim Morrison)

### 363.8 The forgetful functor from (commutative) (additive) monoids preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.MonCat.FilteredColimits` (349 lines; 20 definitions/instances, 9 results; Justus Springer)

## 364. The category of groups with zero

### 364.1 The category of groups with zero

*Source:* `Mathlib.Algebra.Category.GrpWithZero` (109 lines; 9 definitions/instances, 5 results; Yaël Dillies)

## 365. The category of Boolean rings

### 365.1 The category of Boolean rings

*Source:* `Mathlib.Algebra.Category.BoolRing` (139 lines; 15 definitions/instances, 2 results; Yaël Dillies)

- 365.1.1 Equivalence between `BoolAlg` and `BoolRing`

## 366. Coalg Cat

### 366.1 The category of coalgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CoalgCat.Basic` (195 lines; 12 definitions/instances, 16 results; Amelia Livingston)

### 366.2 The monoidal category structure on `R`-coalgebras

*Source:* `Mathlib.Algebra.Category.CoalgCat.Monoidal` (68 lines; 3 definitions/instances, 0 results; Amelia Livingston)

### 366.3 The category equivalence between `R`-coalgebras and comonoid objects in `R-Mod`

*Source:* `Mathlib.Algebra.Category.CoalgCat.ComonEquivalence` (221 lines; 8 definitions/instances, 11 results; Amelia Livingston)

## 367. Bialg Cat

### 367.1 The category of bialgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.BialgCat.Basic` (215 lines; 13 definitions/instances, 17 results; Amelia Livingston)

### 367.2 The monoidal structure on the category of bialgebras

*Source:* `Mathlib.Algebra.Category.BialgCat.Monoidal` (78 lines; 5 definitions/instances, 0 results; Amelia Livingston)

## 368. Hopf Alg Cat

### 368.1 The category of Hopf algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.HopfAlgCat.Basic` (197 lines; 12 definitions/instances, 15 results; Amelia Livingston)

### 368.2 The monoidal structure on the category of Hopf algebras

*Source:* `Mathlib.Algebra.Category.HopfAlgCat.Monoidal` (69 lines; 4 definitions/instances, 0 results; Amelia Livingston)

## 369. Alg Cat

### 369.1 Category instance for algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.AlgCat.Basic` (328 lines; 30 definitions/instances, 18 results; Kim Morrison)

### 369.2 Filtered colimits in the category of `R`-algebras

*Source:* `Mathlib.Algebra.Category.AlgCat.FilteredColimits` (96 lines; 7 definitions/instances, 0 results; Christian Merten)

### 369.3 The monoidal category structure on R-algebras

*Source:* `Mathlib.Algebra.Category.AlgCat.Monoidal` (114 lines; 4 definitions/instances, 9 results; Eric Wieser)

### 369.4 The monoidal structure on `AlgCat` is symmetric.

*Source:* `Mathlib.Algebra.Category.AlgCat.Symmetric` (44 lines; 3 definitions/instances, 0 results; Eric Wieser)

### 369.5 The category of R-algebras has all limits

*Source:* `Mathlib.Algebra.Category.AlgCat.Limits` (193 lines; 18 definitions/instances, 1 results; Kim Morrison)

### 369.6 `TensorAlgebra` as a functor `ModuleCat R ⥤ AlgCat R`

*Source:* `Mathlib.Algebra.Category.AlgCat.TensorAlgebra` (81 lines; 4 definitions/instances, 0 results; Christian Merten)

## 370. Grp

### 370.1 Category instances for Group, AddGroup, CommGroup, and AddCommGroup.

*Source:* `Mathlib.Algebra.Category.Grp.Basic` (648 lines; 56 definitions/instances, 44 results; Johan Commelin)

### 370.2 Equivalence between `Group` and `AddGroup`

*Source:* `Mathlib.Algebra.Category.Grp.EquivalenceGroupAddGroup` (86 lines; 6 definitions/instances, 0 results; Jujian Zhang)

### 370.3 The category of finite groups

*Source:* `Mathlib.Algebra.Category.Grp.FiniteGrp` (97 lines; 9 definitions/instances, 1 results; Jujian Zhang, Nailin Guan, Yuyang Zhao)

- 370.3.1 Main definitions and results

### 370.4 Yoneda embeddings

*Source:* `Mathlib.Algebra.Category.Grp.Yoneda` (59 lines; 3 definitions/instances, 0 results; Yaël Dillies, Andrew Yang)

### 370.5 Shrinking a functor to `GrpCat`

*Source:* `Mathlib.Algebra.Category.Grp.Shrink` (54 lines; 3 definitions/instances, 0 results; Christian Merten)

### 370.6 The category of (commutative) (additive) groups has a zero object.

*Source:* `Mathlib.Algebra.Category.Grp.Zero` (88 lines; 2 definitions/instances, 8 results; Kim Morrison)

### 370.7 The category of additive commutative groups is preadditive.

*Source:* `Mathlib.Algebra.Category.Grp.Preadditive` (75 lines; 9 definitions/instances, 7 results; Markus Himmel)

### 370.8 The forget functor is corepresentable

*Source:* `Mathlib.Algebra.Category.Grp.ForgetCorepresentable` (91 lines; 11 definitions/instances, 1 results; Joël Riou)

- 370.8.1 `(ULift ℤ →+ G) ≃ G`

### 370.9 The forgetful functor from (commutative) (additive) groups preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.Grp.FilteredColimits` (222 lines; 17 definitions/instances, 6 results; Justus Springer)

### 370.10 The category of additive commutative groups has all colimits.

*Source:* `Mathlib.Algebra.Category.Grp.Colimits` (325 lines; 17 definitions/instances, 10 results; Kim Morrison, Sophie Morel)

### 370.11 Adjunctions regarding the category of (abelian) groups

*Source:* `Mathlib.Algebra.Category.Grp.Adjunctions` (228 lines; 16 definitions/instances, 2 results; Kim Morrison, Johannes Hölzl)

### 370.12 The category of (commutative) (additive) groups has all limits

*Source:* `Mathlib.Algebra.Category.Grp.Limits` (480 lines; 46 definitions/instances, 4 results; Kim Morrison)

### 370.13 Monomorphisms and epimorphisms in `Group`

*Source:* `Mathlib.Algebra.Category.Grp.EpiMono` (386 lines; 10 definitions/instances, 34 results; Jujian Zhang)

### 370.14 The concrete (co)kernels in the category of abelian groups are categorical (co)kernels.

*Source:* `Mathlib.Algebra.Category.Grp.Kernels` (56 lines; 4 definitions/instances, 0 results; David Kurniadi Angdinata, Moritz Firsching, Nikolas Kuhn)

### 370.15 The category of abelian groups has finite biproducts

*Source:* `Mathlib.Algebra.Category.Grp.Biproducts` (129 lines; 7 definitions/instances, 6 results; Kim Morrison)

### 370.16 ℤ-modules are equivalent to additive commutative groups

*Source:* `Mathlib.Algebra.Category.Grp.ZModuleEquivalence` (58 lines; 3 definitions/instances, 0 results; Kim Morrison)

### 370.17 Chosen finite products in `GrpCat` and friends

*Source:* `Mathlib.Algebra.Category.Grp.CartesianMonoidal` (141 lines; 15 definitions/instances, 8 results; Markus Himmel)

### 370.18 The forgetful functor `(C ⥤ₗ AddCommGroup) ⥤ (C ⥤ₗ Type v)` is an equivalence

*Source:* `Mathlib.Algebra.Category.Grp.LeftExactFunctor` (135 lines; 6 definitions/instances, 0 results; Markus Himmel)

### 370.19 The category of abelian groups is well-powered

*Source:* `Mathlib.Algebra.Category.Grp.Subobject` (32 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 370.20 Injective objects in the category of abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.Injective` (60 lines; 1 definitions/instances, 2 results; Jujian Zhang)

### 370.21 The category of abelian groups is abelian

*Source:* `Mathlib.Algebra.Category.Grp.Abelian` (50 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 370.22 The category of commutative additive groups has images.

*Source:* `Mathlib.Algebra.Category.Grp.Images` (110 lines; 8 definitions/instances, 2 results; Kim Morrison)

### 370.23 The Serre class of finite abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.IsFinite` (62 lines; 2 definitions/instances, 1 results; Joël Riou)

### 370.24 Category of abelian groups has enough injectives

*Source:* `Mathlib.Algebra.Category.Grp.EnoughInjectives` (58 lines; 2 definitions/instances, 0 results; Jujian Zhang, Junyan Xu)

### 370.25 Existence of "big" colimits in the category of additive commutative groups

*Source:* `Mathlib.Algebra.Category.Grp.LargeColimits` (80 lines; 0 definitions/instances, 2 results; Sophie Morel)

### 370.26 Properties of the universe lift functor for groups

*Source:* `Mathlib.Algebra.Category.Grp.Ulift` (210 lines; 17 definitions/instances, 0 results; Sophie Morel)

### 370.27 AB axioms for the category of abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.AB` (126 lines; 12 definitions/instances, 0 results; David Kurniadi Angdinata, Moritz Firsching, Nikolas Kuhn, Amelia Livingston)

## 371. The category of commutative bialgebras over a commutative ring

### 371.1 The category of commutative bialgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommBialgCat` (246 lines; 24 definitions/instances, 20 results; Yaël Dillies, Michał Mrugała, Andrew Yang)

## 372. The category of commutative Hopf algebras over a commutative ring

### 372.1 The category of commutative Hopf algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommHopfAlgCat` (236 lines; 21 definitions/instances, 17 results; Yaël Dillies, Michał Mrugała)

## 373. Comm Alg Cat

### 373.1 The category of commutative algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommAlgCat.Basic` (230 lines; 26 definitions/instances, 18 results; Yaël Dillies, Christian Merten, Michał Mrugała, Andrew Yang)

### 373.2 The co-Cartesian monoidal category structure on commutative `R`-algebras

*Source:* `Mathlib.Algebra.Category.CommAlgCat.Monoidal` (122 lines; 6 definitions/instances, 16 results; Yaël Dillies, Christian Merten, Michał Mrugała, Andrew Yang)

### 373.3 The category of finitely generated `R`-algebras

*Source:* `Mathlib.Algebra.Category.CommAlgCat.FiniteType` (125 lines; 10 definitions/instances, 3 results; Christian Merten, Andrew Yang)

## 374. Ring

### 374.1 Category instances for `Semiring`, `Ring`, `CommSemiring`, and `CommRing`.

*Source:* `Mathlib.Algebra.Category.Ring.Basic` (736 lines; 67 definitions/instances, 67 results; Kim Morrison, Johannes Hölzl, Yury Kudryashov)

### 374.2 The category of commutative rings has all colimits.

*Source:* `Mathlib.Algebra.Category.Ring.Colimits` (595 lines; 43 definitions/instances, 14 results; Kim Morrison)

### 374.3 The forgetful functor from (commutative) (semi-) rings preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.Ring.FilteredColimits` (392 lines; 34 definitions/instances, 4 results; Justus Springer)

### 374.4 The category of (commutative) rings has all limits

*Source:* `Mathlib.Algebra.Category.Ring.Limits` (542 lines; 65 definitions/instances, 0 results; Kim Morrison)

### 374.5 Adjunctions in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Adjunctions` (126 lines; 12 definitions/instances, 2 results; Kim Morrison, Johannes Hölzl, Andrew Yang)

### 374.6 Ring-theoretic results in terms of categorical language

*Source:* `Mathlib.Algebra.Category.Ring.Instances` (62 lines; 4 definitions/instances, 4 results; Andrew Yang)

### 374.7 Epimorphisms in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Epi` (54 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 374.8 Filtered colimits of local rings via local homomorphisms are local rings

*Source:* `Mathlib.Algebra.Category.Ring.FilteredColimitsLocal` (215 lines; 7 definitions/instances, 11 results; Nailin Guan, Jingting Wang)

### 374.9 Constructions of (co)limits in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Constructions` (495 lines; 24 definitions/instances, 16 results; Andrew Yang)

### 374.10 Topology on `Hom(R, S)`

*Source:* `Mathlib.Algebra.Category.Ring.Topology` (188 lines; 4 definitions/instances, 8 results; Andrew Yang, Christian Merten)

### 374.11 Under `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Basic` (183 lines; 9 definitions/instances, 12 results; Christian Merten)

### 374.12 Finitely presentable objects in `Under R` with `R : CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.FinitePresentation` (180 lines; 0 definitions/instances, 6 results; Andrew Yang, Christian Merten)

### 374.13 Results on the category of rings requiring linear algebra

*Source:* `Mathlib.Algebra.Category.Ring.LinearAlgebra` (42 lines; 0 definitions/instances, 1 results; Christian Merten)

### 374.14 Smallness results on the category of `CommRing`

*Source:* `Mathlib.Algebra.Category.Ring.Small` (62 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 374.15 Equalizer of inclusions to pushouts in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.EqualizerPushout` (96 lines; 2 definitions/instances, 3 results; Yong-Gyu Choi)

### 374.16 Limits in `Under R` for a commutative ring `R`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Limits` (219 lines; 20 definitions/instances, 5 results; Christian Merten)

### 374.17 Properties of `P.Under ⊤ R` for `R : CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Property` (211 lines; 3 definitions/instances, 10 results; Christian Merten)

## 375. Module Cat

### 375.1 The category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Semi` (474 lines; 33 definitions/instances, 36 results; Robert A. Spencer, Junyan Xu)

### 375.2 The category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Basic` (652 lines; 47 definitions/instances, 52 results; Robert A. Spencer, Markus Himmel)

### 375.3 Tannaka duality for rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Tannaka` (49 lines; 1 definitions/instances, 0 results; Kim Morrison)

### 375.4 Additional typeclass for modules over an algebra

*Source:* `Mathlib.Algebra.Category.ModuleCat.Algebra` (67 lines; 2 definitions/instances, 1 results; Kim Morrison)

- 375.4.1 Note

### 375.5 The monoidal category structure on R-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Basic` (486 lines; 17 definitions/instances, 52 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 375.6 Monomorphisms in `Module R`

*Source:* `Mathlib.Algebra.Category.ModuleCat.EpiMono` (78 lines; 5 definitions/instances, 6 results; Kim Morrison)

### 375.7 The concrete (co)kernels in the category of modules are (co)kernels in the categorical sense.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Kernels` (144 lines; 8 definitions/instances, 7 results; Markus Himmel)

### 375.8 Injective objects in the category of $R$-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Injective` (53 lines; 1 definitions/instances, 3 results; Jujian Zhang)

### 375.9 The symmetric monoidal structure on `Module R`.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Symmetric` (146 lines; 5 definitions/instances, 13 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 375.10 The concrete products in the category of modules are products in the categorical sense.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Products` (116 lines; 6 definitions/instances, 4 results; Kim Morrison)

### 375.11 The category of R-modules has all colimits.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Colimits` (182 lines; 16 definitions/instances, 0 results; Kim Morrison, Joël Riou)

### 375.12 The monoidal closed structure on `Module R`.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Closed` (95 lines; 2 definitions/instances, 6 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 375.13 The forgetful functor from `R`-modules preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.ModuleCat.FilteredColimits` (211 lines; 15 definitions/instances, 9 results; Justus Springer)

### 375.14 The category of R-modules has all limits

*Source:* `Mathlib.Algebra.Category.ModuleCat.Limits` (263 lines; 27 definitions/instances, 2 results; Kim Morrison)

### 375.15 Subobjects in the category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Subobject` (92 lines; 3 definitions/instances, 2 results; Markus Himmel)

### 375.16 The category of `R`-modules has enough projectives.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Projective` (72 lines; 3 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 375.17 Adjunctions

*Source:* `Mathlib.Algebra.Category.ModuleCat.Adjunctions` (397 lines; 22 definitions/instances, 14 results; Kim Morrison, Johan Commelin)

### 375.18 Change Of Rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.ChangeOfRings` (1062 lines; 58 definitions/instances, 42 results; Jujian Zhang)

### 375.19 Presheaves of modules over a presheaf of rings.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf` (478 lines; 33 definitions/instances, 26 results; Kim Morrison, Joël Riou)

- 375.19.1 `PresheafOfModules R ⥤ Cᵒᵖ ⥤ ModuleCat (R.obj X)` when `X` is initial

### 375.20 Change of presheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.ChangeOfRings` (75 lines; 6 definitions/instances, 0 results; Joël Riou)

### 375.21 Colimits in categories of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Colimits` (177 lines; 17 definitions/instances, 0 results; Joël Riou)

### 375.22 Limits in categories of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Limits` (157 lines; 17 definitions/instances, 0 results; Joël Riou)

### 375.23 Pushforward of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Pushforward` (161 lines; 8 definitions/instances, 7 results; Joël Riou)

### 375.24 Epimorphisms and monomorphisms in the category of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.EpiMono` (71 lines; 2 definitions/instances, 6 results; Joël Riou)

### 375.25 The category of left R-modules is abelian.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Abelian` (107 lines; 8 definitions/instances, 0 results; Markus Himmel)

### 375.26 The category of R-modules has images.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Images` (113 lines; 8 definitions/instances, 4 results; Kim Morrison)

### 375.27 Submodules of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Submodule` (151 lines; 9 definitions/instances, 6 results; Christian Merten)

### 375.28 The pseudofunctors which send a commutative ring to its category of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Pseudofunctor` (72 lines; 3 definitions/instances, 0 results; Joël Riou)

### 375.29 The monoidal adjunction between the extension and the restriction of scalars

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Adjunction` (130 lines; 2 definitions/instances, 9 results; Joël Riou)

### 375.30 The category of presheaves of modules is abelian

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Abelian` (44 lines; 3 definitions/instances, 0 results; Joël Riou)

### 375.31 The free presheaf of modules on a presheaf of sets

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Free` (127 lines; 6 definitions/instances, 3 results; Johan Commelin, Joel Riou)

- 375.31.1 Notes

### 375.32 The category `TopModuleCat R` of topological modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Topology.Basic` (494 lines; 53 definitions/instances, 17 results; Richard Hill, Andrew Yang)

### 375.33 Functorial projective resolutions of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.LeftResolution` (50 lines; 2 definitions/instances, 0 results; Joël Riou)

### 375.34 The colimit module of a presheaf of modules on a cofiltered category

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.ColimitFunctor` (386 lines; 13 definitions/instances, 21 results; Joël Riou)

- 375.34.1 TODO (@joelriou)

### 375.35 The category of `R`-modules has finite biproducts

*Source:* `Mathlib.Algebra.Category.ModuleCat.Biproducts` (207 lines; 11 definitions/instances, 5 results; Kim Morrison)

### 375.36 Exactness of functors for change of rings.

*Source:* `Mathlib.Algebra.Category.ModuleCat.ChangeOfRingsExact` (52 lines; 2 definitions/instances, 1 results; Nailin Guan)

### 375.37 Ulift functor for ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ulift` (109 lines; 12 definitions/instances, 1 results; Nailin Guan)

### 375.38 `TopModuleCat` is a `CategoryWithHomology`

*Source:* `Mathlib.Algebra.Category.ModuleCat.Topology.Homology` (128 lines; 9 definitions/instances, 5 results; Richard Hill, Andrew Yang)

### 375.39 Generators for the category of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Generator` (222 lines; 17 definitions/instances, 9 results; Joël Riou)

### 375.40 Pullback of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Pullback` (166 lines; 9 definitions/instances, 5 results; Joël Riou)

### 375.41 Modules over presheaves of commutative rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.OfCommRing` (133 lines; 13 definitions/instances, 1 results; Brian Nugent)

### 375.42 The monoidal category structure on presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Monoidal` (284 lines; 8 definitions/instances, 13 results; Dagur Asgeirsson, Jack McKoen, Joël Riou)

- 375.42.1 Notes

### 375.43 AB axioms in module categories

*Source:* `Mathlib.Algebra.Category.ModuleCat.AB` (56 lines; 5 definitions/instances, 1 results; Dagur Asgeirsson)

### 375.44 The pushforward functor is monoidal

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.PushforwardZeroMonoidal` (51 lines; 1 definitions/instances, 0 results; Joël Riou)

### 375.45 Localized Module in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.Localization` (114 lines; 10 definitions/instances, 2 results; Nailin Guan)

### 375.46 Category of $R$-modules has enough injectives

*Source:* `Mathlib.Algebra.Category.ModuleCat.EnoughInjectives` (38 lines; 2 definitions/instances, 1 results; Jujian Zhang)

### 375.47 Sheaves of modules over a sheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf` (250 lines; 26 definitions/instances, 9 results; Joël Riou)

### 375.48 Change of sheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.ChangeOfRings` (73 lines; 3 definitions/instances, 0 results; Joël Riou)

### 375.49 Limits in categories of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Limits` (121 lines; 15 definitions/instances, 1 results; Joël Riou)

### 375.50 The associated sheaf of a presheaf of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Sheafify` (409 lines; 16 definitions/instances, 14 results; Joël Riou)

### 375.51 Submodules of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Submodule` (126 lines; 8 definitions/instances, 6 results; Christian Merten)

### 375.52 Module structure on stalks

*Source:* `Mathlib.Algebra.Category.ModuleCat.Stalk` (215 lines; 5 definitions/instances, 3 results; Andrew Yang)

### 375.53 The sheafification functor for presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Sheafification` (193 lines; 13 definitions/instances, 6 results; Joël Riou)

### 375.54 Colimits in categories of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Colimits` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 375.55 The category of sheaves of modules as a localization of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Localization` (54 lines; 1 definitions/instances, 1 results; Joël Riou)

### 375.56 Free sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Free` (220 lines; 12 definitions/instances, 17 results; Joël Riou)

### 375.57 The category of sheaves of modules is abelian

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Abelian` (47 lines; 1 definitions/instances, 0 results; Joël Riou)

### 375.58 Pushforward of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PushforwardContinuous` (433 lines; 23 definitions/instances, 16 results; Joël Riou)

### 375.59 Generating sections of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Generators` (207 lines; 15 definitions/instances, 4 results; Joël Riou)

### 375.60 Exact sequences with free modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Free` (192 lines; 1 definitions/instances, 8 results; Dagur Asgeirsson)

### 375.61 HasExt instance for Module Category

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.HasExt` (30 lines; 1 definitions/instances, 0 results; Nailin Guan)

### 375.62 Quasicoherent sheaves

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Quasicoherent` (455 lines; 30 definitions/instances, 9 results; Joël Riou)

### 375.63 Locally Free Sheaves

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.LocallyFree` (141 lines; 9 definitions/instances, 3 results; Brian Nugent)

### 375.64 Pullback of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PullbackContinuous` (216 lines; 11 definitions/instances, 5 results; Joël Riou)

### 375.65 Pullbacks of free sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PullbackFree` (147 lines; 6 definitions/instances, 7 results; Joël Riou)

### 375.66 Simple objects in the category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Simple` (55 lines; 2 definitions/instances, 3 results; Pierre-Alexandre Bazin, Kim Morrison)

### 375.67 Some basic lemmas for manipulating `Ext` over `ModuleCat`

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Basic` (54 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 375.68 Dimension Shifting

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.DimensionShifting` (63 lines; 2 definitions/instances, 3 results; Nailin Guan)

### 375.69 Projective Dimension in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.ProjectiveDimension` (128 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 375.70 Injective Dimension in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.InjectiveDimension` (159 lines; 0 definitions/instances, 6 results; Nailin Guan)

### 375.71 Baer's criterion for injective dimension

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Baer` (159 lines; 1 definitions/instances, 7 results; Nailin Guan)

### 375.72 `Ext`-modules between finitely generated modules over Noetherian rings are finitely generated

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Finite` (36 lines; 1 definitions/instances, 0 results; Nailin Guan)

### 375.73 The differentials of a morphism in the category of commutative rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Differentials.Basic` (184 lines; 8 definitions/instances, 6 results; Joël Riou)

### 375.74 The exterior powers as functors on the category of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.ExteriorPower` (154 lines; 12 definitions/instances, 9 results; Joël Riou)

### 375.75 The presheaf of differentials of a presheaf of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Differentials.Presheaf` (236 lines; 13 definitions/instances, 6 results; Joël Riou)

### 375.76 Faithfully flat descent for modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Descent` (71 lines; 1 definitions/instances, 3 results; Dagur Asgeirsson, Jack McKoen, Christian Merten, Joël Riou, Adam Topaz)

- 375.76.1 Notes

## 376. FGModule Cat

### 376.1 The category of finitely generated modules over a ring

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Basic` (289 lines; 28 definitions/instances, 20 results; Jakob von Raumer)

### 376.2 The category of finitely generated modules over a ring is essentially small

*Source:* `Mathlib.Algebra.Category.FGModuleCat.EssentiallySmall` (95 lines; 12 definitions/instances, 0 results; Kenny Lau)

### 376.3 `forget₂ (FGModuleCat K) (ModuleCat K)` creates all finite colimits.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Colimits` (76 lines; 7 definitions/instances, 0 results; Sophie Morel)

### 376.4 `forget₂ (FGModuleCat K) (ModuleCat K)` creates all finite limits.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Limits` (83 lines; 7 definitions/instances, 0 results; Kim Morrison)

### 376.5 `FGModuleCat K` is an abelian category.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Abelian` (41 lines; 2 definitions/instances, 0 results; Sophie Morel)

# Part XLIII. Module

## 377. Modules over a ring, and 18 further short topics

### 377.1 Modules over a ring

*Source:* `Mathlib.Algebra.Module.Defs` (175 lines; 6 definitions/instances, 13 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 377.2 Minimal Axioms for a Module

*Source:* `Mathlib.Algebra.Module.MinimalAxioms` (46 lines; 1 definitions/instances, 0 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Martin C. Martin)

### 377.3 Prod instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.Prod` (33 lines; 1 definitions/instances, 0 results; Simon Hudon, Patrick Massot, Eric Wieser)

### 377.4 Composing modules with a ring hom

*Source:* `Mathlib.Algebra.Module.RingHom` (98 lines; 5 definitions/instances, 1 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 377.5 Instances on PUnit

*Source:* `Mathlib.Algebra.Module.PUnit` (103 lines; 17 definitions/instances, 2 results; Kenny Lau)

### 377.6 Pointwise actions on sets in Pi types

*Source:* `Mathlib.Algebra.Module.PointwisePi` (51 lines; 0 definitions/instances, 4 results; Alex J. Best)

### 377.7 Module operations on `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Module.Opposite` (51 lines; 2 definitions/instances, 0 results; Eric Wieser)

### 377.8 Modules over `ℕ` and `ℤ`

*Source:* `Mathlib.Algebra.Module.NatInt` (229 lines; 13 definitions/instances, 13 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 377.9 Module structure and endomorphisms

*Source:* `Mathlib.Algebra.Module.End` (83 lines; 2 definitions/instances, 5 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 377.10 Bundled Hom instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.Hom` (121 lines; 11 definitions/instances, 3 results; Eric Wieser)

- 377.10.1 Instances for `AddMonoidHom`
- 377.10.2 Instances for `AddMonoid.End`
- 377.10.3 Miscellaneous morphisms

### 377.11 Finite sums over modules over a ring

*Source:* `Mathlib.Algebra.Module.BigOperators` (74 lines; 0 definitions/instances, 9 results; Chris Hughes, Yury Kudryashov, Yaël Dillies)

### 377.12 The snake lemma in terms of modules

*Source:* `Mathlib.Algebra.Module.SnakeLemma` (288 lines; 2 definitions/instances, 8 results; Andrew Yang)

### 377.13 Projective modules

*Source:* `Mathlib.Algebra.Module.Projective` (302 lines; 9 definitions/instances, 19 results; Kevin Buzzard, Antoine Labelle)

### 377.14 Bimodules

*Source:* `Mathlib.Algebra.Module.Bimodule` (142 lines; 6 definitions/instances, 2 results; Oliver Nash)

### 377.15 Graded Module

*Source:* `Mathlib.Algebra.Module.GradedModule` (234 lines; 12 definitions/instances, 5 results; Jujian Zhang)

### 377.16 Minimum Cardinality of generating set of a submodule

*Source:* `Mathlib.Algebra.Module.SpanRank` (460 lines; 4 definitions/instances, 55 results; Wanyi He, Jiedong Jiang, Xuchun Li, Christian Merten, Jingting Wang, Andrew Yang)

- 377.16.1 Remark

### 377.17 Finitely Presented Modules

*Source:* `Mathlib.Algebra.Module.FinitePresentation` (718 lines; 15 definitions/instances, 30 results; Andrew Yang)

### 377.18 Character module of a module

*Source:* `Mathlib.Algebra.Module.CharacterModule` (258 lines; 14 definitions/instances, 17 results; Jujian Zhang, Junyan Xu)

### 377.19 Lattices

*Source:* `Mathlib.Algebra.Module.Lattice.Basic` (257 lines; 6 definitions/instances, 16 results; Anouk Brose, Judith Ludwig, Christian Merten, Justus Springer) · *cites* [viguie2011]

### 377.20 Full lattices

*Source:* `Mathlib.Algebra.Module.Lattice.Full` (189 lines; 6 definitions/instances, 10 results; Anouk Brose, Judith Ludwig, Christian Merten, Justus Springer)

## 378. Presentation

### 378.1 Presentations of modules

*Source:* `Mathlib.Algebra.Module.Presentation.Basic` (516 lines; 21 definitions/instances, 47 results; Joël Riou)

### 378.2 Presentation of a cokernel

*Source:* `Mathlib.Algebra.Module.Presentation.Cokernel` (158 lines; 8 definitions/instances, 1 results; Joël Riou)

### 378.3 The tautological presentation of a module

*Source:* `Mathlib.Algebra.Module.Presentation.Tautological` (90 lines; 6 definitions/instances, 1 results; Joël Riou)

### 378.4 Presentation of the tensor product of two modules

*Source:* `Mathlib.Algebra.Module.Presentation.Tensor` (124 lines; 4 definitions/instances, 1 results; Joël Riou)

### 378.5 Presentation of a direct sum

*Source:* `Mathlib.Algebra.Module.Presentation.DirectSum` (148 lines; 6 definitions/instances, 4 results; Joël Riou)

### 378.6 Presentation of the restriction of scalars of a module

*Source:* `Mathlib.Algebra.Module.Presentation.RestrictScalars` (74 lines; 2 definitions/instances, 0 results; Joël Riou)

### 378.7 Presentation of free modules

*Source:* `Mathlib.Algebra.Module.Presentation.Free` (93 lines; 3 definitions/instances, 3 results; Joël Riou)

### 378.8 Characterization of finitely presented modules

*Source:* `Mathlib.Algebra.Module.Presentation.Finite` (73 lines; 0 definitions/instances, 3 results; Joël Riou)

### 378.9 Presentation of the module of differentials

*Source:* `Mathlib.Algebra.Module.Presentation.Differentials` (207 lines; 4 definitions/instances, 7 results; Joël Riou)

## 379. Span rank under operations, and 11 further short topics

### 379.1 Span rank under operations

*Source:* `Mathlib.Algebra.Module.SpanRankOperations` (138 lines; 0 definitions/instances, 9 results; Nailin Guan)

### 379.2 Equivalence between two set of minimal generators over local ring

*Source:* `Mathlib.Algebra.Module.MinimalGenerators` (103 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 379.3 Stably free modules

*Source:* `Mathlib.Algebra.Module.StablyFree.Basic` (89 lines; 5 definitions/instances, 7 results; Yongle Hu)

### 379.4 Invertible finite stably free modules are free

*Source:* `Mathlib.Algebra.Module.StablyFree.FreeOfInvertible` (70 lines; 2 definitions/instances, 2 results; Yongle Hu)

### 379.5 ℤ-lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Basic` (807 lines; 20 definitions/instances, 61 results; Xavier Roblot)

- 379.5.1 Main results and definitions
- 379.5.2 Note

### 379.6 Convergence of `p`-series on lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Summable` (278 lines; 2 definitions/instances, 17 results; Andrew Yang)

### 379.7 Covolume of ℤ-lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Covolume` (397 lines; 1 definitions/instances, 19 results; Xavier Roblot)

- 379.7.1 Main definitions and results
- 379.7.2 Naming convention

### 379.8 Further basic results about modules.

*Source:* `Mathlib.Algebra.Module.Basic` (176 lines; 0 definitions/instances, 22 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 379.9 Basic results about modules over the rationals.

*Source:* `Mathlib.Algebra.Module.Rat` (133 lines; 8 definitions/instances, 10 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 379.10 `ULift` instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.ULift` (152 lines; 22 definitions/instances, 1 results; Kim Morrison)

### 379.11 Pi instances for modules

*Source:* `Mathlib.Algebra.Module.Pi` (145 lines; 6 definitions/instances, 13 results; Simon Hudon, Patrick Massot)

### 379.12 Module instances for `FunLike` types

*Source:* `Mathlib.Algebra.Module.FunLike` (36 lines; 1 definitions/instances, 1 results; Moritz Doll)

### 379.13 Transfer algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Algebra.Module.TransferInstance` (106 lines; 2 definitions/instances, 5 results; Johannes Hölzl)

### 379.14 Transfer module and algebra structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Module.Shrink` (33 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 379.15 Injective modules

*Source:* `Mathlib.Algebra.Module.Injective` (493 lines; 18 definitions/instances, 29 results; Jujian Zhang)

## 380. Localized Module

### 380.1 Localized Module

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Basic` (1463 lines; 42 definitions/instances, 132 results; Andrew Yang, Jujian Zhang)

- 380.1.1 Localizations of modules away from an element

### 380.2 API for localized modules away from an element

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Away` (85 lines; 0 definitions/instances, 7 results; Christian Merten)

### 380.3 Integer elements of a localized module

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Int` (143 lines; 5 definitions/instances, 10 results; Christian Merten)

### 380.4 Localizations of modules at the complement of a prime ideal

*Source:* `Mathlib.Algebra.Module.LocalizedModule.AtPrime` (31 lines; 2 definitions/instances, 0 results; Yongle Hu)

### 380.5 Equivalence between `IsLocalizedModule` and `IsLocalization`

*Source:* `Mathlib.Algebra.Module.LocalizedModule.IsLocalization` (71 lines; 2 definitions/instances, 4 results; Andrew Yang, Jujian Zhang)

### 380.6 Localization of modules is an exact functor

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Exact` (61 lines; 0 definitions/instances, 2 results; Andrew Yang, Jujian Zhang)

### 380.7 Localization of Submodules

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Submodule` (385 lines; 18 definitions/instances, 29 results; Andrew Yang)

## 381. Equiv, and 3 further short topics

### 381.1 (Semi)linear equivalences

*Source:* `Mathlib.Algebra.Module.Equiv.Defs` (648 lines; 19 definitions/instances, 88 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 381.2 Module operations on `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Module.Equiv.Opposite` (78 lines; 1 definitions/instances, 9 results; Eric Wieser)

### 381.3 Further results on (semi)linear equivalences.

*Source:* `Mathlib.Algebra.Module.Equiv.Basic` (1021 lines; 45 definitions/instances, 87 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 381.4 Congruence relations respecting scalar multiplication

*Source:* `Mathlib.Algebra.Module.Congruence.Defs` (164 lines; 32 definitions/instances, 0 results; Junyan Xu)

### 381.5 Cardinality of a module

*Source:* `Mathlib.Algebra.Module.Card` (39 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

### 381.6 The `ZMod n`-module structure on Abelian groups whose elements have order dividing `n`

*Source:* `Mathlib.Algebra.Module.ZMod` (141 lines; 6 definitions/instances, 10 results; Lawrence Wu)

## 382. Torsion

### 382.1 Torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Free` (222 lines; 7 definitions/instances, 28 results; Yaël Dillies)

### 382.2 Vector spaces are torsion-free

*Source:* `Mathlib.Algebra.Module.Torsion.Field` (33 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 382.3 Product of torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Prod` (34 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 382.4 Product of torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Pi` (33 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 382.5 Torsion submodules

*Source:* `Mathlib.Algebra.Module.Torsion.Basic` (1032 lines; 34 definitions/instances, 88 results; Pierre-Alexandre Bazin)

### 382.6 I-Primary Components of modules

*Source:* `Mathlib.Algebra.Module.Torsion.PrimaryComponent` (218 lines; 2 definitions/instances, 9 results; Xavier Généreux, María Inés de Frutos Fernández)

## 383. Modules over a Dedekind domain; Structure of finitely generated modules over a PID

### 383.1 Modules over a Dedekind domain

*Source:* `Mathlib.Algebra.Module.DedekindDomain` (84 lines; 0 definitions/instances, 3 results; Pierre-Alexandre Bazin)

### 383.2 Structure of finitely generated modules over a PID

*Source:* `Mathlib.Algebra.Module.PID` (288 lines; 0 definitions/instances, 10 results; Pierre-Alexandre Bazin)

## 384. Submodule

### 384.1 Submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.Defs` (383 lines; 26 definitions/instances, 44 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 384.2 Ordered instances on submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Order` (42 lines; 2 definitions/instances, 0 results; Damiano Testa)

### 384.3 Submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.Basic` (181 lines; 6 definitions/instances, 16 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

- 384.3.1 Additive actions by `Submodule`s

### 384.4 The lattice structure on `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Lattice` (437 lines; 16 definitions/instances, 56 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

- 384.4.1 Bottom element of a submodule
- 384.4.2 Top element of a submodule
- 384.4.3 Infima & suprema in a submodule
- 384.4.4 Disjointness of submodules
- 384.4.5 ℕ-submodules
- 384.4.6 ℤ-submodules

### 384.5 Restriction of scalars for submodules

*Source:* `Mathlib.Algebra.Module.Submodule.RestrictScalars` (197 lines; 6 definitions/instances, 25 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Andrew Yang,)

### 384.6 Linear maps involving submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.LinearMap` (363 lines; 9 definitions/instances, 36 results; Mario Carneiro)

### 384.7 `map` and `comap` for `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Map` (802 lines; 15 definitions/instances, 108 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

- 384.7.1 Linear equivalences

### 384.8 Kernel of a linear map

*Source:* `Mathlib.Algebra.Module.Submodule.Ker` (342 lines; 2 definitions/instances, 44 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

- 384.8.1 Properties of linear maps
- 384.8.2 Linear equivalences

### 384.9 The submodule of elements `x : M` such that `f x = g x`

*Source:* `Mathlib.Algebra.Module.Submodule.EqLocus` (108 lines; 1 definitions/instances, 9 results; Eric Wieser)

- 384.9.1 Properties of linear maps

### 384.10 Iterate maps and comaps of submodules

*Source:* `Mathlib.Algebra.Module.Submodule.IterateMapComap` (97 lines; 1 definitions/instances, 3 results; Jz Pan) · *cites* [djokovic1973]

### 384.11 Range of linear maps

*Source:* `Mathlib.Algebra.Module.Submodule.Range` (506 lines; 8 definitions/instances, 67 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 384.12 Linear equivalences involving submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Equiv` (296 lines; 11 definitions/instances, 28 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 384.13 Pointwise instances on `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Pointwise` (489 lines; 14 definitions/instances, 45 results; Eric Wieser, Jujian Zhang)

- 384.13.1 Sets acting on Submodules

### 384.14 The lattice of invariant submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Invariant` (222 lines; 2 definitions/instances, 30 results; Oliver Nash)

### 384.15 Results for pointwise instances on `Submodule`s using Finsupp

*Source:* `Mathlib.Algebra.Module.Submodule.Finsupp` (123 lines; 2 definitions/instances, 2 results; Eric Wieser, Jujian Zhang)

### 384.16 Images of pairs of submodules under bilinear maps

*Source:* `Mathlib.Algebra.Module.Submodule.Bilinear` (190 lines; 1 definitions/instances, 21 results; Kenny Lau, Eric Wieser)

- 384.16.1 Notes

### 384.17 Unions of `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Union` (120 lines; 0 definitions/instances, 5 results; Oliver Nash)

## 385. Linear Map

### 385.1 (Semi)linear maps

*Source:* `Mathlib.Algebra.Module.LinearMap.Defs` (1072 lines; 53 definitions/instances, 104 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

- 385.1.1 Arithmetic on the codomain

### 385.2 Endomorphisms of a module

*Source:* `Mathlib.Algebra.Module.LinearMap.End` (447 lines; 30 definitions/instances, 37 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

- 385.2.1 Monoid structure of endomorphisms
- 385.2.2 Action by a module endomorphism.
- 385.2.3 Actions as module endomorphisms

### 385.3 Further results on (semi)linear maps

*Source:* `Mathlib.Algebra.Module.LinearMap.Basic` (194 lines; 8 definitions/instances, 12 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 385.4 Addition and subtraction are linear maps from the product space

*Source:* `Mathlib.Algebra.Module.LinearMap.Prod` (47 lines; 0 definitions/instances, 2 results; Alexander Bentkamp)

### 385.5 Reinterpret an additive homomorphism as a `ℚ`-linear map.

*Source:* `Mathlib.Algebra.Module.LinearMap.Rat` (40 lines; 1 definitions/instances, 2 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 385.6 Some lemmas about linear functionals on division rings

*Source:* `Mathlib.Algebra.Module.LinearMap.DivisionRing` (53 lines; 0 definitions/instances, 3 results; Monica Omar)

### 385.7 `HasFiniteRange` predicate on linear maps, and the associated equivalence relation

*Source:* `Mathlib.Algebra.Module.LinearMap.FiniteRange` (480 lines; 6 definitions/instances, 64 results; Patrick Massot, Anatole Dedecker, Yongxi Lin)

### 385.8 The index of a linear map

*Source:* `Mathlib.Algebra.Module.LinearMap.Index` (147 lines; 1 definitions/instances, 15 results; Oliver Nash)

- 385.8.1 Main definitions / results:

### 385.9 Characteristic polynomials of linear families of endomorphisms

*Source:* `Mathlib.Algebra.Module.LinearMap.Polynomial` (567 lines; 7 definitions/instances, 49 results; Johan Commelin) · *cites* [barnes1967]

# Part XLIV. Lie

## 386. Lie algebras, and 42 further short topics

### 386.1 Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basic` (1023 lines; 83 definitions/instances, 102 results; Oliver Nash) · *cites* [bourbaki1975]

### 386.2 Transfer Lie brackets along AddEquiv, LinearEquiv and Equiv

*Source:* `Mathlib.Algebra.Lie.TransferInstance` (93 lines; 4 definitions/instances, 4 results; Leonid Ryvkin)

### 386.3 Lie algebras as non-unital, non-associative algebras

*Source:* `Mathlib.Algebra.Lie.NonUnitalNonAssocAlgebra` (95 lines; 9 definitions/instances, 1 results; Oliver Nash)

### 386.4 Lie subalgebras

*Source:* `Mathlib.Algebra.Lie.Subalgebra` (847 lines; 49 definitions/instances, 91 results; Oliver Nash)

### 386.5 Lie submodules of a Lie algebra

*Source:* `Mathlib.Algebra.Lie.Submodule` (1019 lines; 49 definitions/instances, 133 results; Oliver Nash)

### 386.6 Lie Ideals

*Source:* `Mathlib.Algebra.Lie.Ideal` (583 lines; 20 definitions/instances, 79 results; Oliver Nash)

### 386.7 Lie algebras of associative algebras

*Source:* `Mathlib.Algebra.Lie.OfAssociative` (458 lines; 15 definitions/instances, 40 results; Oliver Nash)

### 386.8 Ideal operations for Lie algebras

*Source:* `Mathlib.Algebra.Lie.IdealOperations` (307 lines; 1 definitions/instances, 35 results; Oliver Nash)

### 386.9 Products of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Prod` (221 lines; 9 definitions/instances, 36 results; Leonid Ryvkin)

### 386.10 Direct sums of Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.DirectSum` (230 lines; 12 definitions/instances, 6 results; Oliver Nash)

### 386.11 Quotients of Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.Quotient` (258 lines; 19 definitions/instances, 14 results; Oliver Nash)

### 386.12 Trivial Lie modules and Abelian Lie algebras

*Source:* `Mathlib.Algebra.Lie.Abelian` (405 lines; 20 definitions/instances, 35 results; Oliver Nash)

### 386.13 Lie algebra cohomology in low degree

*Source:* `Mathlib.Algebra.Lie.Cochain` (183 lines; 7 definitions/instances, 13 results; Scott Carnahan) · *cites* [cartan-eilenberg-1956]

### 386.14 Extensions of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Extension` (469 lines; 21 definitions/instances, 25 results; Scott Carnahan) · *cites* [chevalley_eilenberg_1948], [bourbaki1975]

### 386.15 The normalizer of Lie submodules and subalgebras.

*Source:* `Mathlib.Algebra.Lie.Normalizer` (193 lines; 3 definitions/instances, 19 results; Oliver Nash)

### 386.16 Tensor products of Lie modules

*Source:* `Mathlib.Algebra.Lie.TensorProduct` (209 lines; 8 definitions/instances, 9 results; Oliver Nash)

### 386.17 Extension and restriction of scalars for Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.BaseChange` (248 lines; 11 definitions/instances, 13 results; Oliver Nash)

### 386.18 Universal enveloping algebra

*Source:* `Mathlib.Algebra.Lie.UniversalEnveloping` (154 lines; 6 definitions/instances, 6 results; Oliver Nash)

### 386.19 Free Lie algebras

*Source:* `Mathlib.Algebra.Lie.Free` (276 lines; 20 definitions/instances, 15 results; Oliver Nash) · *cites* [bourbaki1975]

- 386.19.1 Quotient of free non-unital, non-associative algebra
- 386.19.2 Alternative construction (needs PBW)

### 386.20 Solvable Lie algebras

*Source:* `Mathlib.Algebra.Lie.Solvable` (482 lines; 16 definitions/instances, 44 results; Oliver Nash)

### 386.21 Characters of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Character` (74 lines; 2 definitions/instances, 3 results; Oliver Nash)

### 386.22 Nilpotent Lie algebras

*Source:* `Mathlib.Algebra.Lie.Nilpotent` (976 lines; 18 definitions/instances, 87 results; Oliver Nash)

### 386.23 Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.CartanSubalgebra` (126 lines; 5 definitions/instances, 5 results; Oliver Nash)

### 386.24 Lie algebras of matrices

*Source:* `Mathlib.Algebra.Lie.Matrix` (128 lines; 6 definitions/instances, 8 results; Oliver Nash)

### 386.25 Lie algebras of skew-adjoint endomorphisms of a bilinear form

*Source:* `Mathlib.Algebra.Lie.SkewAdjoint` (169 lines; 5 definitions/instances, 9 results; Oliver Nash)

### 386.26 Serre construction of Lie algebras from Cartan matrices

*Source:* `Mathlib.Algebra.Lie.SerreConstruction` (187 lines; 20 definitions/instances, 2 results; Oliver Nash, Jonathan Reich) · *cites* [bourbaki1968], [bourbaki1975b], [serre1965]

- 386.26.1 Exceptional Lie algebras
- 386.26.2 Classical Lie algebras
- 386.26.3 Alternative construction

### 386.27 Classical Lie algebras

*Source:* `Mathlib.Algebra.Lie.Classical` (389 lines; 21 definitions/instances, 18 results; Oliver Nash)

- 386.27.1 Matrices or endomorphisms
- 386.27.2 Diagonal quadratic form or diagonal Cartan subalgebra

### 386.28 Graded Lie algebras

*Source:* `Mathlib.Algebra.Lie.Graded` (194 lines; 10 definitions/instances, 6 results; Scott Carnahan)

### 386.29 Semi-direct products

*Source:* `Mathlib.Algebra.Lie.SemiDirect` (169 lines; 14 definitions/instances, 20 results; Leonid Ryvkin)

### 386.30 Lie algebras with non-degenerate invariant bilinear forms are semisimple

*Source:* `Mathlib.Algebra.Lie.InvariantForm` (217 lines; 2 definitions/instances, 10 results; Johan Commelin) · *cites* [dieudonne1953]

### 386.31 Loop Lie algebras and their central extensions

*Source:* `Mathlib.Algebra.Lie.Loop` (215 lines; 7 definitions/instances, 3 results; Scott Carnahan)

### 386.32 Adjoint action of a Lie algebra on itself

*Source:* `Mathlib.Algebra.Lie.AdjointAction.Derivation` (104 lines; 1 definitions/instances, 9 results; Frédéric Marbach)

### 386.33 Properties of the adjoint action

*Source:* `Mathlib.Algebra.Lie.AdjointAction.Basic` (88 lines; 0 definitions/instances, 5 results; Janos Wolosz)

### 386.34 Jordan–Chevalley decomposition and the adjoint action

*Source:* `Mathlib.Algebra.Lie.AdjointAction.JordanChevalley` (63 lines; 0 definitions/instances, 2 results; Janos Wolosz)

### 386.35 Engel's theorem

*Source:* `Mathlib.Algebra.Lie.Engel` (278 lines; 1 definitions/instances, 12 results; Oliver Nash) · *cites* [zorn1937]

- 386.35.1 Remarks about the proof

### 386.36 Engel subalgebras

*Source:* `Mathlib.Algebra.Lie.EngelSubalgebra` (169 lines; 1 definitions/instances, 6 results; Johan Commelin)

### 386.37 Rank of a Lie algebra and regular elements

*Source:* `Mathlib.Algebra.Lie.Rank` (215 lines; 4 definitions/instances, 23 results; Johan Commelin) · *cites* [barnes1967]

### 386.38 Existence of Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.CartanExists` (381 lines; 1 definitions/instances, 7 results; Johan Commelin) · *cites* [barnes1967]

- 386.38.1 Implementation details for the proof of `LieAlgebra.engel_isBot_of_isMin`

### 386.39 The Lie algebra `sl₂` and its representations

*Source:* `Mathlib.Algebra.Lie.Sl2` (279 lines; 3 definitions/instances, 17 results; Oliver Nash)

### 386.40 Lie's theorem for Solvable Lie algebras.

*Source:* `Mathlib.Algebra.Lie.LieTheorem` (259 lines; 2 definitions/instances, 4 results; Lucas Whitfield, Johan Commelin)

### 386.41 Semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Defs` (114 lines; 6 definitions/instances, 3 results; Oliver Nash, Johan Commelin) · *cites* [seligman1967]

### 386.42 Semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Basic` (341 lines; 7 definitions/instances, 18 results; Oliver Nash)

### 386.43 Lemmas about semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Lemmas` (97 lines; 0 definitions/instances, 3 results; Oliver Nash)

- 386.43.1 Main definitions / results

### 386.44 The trace and Killing forms of a Lie algebra.

*Source:* `Mathlib.Algebra.Lie.TraceForm` (488 lines; 3 definitions/instances, 37 results; Oliver Nash)

### 386.45 Lie algebras with non-degenerate Killing forms.

*Source:* `Mathlib.Algebra.Lie.Killing` (157 lines; 3 definitions/instances, 7 results; Oliver Nash)

### 386.46 Lie derivations

*Source:* `Mathlib.Algebra.Lie.Derivation.Basic` (425 lines; 30 definitions/instances, 39 results; Frédéric Marbach)

### 386.47 LieDerivations of a Lie algebra created through BaseChange

*Source:* `Mathlib.Algebra.Lie.Derivation.BaseChange` (117 lines; 2 definitions/instances, 5 results; Leonid Ryvkin)

### 386.48 Derivations of finite-dimensional Killing Lie algebras

*Source:* `Mathlib.Algebra.Lie.Derivation.Killing` (118 lines; 2 definitions/instances, 7 results; Frédéric Marbach)

### 386.49 Cartan's criteria

*Source:* `Mathlib.Algebra.Lie.CartanCriterion` (269 lines; 1 definitions/instances, 7 results; Janos Wolosz) · *cites* [bourbaki1975], [humphreys1972]

## 387. Weights

### 387.1 Weight spaces of Lie modules of nilpotent Lie algebras

*Source:* `Mathlib.Algebra.Lie.Weights.Basic` (793 lines; 23 definitions/instances, 64 results; Oliver Nash) · *cites* [bourbaki1975b]

### 387.2 Lie modules with linear weights

*Source:* `Mathlib.Algebra.Lie.Weights.Linear` (249 lines; 12 definitions/instances, 11 results; Oliver Nash) · *cites* [bourbaki1975b]

### 387.3 Weights and roots of Lie modules and Lie algebras with respect to Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.Weights.Cartan` (347 lines; 7 definitions/instances, 24 results; Oliver Nash)

### 387.4 Chains of roots and weights

*Source:* `Mathlib.Algebra.Lie.Weights.Chain` (419 lines; 5 definitions/instances, 35 results; Oliver Nash) · *cites* [carter2005]

- 387.4.1 Main definitions / results

### 387.5 Roots of Lie algebras with non-degenerate Killing forms

*Source:* `Mathlib.Algebra.Lie.Weights.Killing` (792 lines; 9 definitions/instances, 52 results; Oliver Nash) · *cites* [carter2005]

### 387.6 The root system associated with a Lie algebra

*Source:* `Mathlib.Algebra.Lie.Weights.RootSystem` (489 lines; 6 definitions/instances, 37 results; Andrew Yang)

### 387.7 Lie ideals, invariant root submodules, and simple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Weights.IsSimple` (584 lines; 6 definitions/instances, 21 results; Janos Wolosz)

## 388. Basis

### 388.1 Bases of semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basis.Basic` (498 lines; 6 definitions/instances, 21 results; Oliver Nash) · *cites* [serre1965], [Geck2017]

- 388.1.1 Main definitions / results:

### 388.2 Products of bases Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basis.Prod` (313 lines; 11 definitions/instances, 9 results; Oliver Nash) · *cites* [humphreys1972]

### 388.3 The root system base associated to a Lie algebra basis

*Source:* `Mathlib.Algebra.Lie.Basis.Base` (286 lines; 4 definitions/instances, 10 results; Oliver Nash)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.Algebra.AddTorsor.Basic`, `Mathlib.Algebra.AddTorsor.Defs`, `Mathlib.Algebra.Exact`, `Mathlib.Algebra.Group.IsCommutative`, `Mathlib.Algebra.Lie.Basis`, `Mathlib.Algebra.Module.Lattice`, `Mathlib.Algebra.Module.LinearMap.Star`, `Mathlib.Algebra.Order.GroupWithZero.Unbundled.Basic`, `Mathlib.Algebra.Order.GroupWithZero.Unbundled.Defs`, `Mathlib.Algebra.Order.GroupWithZero.Unbundled.OrderIso`, `Mathlib.Algebra.PEmptyInstances`, `Mathlib.Algebra.QuadraticAlgebra.Discr`.

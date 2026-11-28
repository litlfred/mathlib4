# Algebra — narrative outline

> Linearised from the import graph of `Mathlib/Algebra` at revision `c3e54ab` by `lean-library-ingest`. 1407 modules, 42668 declarations (8573 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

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

## 9. Lie Rinehart Algebra

### 9.1 Lie-Rinehart algebras

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Defs` (151 lines; 10 definitions/instances, 8 results; Sven Holtrop, Leonid Ryvkin) · *cites* [rinehart_1963]

### 9.2 Lie-Rinehart subalgebras

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Subalgebra` (278 lines; 20 definitions/instances, 32 results; Leonid Ryvkin)

- 9.2.1 Main definitions/ statements:
- 9.2.2 Remark:

### 9.3 Lie-Rinehart ideals

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.StrictIdeal` (273 lines; 19 definitions/instances, 22 results; Yaël Dillies, Leonid Ryvkin) · *cites* [castiglioni_garcia-martinez_ladra_2018], [albuquerque_barreiro_calderon_sanchez_2021]

- 9.3.1 Main definitions/statements
- 9.3.2 Remark on strictness

### 9.4 Quotients of Lie-Rinehart algebras by strict Lie-Rinehart ideals

*Source:* `Mathlib.Algebra.LieRinehartAlgebra.Quotient` (123 lines; 12 definitions/instances, 8 results; Yaël Dillies, Leonid Ryvkin) · *cites* [huebschmann_1999]

- 9.4.1 Main statements:

## 10. Exact

### 10.1 Exactness of a pair

*Source:* `Mathlib.Algebra.Exact.Basic` (594 lines; 4 definitions/instances, 48 results; Antoine Chambert-Loir)

- 10.1.1 TODO :

### 10.2 Exact

*Source:* `Mathlib.Algebra.Exact` (11 lines; 0 definitions/instances, 0 results; Antoine Chambert-Loir)

> ⚠ no module docstring — this section has no source narrative to start from.

### 10.3 Exactness of sequences

*Source:* `Mathlib.Algebra.Exact.Sequence` (136 lines; 0 definitions/instances, 4 results; Oliver Nash, Jon Bannon)

- 10.3.1 Main definitions / results:

## 11. The five lemma in terms of modules

### 11.1 The five lemma in terms of modules

*Source:* `Mathlib.Algebra.FiveLemma` (263 lines; 0 definitions/instances, 14 results; Christian Merten)

- 11.1.1 Explanation of the variables

## 12. Multiplicative opposite and algebraic operations on it

### 12.1 Multiplicative opposite and algebraic operations on it

*Source:* `Mathlib.Algebra.Opposites` (301 lines; 30 definitions/instances, 49 results; Kenny Lau)

## 13. Free constructions

### 13.1 Free constructions

*Source:* `Mathlib.Algebra.Free` (720 lines; 47 definitions/instances, 55 results; Kenny Lau)

## 14. Prime

### 14.1 Prime elements

*Source:* `Mathlib.Algebra.Prime.Defs` (172 lines; 1 definitions/instances, 24 results; Johannes Hölzl, Jens Wagemaker)

### 14.2 Associated, prime, and irreducible elements.

*Source:* `Mathlib.Algebra.Prime.Lemmas` (212 lines; 0 definitions/instances, 22 results; Johannes Hölzl, Jens Wagemaker)

## 15. Defining a monoid given by generators and relations

### 15.1 Defining a monoid given by generators and relations

*Source:* `Mathlib.Algebra.PresentedMonoid.Basic` (151 lines; 5 definitions/instances, 10 results; Hannah Fechtner)

## 16. Divisibility

### 16.1 Divisibility

*Source:* `Mathlib.Algebra.Divisibility.Basic` (294 lines; 8 definitions/instances, 44 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

### 16.2 Mapping divisibility across multiplication-preserving homomorphisms

*Source:* `Mathlib.Algebra.Divisibility.Hom` (55 lines; 0 definitions/instances, 9 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

### 16.3 Divisibility and units

*Source:* `Mathlib.Algebra.Divisibility.Units` (268 lines; 2 definitions/instances, 48 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

### 16.4 Lemmas about the divisibility relation in product (semi)groups

*Source:* `Mathlib.Algebra.Divisibility.Prod` (50 lines; 2 definitions/instances, 3 results; Johan Commelin)

### 16.5 Divisibility in finite types

*Source:* `Mathlib.Algebra.Divisibility.Finite` (24 lines; 1 definitions/instances, 0 results; Johan Commelin)

## 17. Euclidean Domain

### 17.1 Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Defs` (261 lines; 9 definitions/instances, 16 results; Louis Carlin, Mario Carneiro) · *cites* [MR32592], [MR399081], [MR541021]

### 17.2 Instances for Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Field` (58 lines; 1 definitions/instances, 4 results; Louis Carlin, Mario Carneiro)

### 17.3 Instances for Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Int` (39 lines; 1 definitions/instances, 0 results; Louis Carlin, Mario Carneiro)

### 17.4 Lemmas about Euclidean domains

*Source:* `Mathlib.Algebra.EuclideanDomain.Basic` (444 lines; 4 definitions/instances, 56 results; Louis Carlin, Mario Carneiro)

## 18. Prime powers

### 18.1 Prime powers

*Source:* `Mathlib.Algebra.IsPrimePow` (139 lines; 2 definitions/instances, 19 results; Bhavik Mehta)

## 19. Racks and Quandles

### 19.1 Racks and Quandles

*Source:* `Mathlib.Algebra.Quandle` (721 lines; 36 definitions/instances, 38 results; Kyle Miller) · *cites* [Joyce1982], [FennRourke1992], [crans2017]

- 19.1.1 Universal enveloping group of a rack

## 20. Finite Support

### 20.1 Make `fun_prop` work for finite (multiplicative) support

*Source:* `Mathlib.Algebra.FiniteSupport.Defs` (40 lines; 1 definitions/instances, 1 results; Michael Stoll)

### 20.2 Make `fun_prop` work for finite (multiplicative) support

*Source:* `Mathlib.Algebra.FiniteSupport.Basic` (247 lines; 0 definitions/instances, 31 results; Michael Stoll)

## 21. Notation

### 21.1 Notations for operations involving order and algebraic structure

*Source:* `Mathlib.Algebra.Notation` (54 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

### 21.2 Bracket Notation

*Source:* `Mathlib.Algebra.Notation.Bracket` (45 lines; 1 definitions/instances, 0 results; Patrick Lutz, Oliver Nash)

### 21.3 Typeclasses for algebraic operations

*Source:* `Mathlib.Algebra.Notation.Defs` (178 lines; 6 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 21.4 Notation for algebraic operators on pi types

*Source:* `Mathlib.Algebra.Notation.Pi.Defs` (160 lines; 6 definitions/instances, 23 results; Simon Hudon, Patrick Massot, Eric Wieser)

### 21.5 Very basic algebraic operations on pi types

*Source:* `Mathlib.Algebra.Notation.Pi.Basic` (156 lines; 1 definitions/instances, 21 results; Simon Hudon, Patrick Massot, Eric Wieser)

### 21.6 Arithmetic operators on (pairwise) product types

*Source:* `Mathlib.Algebra.Notation.Prod` (176 lines; 6 definitions/instances, 28 results; Simon Hudon, Patrick Massot, Yury Kudryashov)

### 21.7 Support of a function

*Source:* `Mathlib.Algebra.Notation.Support` (239 lines; 1 definitions/instances, 43 results; Yury Kudryashov)

### 21.8 Indicator function

*Source:* `Mathlib.Algebra.Notation.Indicator` (288 lines; 1 definitions/instances, 43 results; Zhouhang Zhou)

### 21.9 Finiteness of support

*Source:* `Mathlib.Algebra.Notation.FiniteSupport` (30 lines; 0 definitions/instances, 1 results; Oliver Nash)

### 21.10 Lemmas about inequalities with `1`.

*Source:* `Mathlib.Algebra.Notation.Lemmas` (60 lines; 0 definitions/instances, 8 results; Yael Dillies)

## 22. Total Monoid Algebras

### 22.1 Total Monoid Algebras

*Source:* `Mathlib.Algebra.TotalMonoidAlgebra.Defs` (569 lines; 28 definitions/instances, 62 results; Yaël Dillies, Bingyu Xia)

- 22.1.1 The multiplication in a total monoid algebra.

## 23. Free Monoid

### 23.1 Free monoid over a given alphabet

*Source:* `Mathlib.Algebra.FreeMonoid.Basic` (534 lines; 19 definitions/instances, 69 results; Simon Hudon, Yury Kudryashov)

- 23.1.1 Length
- 23.1.2 Induction
- 23.1.3 map
- 23.1.4 reverse

### 23.2 `List.count` as a bundled homomorphism

*Source:* `Mathlib.Algebra.FreeMonoid.Count` (95 lines; 5 definitions/instances, 10 results; Yury Kudryashov)

### 23.3 Relation between the free semigroup and the free monoid

*Source:* `Mathlib.Algebra.FreeMonoid.FreeSemigroup` (99 lines; 2 definitions/instances, 6 results; Bhavik Mehta)

### 23.4 The finite set of symbols in a FreeMonoid element

*Source:* `Mathlib.Algebra.FreeMonoid.Symbols` (45 lines; 1 definitions/instances, 4 results; Hannah Fechtner)

### 23.5 Free monoids have unique products

*Source:* `Mathlib.Algebra.FreeMonoid.UniqueProds` (37 lines; 2 definitions/instances, 0 results; Damiano Testa)

## 24. Additively-graded multiplicative structures

### 24.1 Additively-graded multiplicative structures

*Source:* `Mathlib.Algebra.GradedMonoid` (695 lines; 42 definitions/instances, 43 results; Eric Wieser)

- 24.1.1 Dependent graded products
- 24.1.2 Internally graded monoids
- 24.1.3 Actions
- 24.1.4 Typeclasses
- 24.1.5 Instances for `A 0`
- 24.1.6 Dependent products of graded elements
- 24.1.7 Concrete instances
- 24.1.8 Shorthands for creating instance of the above typeclasses for collections of subobjects

## 25. Additively-graded multiplicative action structures

### 25.1 Additively-graded multiplicative action structures

*Source:* `Mathlib.Algebra.GradedMulAction` (143 lines; 9 definitions/instances, 3 results; Jujian Zhang, Eric Wieser)

- 25.1.1 Internally graded multiplicative actions
- 25.1.2 Typeclasses
- 25.1.3 Shorthands for creating instance of the above typeclasses for collections of subobjects

## 26. Tropical

### 26.1 Tropical algebraic structures

*Source:* `Mathlib.Algebra.Tropical.Basic` (607 lines; 51 definitions/instances, 59 results; Yakov Pechersky)

- 26.1.1 References followed

### 26.2 Order on tropical algebraic structure

*Source:* `Mathlib.Algebra.Tropical.Lattice` (89 lines; 7 definitions/instances, 0 results; Yakov Pechersky)

### 26.3 Tropicalization of finitary operations

*Source:* `Mathlib.Algebra.Tropical.BigOperators` (152 lines; 0 definitions/instances, 16 results; Yakov Pechersky)

## 27. Char Zero

### 27.1 Characteristic zero

*Source:* `Mathlib.Algebra.CharZero.Defs` (127 lines; 4 definitions/instances, 13 results; Mario Carneiro)

### 27.2 Transporting `CharZero` across injective `AddMonoidHom`s

*Source:* `Mathlib.Algebra.CharZero.AddMonoidHom` (25 lines; 0 definitions/instances, 1 results; Paul Lezeau)

### 27.3 A characteristic-zero semiring is infinite

*Source:* `Mathlib.Algebra.CharZero.Infinite` (23 lines; 1 definitions/instances, 0 results; Johan Commelin)

### 27.4 Lemmas about quotients in characteristic zero

*Source:* `Mathlib.Algebra.CharZero.Quotient` (78 lines; 0 definitions/instances, 4 results; Eric Wieser)

## 28. Type synonym for linear map convolutive ring and intrinsic star

### 28.1 Type synonym for linear map convolutive ring and intrinsic star

*Source:* `Mathlib.Algebra.WithConv` (182 lines; 17 definitions/instances, 40 results; Monica Omar)

## 29. Non Assoc

### 29.1 Pre-Lie rings and algebras

*Source:* `Mathlib.Algebra.NonAssoc.PreLie.Basic` (128 lines; 8 definitions/instances, 2 results; Nikolas Tapia) · *cites* [chapoton_livernet_2001], [manchon_2011], [oudom_guin_2008]

### 29.2 Lie admissible rings and algebras

*Source:* `Mathlib.Algebra.NonAssoc.LieAdmissible.Defs` (162 lines; 10 definitions/instances, 0 results; Nikolas Tapia) · *cites* [munthe-kaas_lundervold_2013]

- 29.2.1 Main definitions and results

## 30. Quotients of semirings

### 30.1 Quotients of semirings

*Source:* `Mathlib.Algebra.RingQuot` (560 lines; 36 definitions/instances, 29 results; Kim Morrison)

## 31. Free algebras

### 31.1 Free algebras

*Source:* `Mathlib.Algebra.FreeNonUnitalNonAssocAlgebra` (107 lines; 3 definitions/instances, 6 results; Oliver Nash)

## 32. No Zero SMul Divisors

### 32.1 `NoZeroSMulDivisors`

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Defs` (85 lines; 5 definitions/instances, 2 results; Anne Baanen, Yury Kudryashov, Joseph Myers, Heather Macbeth, Kim Morrison, Yaël Dillies)

- 32.1.1 Usage notes

### 32.2 `NoZeroSMulDivisors`

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Basic` (38 lines; 1 definitions/instances, 0 results; Anne Baanen, Yury Kudryashov, Joseph Myers, Heather Macbeth, Kim Morrison, Yaël Dillies)

### 32.3 Pi instances for NoZeroSMulDivisors

*Source:* `Mathlib.Algebra.NoZeroSMulDivisors.Pi` (42 lines; 2 definitions/instances, 0 results; Anne Baanen, Yaël Dillies)

## 33. Instances on pempty

### 33.1 Instances on pempty

*Source:* `Mathlib.Algebra.PEmptyInstances` (23 lines; 0 definitions/instances, 0 results; Julian Kuelshammer)

## 34. Regular

### 34.1 Regular elements

*Source:* `Mathlib.Algebra.Regular.Defs` (65 lines; 4 definitions/instances, 1 results; Damiano Testa)

### 34.2 Results about `IsRegular` and `MulOpposite`

*Source:* `Mathlib.Algebra.Regular.Opposite` (53 lines; 0 definitions/instances, 6 results; Eric Wieser)

### 34.3 Regular elements

*Source:* `Mathlib.Algebra.Regular.Basic` (251 lines; 0 definitions/instances, 31 results; Damiano Testa)

### 34.4 Product of regular elements

*Source:* `Mathlib.Algebra.Regular.Pow` (46 lines; 0 definitions/instances, 3 results; Damiano Testa)

### 34.5 Action of regular elements on a module

*Source:* `Mathlib.Algebra.Regular.SMul` (285 lines; 1 definitions/instances, 28 results; Damiano Testa)

### 34.6 Results about `IsRegular` and pi types

*Source:* `Mathlib.Algebra.Regular.Pi` (47 lines; 0 definitions/instances, 4 results; Eric Wieser)

### 34.7 Results about `IsRegular` and `Prod`

*Source:* `Mathlib.Algebra.Regular.Prod` (57 lines; 0 definitions/instances, 7 results; Eric Wieser)

### 34.8 Results about `IsRegular` and `ULift`

*Source:* `Mathlib.Algebra.Regular.ULift` (61 lines; 0 definitions/instances, 7 results; Eric Wieser)

## 35. Torsor

### 35.1 Torsors of group actions

*Source:* `Mathlib.Algebra.Torsor.Defs` (292 lines; 7 definitions/instances, 31 results; Joseph Myers, Yury Kudryashov)

### 35.2 Torsors of group actions

*Source:* `Mathlib.Algebra.Torsor.Basic` (295 lines; 6 definitions/instances, 33 results; Joseph Myers, Yury Kudryashov)

## 36. Add Torsor

### 36.1 Defs

*Source:* `Mathlib.Algebra.AddTorsor.Defs` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 36.2 Basic

*Source:* `Mathlib.Algebra.AddTorsor.Basic` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

## 37. Add Const Map

### 37.1 Maps (semi)conjugating a shift to a shift

*Source:* `Mathlib.Algebra.AddConstMap.Basic` (517 lines; 23 definitions/instances, 56 results; Yury Kudryashov)

- 37.1.1 Properties of `AddConstMapClass` maps
- 37.1.2 Coercion to function
- 37.1.3 Constructions about `G →+c[a, b] H`
- 37.1.4 Additive action on `G →+c[a, b] H`
- 37.1.5 Monoid structure on endomorphisms `G →+c[a, a] G`
- 37.1.6 Multiplicative action on `(b : H) × (G →+c[a, b] H)`

### 37.2 Equivalences conjugating `(· + a)` to `(· + b)`

*Source:* `Mathlib.Algebra.AddConstMap.Equiv` (174 lines; 17 definitions/instances, 17 results; Yury Kudryashov)

## 38. Group With Zero

### 38.1 Typeclasses for groups with an adjoined zero element

*Source:* `Mathlib.Algebra.GroupWithZero.Defs` (332 lines; 15 definitions/instances, 39 results; Johan Commelin)

### 38.2 The natural numbers form a cancellative `CommMonoidWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Nat` (55 lines; 7 definitions/instances, 0 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 38.3 Results about `IsRegular` and `0`

*Source:* `Mathlib.Algebra.GroupWithZero.Regular` (113 lines; 0 definitions/instances, 18 results; Damiano Testa)

### 38.4 `NeZero 1` in a nontrivial `MulZeroOneClass`.

*Source:* `Mathlib.Algebra.GroupWithZero.NeZero` (62 lines; 1 definitions/instances, 3 results; Johan Commelin)

### 38.5 Lifting groups with zero along injective/surjective maps

*Source:* `Mathlib.Algebra.GroupWithZero.InjSurj` (213 lines; 14 definitions/instances, 4 results; Johan Commelin)

### 38.6 Groups with an adjoined zero element

*Source:* `Mathlib.Algebra.GroupWithZero.Basic` (547 lines; 11 definitions/instances, 80 results; Johan Commelin)

### 38.7 Pi instances for groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pi` (81 lines; 6 definitions/instances, 5 results; Eric Wieser)

### 38.8 Monoid with zero and group with zero homomorphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Hom` (270 lines; 15 definitions/instances, 31 results; Eric Wieser)

### 38.9 `ULift` instances for groups and monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.ULift` (50 lines; 5 definitions/instances, 0 results; Kim Morrison)

### 38.10 Isomorphisms of monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Equiv` (70 lines; 4 definitions/instances, 6 results; Yaël Dillies)

### 38.11 Submagmas with zero inherit cancellations

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.CancelMulZero` (37 lines; 3 definitions/instances, 0 results; Dexin Zhang)

### 38.12 Indicator functions and support of a function in groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Indicator` (181 lines; 0 definitions/instances, 31 results; Zhouhang Zhou, Yury Kudryashov)

### 38.13 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.GroupWithZero.TransferInstance` (63 lines; 5 definitions/instances, 0 results; Johannes Hölzl)

### 38.14 Conjugation action of a group with zero on itself

*Source:* `Mathlib.Algebra.GroupWithZero.Action.ConjAct` (46 lines; 4 definitions/instances, 2 results; Eric Wieser)

### 38.15 Idempotent elements of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Idempotent` (48 lines; 1 definitions/instances, 3 results; Christopher Hoskin)

### 38.16 Opposites of groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Opposite` (112 lines; 15 definitions/instances, 3 results; Kenny Lau)

### 38.17 Lemmas about units in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Basic` (540 lines; 6 definitions/instances, 110 results; Johan Commelin)

### 38.18 Lemmas about semiconjugate elements in a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Semiconj` (89 lines; 0 definitions/instances, 14 results; Johan Commelin)

### 38.19 Lemmas about commuting elements in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Commute` (112 lines; 0 definitions/instances, 16 results; Johan Commelin)

### 38.20 Theorems about invertible elements in a `GroupWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Invertible` (97 lines; 4 definitions/instances, 9 results; Anne Baanen)

### 38.21 Further lemmas about units in a `MonoidWithZero` or a `GroupWithZero`.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Lemmas` (186 lines; 3 definitions/instances, 16 results; Johan Commelin)

### 38.22 Multiplication by a nonzero element in a `GroupWithZero` is a permutation.

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Equiv` (77 lines; 5 definitions/instances, 2 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 38.23 Center of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Center` (64 lines; 0 definitions/instances, 6 results; Eric Wieser, Jireh Loreaux)

### 38.24 Divisibility in groups with zero.

*Source:* `Mathlib.Algebra.GroupWithZero.Divisibility` (209 lines; 3 definitions/instances, 23 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Amelia Livingston, Yury Kudryashov,)

### 38.25 Pointwise operations of sets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Set.Basic` (67 lines; 0 definitions/instances, 9 results; Johan Commelin, Floris van Doorn)

### 38.26 Associated elements.

*Source:* `Mathlib.Algebra.GroupWithZero.Associated` (774 lines; 24 definitions/instances, 120 results; Johannes Hölzl, Jens Wagemaker)

### 38.27 Submonoid of primal elements

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Primal` (28 lines; 1 definitions/instances, 0 results; Junyan Xu)

### 38.28 Adjoining a zero to a group

*Source:* `Mathlib.Algebra.GroupWithZero.WithZero` (548 lines; 37 definitions/instances, 59 results; Mario Carneiro, Johan Commelin)

- 38.28.1 Exponential and logarithm

### 38.29 Products of monoids with zero, groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Prod` (81 lines; 7 definitions/instances, 1 results; Eric Wieser, Yaël Dillies)

- 38.29.1 Multiplication and division as homomorphisms

### 38.30 Homomorphisms for products of groups with zero

*Source:* `Mathlib.Algebra.GroupWithZero.ProdHom` (172 lines; 4 definitions/instances, 20 results; Yakov Pechersky)

### 38.31 Conjugacy in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Conj` (38 lines; 0 definitions/instances, 2 results; Aaron Anderson)

### 38.32 The center of a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Center` (36 lines; 1 definitions/instances, 0 results; Kexing Ying)

### 38.33 Pointwise operations of finsets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Finset` (82 lines; 0 definitions/instances, 12 results; Yaël Dillies, Bhavik Mehta)

### 38.34 Torsion-free monoids with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Torsion` (55 lines; 1 definitions/instances, 1 results; Kenny Lau, Xavier Roblot)

### 38.35 Fintype instances relating to units

*Source:* `Mathlib.Algebra.GroupWithZero.Units.Fintype` (61 lines; 3 definitions/instances, 6 results; Mario Carneiro)

### 38.36 Definitions of group actions

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Defs` (454 lines; 37 definitions/instances, 21 results; Chris Hughes, Yury Kudryashov)

### 38.37 Zero-related `•` instances on group-like morphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Hom` (109 lines; 12 definitions/instances, 6 results; Eric Wieser)

### 38.38 Results about `IsSMulRegular` for `MonoidWithZero`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Regular` (67 lines; 0 definitions/instances, 7 results; Damiano Testa)

### 38.39 Scalar actions on and by `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Opposite` (84 lines; 6 definitions/instances, 0 results; Eric Wieser)

- 38.39.1 Actions _on_ the opposite type
- 38.39.2 Actions _by_ the opposite type (right actions)

### 38.40 Multiplicative actions with zero on and by `Mˣ`

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Units` (129 lines; 6 definitions/instances, 10 results; Eric Wieser)

- 38.40.1 See also
- 38.40.2 Action of the units of `M` on a type `α`

### 38.41 Group actions and (endo)morphisms

*Source:* `Mathlib.Algebra.GroupWithZero.Action.End` (86 lines; 6 definitions/instances, 1 results; Chris Hughes, Yury Kudryashov)

### 38.42 Prod instances for multiplicative actions with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Prod` (107 lines; 8 definitions/instances, 2 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 38.42.1 See also
- 38.42.2 Scalar multiplication as a homomorphism

### 38.43 Instances for the range submonoid of a monoid with zero hom

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Instances` (65 lines; 5 definitions/instances, 2 results; Yakov Pechersky)

### 38.44 Transfer algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Algebra.GroupWithZero.Action.TransferInstance` (71 lines; 5 definitions/instances, 0 results; Yaël Dillies)

### 38.45 Transfer group with zero structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.GroupWithZero.Shrink` (37 lines; 4 definitions/instances, 0 results; Kim Morrison)

### 38.46 Definitions of group actions

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Basic` (122 lines; 3 definitions/instances, 6 results; Chris Hughes, Yury Kudryashov)

### 38.47 Pointwise operations of sets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pointwise.Set` (190 lines; 5 definitions/instances, 26 results; Yaël Dillies)

### 38.48 Submonoids in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Submonoid.Pointwise` (155 lines; 1 definitions/instances, 25 results; Eric Wieser)

### 38.49 The range of a MonoidWithZeroHom

*Source:* `Mathlib.Algebra.GroupWithZero.Range` (348 lines; 9 definitions/instances, 32 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 38.50 Subgroups in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Subgroup` (152 lines; 2 definitions/instances, 23 results; Eric Wieser)

### 38.51 Cardinality of sets under pointwise group with zero operations

*Source:* `Mathlib.Algebra.GroupWithZero.Pointwise.Set.Card` (37 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 38.52 Non-zero divisors and smul-divisors

*Source:* `Mathlib.Algebra.GroupWithZero.NonZeroDivisors` (464 lines; 11 definitions/instances, 67 results; Kenny Lau, Devon Tuma, Oliver Nash)

### 38.53 Pi instances for multiplicative actions with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pi` (124 lines; 12 definitions/instances, 3 results; Simon Hudon, Patrick Massot)

- 38.53.1 See also

### 38.54 `SMul` instances for `FunLike` types

*Source:* `Mathlib.Algebra.GroupWithZero.Action.FunLike` (40 lines; 2 definitions/instances, 0 results; Moritz Doll)

### 38.55 Group with zero instances for `FunLike` types

*Source:* `Mathlib.Algebra.GroupWithZero.FunLike` (106 lines; 8 definitions/instances, 0 results; Moritz Doll)

### 38.56 Pointwise operations of finsets in a group with zero

*Source:* `Mathlib.Algebra.GroupWithZero.Action.Pointwise.Finset` (199 lines; 5 definitions/instances, 27 results; Yaël Dillies, Bhavik Mehta)

## 39. Stabilizer of a set under a pointwise action

### 39.1 Stabilizer of a set under a pointwise action

*Source:* `Mathlib.Algebra.Pointwise.Stabilizer` (261 lines; 0 definitions/instances, 32 results; Yaël Dillies)

- 39.1.1 Stabilizer of a set
- 39.1.2 Stabilizer of a subgroup
- 39.1.3 Stabilizer of a finset
- 39.1.4 Stabilizer of a finite set
- 39.1.5 Stabilizer in a commutative group

## 40. Free Abelian Group

### 40.1 Isomorphism between `FreeAddCommGroup X` and `X →₀ ℤ`

*Source:* `Mathlib.Algebra.FreeAbelianGroup.Finsupp` (227 lines; 5 definitions/instances, 22 results; Johan Commelin)

### 40.2 Free abelian groups have unique sums

*Source:* `Mathlib.Algebra.FreeAbelianGroup.UniqueSums` (24 lines; 1 definitions/instances, 0 results; Yaël Dillies, Paul Lezeau)

## 41. Dual numbers

### 41.1 Dual numbers

*Source:* `Mathlib.Algebra.DualNumber` (233 lines; 4 definitions/instances, 22 results; Eric Wieser)

## 42. Skew Monoid Algebra

### 42.1 Skew Monoid Algebras

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Basic` (1279 lines; 56 definitions/instances, 122 results; María Inés de Frutos Fernández, Xavier Généreux)

### 42.2 Modifying skew monoid algebra at exactly one point

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Single` (132 lines; 2 definitions/instances, 14 results; María Inés de Frutos Fernández, Xavier Généreux)

### 42.3 Lemmas about the support of an element of a skew monoid algebra

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Support` (144 lines; 0 definitions/instances, 14 results; Xavier Généreux, María Inés de Frutos Fernández)

### 42.4 Lemmas about different kinds of "lifts" to `SkewMonoidAlgebra`.

*Source:* `Mathlib.Algebra.SkewMonoidAlgebra.Lift` (236 lines; 8 definitions/instances, 18 results; María Inés de Frutos Fernández, Xavier Généreux)

## 43. Univariate skew polynomials

### 43.1 Univariate skew polynomials

*Source:* `Mathlib.Algebra.SkewPolynomial.Basic` (737 lines; 13 definitions/instances, 128 results; Xavier Généreux, María Inés de Frutos-Fernández) · *cites* [Papikian2023]

## 44. Continued Fractions

### 44.1 Basic Definitions/Theorems for Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Basic` (343 lines; 35 definitions/instances, 2 results; Kevin Kappelmann)

- 44.1.1 Summary
- 44.1.2 Computation of Convergents

### 44.2 Computable Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Basic` (192 lines; 10 definitions/instances, 2 results; Kevin Kappelmann)

- 44.2.1 Summary

### 44.3 Basic Translation Lemmas Between Functions Defined for Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Translations` (160 lines; 0 definitions/instances, 31 results; Kevin Kappelmann)

- 44.3.1 Summary
- 44.3.2 Translations Between General Access Functions
- 44.3.3 Translations Between Computational Functions

### 44.4 Recurrence Lemmas for the Continuants (`conts`) Function of Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.ContinuantsRecurrence` (72 lines; 0 definitions/instances, 5 results; Kevin Kappelmann)

- 44.4.1 Summary

### 44.5 Stabilisation of gcf Computations Under Termination

*Source:* `Mathlib.Algebra.ContinuedFractions.TerminatedStable` (93 lines; 0 definitions/instances, 10 results; Kevin Kappelmann)

- 44.5.1 Summary

### 44.6 Basic Translation Lemmas Between Structures Defined for Computing Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Translations` (333 lines; 0 definitions/instances, 24 results; Kevin Kappelmann)

- 44.6.1 Summary
- 44.6.2 Recurrences and Inversion Lemmas for `IntFractPair.stream`
- 44.6.3 Translation of the Head Term
- 44.6.4 Translation of the Sequences

### 44.7 Equivalence of Recursive and Direct Computations of Convergents of Generalized Continued Fractions

*Source:* `Mathlib.Algebra.ContinuedFractions.ConvergentsEquiv` (388 lines; 2 definitions/instances, 12 results; Kevin Kappelmann)

- 44.7.1 Summary

### 44.8 Determinant Formula for Generalized Continued Fraction

*Source:* `Mathlib.Algebra.ContinuedFractions.Determinant` (92 lines; 0 definitions/instances, 3 results; Kevin Kappelmann)

### 44.9 Euler continued fraction

*Source:* `Mathlib.Algebra.ContinuedFractions.Euler` (357 lines; 3 definitions/instances, 28 results; Emlis)

### 44.10 Correctness of Terminating Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.CorrectnessTerminating` (243 lines; 1 definitions/instances, 6 results; Kevin Kappelmann)

- 44.10.1 Summary

### 44.11 Approximations for Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.Approximations` (490 lines; 2 definitions/instances, 21 results; Kevin Kappelmann)

- 44.11.1 Summary
- 44.11.2 Approximation of Error Term

### 44.12 Termination of Continued Fraction Computations (`GenContFract.of`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.TerminatesIffRat` (321 lines; 0 definitions/instances, 20 results; Kevin Kappelmann)

- 44.12.1 Terminating Continued Fractions Are Rational
- 44.12.2 Technical Translation Lemmas
- 44.12.3 Continued Fractions of Rationals Terminate

### 44.13 Corollaries From Approximation Lemmas (`Algebra.ContinuedFractions.Computation.Approximations`)

*Source:* `Mathlib.Algebra.ContinuedFractions.Computation.ApproximationCorollaries` (124 lines; 0 definitions/instances, 4 results; Kevin Kappelmann)

- 44.13.1 Summary
- 44.13.2 Convergence

## 45. Big Operators

### 45.1 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Defs` (113 lines; 2 definitions/instances, 6 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 45.2 Sums and products over multisets

*Source:* `Mathlib.Algebra.BigOperators.Group.Multiset.Defs` (127 lines; 1 definitions/instances, 15 results; Mario Carneiro)

### 45.3 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Basic` (528 lines; 0 definitions/instances, 65 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 45.4 Sums and products from lists

*Source:* `Mathlib.Algebra.BigOperators.Group.List.Lemmas` (231 lines; 0 definitions/instances, 21 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 45.5 Big operators on a list in rings

*Source:* `Mathlib.Algebra.BigOperators.Ring.List` (107 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Floris van Doorn, Sébastien Gouëzel, Alex J. Best)

### 45.6 Sums and products over multisets

*Source:* `Mathlib.Algebra.BigOperators.Group.Multiset.Basic` (242 lines; 2 definitions/instances, 36 results; Mario Carneiro)

### 45.7 Lemmas about `Multiset.sum` and `Multiset.prod` requiring extra algebra imports

*Source:* `Mathlib.Algebra.BigOperators.Ring.Multiset` (103 lines; 0 definitions/instances, 11 results; Chris Hughes, Bhavik Mehta, Eric Wieser)

### 45.8 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Defs` (911 lines; 3 definitions/instances, 77 results; Johannes Hölzl)

- 45.8.1 `Additive`, `Multiplicative`

### 45.9 Products over `univ.pi`

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Pi` (43 lines; 0 definitions/instances, 1 results; Johannes Hölzl)

### 45.10 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Basic` (1178 lines; 0 definitions/instances, 155 results; Johannes Hölzl)

### 45.11 Interaction of big operators with piecewise functions

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Piecewise` (332 lines; 0 definitions/instances, 42 results; Johannes Hölzl)

### 45.12 Big operators on a finset in groups with zero

*Source:* `Mathlib.Algebra.BigOperators.GroupWithZero.Finset` (88 lines; 0 definitions/instances, 11 results; Johannes Hölzl)

### 45.13 Lemmas about products and sums over finite sets in `Option α`

*Source:* `Mathlib.Algebra.BigOperators.Option` (48 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 45.14 Sums in `WithTop`

*Source:* `Mathlib.Algebra.BigOperators.WithTop` (126 lines; 0 definitions/instances, 16 results; Zhouhang Zhou, Yaël Dillies)

### 45.15 Interaction of big operators with indicator functions

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Indicator` (92 lines; 0 definitions/instances, 7 results; Johannes Hölzl)

### 45.16 Product and sums indexed by finite sets in sigma types.

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Sigma` (138 lines; 0 definitions/instances, 14 results; Johannes Hölzl)

### 45.17 Sums and products over preimages of finite sets.

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Preimage` (49 lines; 0 definitions/instances, 3 results; Johannes Hölzl)

### 45.18 Big operators for `NatAntidiagonal`

*Source:* `Mathlib.Algebra.BigOperators.NatAntidiagonal` (68 lines; 0 definitions/instances, 6 results; Aaron Anderson)

### 45.19 Results about big operators with values in a (semi)ring

*Source:* `Mathlib.Algebra.BigOperators.Ring.Finset` (394 lines; 0 definitions/instances, 48 results; Johannes Hölzl)

### 45.20 Results about big operators over intervals

*Source:* `Mathlib.Algebra.BigOperators.Intervals` (275 lines; 0 definitions/instances, 31 results; Johannes Hölzl)

### 45.21 Results about big operators with values in a field

*Source:* `Mathlib.Algebra.BigOperators.Field` (61 lines; 0 definitions/instances, 7 results; Bhavik Mehta, Daniel Weber)

### 45.22 Miscellaneous lemmas on big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Lemmas` (65 lines; 0 definitions/instances, 4 results; Johannes Hölzl)

### 45.23 Big operators

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Powerset` (69 lines; 0 definitions/instances, 4 results; Johannes Hölzl)

### 45.24 Big operators on a finset in the natural numbers

*Source:* `Mathlib.Algebra.BigOperators.Ring.Nat` (61 lines; 0 definitions/instances, 3 results; Pim Otte)

### 45.25 Results about mapping big operators across ring equivalences

*Source:* `Mathlib.Algebra.BigOperators.RingEquiv` (55 lines; 0 definitions/instances, 7 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 45.26 Sum of gaps

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Gaps` (75 lines; 0 definitions/instances, 3 results; Yizheng Zhu)

### 45.27 Summation by parts

*Source:* `Mathlib.Algebra.BigOperators.Module` (87 lines; 0 definitions/instances, 4 results; Dylan MacKenzie)

### 45.28 Sums/products over integer intervals

*Source:* `Mathlib.Algebra.BigOperators.Group.Finset.Interval` (61 lines; 0 definitions/instances, 4 results; Chris Birkbeck)

### 45.29 Big operators for Pi Types

*Source:* `Mathlib.Algebra.BigOperators.Pi` (242 lines; 1 definitions/instances, 23 results; Simon Hudon, Patrick Massot)

### 45.30 Big operators for finsupps

*Source:* `Mathlib.Algebra.BigOperators.Finsupp.Basic` (663 lines; 2 definitions/instances, 90 results; Kenny Lau)

- 45.30.1 Declarations about `Finsupp.sum` and `Finsupp.prod`

### 45.31 Products of associated, prime, and irreducible elements.

*Source:* `Mathlib.Algebra.BigOperators.Associated` (235 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Jens Wagemaker, Anne Baanen)

### 45.32 Finite products and sums over types and sets

*Source:* `Mathlib.Algebra.BigOperators.Finprod` (1413 lines; 1 definitions/instances, 154 results; Kexing Ying, Kevin Buzzard, Yury Kudryashov)

- 45.32.1 Definition and relation to `Finset.sum` and `Finset.prod`
- 45.32.2 Distributivity w.r.t. addition, subtraction, and (scalar) multiplication
- 45.32.3 `∏ᶠ x ∈ s, f x` and set operations
- 45.32.4 Some API for `fun a ↦ f a ^ count a s` on multisets

### 45.33 Lemmas about group actions on big operators

*Source:* `Mathlib.Algebra.BigOperators.GroupWithZero.Action` (144 lines; 0 definitions/instances, 14 results; Yury Kudryashov)

### 45.34 Average over a finset

*Source:* `Mathlib.Algebra.BigOperators.Expect` (453 lines; 1 definitions/instances, 60 results; Yaël Dillies, Bhavik Mehta)

### 45.35 Balancing a function

*Source:* `Mathlib.Algebra.BigOperators.Balance` (64 lines; 1 definitions/instances, 9 results; Yaël Dillies, Bhavik Mehta)

### 45.36 Big operators and `Fin`

*Source:* `Mathlib.Algebra.BigOperators.Fin` (796 lines; 4 definitions/instances, 86 results; Yury Kudryashov, Anne Baanen)

- 45.36.1 Products over intervals: `Fin.cast`
- 45.36.2 Products over intervals: `Fin.castLE`
- 45.36.3 Products over intervals: `Fin.castAdd`
- 45.36.4 Products over intervals: `Fin.castSucc`
- 45.36.5 Products over intervals: `Fin.succ`

### 45.37 `Finsupp.sum` and `Finsupp.prod` over `Fin`

*Source:* `Mathlib.Algebra.BigOperators.Finsupp.Fin` (66 lines; 1 definitions/instances, 5 results; Bolton Bailey)

### 45.38 Lemmas on `Finset.sum` and `Finset.prod` involving `Finset.sym2` or `Finset.sym`.

*Source:* `Mathlib.Algebra.BigOperators.Sym` (38 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 45.39 Congruence modulo natural and integer numbers for big operators

*Source:* `Mathlib.Algebra.BigOperators.ModEq` (215 lines; 0 definitions/instances, 40 results; Yury Kudryashov)

## 46. Ring

### 46.1 Bundled subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Defs` (439 lines; 32 definitions/instances, 49 results; Yury Kudryashov)

### 46.2 Subrings

*Source:* `Mathlib.Algebra.Ring.Subring.Defs` (424 lines; 27 definitions/instances, 49 results; Ashvni Narayanan)

- 46.2.1 Partial order

### 46.3 Subrings invariant under an action

*Source:* `Mathlib.Algebra.Ring.Action.Invariant` (66 lines; 3 definitions/instances, 2 results; Eric Wieser)

### 46.4 Identities

*Source:* `Mathlib.Algebra.Ring.Identities` (76 lines; 0 definitions/instances, 6 results; Bryan Gin-ge Chen, Kevin Lacker)

### 46.5 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Defs` (589 lines; 47 definitions/instances, 34 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

- 46.5.1 `Distrib` class
- 46.5.2 Classes of semirings and rings
- 46.5.3 Semirings
- 46.5.4 Rings

### 46.6 `PUnit` is a commutative ring

*Source:* `Mathlib.Algebra.Ring.PUnit` (41 lines; 2 definitions/instances, 0 results; Kenny Lau)

### 46.7 Extensionality lemmas for rings and similar structures

*Source:* `Mathlib.Algebra.Ring.Ext` (460 lines; 0 definitions/instances, 39 results; Raghuram Sundararajan)

- 46.7.1 Distrib
- 46.7.2 NonUnitalNonAssocSemiring
- 46.7.3 NonUnitalSemiring
- 46.7.4 NonAssocSemiring and its ancestors
- 46.7.5 NonUnitalNonAssocRing
- 46.7.6 NonUnitalRing
- 46.7.7 NonAssocRing and its ancestors
- 46.7.8 Semiring
- 46.7.9 Ring
- 46.7.10 NonUnitalNonAssocCommSemiring
- 46.7.11 NonUnitalCommSemiring
- 46.7.12 NonUnitalNonAssocCommRing
- 46.7.13 NonUnitalCommRing
- 46.7.14 CommSemiring
- 46.7.15 CommRing

### 46.8 The natural numbers form a semiring

*Source:* `Mathlib.Algebra.Ring.Nat` (66 lines; 10 definitions/instances, 0 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 46.9 Lemmas about regular elements in rings.

*Source:* `Mathlib.Algebra.Ring.Regular` (83 lines; 0 definitions/instances, 7 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.10 Instances for `grind`.

*Source:* `Mathlib.Algebra.Ring.GrindInstances` (115 lines; 4 definitions/instances, 1 results; Kim Morrison)

### 46.11 Pulling back rings along injective maps, and pushing them forward along surjective maps

*Source:* `Mathlib.Algebra.Ring.Hom.InjSurj` (31 lines; 0 definitions/instances, 1 results; Amelia Livingston, Jireh Loreaux)

### 46.12 The integers are a ring

*Source:* `Mathlib.Algebra.Ring.Int.Defs` (94 lines; 9 definitions/instances, 3 results; Jeremy Avigad)

- 46.12.1 Extra instances to short-circuit type class resolution

### 46.13 Pulling back rings along injective maps, and pushing them forward along surjective maps

*Source:* `Mathlib.Algebra.Ring.InjSurj` (524 lines; 45 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.14 `ℤ` is not a field

*Source:* `Mathlib.Algebra.Ring.Int.Field` (18 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 46.15 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Semiconj` (92 lines; 0 definitions/instances, 10 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.16 Idempotent elements of a ring

*Source:* `Mathlib.Algebra.Ring.Idempotent` (151 lines; 1 definitions/instances, 19 results; Christopher Hoskin)

### 46.17 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Basic` (308 lines; 11 definitions/instances, 37 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.18 Homomorphisms of semirings and rings

*Source:* `Mathlib.Algebra.Ring.Hom.Defs` (682 lines; 30 definitions/instances, 78 results; Amelia Livingston, Jireh Loreaux)

### 46.19 Theorems about additively and multiplicatively invertible elements in rings

*Source:* `Mathlib.Algebra.Ring.Invertible` (142 lines; 3 definitions/instances, 17 results; Anne Baanen)

### 46.20 Units in semirings and rings

*Source:* `Mathlib.Algebra.Ring.Units` (142 lines; 2 definitions/instances, 20 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.21 Semirings and rings

*Source:* `Mathlib.Algebra.Ring.Commute` (266 lines; 1 definitions/instances, 43 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.22 Torsion-free rings

*Source:* `Mathlib.Algebra.Ring.Torsion` (47 lines; 0 definitions/instances, 3 results; Kim Morrison)

### 46.23 Basic lemmas for `ℤˣ`.

*Source:* `Mathlib.Algebra.Ring.Int.Units` (39 lines; 0 definitions/instances, 2 results; Jeremy Avigad)

### 46.24 Centralizers of rings

*Source:* `Mathlib.Algebra.Ring.Centralizer` (37 lines; 0 definitions/instances, 2 results; Thomas Browning, Jireh Loreaux)

### 46.25 Lemmas about divisibility in rings

*Source:* `Mathlib.Algebra.Ring.Divisibility.Basic` (184 lines; 1 definitions/instances, 19 results; Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Yury Kudryashov, Neil Strickland)

### 46.26 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Pointwise.Set` (57 lines; 1 definitions/instances, 2 results; Johan Commelin, Floris van Doorn)

### 46.27 (Semi)ring equivs

*Source:* `Mathlib.Algebra.Ring.Equiv` (1026 lines; 39 definitions/instances, 118 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 46.28 Propositional typeclasses on several ring homs

*Source:* `Mathlib.Algebra.Ring.CompTypeclasses` (186 lines; 14 definitions/instances, 8 results; Frédéric Dupuis, Heather Macbeth)

### 46.29 `ULift` instances for ring

*Source:* `Mathlib.Algebra.Ring.ULift` (140 lines; 22 definitions/instances, 9 results; Kim Morrison)

### 46.30 Lemmas about additive closures of `Subsemigroup`.

*Source:* `Mathlib.Algebra.Ring.Submonoid.Basic` (50 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 46.31 Pi instances for ring

*Source:* `Mathlib.Algebra.Ring.Pi` (199 lines; 26 definitions/instances, 2 results; Simon Hudon, Patrick Massot)

### 46.32 Ring structures on the multiplicative opposite

*Source:* `Mathlib.Algebra.Ring.Opposite` (286 lines; 44 definitions/instances, 6 results; Kenny Lau)

### 46.33 The rational numbers are a commutative ring

*Source:* `Mathlib.Algebra.Ring.Rat` (97 lines; 6 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro)

- 46.33.1 Instances
- 46.33.2 Extra instances to short-circuit type class resolution
- 46.33.3 Miscellaneous lemmas

### 46.34 `Order`ed instances for `SubsemiringClass` and `Subsemiring`.

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Order` (72 lines; 5 definitions/instances, 2 results; Damiano Testa)

### 46.35 Adjoining a zero to a semiring

*Source:* `Mathlib.Algebra.Ring.WithZero` (44 lines; 4 definitions/instances, 0 results; Mario Carneiro, Johan Commelin)

### 46.36 Associated elements in rings

*Source:* `Mathlib.Algebra.Ring.Associated` (38 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Jens Wagemaker)

### 46.37 Even and odd elements in rings

*Source:* `Mathlib.Algebra.Ring.Parity` (462 lines; 2 definitions/instances, 108 results; Damiano Testa)

- 46.37.1 See also

### 46.38 Basic parity lemmas for the ring `ℤ`

*Source:* `Mathlib.Algebra.Ring.Int.Parity` (174 lines; 1 definitions/instances, 45 results; Jeremy Avigad)

### 46.39 Ring automorphisms

*Source:* `Mathlib.Algebra.Ring.Aut` (98 lines; 6 definitions/instances, 6 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 46.40 Rings and `Fin`

*Source:* `Mathlib.Algebra.Ring.Fin` (35 lines; 1 definitions/instances, 0 results; Anne Baanen)

### 46.41 Centers of rings

*Source:* `Mathlib.Algebra.Ring.Center` (78 lines; 0 definitions/instances, 5 results; Eric Wieser, Jireh Loreaux)

### 46.42 Characteristic zero rings

*Source:* `Mathlib.Algebra.Ring.CharZero` (126 lines; 3 definitions/instances, 13 results; Mario Carneiro)

### 46.43 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Ring.TransferInstance` (175 lines; 15 definitions/instances, 3 results; Johannes Hölzl)

### 46.44 Semiring, ring etc. structures on `R × S`

*Source:* `Mathlib.Algebra.Ring.Prod` (353 lines; 28 definitions/instances, 28 results; Johannes Hölzl, Chris Hughes, Mario Carneiro, Yury Kudryashov)

### 46.45 Associator in a ring

*Source:* `Mathlib.Algebra.Ring.Associator` (137 lines; 4 definitions/instances, 12 results; Bernhard Reinke)

### 46.46 Subrings of ordered rings

*Source:* `Mathlib.Algebra.Ring.Subring.Order` (50 lines; 3 definitions/instances, 1 results; Damiano Testa)

- 46.46.1 Main definitions and results

### 46.47 Boolean rings

*Source:* `Mathlib.Algebra.Ring.BooleanRing` (580 lines; 33 definitions/instances, 67 results; Bryan Gin-ge Chen, Yaël Dillies)

- 46.47.1 Turning a Boolean ring into a Boolean algebra
- 46.47.2 Turning a Boolean algebra into a Boolean ring
- 46.47.3 Equivalence between Boolean rings and Boolean algebras

### 46.48 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Pointwise.Finset` (64 lines; 1 definitions/instances, 2 results; Yaël Dillies)

### 46.49 Lemmas about divisibility in rings

*Source:* `Mathlib.Algebra.Ring.Divisibility.Lemmas` (145 lines; 0 definitions/instances, 16 results; Oliver Nash)

### 46.50 Partial sums of geometric series in a ring

*Source:* `Mathlib.Algebra.Ring.GeomSum` (369 lines; 0 definitions/instances, 54 results; Neil Strickland)

### 46.51 Actions by nonnegative rational numbers

*Source:* `Mathlib.Algebra.Ring.Action.Rat` (46 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

- 46.51.1 Scalar multiplication

### 46.52 The subgroup of fixed points of an action

*Source:* `Mathlib.Algebra.Ring.Action.Submonoid` (55 lines; 2 definitions/instances, 3 results; David Ang)

### 46.53 Group action on rings

*Source:* `Mathlib.Algebra.Ring.Action.Basic` (107 lines; 5 definitions/instances, 2 results; Kenny Lau)

- 46.53.1 Note

### 46.54 Group action on fields

*Source:* `Mathlib.Algebra.Ring.Action.Field` (29 lines; 0 definitions/instances, 1 results; Kenny Lau)

### 46.55 Instances of `MulSemiringAction` for subobjects

*Source:* `Mathlib.Algebra.Ring.Action.Subobjects` (45 lines; 3 definitions/instances, 0 results; Eric Wieser)

### 46.56 Transfer ring structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Ring.Shrink` (66 lines; 16 definitions/instances, 0 results; Kim Morrison)

### 46.57 If a group acts multiplicatively on a semiring, each group element acts by a ring automorphism.

*Source:* `Mathlib.Algebra.Ring.Action.Group` (52 lines; 2 definitions/instances, 0 results; Kenny Lau)

### 46.58 Ring automorphisms

*Source:* `Mathlib.Algebra.Ring.Action.End` (70 lines; 3 definitions/instances, 1 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 46.59 Multiplication on the left/right as additive automorphisms

*Source:* `Mathlib.Algebra.Ring.AddAut` (51 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

### 46.60 Pointwise operations of sets in a ring

*Source:* `Mathlib.Algebra.Ring.Action.Pointwise.Set` (86 lines; 0 definitions/instances, 7 results; Yaël Dillies)

### 46.61 Conjugation action of a ring on itself

*Source:* `Mathlib.Algebra.Ring.Action.ConjAct` (31 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 46.62 Bundled subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Basic` (1070 lines; 52 definitions/instances, 138 results; Yury Kudryashov)

- 46.62.1 Actions by `Subsemiring`s

### 46.63 Subsemiring of opposite semirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.MulOpposite` (169 lines; 6 definitions/instances, 34 results; Jz Pan)

- 46.63.1 Lattice results

### 46.64 Pointwise actions on sets in a ring

*Source:* `Mathlib.Algebra.Ring.Action.Pointwise.Finset` (57 lines; 0 definitions/instances, 4 results; Yaël Dillies)

### 46.65 Subrings

*Source:* `Mathlib.Algebra.Ring.Subring.Basic` (1180 lines; 37 definitions/instances, 148 results; Ashvni Narayanan)

- 46.65.1 top
- 46.65.2 comap
- 46.65.3 map
- 46.65.4 range
- 46.65.5 bot
- 46.65.6 inf
- 46.65.7 Center of a ring
- 46.65.8 subring closure of a subset
- 46.65.9 Actions by `Subring`s

### 46.66 Subring of opposite rings

*Source:* `Mathlib.Algebra.Ring.Subring.MulOpposite` (159 lines; 6 definitions/instances, 34 results; Jz Pan)

- 46.66.1 Lattice results

### 46.67 Sums of squares

*Source:* `Mathlib.Algebra.Ring.SumsOfSquares` (237 lines; 4 definitions/instances, 26 results; Florent Schaffhauser, Artie Khovanov)

### 46.68 Semireal rings

*Source:* `Mathlib.Algebra.Ring.Semireal.Defs` (69 lines; 3 definitions/instances, 2 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

- 46.68.1 Main declaration

### 46.69 Elementwise monoid structure of additive submonoids

*Source:* `Mathlib.Algebra.Ring.Submonoid.Pointwise` (289 lines; 7 definitions/instances, 34 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 46.70 Additive subgroups of rings

*Source:* `Mathlib.Algebra.Ring.Subgroup` (53 lines; 1 definitions/instances, 2 results; Junyan Xu)

### 46.71 Pointwise instances on `Subsemiring`s

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Pointwise` (168 lines; 3 definitions/instances, 21 results; Eric Wieser)

### 46.72 Unit subgroups of a ring

*Source:* `Mathlib.Algebra.Ring.Subring.Units` (54 lines; 3 definitions/instances, 3 results; Chris Birkbeck)

### 46.73 Pointwise instances on `Subring`s

*Source:* `Mathlib.Algebra.Ring.Subring.Pointwise` (171 lines; 3 definitions/instances, 22 results; Eric Wieser)

### 46.74 Supports of subsemirings

*Source:* `Mathlib.Algebra.Ring.Subsemiring.Support` (88 lines; 1 definitions/instances, 8 results; Artie Khovanov)

### 46.75 Non-zero divisors in a ring

*Source:* `Mathlib.Algebra.Ring.NonZeroDivisors` (141 lines; 0 definitions/instances, 24 results; Yakov Pechersky)

### 46.76 Formally real rings

*Source:* `Mathlib.Algebra.Ring.IsFormallyReal` (171 lines; 5 definitions/instances, 13 results; Artie Khovanov)

- 46.76.1 Main declaration

### 46.77 Ring instances for `FunLike` types

*Source:* `Mathlib.Algebra.Ring.FunLike` (235 lines; 20 definitions/instances, 0 results; Moritz Doll)

### 46.78 Centroid homomorphisms

*Source:* `Mathlib.Algebra.Ring.CentroidHom` (626 lines; 41 definitions/instances, 54 results; Yaël Dillies, Christopher Hoskin) · *cites* [Jacobson1956], [mccrimmon2004]

- 46.78.1 Types of morphisms
- 46.78.2 Typeclasses

### 46.79 Minimal Axioms for a Ring

*Source:* `Mathlib.Algebra.Ring.MinimalAxioms` (92 lines; 2 definitions/instances, 0 results; Chris Hughes)

### 46.80 Polynomials over subrings.

*Source:* `Mathlib.Algebra.Ring.Subring.IntPolynomial` (66 lines; 1 definitions/instances, 5 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 46.81 Integer powers of (-1)

*Source:* `Mathlib.Algebra.Ring.NegOnePow` (126 lines; 1 definitions/instances, 20 results; Joël Riou, Johan Commelin)

### 46.82 Periodicity

*Source:* `Mathlib.Algebra.Ring.Periodic` (424 lines; 3 definitions/instances, 90 results; Benjamin Davidson)

- 46.82.1 Antiperiodicity

## 47. Field

### 47.1 Division (semi)rings and (semi)fields

*Source:* `Mathlib.Algebra.Field.Defs` (220 lines; 10 definitions/instances, 8 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro, Yaël Dillies)

### 47.2 The rational numbers form a field

*Source:* `Mathlib.Algebra.Field.Rat` (119 lines; 6 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro)

- 47.2.1 Extra instances to short-circuit type class resolution

### 47.3 `IsField` predicate

*Source:* `Mathlib.Algebra.Field.IsField` (108 lines; 4 definitions/instances, 6 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

### 47.4 Lemmas about division (semi)rings and (semi)fields

*Source:* `Mathlib.Algebra.Field.Basic` (324 lines; 20 definitions/instances, 43 results; Robert Y. Lewis, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 47.4.1 Order dual
- 47.4.2 Lexicographic order

### 47.5 Congruence modulo multiples of an element in a (semi)field

*Source:* `Mathlib.Algebra.Field.ModEq` (44 lines; 0 definitions/instances, 3 results; Yaël Dillies)

### 47.6 Field instances for `ULift`

*Source:* `Mathlib.Algebra.Field.ULift` (59 lines; 6 definitions/instances, 4 results; Yaël Dillies)

### 47.7 Subfields

*Source:* `Mathlib.Algebra.Field.Subfield.Defs` (341 lines; 22 definitions/instances, 46 results; Anne Baanen)

- 47.7.1 Partial order

### 47.8 Field structure on the multiplicative/additive opposite

*Source:* `Mathlib.Algebra.Field.Opposite` (96 lines; 10 definitions/instances, 4 results; Kenny Lau)

### 47.9 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Field.TransferInstance` (64 lines; 4 definitions/instances, 0 results; Johannes Hölzl)

### 47.10 Transfer field structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Field.Shrink` (33 lines; 4 definitions/instances, 0 results; Kim Morrison)

### 47.11 Partial sums of geometric series in a field

*Source:* `Mathlib.Algebra.Field.GeomSum` (89 lines; 0 definitions/instances, 8 results; Neil Strickland)

### 47.12 If a semiring is a field, any isomorphic semiring is also a field.

*Source:* `Mathlib.Algebra.Field.Equiv` (40 lines; 0 definitions/instances, 3 results; Junyan Xu)

### 47.13 Subfields

*Source:* `Mathlib.Algebra.Field.Subfield.Basic` (766 lines; 34 definitions/instances, 93 results; Anne Baanen)

- 47.13.1 top
- 47.13.2 comap
- 47.13.3 map
- 47.13.4 range
- 47.13.5 inf
- 47.13.6 subfield closure of a subset
- 47.13.7 Actions by `Subfield`s

### 47.14 Conjugation action of a field on itself

*Source:* `Mathlib.Algebra.Field.Action.ConjAct` (31 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 47.15 Minimal Axioms for a Field

*Source:* `Mathlib.Algebra.Field.MinimalAxioms` (50 lines; 1 definitions/instances, 0 results; Chris Hughes)

### 47.16 `ZMod p` is a field

*Source:* `Mathlib.Algebra.Field.ZMod` (42 lines; 2 definitions/instances, 1 results; Chris Hughes)

### 47.17 Integer powers of `-1` in a field

*Source:* `Mathlib.Algebra.Field.NegOnePow` (27 lines; 0 definitions/instances, 1 results; Joël Riou, Johan Commelin)

### 47.18 Periodic functions

*Source:* `Mathlib.Algebra.Field.Periodic` (175 lines; 0 definitions/instances, 26 results; Benjamin Davidson)

- 47.18.1 Periodicity
- 47.18.2 Antiperiodicity

## 48. Triv Sq Zero Ext

### 48.1 Trivial Square-Zero Extension

*Source:* `Mathlib.Algebra.TrivSqZeroExt.Basic` (1124 lines; 57 definitions/instances, 111 results; Kenny Lau, Eric Wieser, Antoine Chambert-Loir, María-Inés de Frutos-Fernández)

- 48.1.1 Structures inherited from `Prod`
- 48.1.2 Multiplicative structure

### 48.2 The square zero ideal of the trivial square-zero extension

*Source:* `Mathlib.Algebra.TrivSqZeroExt.Ideal` (45 lines; 1 definitions/instances, 2 results; Antoine Chambert-Loir, María-Inés de Frutos-Fernández)

## 49. Monoid Algebra

### 49.1 Monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Defs` (1033 lines; 48 definitions/instances, 112 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 49.1.1 Basic scalar multiplication instances
- 49.1.2 Additive monoids

### 49.2 Division of `AddMonoidAlgebra` by monomials

*Source:* `Mathlib.Algebra.MonoidAlgebra.Division` (188 lines; 3 definitions/instances, 19 results; Eric Wieser)

### 49.3 Lifting monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Lift` (180 lines; 4 definitions/instances, 8 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 49.3.1 Multiplicative monoids
- 49.3.2 Additive monoids

### 49.4 Maps of monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.MapDomain` (487 lines; 14 definitions/instances, 62 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

### 49.5 Monoid algebras and the opposite ring

*Source:* `Mathlib.Algebra.MonoidAlgebra.Opposite` (52 lines; 1 definitions/instances, 2 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

### 49.6 Variations on non-zero divisors in `AddMonoidAlgebra`s

*Source:* `Mathlib.Algebra.MonoidAlgebra.NoZeroDivisors` (134 lines; 5 definitions/instances, 1 results; Damiano Testa)

### 49.7 Cardinality of monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Cardinal` (87 lines; 4 definitions/instances, 6 results; Yaël Dillies)

### 49.8 Lemmas about ideals of `MonoidAlgebra` and `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Ideal` (98 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 49.9 Module structure on monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Module` (364 lines; 18 definitions/instances, 27 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 49.9.1 Multiplicative monoids
- 49.9.2 Additive monoids

### 49.10 Lemmas about the support of a finitely supported function

*Source:* `Mathlib.Algebra.MonoidAlgebra.Support` (147 lines; 0 definitions/instances, 12 results; Damiano Testa)

### 49.11 Lemmas about the `sup` and `inf` of the support of `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Degree` (641 lines; 4 definitions/instances, 60 results; Damiano Testa)

- 49.11.1 sup-degree and inf-degree of an `AddMonoidAlgebra`
- 49.11.2 Shorthands for special cases

### 49.12 Algebra structure on monoid algebras

*Source:* `Mathlib.Algebra.MonoidAlgebra.Basic` (753 lines; 29 definitions/instances, 71 results; Johannes Hölzl, Yury Kudryashov, Kim Morrison)

- 49.12.1 Multiplicative monoids

### 49.13 Scalar multiplication by (additive) monoid rings on formal functions.

*Source:* `Mathlib.Algebra.MonoidAlgebra.PointwiseSMul` (78 lines; 0 definitions/instances, 3 results; Scott Carnahan)

### 49.14 Conversion between `AddMonoidAlgebra` and homogeneous `DirectSum`

*Source:* `Mathlib.Algebra.MonoidAlgebra.ToDirectSum` (273 lines; 6 definitions/instances, 24 results; Eric Wieser)

- 49.14.1 Theorems
- 49.14.2 Basic definitions and lemmas
- 49.14.3 Lemmas about arithmetic operations
- 49.14.4 Bundled `Equiv`s

### 49.15 Internal grading of an `AddMonoidAlgebra`

*Source:* `Mathlib.Algebra.MonoidAlgebra.Grading` (198 lines; 7 definitions/instances, 15 results; Eric Wieser)

## 50. Group

### 50.1 Typeclasses for `FunLike` and algebraic operations

*Source:* `Mathlib.Algebra.Group.IsApply` (310 lines; 19 definitions/instances, 15 results; Moritz Doll)

### 50.2 Typeclasses for power-associative structures

*Source:* `Mathlib.Algebra.Group.PNatPowAssoc` (95 lines; 3 definitions/instances, 7 results; Scott Carnahan)

- 50.2.1 Instances

### 50.3 Semigroups and algebraic structures without identities

*Source:* `Mathlib.Algebra.Group.Semigroup` (366 lines; 22 definitions/instances, 27 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 50.4 The embedding of a cancellative semigroup into itself by multiplication by a fixed element.

*Source:* `Mathlib.Algebra.Group.Embedding` (49 lines; 2 definitions/instances, 1 results; Damiano Testa)

### 50.5 Monoids

*Source:* `Mathlib.Algebra.Group.Monoid` (698 lines; 44 definitions/instances, 38 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 50.5.1 Design note on `AddMonoid` and `Monoid`

### 50.6 The natural numbers form a monoid

*Source:* `Mathlib.Algebra.Group.Nat.Defs` (88 lines; 13 definitions/instances, 1 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 50.6.1 Instances
- 50.6.2 Extra instances to short-circuit type class resolution
- 50.6.3 Miscellaneous lemmas

### 50.7 Powers on monoid of functions

*Source:* `Mathlib.Algebra.Group.PowIterate` (42 lines; 2 definitions/instances, 1 results; Moritz Doll)

### 50.8 `Finset.range` and addition of natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Range` (42 lines; 0 definitions/instances, 3 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

### 50.9 Division monoids

*Source:* `Mathlib.Algebra.Group.DivInvMonoid` (366 lines; 20 definitions/instances, 20 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 50.9.1 Design note on `DivInvMonoid`/`SubNegMonoid` and `DivisionMonoid`/`SubtractionMonoid`

### 50.10 Adjoining a zero/one to semigroups and related algebraic structures

*Source:* `Mathlib.Algebra.Group.WithOne.Defs` (230 lines; 20 definitions/instances, 20 results; Mario Carneiro, Johan Commelin)

### 50.11 Adjoining a zero/one to semigroups and mapping

*Source:* `Mathlib.Algebra.Group.WithOne.Map` (69 lines; 2 definitions/instances, 8 results; Ruben Van de Velde)

### 50.12 Pointwise scalar operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Scalar` (337 lines; 3 definitions/instances, 70 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 50.12.1 Translation/scaling of sets

### 50.13 Groups

*Source:* `Mathlib.Algebra.Group.Defs` (156 lines; 8 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 50.14 The integers form a group

*Source:* `Mathlib.Algebra.Group.Int.Defs` (89 lines; 11 definitions/instances, 2 results; Jeremy Avigad)

- 50.14.1 Instances
- 50.14.2 Extra instances to short-circuit type class resolution

### 50.15 Invertible elements

*Source:* `Mathlib.Algebra.Group.Invertible.Defs` (276 lines; 13 definitions/instances, 30 results; Anne Baanen)

- 50.15.1 Typeclass search vs. unification for `simp` lemmas

### 50.16 Commutative structures from unbundled commutativity

*Source:* `Mathlib.Algebra.Group.IsCommutative` (128 lines; 0 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

### 50.17 `PUnit` is a commutative group

*Source:* `Mathlib.Algebra.Group.PUnit` (55 lines; 5 definitions/instances, 4 results; Kenny Lau)

### 50.18 The bracket on a group given by commutator.

*Source:* `Mathlib.Algebra.Group.Commutator` (51 lines; 1 definitions/instances, 1 results; Thomas Browning)

### 50.19 Lifting algebraic data classes along injective/surjective maps

*Source:* `Mathlib.Algebra.Group.InjSurj` (435 lines; 30 definitions/instances, 3 results; Johan Commelin)

- 50.19.1 Injective
- 50.19.2 Surjective

### 50.20 Instances and theorems on pi types

*Source:* `Mathlib.Algebra.Group.Pi.Basic` (257 lines; 26 definitions/instances, 15 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 50.20.1 Porting note

### 50.21 Monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Group.Hom.Defs` (1137 lines; 58 definitions/instances, 105 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 50.22 Basic lemmas about semigroups, monoids, and groups

*Source:* `Mathlib.Algebra.Group.Basic` (1100 lines; 6 definitions/instances, 216 results; Jeremy Avigad, Leonardo de Moura, Simon Hudon, Mario Carneiro)

- 50.22.1 Instances for `grind`.

### 50.23 Extensionality lemmas for monoid and group structures

*Source:* `Mathlib.Algebra.Group.Ext` (169 lines; 0 definitions/instances, 17 results; Bryan Gin-ge Chen, Yury Kudryashov)

### 50.24 Propositional typeclasses on several monoid homs

*Source:* `Mathlib.Algebra.Group.Hom.CompTypeclasses` (109 lines; 7 definitions/instances, 4 results; Antoine Chambert-Loir)

### 50.25 Self-inverse elements

*Source:* `Mathlib.Algebra.Group.SelfInv` (94 lines; 2 definitions/instances, 11 results; Justus Springer)

### 50.26 Additional lemmas about monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Group.Hom.Basic` (351 lines; 17 definitions/instances, 34 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 50.27 Extra definitions about products of monoids and groups

*Source:* `Mathlib.Algebra.Group.Pi.Hom` (176 lines; 10 definitions/instances, 3 results; Simon Hudon, Patrick Massot)

### 50.28 Multiplicative and additive equivs

*Source:* `Mathlib.Algebra.Group.Equiv.Defs` (616 lines; 23 definitions/instances, 67 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 50.28.1 Monoids
- 50.28.2 Groups

### 50.29 `ULift` instances for groups and monoids

*Source:* `Mathlib.Algebra.Group.ULift` (145 lines; 21 definitions/instances, 5 results; Kim Morrison)

### 50.30 Multiplicative and additive equivs

*Source:* `Mathlib.Algebra.Group.Equiv.Basic` (253 lines; 11 definitions/instances, 18 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 50.30.1 Monoids

### 50.31 Subsemigroups: definition

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Defs` (371 lines; 25 definitions/instances, 28 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.32 Submonoids: definition

*Source:* `Mathlib.Algebra.Group.Submonoid.Defs` (514 lines; 33 definitions/instances, 45 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.33 Support of a function

*Source:* `Mathlib.Algebra.Group.Support` (72 lines; 0 definitions/instances, 7 results; Yury Kudryashov)

### 50.34 Indicator function

*Source:* `Mathlib.Algebra.Group.Indicator` (237 lines; 1 definitions/instances, 26 results; Zhouhang Zhou)

- 50.34.1 Relationship with `Pi.mulSingle`/`Pi.single`

### 50.35 More operations on `WithOne` and `WithZero`

*Source:* `Mathlib.Algebra.Group.WithOne.Basic` (161 lines; 5 definitions/instances, 15 results; Mario Carneiro, Johan Commelin)

### 50.36 Fin is a group

*Source:* `Mathlib.Algebra.Group.Fin.Basic` (157 lines; 8 definitions/instances, 14 results; Yakov Pechersky)

- 50.36.1 Instances
- 50.36.2 Miscellaneous lemmas

### 50.37 Subsemigroups: `CompleteLattice` structure

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Basic` (304 lines; 5 definitions/instances, 25 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.38 Subsemigroups: membership criteria

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Membership` (171 lines; 1 definitions/instances, 14 results; Jireh Loreaux)

### 50.39 Subsemigroup of opposite semigroups

*Source:* `Mathlib.Algebra.Group.Subsemigroup.MulOpposite` (178 lines; 4 definitions/instances, 34 results; Sven Manthe)

- 50.39.1 Lattice results

### 50.40 Subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Defs` (717 lines; 36 definitions/instances, 72 results; Kexing Ying)

### 50.41 Algebraic properties of tuples

*Source:* `Mathlib.Algebra.Group.Fin.Tuple` (145 lines; 0 definitions/instances, 29 results; Floris van Doorn, Yury Kudryashov, Sébastien Gouëzel, Chris Hughes)

### 50.42 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Group.TransferInstance` (211 lines; 13 definitions/instances, 11 results; Johannes Hölzl)

### 50.43 Finite types with addition/multiplications

*Source:* `Mathlib.Algebra.Group.Equiv.Finite` (47 lines; 1 definitions/instances, 0 results; Mario Carneiro)

### 50.44 Subsemigroup lemmas

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Lemmas` (35 lines; 0 definitions/instances, 1 results; Snir Broshi)

### 50.45 Minimal Axioms for a Group

*Source:* `Mathlib.Algebra.Group.MinimalAxioms` (83 lines; 2 definitions/instances, 0 results; Chris Hughes)

### 50.46 Semiconjugate elements of a semigroup

*Source:* `Mathlib.Algebra.Group.Semiconj.Defs` (135 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 50.47 Lemmas about semiconjugate elements of a group

*Source:* `Mathlib.Algebra.Group.Semiconj.Basic` (63 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 50.48 Commuting pairs of elements in monoids

*Source:* `Mathlib.Algebra.Group.Commute.Defs` (217 lines; 3 definitions/instances, 28 results; Neil Strickland, Yury Kudryashov)

### 50.49 Units (i.e., invertible elements) of a monoid

*Source:* `Mathlib.Algebra.Group.Units.Defs` (662 lines; 26 definitions/instances, 81 results; Kenny Lau, Mario Carneiro, Johannes Hölzl, Chris Hughes, Jens Wagemaker, Jon Eugster)

- 50.49.1 `IsUnit` predicate

### 50.50 Irreducible elements in a monoid

*Source:* `Mathlib.Algebra.Group.Irreducible.Defs` (75 lines; 2 definitions/instances, 6 results; Johannes Hölzl, Jens Wagemaker, Yaël Dillies)

### 50.51 The unit of the natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Units` (44 lines; 2 definitions/instances, 4 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 50.52 Multiplicative homomorphisms respect semiconjugation and commutation.

*Source:* `Mathlib.Algebra.Group.Commute.Hom` (57 lines; 0 definitions/instances, 6 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 50.53 Additional lemmas about commuting pairs of elements in monoids

*Source:* `Mathlib.Algebra.Group.Commute.Basic` (143 lines; 0 definitions/instances, 24 results; Neil Strickland, Yury Kudryashov)

### 50.54 Torsion-free monoids and groups

*Source:* `Mathlib.Algebra.Group.Torsion` (206 lines; 2 definitions/instances, 29 results; Yaël Dillies, Patrick Luo)

### 50.55 Units (i.e., invertible elements) of a monoid

*Source:* `Mathlib.Algebra.Group.Units.Basic` (434 lines; 2 definitions/instances, 74 results; Kenny Lau, Mario Carneiro, Johannes Hölzl, Chris Hughes, Jens Wagemaker, Jon Eugster)

- 50.55.1 `IsUnit` predicate

### 50.56 Idempotents

*Source:* `Mathlib.Algebra.Group.Idempotent` (126 lines; 2 definitions/instances, 15 results; Christopher Hoskin)

### 50.57 Semiconjugate elements of a semigroup

*Source:* `Mathlib.Algebra.Group.Semiconj.Units` (108 lines; 0 definitions/instances, 11 results; Yury Kudryashov)

### 50.58 Lemmas about commuting pairs of elements involving units.

*Source:* `Mathlib.Algebra.Group.Commute.Units` (176 lines; 4 definitions/instances, 24 results; Neil Strickland, Yury Kudryashov)

### 50.59 Units in the integers

*Source:* `Mathlib.Algebra.Group.Int.Units` (96 lines; 0 definitions/instances, 17 results; Jeremy Avigad)

### 50.60 Equality modulo an element

*Source:* `Mathlib.Algebra.Group.ModEq` (354 lines; 4 definitions/instances, 54 results; Yaël Dillies)

- 50.60.1 See also

### 50.61 Torsion of products

*Source:* `Mathlib.Algebra.Group.Pi.Torsion` (40 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 50.62 Group instances for `FunLike` types

*Source:* `Mathlib.Algebra.Group.FunLike` (302 lines; 22 definitions/instances, 11 results; Moritz Doll)

### 50.63 Instances on spaces of monoid and group morphisms

*Source:* `Mathlib.Algebra.Group.Hom.Instances` (314 lines; 28 definitions/instances, 17 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

- 50.63.1 Morphisms of morphisms

### 50.64 Units in pi types

*Source:* `Mathlib.Algebra.Group.Pi.Units` (49 lines; 2 definitions/instances, 2 results; Andrew Yang)

### 50.65 Type tags that turn additive structures into multiplicative, and vice versa

*Source:* `Mathlib.Algebra.Group.TypeTags.Basic` (528 lines; 72 definitions/instances, 56 results; Mario Carneiro)

- 50.65.1 See also

### 50.66 Lemmas about `Multiplicative ℤ`.

*Source:* `Mathlib.Algebra.Group.Int.TypeTags` (38 lines; 0 definitions/instances, 3 results; Jeremy Avigad)

### 50.67 Lemmas about `Multiplicative ℕ`

*Source:* `Mathlib.Algebra.Group.Nat.TypeTags` (31 lines; 0 definitions/instances, 2 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 50.68 Group structures on the multiplicative and additive opposites

*Source:* `Mathlib.Algebra.Group.Opposite` (315 lines; 46 definitions/instances, 18 results; Kenny Lau)

- 50.68.1 Additive structures on `αᵐᵒᵖ`
- 50.68.2 Multiplicative structures on `αᵐᵒᵖ`
- 50.68.3 Multiplicative structures on `αᵃᵒᵖ`

### 50.69 Instances on spaces of monoid and group morphisms

*Source:* `Mathlib.Algebra.Group.Hom.End` (67 lines; 3 definitions/instances, 2 results; Patrick Massot, Kevin Buzzard, Kim Morrison, Johan Commelin, Chris Hughes,)

### 50.70 Transport algebra morphisms between additive and multiplicative types.

*Source:* `Mathlib.Algebra.Group.TypeTags.Hom` (177 lines; 10 definitions/instances, 11 results; Mario Carneiro)

### 50.71 Monoid homomorphisms and units

*Source:* `Mathlib.Algebra.Group.Units.Hom` (306 lines; 7 definitions/instances, 33 results; Johan Commelin, Chris Hughes, Kevin Buzzard)

### 50.72 Theorems about invertible elements

*Source:* `Mathlib.Algebra.Group.Invertible.Basic` (169 lines; 12 definitions/instances, 9 results; Anne Baanen)

### 50.73 Additive and multiplicative equivalences associated to `Multiplicative` and `Additive`.

*Source:* `Mathlib.Algebra.Group.Equiv.TypeTags` (213 lines; 16 definitions/instances, 0 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 50.74 Units in multiplicative and additive opposites

*Source:* `Mathlib.Algebra.Group.Units.Opposite` (62 lines; 1 definitions/instances, 6 results; Eric Wieser)

### 50.75 Extensionality of monoid homs from `ℕ`

*Source:* `Mathlib.Algebra.Group.Nat.Hom` (126 lines; 4 definitions/instances, 13 results; Yury Kudryashov)

### 50.76 Monoid, group etc. structures on `M × N`

*Source:* `Mathlib.Algebra.Group.Prod` (709 lines; 52 definitions/instances, 55 results; Simon Hudon, Patrick Massot, Yury Kudryashov)

- 50.76.1 Multiplication and division as homomorphisms

### 50.77 Multiplicative and additive equivalence acting on units.

*Source:* `Mathlib.Algebra.Group.Units.Equiv` (222 lines; 10 definitions/instances, 22 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

### 50.78 Group isomorphism between a group and its opposite

*Source:* `Mathlib.Algebra.Group.Equiv.Opposite` (246 lines; 21 definitions/instances, 5 results; Yury Kudryashov)

### 50.79 Squares and even elements

*Source:* `Mathlib.Algebra.Group.Even` (184 lines; 4 definitions/instances, 20 results; Damiano Testa)

- 50.79.1 Note
- 50.79.2 See also

### 50.80 More lemmas about irreducible elements

*Source:* `Mathlib.Algebra.Group.Irreducible.Lemmas` (113 lines; 0 definitions/instances, 10 results; Johannes Hölzl, Jens Wagemaker, Yaël Dillies)

### 50.81 `IsSquare` and `Even` for natural numbers

*Source:* `Mathlib.Algebra.Group.Nat.Even` (90 lines; 2 definitions/instances, 20 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 50.82 Centers of magmas and semigroups

*Source:* `Mathlib.Algebra.Group.Center` (356 lines; 6 definitions/instances, 40 results; Eric Wieser, Jireh Loreaux)

- 50.82.1 See also
- 50.82.2 Center

### 50.83 Extra lemmas about products of monoids and groups

*Source:* `Mathlib.Algebra.Group.Pi.Lemmas` (380 lines; 5 definitions/instances, 45 results; Simon Hudon, Patrick Massot)

### 50.84 Pointwise operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Basic` (1090 lines; 19 definitions/instances, 168 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 50.84.1 `0`/`1` as sets
- 50.84.2 Set negation/inversion
- 50.84.3 Set addition/multiplication
- 50.84.4 Set subtraction/division

### 50.85 Lemmas about pointwise operations in the presence of `Multiplicative` and `Additive`.

*Source:* `Mathlib.Algebra.Group.TypeTags.Pointwise` (53 lines; 0 definitions/instances, 4 results; Andrew Yang)

### 50.86 Submonoids: `CompleteLattice` structure

*Source:* `Mathlib.Algebra.Group.Submonoid.Basic` (423 lines; 7 definitions/instances, 35 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.87 Parity of integers

*Source:* `Mathlib.Algebra.Group.Int.Even` (102 lines; 2 definitions/instances, 19 results; Jeremy Avigad)

### 50.88 Submonoid of opposite monoids

*Source:* `Mathlib.Algebra.Group.Submonoid.MulOpposite` (222 lines; 7 definitions/instances, 36 results; Eric Wieser, Jujian Zhang)

- 50.88.1 Lattice results

### 50.89 Operations on `Subsemigroup`s

*Source:* `Mathlib.Algebra.Group.Subsemigroup.Operations` (762 lines; 22 definitions/instances, 88 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

- 50.89.1 Conversion between multiplicative and additive definitions
- 50.89.2 (Commutative) semigroup structure on a subsemigroup
- 50.89.3 Operations on subsemigroups
- 50.89.4 Semigroup homomorphisms between subsemigroups
- 50.89.5 Operations on `MulHom`s
- 50.89.6 Conversion to/from `Additive`/`Multiplicative`
- 50.89.7 `comap` and `map`

### 50.90 Indexed unions and intersections of pointwise operations of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Lattice` (348 lines; 0 definitions/instances, 67 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 50.90.1 Set negation/inversion
- 50.90.2 Set addition/multiplication
- 50.90.3 Set subtraction/division
- 50.90.4 Translation/scaling of sets

### 50.91 Self-inverse sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.SelfInv` (148 lines; 0 definitions/instances, 20 results; Justus Springer)

### 50.92 Small instances for pointwise operations

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Small` (37 lines; 7 definitions/instances, 0 results; Violeta Hernández Palacios)

### 50.93 Monoids of endomorphisms, groups of automorphisms

*Source:* `Mathlib.Algebra.Group.End` (870 lines; 29 definitions/instances, 118 results; Johannes Hölzl, Callum Sutton, Yury Kudryashov)

- 50.93.1 Type endomorphisms
- 50.93.2 Monoid endomorphisms

### 50.94 Conjugacy of group elements

*Source:* `Mathlib.Algebra.Group.Conj` (299 lines; 11 definitions/instances, 31 results; Patrick Massot, Chris Hughes, Michael Howes)

### 50.95 Squares and even elements

*Source:* `Mathlib.Algebra.Group.Subgroup.Even` (95 lines; 3 definitions/instances, 8 results; Artie Khovanov)

### 50.96 Typeclasses for power-associative structures

*Source:* `Mathlib.Algebra.Group.NatPowAssoc` (135 lines; 4 definitions/instances, 10 results; Scott Carnahan)

- 50.96.1 Instances

### 50.97 Pointwise operations with lists of sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.ListOfFn` (59 lines; 0 definitions/instances, 3 results; Eric Wieser)

### 50.98 Saturation of a submonoid

*Source:* `Mathlib.Algebra.Group.Submonoid.Saturation` (342 lines; 13 definitions/instances, 31 results; Kenny Lau)

### 50.99 Mul-opposite subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.MulOpposite` (163 lines; 7 definitions/instances, 18 results; Alex Kontorovich, Eric Wieser)

- 50.99.1 Lattice results

### 50.100 `Finite`, `Infinite` and `Fintype` are preserved by `Additive` and `Multiplicative`.

*Source:* `Mathlib.Algebra.Group.TypeTags.Finite` (47 lines; 6 definitions/instances, 2 results; Mario Carneiro)

### 50.101 Submonoids: membership criteria for products and sums

*Source:* `Mathlib.Algebra.Group.Submonoid.BigOperators` (188 lines; 0 definitions/instances, 16 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.102 Additive monoid structure on `ι →₀ M`

*Source:* `Mathlib.Algebra.Group.Finsupp` (514 lines; 26 definitions/instances, 61 results; Johannes Hölzl, Kim Morrison)

### 50.103 Finiteness lemmas for pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Finite` (195 lines; 4 definitions/instances, 14 results; Yaël Dillies)

### 50.104 Pointwise operations of finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Scalar` (426 lines; 3 definitions/instances, 77 results; Floris van Doorn, Yaël Dillies)

- 50.104.1 Scalar addition/multiplication of finsets
- 50.104.2 Translation/scaling of finsets
- 50.104.3 Instances
- 50.104.4 Scalar division and subtraction of finsets

### 50.105 Pointwise operations of finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Basic` (1311 lines; 23 definitions/instances, 216 results; Floris van Doorn, Yaël Dillies)

- 50.105.1 `0`/`1` as finsets
- 50.105.2 Finset negation/inversion
- 50.105.3 Finset addition/multiplication
- 50.105.4 Finset subtraction/division
- 50.105.5 Instances

### 50.106 Self-inverse finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.SelfInv` (46 lines; 0 definitions/instances, 2 results; Justus Springer)

### 50.107 Semigroup ideals

*Source:* `Mathlib.Algebra.Group.Ideal` (123 lines; 3 definitions/instances, 11 results; Dexin Zhang) · *cites* [eilenberg1969]

### 50.108 Unique products and related notions

*Source:* `Mathlib.Algebra.Group.UniqueProds.Basic` (629 lines; 26 definitions/instances, 30 results; Damiano Testa) · *cites* [Strojnowski1980], [Okninski1991]

- 50.108.1 Use in `(Add)MonoidAlgebra`s

### 50.109 Conjugacy of elements of finite groups

*Source:* `Mathlib.Algebra.Group.ConjFinite` (50 lines; 5 definitions/instances, 0 results; Eric Rodriguez)

### 50.110 Results about pointwise operations on sets and big operators.

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.BigOperators` (179 lines; 0 definitions/instances, 17 results; Eric Wieser)

### 50.111 Pointwise big operators on finsets

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.BigOperators` (58 lines; 0 definitions/instances, 3 results; Floris van Doorn, Yaël Dillies)

### 50.112 Definitions of group actions

*Source:* `Mathlib.Algebra.Group.Action.Defs` (718 lines; 35 definitions/instances, 54 results; Chris Hughes, Yury Kudryashov)

- 50.112.1 Scalar tower and commuting actions

### 50.113 Additive and Multiplicative for group actions

*Source:* `Mathlib.Algebra.Group.Action.TypeTags` (65 lines; 6 definitions/instances, 4 results; Chris Hughes, Yury Kudryashov)

### 50.114 Pretransitive group actions

*Source:* `Mathlib.Algebra.Group.Action.Pretransitive` (138 lines; 7 definitions/instances, 5 results; Chris Hughes, Yury Kudryashov)

- 50.114.1 (Pre)transitive action
- 50.114.2 `Additive`, `Multiplicative`

### 50.115 Scalar actions on and by `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Group.Action.Opposite` (181 lines; 10 definitions/instances, 4 results; Eric Wieser)

- 50.115.1 Actions _on_ the opposite type
- 50.115.2 Right actions
- 50.115.3 Actions _by_ the opposite type (right actions)

### 50.116 Homomorphisms and group actions

*Source:* `Mathlib.Algebra.Group.Action.Hom` (111 lines; 4 definitions/instances, 3 results; Chris Hughes, Yury Kudryashov)

### 50.117 Actions by `Submonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.MulAction` (127 lines; 13 definitions/instances, 2 results; Eric Wieser)

### 50.118 Distributive actions by submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.DistribMulAction` (47 lines; 4 definitions/instances, 0 results; Yaël Dillies)

### 50.119 Actions by `Subgroup`s

*Source:* `Mathlib.Algebra.Group.Subgroup.Actions` (86 lines; 9 definitions/instances, 3 results; Eric Wieser)

### 50.120 Pointwise operations on intervals

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Interval` (100 lines; 0 definitions/instances, 11 results; Eric Wieser)

- 50.120.1 Binary pointwise operations

### 50.121 Faithful group actions

*Source:* `Mathlib.Algebra.Group.Action.Faithful` (125 lines; 8 definitions/instances, 6 results; Chris Hughes, Yury Kudryashov)

- 50.121.1 Faithful actions

### 50.122 Group actions on and by `Mˣ`

*Source:* `Mathlib.Algebra.Group.Action.Units` (165 lines; 11 definitions/instances, 10 results; Eric Wieser)

- 50.122.1 Action of a group `G` on units of `M`

### 50.123 Prod instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Prod` (158 lines; 12 definitions/instances, 0 results; Simon Hudon, Patrick Massot, Eric Wieser)

- 50.123.1 See also
- 50.123.2 Porting notes
- 50.123.3 Scalar multiplication as a homomorphism

### 50.124 More lemmas about group actions

*Source:* `Mathlib.Algebra.Group.Action.Basic` (217 lines; 8 definitions/instances, 20 results; Chris Hughes)

### 50.125 Operations on `Submonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.Operations` (1201 lines; 31 definitions/instances, 150 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

- 50.125.1 Conversion between multiplicative and additive definitions
- 50.125.2 (Commutative) monoid structure on a submonoid
- 50.125.3 Group actions by submonoids
- 50.125.4 Operations on submonoids
- 50.125.5 Monoid homomorphisms between submonoid
- 50.125.6 Operations on `MonoidHom`s
- 50.125.7 Conversion to/from `Additive`/`Multiplicative`
- 50.125.8 `comap` and `map`

### 50.126 Pointwise actions on sets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Set.Basic` (424 lines; 11 definitions/instances, 54 results; Johan Commelin, Floris van Doorn, Yaël Dillies)

- 50.126.1 Translation/scaling of sets

### 50.127 Interaction between actions and endomorphisms/automorphisms

*Source:* `Mathlib.Algebra.Group.Action.End` (246 lines; 18 definitions/instances, 8 results; Chris Hughes, Yury Kudryashov)

- 50.127.1 Tautological actions
- 50.127.2 Converting actions to and from homs to the monoid/group of endomorphisms/automorphisms

### 50.128 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Group.Action.TransferInstance` (93 lines; 2 definitions/instances, 4 results; Johannes Hölzl)

### 50.129 Transfer group structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Group.Shrink` (124 lines; 17 definitions/instances, 9 results; Kim Morrison)

### 50.130 Lattice structure of subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Lattice` (696 lines; 18 definitions/instances, 81 results; Kexing Ying)

- 50.130.1 Conversion to/from `Additive`/`Multiplicative`

### 50.131 `map` and `comap` for subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Map` (603 lines; 14 definitions/instances, 80 results; Kexing Ying)

### 50.132 Kernel and range of group homomorphisms

*Source:* `Mathlib.Algebra.Group.Subgroup.Ker` (645 lines; 10 definitions/instances, 97 results; Kexing Ying)

### 50.133 Vertical line test for group homs

*Source:* `Mathlib.Algebra.Group.Graph` (232 lines; 2 definitions/instances, 12 results; Yaël Dillies, David Loeffler)

### 50.134 Subgroups generated by an element

*Source:* `Mathlib.Algebra.Group.Subgroup.ZPowers.Basic` (163 lines; 3 definitions/instances, 24 results; Chris Hughes)

### 50.135 Basic results on subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Basic` (1231 lines; 37 definitions/instances, 129 results; Kexing Ying)

### 50.136 Submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.Finite` (86 lines; 0 definitions/instances, 4 results; Monica Omar)

### 50.137 Mul-opposite subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.MulOppositeLemmas` (150 lines; 5 definitions/instances, 25 results; Alex Kontorovich, Eric Wieser)

- 50.137.1 Lattice results

### 50.138 Finiteness lemmas for pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Set.Finite` (35 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 50.139 Facts about ordered structures and ordered instances on subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Order` (107 lines; 2 definitions/instances, 8 results; Damiano Testa, Ruben Van de Velde)

### 50.140 Submonoids: membership criteria

*Source:* `Mathlib.Algebra.Group.Submonoid.Membership` (576 lines; 9 definitions/instances, 60 results; Johannes Hölzl, Kenny Lau, Johan Commelin, Mario Carneiro, Kevin Buzzard,)

### 50.141 Pointwise instances on `Submonoid`s and `AddSubmonoid`s

*Source:* `Mathlib.Algebra.Group.Submonoid.Pointwise` (305 lines; 5 definitions/instances, 41 results; Eric Wieser)

### 50.142 Submonoid of units

*Source:* `Mathlib.Algebra.Group.Submonoid.Units` (359 lines; 11 definitions/instances, 54 results; Wrenna Robson)

### 50.143 Pointwise instances on `Subgroup` and `AddSubgroup`s

*Source:* `Mathlib.Algebra.Group.Subgroup.Pointwise` (586 lines; 6 definitions/instances, 75 results; Eric Wieser)

- 50.143.1 Pointwise action

### 50.144 Supports of submonoids

*Source:* `Mathlib.Algebra.Group.Submonoid.Support` (187 lines; 4 definitions/instances, 22 results; Artie Khovanov)

### 50.145 Indecomposable elements of monoids

*Source:* `Mathlib.Algebra.Group.Irreducible.Indecomposable` (228 lines; 2 definitions/instances, 13 results; Oliver Nash) · *cites* [serre1965]

### 50.146 Cardinalities of pointwise operations on sets

*Source:* `Mathlib.Algebra.Group.Pointwise.Set.Card` (101 lines; 0 definitions/instances, 12 results; Yaël Dillies)

### 50.147 Subgroups

*Source:* `Mathlib.Algebra.Group.Subgroup.Finite` (280 lines; 6 definitions/instances, 31 results; Kexing Ying)

- 50.147.1 Conversion to/from `Additive`/`Multiplicative`

### 50.148 Option instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Option` (86 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 50.148.1 See also

### 50.149 Pi instances for multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Pi` (154 lines; 13 definitions/instances, 6 results; Simon Hudon, Patrick Massot)

- 50.149.1 See also

### 50.150 Even and odd functions

*Source:* `Mathlib.Algebra.Group.EvenFunction` (170 lines; 2 definitions/instances, 24 results; David Loeffler)

### 50.151 Connection between `Submonoid.closure` and `Finsupp.prod`

*Source:* `Mathlib.Algebra.Group.Submonoid.Finsupp` (71 lines; 0 definitions/instances, 6 results; Andrew Yang)

### 50.152 Connection between `Subgroup.closure` and `Finsupp.prod`

*Source:* `Mathlib.Algebra.Group.Subgroup.Finsupp` (72 lines; 0 definitions/instances, 5 results; Kim Morrison)

### 50.153 Translation operator

*Source:* `Mathlib.Algebra.Group.Translate` (100 lines; 1 definitions/instances, 17 results; Yaël Dillies)

- 50.153.1 See also

### 50.154 Characters from additive to multiplicative monoids

*Source:* `Mathlib.Algebra.Group.AddChar` (514 lines; 23 definitions/instances, 84 results; Michael Stoll)

- 50.154.1 Definitions related to and results on additive characters
- 50.154.2 Additive characters of additive abelian groups
- 50.154.3 Additive characters of rings

### 50.155 Forward difference operators and Newton series

*Source:* `Mathlib.Algebra.Group.ForwardDiff` (302 lines; 3 definitions/instances, 28 results; Giulio Caflisch, David Loeffler, Yu Shao, Weijie Jiang, BeiBei Xiong)

- 50.155.1 Forward-difference and shift operators as linear endomorphisms
- 50.155.2 Forward differences of polynomials

### 50.156 `SMul` instances for `FunLike` types

*Source:* `Mathlib.Algebra.Group.Action.FunLike` (57 lines; 1 definitions/instances, 3 results; Moritz Doll)

### 50.157 Sigma instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Sigma` (93 lines; 6 definitions/instances, 3 results; Yaël Dillies)

- 50.157.1 See also

### 50.158 Sum instances for additive and multiplicative actions

*Source:* `Mathlib.Algebra.Group.Action.Sum` (97 lines; 7 definitions/instances, 4 results; Yaël Dillies)

- 50.158.1 See also

### 50.159 Equidecompositions

*Source:* `Mathlib.Algebra.Group.Action.Equidecomp` (230 lines; 8 definitions/instances, 21 results; Felix Weilacher)

### 50.160 Pointwise actions of finsets

*Source:* `Mathlib.Algebra.Group.Action.Pointwise.Finset` (322 lines; 12 definitions/instances, 37 results; Floris van Doorn, Yaël Dillies)

- 50.160.1 Instances

### 50.161 Theorems about the density of pointwise operations on finsets.

*Source:* `Mathlib.Algebra.Group.Pointwise.Finset.Density` (35 lines; 0 definitions/instances, 2 results; Floris van Doorn, Yaël Dillies)

### 50.162 A `ℚ`-vector space has `TwoUniqueSums`.

*Source:* `Mathlib.Algebra.Group.UniqueProds.VectorSpace` (27 lines; 1 definitions/instances, 0 results; Damiano Testa)

### 50.163 Subgroups generated by an element

*Source:* `Mathlib.Algebra.Group.Subgroup.ZPowers.Lemmas` (137 lines; 2 definitions/instances, 15 results; Chris Hughes, Snir Broshi)

## 51. Affine Monoid

### 51.1 Affine monoids

*Source:* `Mathlib.Algebra.AffineMonoid.Basic` (30 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 51.2 An affine monoid with no non-trivial unit is generated by its irreducible elements

*Source:* `Mathlib.Algebra.AffineMonoid.Irreducible` (136 lines; 0 definitions/instances, 5 results; Yaël Dillies, Patrick Luo)

### 51.3 Affine monoids embed into `ℤⁿ`

*Source:* `Mathlib.Algebra.AffineMonoid.Embedding` (48 lines; 2 definitions/instances, 1 results; Yaël Dillies, Patrick Luo)

### 51.4 Affine monoids have unique sums

*Source:* `Mathlib.Algebra.AffineMonoid.UniqueSums` (36 lines; 2 definitions/instances, 0 results; Yaël Dillies)

## 52. Colimit

### 52.1 Direct limit of algebraic structures

*Source:* `Mathlib.Algebra.Colimit.DirectLimit` (942 lines; 74 definitions/instances, 57 results; Junyan Xu)

### 52.2 Direct limit of modules and abelian groups

*Source:* `Mathlib.Algebra.Colimit.Module` (444 lines; 20 definitions/instances, 32 results; Kenny Lau, Chris Hughes, Jujian Zhang)

### 52.3 Modules as direct limits of finitely generated submodules

*Source:* `Mathlib.Algebra.Colimit.Finiteness` (66 lines; 4 definitions/instances, 1 results; Junyan Xu)

### 52.4 Tensor product with direct limit of finitely generated submodules

*Source:* `Mathlib.Algebra.Colimit.TensorProduct` (42 lines; 0 definitions/instances, 1 results; Junyan Xu)

### 52.5 Direct limit of rings, and fields

*Source:* `Mathlib.Algebra.Colimit.Ring` (354 lines; 9 definitions/instances, 22 results; Kenny Lau, Chris Hughes, Jujian Zhang)

## 53. Free Algebra

### 53.1 Free Algebras

*Source:* `Mathlib.Algebra.FreeAlgebra` (586 lines; 34 definitions/instances, 22 results; Kim Morrison, Adam Topaz, Eric Wieser)

- 53.1.1 Theorems

### 53.2 Cardinality of free algebras

*Source:* `Mathlib.Algebra.FreeAlgebra.Cardinality` (85 lines; 0 definitions/instances, 9 results; Jz Pan)

## 54. Linear recurrence

### 54.1 Linear recurrence

*Source:* `Mathlib.Algebra.LinearRecurrence` (240 lines; 9 definitions/instances, 13 results; Anatole Dedecker)

## 55. Cubics and discriminants

### 55.1 Cubics and discriminants

*Source:* `Mathlib.Algebra.CubicDiscriminant` (498 lines; 8 definitions/instances, 89 results; David Kurniadi Angdinata)

- 55.1.1 Coefficients
- 55.1.2 Degrees
- 55.1.3 Map across a homomorphism
- 55.1.4 Roots over an extension
- 55.1.5 Roots over a splitting field
- 55.1.6 Discriminant over a splitting field

## 56. Quaternions

### 56.1 Quaternions

*Source:* `Mathlib.Algebra.Quaternion` (1275 lines; 57 definitions/instances, 252 results; Yury Kudryashov) · *cites* [bourbaki1989]

## 57. Dual quaternions

### 57.1 Dual quaternions

*Source:* `Mathlib.Algebra.DualQuaternion` (135 lines; 1 definitions/instances, 16 results; Eric Wieser)

## 58. Basis on a quaternion-like algebra

### 58.1 Basis on a quaternion-like algebra

*Source:* `Mathlib.Algebra.QuaternionBasis` (213 lines; 7 definitions/instances, 14 results; Eric Wieser)

## 59. Jordan rings

### 59.1 Jordan rings

*Source:* `Mathlib.Algebra.Jordan.Basic` (239 lines; 5 definitions/instances, 11 results; Christopher Hoskin) · *cites* [mccrimmon2004], [alfsenshultz2003], [chu2012], [friedmanscarr2005], [iordanescu2003], [upmeier1987], [cabreragarciarodriguezpalacios2014], [hancheolsenstormer1984]

- 59.1.1 Motivation

## 60. Symmetrized algebra

### 60.1 Symmetrized algebra

*Source:* `Mathlib.Algebra.Symmetrized` (316 lines; 25 definitions/instances, 35 results; Christopher Hoskin) · *cites* [hancheolsenstormer1984]

- 60.1.1 Note

## 61. Char P

### 61.1 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Defs` (449 lines; 9 definitions/instances, 54 results; Kenny Lau, Joey van Langen, Casper Putz)

- 61.1.1 Exponential characteristic

### 61.2 Characteristic of the order type synonyms

*Source:* `Mathlib.Algebra.CharP.Synonym` (57 lines; 6 definitions/instances, 2 results; Noah Walker)

- 61.2.1 Order dual
- 61.2.2 Lexicographical order

### 61.3 Invertibility of elements given a characteristic

*Source:* `Mathlib.Algebra.CharP.Invertible` (135 lines; 7 definitions/instances, 9 results; Anne Baanen)

### 61.4 Characteristic of semirings of functions

*Source:* `Mathlib.Algebra.CharP.Pi` (49 lines; 3 definitions/instances, 1 results; Kenny Lau)

### 61.5 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Basic` (224 lines; 9 definitions/instances, 15 results; Kenny Lau, Joey van Langen, Casper Putz)

### 61.6 Lemmas about rings of characteristic two

*Source:* `Mathlib.Algebra.CharP.Two` (245 lines; 1 definitions/instances, 38 results; Eric Wieser)

### 61.7 Characteristic of semirings

*Source:* `Mathlib.Algebra.CharP.Lemmas` (358 lines; 2 definitions/instances, 51 results; Kenny Lau, Joey van Langen, Casper Putz)

### 61.8 The Frobenius endomorphism

*Source:* `Mathlib.Algebra.CharP.Frobenius` (135 lines; 2 definitions/instances, 25 results; Jakob Scholbach)

### 61.9 Results about characteristic p reduced rings

*Source:* `Mathlib.Algebra.CharP.Reduced` (50 lines; 0 definitions/instances, 4 results; Kenny Lau, Joey van Langen, Casper Putz)

### 61.10 Characteristics of algebras

*Source:* `Mathlib.Algebra.CharP.Algebra` (225 lines; 6 definitions/instances, 21 results; Jon Eugster, Eric Wieser)

### 61.11 Characteristic of subrings

*Source:* `Mathlib.Algebra.CharP.Subring` (58 lines; 2 definitions/instances, 4 results; Kenny Lau)

### 61.12 Characteristic of quotient rings

*Source:* `Mathlib.Algebra.CharP.Quotient` (80 lines; 0 definitions/instances, 7 results; Kenny Lau, Eric Wieser)

### 61.13 Characteristic of intermediate fields

*Source:* `Mathlib.Algebra.CharP.IntermediateField` (45 lines; 5 definitions/instances, 0 results; Jz Pan)

### 61.14 Characteristic and cardinality

*Source:* `Mathlib.Algebra.CharP.CharAndCard` (97 lines; 0 definitions/instances, 6 results; Michael Stoll)

### 61.15 Characteristics of local rings

*Source:* `Mathlib.Algebra.CharP.LocalRing` (67 lines; 0 definitions/instances, 1 results; Jon Eugster)

### 61.16 Equal and mixed characteristic

*Source:* `Mathlib.Algebra.CharP.MixedCharZero` (369 lines; 4 definitions/instances, 15 results; Jon Eugster)

- 61.16.1 Mixed characteristic
- 61.16.2 Equal characteristic zero
- 61.16.3 Splitting statements into different characteristic

### 61.17 Characteristic of the ring of linear Maps

*Source:* `Mathlib.Algebra.CharP.LinearMaps` (65 lines; 2 definitions/instances, 1 results; Wanyi He, Huanyu Zheng)

## 62. Central

### 62.1 Central Algebras

*Source:* `Mathlib.Algebra.Central.Defs` (70 lines; 2 definitions/instances, 0 results; Jujian Zhang)

- 62.1.1 Central Simple Algebras

### 62.2 Central Algebras

*Source:* `Mathlib.Algebra.Central.Basic` (78 lines; 2 definitions/instances, 4 results; Kevin Buzzard, Jujian Zhang, Yunzhou Xie)

### 62.3 The matrix algebra is a central algebra

*Source:* `Mathlib.Algebra.Central.Matrix` (39 lines; 1 definitions/instances, 1 results; Jujian Zhang, Yunzhou Xie)

### 62.4 `Module.End R M` is a central algebra

*Source:* `Mathlib.Algebra.Central.End` (73 lines; 1 definitions/instances, 4 results; Monica Omar)

### 62.5 Lemmas about tensor products of central algebras

*Source:* `Mathlib.Algebra.Central.TensorProduct` (87 lines; 0 definitions/instances, 6 results; Jujian Zhang, Yunzhou Xie)

## 63. Azumaya

### 63.1 Azumaya Algebras

*Source:* `Mathlib.Algebra.Azumaya.Defs` (62 lines; 3 definitions/instances, 1 results; Yunzhou Xie, Jujian Zhang) · *cites* [bensonfarb1993]

### 63.2 Matrix algebra is an Azumaya algebra over R

*Source:* `Mathlib.Algebra.Azumaya.Matrix` (76 lines; 1 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang)

### 63.3 Basic properties of Azumaya algebras

*Source:* `Mathlib.Algebra.Azumaya.Basic` (90 lines; 3 definitions/instances, 4 results; Yunzhou Xie, Jujian Zhang)

## 64. Cardinality of algebraic numbers

### 64.1 Cardinality of algebraic numbers

*Source:* `Mathlib.Algebra.AlgebraicCard` (108 lines; 0 definitions/instances, 10 results; Violeta Hernández Palacios)

## 65. Algebra

### 65.1 Facts about algebras when the coefficient ring is a simple ring

*Source:* `Mathlib.Algebra.Algebra.IsSimpleRing` (23 lines; 1 definitions/instances, 0 results; Paul Lezeau, Eric Wieser)

### 65.2 Algebras over commutative semirings

*Source:* `Mathlib.Algebra.Algebra.Defs` (432 lines; 13 definitions/instances, 39 results; Kenny Lau, Yury Kudryashov)

### 65.3 Facts about `algebraMap` when the coefficient ring is a field.

*Source:* `Mathlib.Algebra.Algebra.Field` (52 lines; 0 definitions/instances, 4 results; Kenny Lau, Yury Kudryashov)

### 65.4 Further basic results about `Algebra`'s over `ℚ`.

*Source:* `Mathlib.Algebra.Algebra.Rat` (86 lines; 10 definitions/instances, 1 results; Kenny Lau, Yury Kudryashov)

### 65.5 Further basic results about `Algebra`.

*Source:* `Mathlib.Algebra.Algebra.Basic` (618 lines; 26 definitions/instances, 53 results; Kenny Lau, Yury Kudryashov)

### 65.6 Homomorphisms of `R`-algebras

*Source:* `Mathlib.Algebra.Algebra.Hom` (593 lines; 29 definitions/instances, 72 results; Kenny Lau, Yury Kudryashov)

### 65.7 Morphisms of non-unital algebras

*Source:* `Mathlib.Algebra.Algebra.NonUnitalHom` (496 lines; 31 definitions/instances, 44 results; Oliver Nash)

- 65.7.1 Operations on the product type
- 65.7.2 Interaction with `AlgHom`

### 65.8 Isomorphisms of `R`-algebras

*Source:* `Mathlib.Algebra.Algebra.Equiv` (1088 lines; 53 definitions/instances, 119 results; Kenny Lau, Yury Kudryashov)

### 65.9 Homomorphisms of `ℚ`-algebras

*Source:* `Mathlib.Algebra.Algebra.Hom.Rat` (94 lines; 4 definitions/instances, 9 results; Kenny Lau, Yury Kudryashov)

### 65.10 Algebra structures on the multiplicative opposite

*Source:* `Mathlib.Algebra.Algebra.Opposite` (210 lines; 13 definitions/instances, 14 results; Eric Wieser)

### 65.11 The R-algebra structure on products of R-algebras

*Source:* `Mathlib.Algebra.Algebra.Prod` (165 lines; 9 definitions/instances, 10 results; Kenny Lau, Yury Kudryashov)

### 65.12 The R-algebra structure on families of R-algebras

*Source:* `Mathlib.Algebra.Algebra.Pi` (284 lines; 15 definitions/instances, 20 results; Kenny Lau, Yury Kudryashov)

### 65.13 Transfer algebraic structures across `Equiv`s

*Source:* `Mathlib.Algebra.Algebra.TransferInstance` (75 lines; 2 definitions/instances, 3 results; Johannes Hölzl)

### 65.14 Transfer module and algebra structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Algebra.Shrink` (36 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 65.15 Non-unital Subalgebras over Commutative Semirings

*Source:* `Mathlib.Algebra.Algebra.NonUnitalSubalgebra` (1266 lines; 57 definitions/instances, 148 results; Jireh Loreaux)

- 65.15.1 `NonUnitalSubalgebra`s inherit structure from their `Submodule` coercions.

### 65.16 Towers of algebras

*Source:* `Mathlib.Algebra.Algebra.Tower` (470 lines; 11 definitions/instances, 46 results; Kenny Lau, Anne Baanen)

### 65.17 The `RestrictScalars` type alias

*Source:* `Mathlib.Algebra.Algebra.RestrictScalars` (233 lines; 19 definitions/instances, 8 results; Kenny Lau, Yury Kudryashov)

- 65.17.1 See also

### 65.18 Facts about algebras involving bilinear maps and tensor products

*Source:* `Mathlib.Algebra.Algebra.Bilinear` (212 lines; 5 definitions/instances, 18 results; Kenny Lau, Yury Kudryashov)

### 65.19 Subalgebras over Commutative Semiring

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Basic` (1105 lines; 67 definitions/instances, 137 results; Kenny Lau, Yury Kudryashov)

- 65.19.1 Actions by `Subalgebra`s

### 65.20 Order instances on subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Order` (33 lines; 2 definitions/instances, 0 results; Damiano Testa)

### 65.21 Unitization of a non-unital algebra

*Source:* `Mathlib.Algebra.Algebra.Unitization` (993 lines; 58 definitions/instances, 93 results; Jireh Loreaux)

- 65.21.1 Structures inherited from `Prod`
- 65.21.2 Multiplicative structure
- 65.21.3 Star structure
- 65.21.4 Algebra structure

### 65.22 Matrix subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Matrix` (44 lines; 1 definitions/instances, 0 results; Bryan Wang)

### 65.23 Multiplication and division of submodules of an algebra.

*Source:* `Mathlib.Algebra.Algebra.Operations` (944 lines; 25 definitions/instances, 116 results; Kenny Lau) · *cites* [Weibel2013], [RobertsSingh1993]

### 65.24 Complete lattice structure of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Lattice` (997 lines; 21 definitions/instances, 123 results; Kenny Lau, Yury Kudryashov)

### 65.25 Subalgebras and directed Unions of sets

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Directed` (128 lines; 2 definitions/instances, 7 results; Chris Hughes)

### 65.26 Products of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Prod` (74 lines; 1 definitions/instances, 8 results; Riccardo Brasca)

### 65.27 Subalgebras of opposite rings

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.MulOpposite` (173 lines; 6 definitions/instances, 28 results; Jz Pan)

- 65.27.1 Lattice results

### 65.28 Pointwise actions on subalgebras.

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Pointwise` (114 lines; 2 definitions/instances, 8 results; Eric Wieser)

### 65.29 Subalgebras in towers of algebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Tower` (164 lines; 4 definitions/instances, 11 results; Kenny Lau, Anne Baanen)

### 65.30 Products of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Pi` (55 lines; 1 definitions/instances, 5 results; Yaël Dillies, Andrew Yang)

### 65.31 Relating unital and non-unital substructures

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Unitization` (278 lines; 6 definitions/instances, 16 results; Jireh Loreaux)

- 65.31.1 Subalgebras
- 65.31.2 Subsemirings
- 65.31.3 Subrings
- 65.31.4 Star subalgebras

### 65.32 The `ZMod n`-algebra structure on rings whose characteristic divides `n`

*Source:* `Mathlib.Algebra.Algebra.ZMod` (72 lines; 5 definitions/instances, 0 results; Johan Commelin)

### 65.33 More operations on subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Operations` (119 lines; 6 definitions/instances, 4 results; Andrew Yang, Antoine Chambert-Loir)

### 65.34 Spectrum of an element in an algebra

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Basic` (473 lines; 4 definitions/instances, 54 results; Jireh Loreaux)

### 65.35 Quasiregularity and quasispectrum

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Quasispectrum` (719 lines; 15 definitions/instances, 72 results; Jireh Loreaux)

- 65.35.1 Restriction of the spectrum

### 65.36 Strictly positive elements of an algebra

*Source:* `Mathlib.Algebra.Algebra.StrictPositivity` (142 lines; 1 definitions/instances, 16 results; Frédéric Dupuis)

### 65.37 Spectrum and quasispectrum of products

*Source:* `Mathlib.Algebra.Algebra.Spectrum.Pi` (109 lines; 2 definitions/instances, 7 results; Frédéric Dupuis)

### 65.38 Properties of centers and centralizers

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Centralizer` (196 lines; 0 definitions/instances, 11 results; Jujian Zhang)

### 65.39 Algebras which are commutative ring epimorphisms

*Source:* `Mathlib.Algebra.Algebra.Epi` (172 lines; 3 definitions/instances, 7 results; Oliver Nash)

### 65.40 Some results on the ranks of subalgebras

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.Rank` (74 lines; 0 definitions/instances, 6 results; Jz Pan)

### 65.41 Subalgebras of an algebra of prime dimension

*Source:* `Mathlib.Algebra.Algebra.Subalgebra.IsSimpleOrder` (40 lines; 0 definitions/instances, 1 results; Kenny Lau)

## 66. Mv Polynomial

### 66.1 Multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Basic` (1089 lines; 18 definitions/instances, 166 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 66.1.1 Important definitions

### 66.2 Multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Eval` (903 lines; 11 definitions/instances, 135 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 66.2.1 The algebra of multivariate polynomials

### 66.3 Counit morphisms for multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Counit` (97 lines; 3 definitions/instances, 9 results; Johan Commelin)

### 66.4 Renaming variables of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Rename` (463 lines; 3 definitions/instances, 54 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

### 66.5 `comap` operation on `MvPolynomial`

*Source:* `Mathlib.Algebra.MvPolynomial.Comap` (118 lines; 2 definitions/instances, 9 results; Johan Commelin)

### 66.6 Degrees of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Degrees` (655 lines; 4 definitions/instances, 86 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 66.6.1 `degrees`
- 66.6.2 `degreeOf`
- 66.6.3 `totalDegree`

### 66.7 Division of `MvPolynomial` by monomials

*Source:* `Mathlib.Algebra.MvPolynomial.Division` (382 lines; 3 definitions/instances, 37 results; Eric Wieser)

- 66.7.1 Some results about dvd (`∣`) on `monomial` and `X`

### 66.8 Invertible polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Invertible` (34 lines; 2 definitions/instances, 0 results; Johan Commelin, Robert Y. Lewis)

### 66.9 Variables of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Variables` (361 lines; 1 definitions/instances, 37 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

- 66.9.1 `vars`
- 66.9.2 `vars` and `eval`

### 66.10 Multivariate polynomials over a ring

*Source:* `Mathlib.Algebra.MvPolynomial.CommRing` (233 lines; 1 definitions/instances, 25 results; Johannes Hölzl, Johan Commelin, Mario Carneiro)

### 66.11 Monad operations on `MvPolynomial`

*Source:* `Mathlib.Algebra.MvPolynomial.Monad` (341 lines; 4 definitions/instances, 50 results; Johan Commelin, Robert Y. Lewis)

### 66.12 Polynomials supported by a set of variables

*Source:* `Mathlib.Algebra.MvPolynomial.Supported` (132 lines; 2 definitions/instances, 14 results; Chris Hughes)

### 66.13 Formulas for coefficients of multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Coeff` (119 lines; 0 definitions/instances, 7 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 66.14 Cardinality of Multivariate Polynomial Ring

*Source:* `Mathlib.Algebra.MvPolynomial.Cardinal` (74 lines; 0 definitions/instances, 7 results; Chris Hughes, Junyan Xu)

### 66.15 Equivalences between polynomial rings

*Source:* `Mathlib.Algebra.MvPolynomial.Equiv` (896 lines; 15 definitions/instances, 97 results; Johannes Hölzl, Johan Commelin, Mario Carneiro, Elias Judin)

### 66.16 Some lemmas relating polynomials and multivariable polynomials.

*Source:* `Mathlib.Algebra.MvPolynomial.Polynomial` (47 lines; 0 definitions/instances, 2 results; Kim Morrison)

### 66.17 Derivations of multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Derivation` (151 lines; 3 definitions/instances, 12 results; Yury Kudryashov)

### 66.18 Partial derivatives of polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.PDeriv` (199 lines; 1 definitions/instances, 21 results; Shing Tak Lam, Yury Kudryashov)

### 66.19 Function extensionality for multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Funext` (95 lines; 0 definitions/instances, 5 results; Johan Commelin)

- 66.19.1 Main declaration

### 66.20 The Schwartz-Zippel lemma

*Source:* `Mathlib.Algebra.MvPolynomial.SchwartzZippel` (205 lines; 0 definitions/instances, 3 results; Bolton Bailey, Yaël Dillies, Andrew Yang) · *cites* [demillo_lipton_1978], [schwartz_1980], [zippel_1979]

### 66.21 Multivariate polynomials over integral domains

*Source:* `Mathlib.Algebra.MvPolynomial.NoZeroDivisors` (205 lines; 0 definitions/instances, 12 results; Antoine Chambert-Loir, Bolton Bailey)

### 66.22 Nilpotents and units in multivariate polynomial rings

*Source:* `Mathlib.Algebra.MvPolynomial.Nilpotent` (96 lines; 3 definitions/instances, 5 results; Andrew Yang)

### 66.23 Expand multivariate polynomials

*Source:* `Mathlib.Algebra.MvPolynomial.Expand` (240 lines; 1 definitions/instances, 35 results; Johan Commelin, Robert Y. Lewis)

- 66.23.1 Main declaration

## 67. Star

### 67.1 Star monoids, rings, and modules

*Source:* `Mathlib.Algebra.Star.Basic` (694 lines; 49 definitions/instances, 65 results; Kim Morrison)

- 67.1.1 Instances

### 67.2 Morphisms of star monoids

*Source:* `Mathlib.Algebra.Star.MonoidHom` (359 lines; 24 definitions/instances, 33 results; Jireh Loreaux)

- 67.2.1 Star monoid homomorphisms
- 67.2.2 Star monoid equivalences

### 67.3 Morphisms of star rings

*Source:* `Mathlib.Algebra.Star.StarRingHom` (477 lines; 33 definitions/instances, 41 results; Christopher Hoskin)

- 67.3.1 Implementation
- 67.3.2 Non-unital star ring homomorphisms
- 67.3.3 Star ring equivalences

### 67.4 Basic Results about Star on Pi Types

*Source:* `Mathlib.Algebra.Star.Pi` (90 lines; 6 definitions/instances, 6 results; Eric Wieser)

### 67.5 Basic Results about Star on Product Type

*Source:* `Mathlib.Algebra.Star.Prod` (71 lines; 6 definitions/instances, 3 results; Eric Wieser)

### 67.6 Transfer star (algebraic) structures across `Equiv`s

*Source:* `Mathlib.Algebra.Star.TransferInstance` (71 lines; 5 definitions/instances, 1 results; Jireh Loreaux)

### 67.7 \*-ring structure on `ℚ` and `ℚ≥0`.

*Source:* `Mathlib.Algebra.Star.Rat` (37 lines; 4 definitions/instances, 2 results; Yaël Dillies)

### 67.8 Self-adjoint, skew-adjoint and normal elements of a star additive group

*Source:* `Mathlib.Algebra.Star.SelfAdjoint` (753 lines; 45 definitions/instances, 77 results; Frédéric Dupuis)

### 67.9 Star projections

*Source:* `Mathlib.Algebra.Star.StarProjection` (149 lines; 1 definitions/instances, 18 results; Monica Omar)

### 67.10 Pointwise star operation on sets

*Source:* `Mathlib.Algebra.Star.Pointwise` (156 lines; 3 definitions/instances, 23 results; Jireh Loreaux)

### 67.11 `Set.center`, `Set.centralizer` and the `star` operation

*Source:* `Mathlib.Algebra.Star.Center` (52 lines; 0 definitions/instances, 5 results; Jireh Loreaux)

### 67.12 Non-unital Star Subsemirings

*Source:* `Mathlib.Algebra.Star.NonUnitalSubsemiring` (131 lines; 9 definitions/instances, 3 results; Christopher Hoskin)

- 67.12.1 Implementation

### 67.13 Star subrings

*Source:* `Mathlib.Algebra.Star.Subsemiring` (164 lines; 12 definitions/instances, 10 results; Christopher Hoskin)

### 67.14 The Clauser-Horne-Shimony-Holt inequality and Tsirelson's inequality.

*Source:* `Mathlib.Algebra.Star.CHSH` (200 lines; 1 definitions/instances, 4 results; Kim Morrison) · *cites* [zbMATH06785026], [MR3790629], [MR577178]

### 67.15 Big-operators lemmas about `star` algebraic operations

*Source:* `Mathlib.Algebra.Star.BigOperators` (44 lines; 0 definitions/instances, 5 results; Eric Wieser)

### 67.16 Star-orthogonality

*Source:* `Mathlib.Algebra.Star.Orthogonal` (458 lines; 0 definitions/instances, 73 results; Jireh Loreaux)

- 67.16.1 Multiplication

### 67.17 Conjugation-negation operator

*Source:* `Mathlib.Algebra.Star.Conjneg` (94 lines; 2 definitions/instances, 23 results; Yaël Dillies)

### 67.18 Morphisms of star algebras

*Source:* `Mathlib.Algebra.Star.StarAlgHom` (1094 lines; 58 definitions/instances, 108 results; Jireh Loreaux)

- 67.18.1 Non-unital star algebra homomorphisms
- 67.18.2 Unital star algebra homomorphisms
- 67.18.3 Operations on the product type
- 67.18.4 Star algebra equivalences

### 67.19 The star operation, bundled as a star-linear equiv

*Source:* `Mathlib.Algebra.Star.Module` (277 lines; 8 definitions/instances, 24 results; Eric Wieser, Frédéric Dupuis)

### 67.20 Non-unital Star Subalgebras

*Source:* `Mathlib.Algebra.Star.NonUnitalSubalgebra` (1302 lines; 60 definitions/instances, 149 results; Jireh Loreaux)

- 67.20.1 The star closure of a subalgebra

### 67.21 The \*-ring structure on suitable quotients of a \*-ring.

*Source:* `Mathlib.Algebra.Star.RingQuot` (66 lines; 2 definitions/instances, 2 results; Eric Wieser)

### 67.22 The star structure on tensor products

*Source:* `Mathlib.Algebra.Star.TensorProduct` (53 lines; 4 definitions/instances, 2 results; Monica Omar)

### 67.23 Centroid homomorphisms on Star Rings

*Source:* `Mathlib.Algebra.Star.CentroidHom` (145 lines; 10 definitions/instances, 5 results; Christopher Hoskin)

### 67.24 Star subalgebras

*Source:* `Mathlib.Algebra.Star.Subalgebra` (950 lines; 36 definitions/instances, 118 results; Kim Morrison, Jireh Loreaux)

- 67.24.1 The star closure of a subalgebra
- 67.24.2 The star subalgebra generated by a set
- 67.24.3 Complete lattice structure

### 67.25 A \*-algebra structure on the free algebra.

*Source:* `Mathlib.Algebra.Star.Free` (79 lines; 3 definitions/instances, 4 results; Eric Wieser)

### 67.26 Unitary elements of a star monoid

*Source:* `Mathlib.Algebra.Star.Unitary` (503 lines; 21 definitions/instances, 65 results; Shing Tak Lam, Frédéric Dupuis)

### 67.27 The ⋆-algebra automorphism given by a unitary element

*Source:* `Mathlib.Algebra.Star.UnitaryStarAlgAut` (110 lines; 1 definitions/instances, 10 results; Monica Omar)

### 67.28 Intrinsic star operation on linear maps

*Source:* `Mathlib.Algebra.Star.LinearMap` (310 lines; 7 definitions/instances, 32 results; Monica Omar)

## 68. Quadratic Algebra

### 68.1 Quadratic Algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Defs` (494 lines; 38 definitions/instances, 63 results; Yunzhou Xie, Kenny Lau, Jiayang Hong) · *cites* [bourbaki1989]

### 68.2 Quadratic algebras: involution, norm, trace, change of generator, etc.

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Basic` (655 lines; 18 definitions/instances, 65 results; Antoine Chambert-Loir)

### 68.3 Quadratic algebras are stable under base change

*Source:* `Mathlib.Algebra.QuadraticAlgebra.BaseChange` (83 lines; 3 definitions/instances, 2 results; Xavier Roblot)

### 68.4 Algebra homomorphisms between quadratic algebras

*Source:* `Mathlib.Algebra.QuadraticAlgebra.AlgHom` (124 lines; 0 definitions/instances, 12 results; Xavier Roblot)

### 68.5 Discriminant of a quadratic algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Discriminant` (280 lines; 4 definitions/instances, 26 results; Xavier Roblot)

### 68.6 Discr

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Discr` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 68.7 Quadratic algebras over `ℚ`

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Rat` (59 lines; 0 definitions/instances, 2 results; Xavier Roblot)

### 68.8 Quadratic Algebra

*Source:* `Mathlib.Algebra.QuadraticAlgebra.NormDeterminant` (48 lines; 0 definitions/instances, 1 results; Snir Broshi)

### 68.9 Integral elements of quadratic algebras

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Integral` (100 lines; 0 definitions/instances, 7 results; Xavier Roblot)

### 68.10 Quadratic algebras over `ℤ`

*Source:* `Mathlib.Algebra.QuadraticAlgebra.Int` (310 lines; 8 definitions/instances, 20 results; Xavier Roblot)

- 68.10.1 Maximality of the order

### 68.11 Quadratic algebras and quadratic extensions

*Source:* `Mathlib.Algebra.QuadraticAlgebra.IsQuadraticExtension` (68 lines; 1 definitions/instances, 1 results; Xavier Roblot)

## 69. Definition of Brauer group of a field K

### 69.1 Definition of Brauer group of a field K

*Source:* `Mathlib.Algebra.BrauerGroup.Defs` (104 lines; 5 definitions/instances, 4 results; Yunzhou Xie, Jujian Zhang)

## 70. Direct Sum

### 70.1 Direct sum

*Source:* `Mathlib.Algebra.DirectSum.Basic` (505 lines; 23 definitions/instances, 51 results; Kenny Lau)

### 70.2 Additively-graded multiplicative structures on `⨁ i, A i`

*Source:* `Mathlib.Algebra.DirectSum.Ring` (647 lines; 24 definitions/instances, 25 results; Eric Wieser)

- 70.2.1 Direct sums of subobjects
- 70.2.2 Typeclasses
- 70.2.3 Instances for `⨁ i, A i`
- 70.2.4 Instances for `A 0`
- 70.2.5 Concrete instances

### 70.3 Direct sum of additive characters

*Source:* `Mathlib.Algebra.DirectSum.AddChar` (43 lines; 1 definitions/instances, 1 results; Yaël Dillies)

### 70.4 Direct sum of modules

*Source:* `Mathlib.Algebra.DirectSum.Module` (607 lines; 22 definitions/instances, 71 results; Kenny Lau)

### 70.5 Decompositions of additive monoids, groups, and modules into direct sums

*Source:* `Mathlib.Algebra.DirectSum.Decomposition` (301 lines; 9 definitions/instances, 29 results; Eric Wieser, Jujian Zhang)

### 70.6 Results on direct sums and finitely supported functions.

*Source:* `Mathlib.Algebra.DirectSum.Finsupp` (67 lines; 1 definitions/instances, 4 results; Johannes Hölzl)

### 70.7 Additively-graded algebra structures on `⨁ i, A i`

*Source:* `Mathlib.Algebra.DirectSum.Algebra` (165 lines; 8 definitions/instances, 4 results; Eric Wieser)

- 70.7.1 Concrete instances

### 70.8 Internally graded rings and algebras

*Source:* `Mathlib.Algebra.DirectSum.Internal` (514 lines; 18 definitions/instances, 36 results; Eric Wieser, Kevin Buzzard, Jujian Zhang, Fangming Li)

- 70.8.1 Facts about grade zero
- 70.8.2 Gradings by canonically linearly ordered additive monoids

### 70.9 Decomposition of the identity of a semiring into orthogonal idempotents

*Source:* `Mathlib.Algebra.DirectSum.Idempotents` (62 lines; 1 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang, Andrew Yang)

### 70.10 Linear maps between direct sums

*Source:* `Mathlib.Algebra.DirectSum.LinearMap` (163 lines; 0 definitions/instances, 8 results; Oliver Nash)

## 71. GCDMonoid

### 71.1 Monoids with normalization functions, `gcd`, and `lcm`

*Source:* `Mathlib.Algebra.GCDMonoid.Basic` (1419 lines; 41 definitions/instances, 147 results; Johannes Hölzl, Jens Wagemaker)

### 71.2 `PUnit` is a GCD monoid

*Source:* `Mathlib.Algebra.GCDMonoid.PUnit` (57 lines; 2 definitions/instances, 3 results; Kenny Lau)

### 71.3 ℕ and ℤ are normalized GCD monoids.

*Source:* `Mathlib.Algebra.GCDMonoid.Nat` (180 lines; 6 definitions/instances, 21 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 71.4 GCD and LCM operations on multisets

*Source:* `Mathlib.Algebra.GCDMonoid.Multiset` (238 lines; 2 definitions/instances, 32 results; Aaron Anderson)

- 71.4.1 LCM
- 71.4.2 GCD

### 71.5 GCD and LCM operations on finsets

*Source:* `Mathlib.Algebra.GCDMonoid.Finset` (305 lines; 2 definitions/instances, 44 results; Aaron Anderson)

- 71.5.1 lcm
- 71.5.2 gcd

### 71.6 `Finset.lcm` lemmas

*Source:* `Mathlib.Algebra.GCDMonoid.FinsetLemmas` (77 lines; 0 definitions/instances, 7 results; Snir Broshi)

### 71.7 GCD domains are integrally closed

*Source:* `Mathlib.Algebra.GCDMonoid.IntegrallyClosed` (54 lines; 1 definitions/instances, 1 results; Andrew Yang)

## 72. Homology

### 72.1 Shapes of homological complexes

*Source:* `Mathlib.Algebra.Homology.ComplexShape` (208 lines; 11 definitions/instances, 7 results; Johan Commelin, Kim Morrison)

### 72.2 Embeddings of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Basic` (281 lines; 29 definitions/instances, 11 results; Joël Riou)

- 72.2.1 Description of the API

### 72.3 Complex shapes with no loop

*Source:* `Mathlib.Algebra.Homology.HasNoLoop` (73 lines; 6 definitions/instances, 5 results; Joël Riou)

### 72.4 Complex shapes for pages of spectral sequences

*Source:* `Mathlib.Algebra.Homology.SpectralSequence.ComplexShape` (56 lines; 2 definitions/instances, 2 results; Joël Riou)

### 72.5 Short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Basic` (325 lines; 30 definitions/instances, 14 results; Joël Riou)

### 72.6 Short complexes in functor categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.FunctorEquivalence` (85 lines; 5 definitions/instances, 0 results; Joël Riou)

### 72.7 Left Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.LeftHomology` (1094 lines; 77 definitions/instances, 73 results; Joël Riou)

### 72.8 Right Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.RightHomology` (1387 lines; 93 definitions/instances, 101 results; Joël Riou)

### 72.9 Homology of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Homology` (1268 lines; 84 definitions/instances, 83 results; Joël Riou)

### 72.10 Quasi-isomorphisms of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.QuasiIso` (192 lines; 4 definitions/instances, 18 results; Joël Riou)

### 72.11 Quasi-isomorphisms of short complexes are stable under retracts

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Retract` (45 lines; 0 definitions/instances, 1 results; Joël Riou)

### 72.12 The homology functor as a cokernel and as a kernel

*Source:* `Mathlib.Algebra.Homology.ShortComplex.HomologyCofork` (104 lines; 8 definitions/instances, 0 results; Joël Riou)

### 72.13 Functors which preserves homology

*Source:* `Mathlib.Algebra.Homology.ShortComplex.PreservesHomology` (865 lines; 40 definitions/instances, 46 results; Joël Riou)

### 72.14 Relation between pullback/pushout squares and kernel/cokernel sequences

*Source:* `Mathlib.Algebra.Homology.CommSq` (200 lines; 8 definitions/instances, 2 results; Joël Riou)

### 72.15 Limits and colimits in the category of short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Limits` (304 lines; 42 definitions/instances, 0 results; Joël Riou)

### 72.16 Signs in constructions on homological complexes

*Source:* `Mathlib.Algebra.Homology.ComplexShapeSigns` (392 lines; 22 definitions/instances, 25 results; Joël Riou)

### 72.17 Homology of preadditive categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Preadditive` (750 lines; 38 definitions/instances, 54 results; Joël Riou)

### 72.18 Homology of linear categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Linear` (226 lines; 12 definitions/instances, 13 results; Joël Riou)

### 72.19 Relation between pullback/pushout squares and kernel/cokernel sequences

*Source:* `Mathlib.Algebra.Homology.Square` (77 lines; 6 definitions/instances, 0 results; Joël Riou)

### 72.20 Image-to-kernel comparison maps

*Source:* `Mathlib.Algebra.Homology.ImageToKernel` (184 lines; 5 definitions/instances, 13 results; Kim Morrison)

### 72.21 Homological complexes.

*Source:* `Mathlib.Algebra.Homology.HomologicalComplex` (883 lines; 41 definitions/instances, 67 results; Johan Commelin, Kim Morrison)

### 72.22 Homological complexes in full subcategories

*Source:* `Mathlib.Algebra.Homology.FullSubcategory` (47 lines; 2 definitions/instances, 0 results; Joël Riou)

### 72.23 Bicomplexes

*Source:* `Mathlib.Algebra.Homology.HomologicalBicomplex` (217 lines; 13 definitions/instances, 8 results; Kim Morrison, Joël Riou)

### 72.24 Homological complexes supported in a single degree

*Source:* `Mathlib.Algebra.Homology.Single` (326 lines; 15 definitions/instances, 21 results; Kim Morrison)

### 72.25 Augmentation and truncation of `ℕ`-indexed (co)chain complexes.

*Source:* `Mathlib.Algebra.Homology.Augment` (323 lines; 12 definitions/instances, 22 results; Kim Morrison)

### 72.26 Boundary of an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Boundary` (206 lines; 2 definitions/instances, 18 results; Joël Riou)

### 72.27 Homological complexes are differential graded objects.

*Source:* `Mathlib.Algebra.Homology.DifferentialObject` (145 lines; 6 definitions/instances, 5 results; Kim Morrison)

### 72.28 A homological complex lying in two degrees

*Source:* `Mathlib.Algebra.Homology.Double` (219 lines; 9 definitions/instances, 8 results; Joël Riou)

### 72.29 Abelian categories have homology

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Abelian` (351 lines; 19 definitions/instances, 12 results; Joël Riou)

### 72.30 Limits and colimits in the category of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexLimits` (230 lines; 24 definitions/instances, 2 results; Joël Riou)

### 72.31 Kernels and cokernels in categories of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexKernels` (55 lines; 0 definitions/instances, 4 results; Joël Riou)

### 72.32 Exact short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Exact` (1009 lines; 34 definitions/instances, 86 results; Joël Riou)

### 72.33 Short exact short complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ShortExact` (234 lines; 7 definitions/instances, 15 results; Joël Riou)

### 72.34 Pulling back a short complex

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Pullback` (72 lines; 3 definitions/instances, 1 results; Joël Riou, Blake Farman)

### 72.35 Pushing out a short complex

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Pushout` (72 lines; 3 definitions/instances, 1 results; Joël Riou, Blake Farman)

### 72.36 Exact sequences

*Source:* `Mathlib.Algebra.Homology.ExactSequence` (338 lines; 12 definitions/instances, 30 results; Joël Riou)

### 72.37 Exact sequences with four terms

*Source:* `Mathlib.Algebra.Homology.ExactSequenceFour` (224 lines; 8 definitions/instances, 9 results; Joël Riou)

### 72.38 The snake lemma

*Source:* `Mathlib.Algebra.Homology.ShortComplex.SnakeLemma` (546 lines; 44 definitions/instances, 43 results; Joël Riou)

### 72.39 Homology is an additive functor

*Source:* `Mathlib.Algebra.Homology.Additive` (347 lines; 23 definitions/instances, 19 results; Kim Morrison)

### 72.40 Spectral objects in abelian categories

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Basic` (241 lines; 8 definitions/instances, 16 results; Joël Riou) · *cites* [verdier1996]

### 72.41 The restriction functor of an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Restriction` (96 lines; 6 definitions/instances, 4 results; Joël Riou)

### 72.42 Binary biproducts of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexBiprod` (155 lines; 6 definitions/instances, 17 results; Joël Riou)

### 72.43 Shapes of spectral sequences obtained from a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.HasSpectralSequence` (476 lines; 12 definitions/instances, 15 results; Joël Riou)

### 72.44 The category of homological complexes is linear

*Source:* `Mathlib.Algebra.Homology.Linear` (59 lines; 4 definitions/instances, 2 results; Joël Riou)

### 72.45 Exact functors

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ExactFunctor` (255 lines; 0 definitions/instances, 9 results; Joël Riou, Jujian Zhang)

### 72.46 Kernel and cokernel of the differential of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Cycles` (500 lines; 28 definitions/instances, 32 results; Joël Riou) · *cites* [verdier1996]

### 72.47 The short complexes attached to homological complexes

*Source:* `Mathlib.Algebra.Homology.ShortComplex.HomologicalComplex` (965 lines; 76 definitions/instances, 77 results; Joël Riou)

### 72.48 THe category of homological complexes is abelian

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexAbelian` (131 lines; 9 definitions/instances, 4 results; Joël Riou)

### 72.49 Left resolutions

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Basic` (193 lines; 7 definitions/instances, 10 results; Joël Riou)

### 72.50 The homology of single complexes

*Source:* `Mathlib.Algebra.Homology.SingleHomology` (204 lines; 5 definitions/instances, 21 results; Joël Riou)

### 72.51 Spectral objects in abelian categories

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Page` (888 lines; 37 definitions/instances, 49 results; Joël Riou) · *cites* [verdier1996]

### 72.52 Transport left resolutions along equivalences

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Transport` (61 lines; 2 definitions/instances, 0 results; Joël Riou)

### 72.53 Refinements

*Source:* `Mathlib.Algebra.Homology.Refinements` (106 lines; 0 definitions/instances, 9 results; Joël Riou)

### 72.54 Differentials of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Differentials` (248 lines; 3 definitions/instances, 13 results; Joël Riou) · *cites* [verdier1996]

### 72.55 Spectral sequences

*Source:* `Mathlib.Algebra.Homology.SpectralSequence.Basic` (138 lines; 12 definitions/instances, 1 results; Joël Riou)

### 72.56 The homology of a restriction

*Source:* `Mathlib.Algebra.Homology.Embedding.RestrictionHomology` (179 lines; 4 definitions/instances, 9 results; Joël Riou)

### 72.57 Connecting a chain complex and a cochain complex

*Source:* `Mathlib.Algebra.Homology.Embedding.Connect` (248 lines; 9 definitions/instances, 15 results; Joël Riou)

### 72.58 Induced morphisms that are epi or mono

*Source:* `Mathlib.Algebra.Homology.SpectralObject.EpiMono` (270 lines; 7 definitions/instances, 18 results; Joël Riou) · *cites* [verdier1996]

### 72.59 The homology of the differentials of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.Homology` (161 lines; 7 definitions/instances, 3 results; Joël Riou)

### 72.60 Chain homotopies

*Source:* `Mathlib.Algebra.Homology.Homotopy` (902 lines; 42 definitions/instances, 52 results; Kim Morrison)

### 72.61 Left resolutions which preserve the zero object

*Source:* `Mathlib.Algebra.Homology.LeftResolution.Reduced` (132 lines; 13 definitions/instances, 1 results; Joël Riou)

### 72.62 Basic definitions for factorization lemmas

*Source:* `Mathlib.Algebra.Homology.Factorizations.Basic` (71 lines; 3 definitions/instances, 2 results; Joël Riou)

### 72.63 The homology sequence

*Source:* `Mathlib.Algebra.Homology.HomologySequence` (362 lines; 9 definitions/instances, 19 results; Joël Riou)

### 72.64 The homotopy cofiber of a morphism of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCofiber` (767 lines; 33 definitions/instances, 49 results; Joël Riou)

### 72.65 Quasi-isomorphisms

*Source:* `Mathlib.Algebra.Homology.QuasiIso` (363 lines; 19 definitions/instances, 27 results; Kim Morrison, Joël Riou)

### 72.66 Limits of degreewise eventually constant systems

*Source:* `Mathlib.Algebra.Homology.HomologicalComplexLimitsEventuallyConstant` (61 lines; 0 definitions/instances, 2 results; Joël Riou)

### 72.67 The homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory` (352 lines; 34 definitions/instances, 15 results; Kim Morrison)

### 72.68 Opposite categories of complexes

*Source:* `Mathlib.Algebra.Homology.Opposite` (457 lines; 37 definitions/instances, 21 results; Johan Commelin, Amelia Livingston, Joël Riou)

### 72.69 Complexes in functor categories

*Source:* `Mathlib.Algebra.Homology.Functor` (117 lines; 2 definitions/instances, 3 results; Johan Commelin, Joël Riou)

### 72.70 Support of homological complexes

*Source:* `Mathlib.Algebra.Homology.Embedding.IsSupported` (170 lines; 8 definitions/instances, 12 results; Joël Riou)

### 72.71 Opposite categories of cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexOpposite` (199 lines; 9 definitions/instances, 4 results; Joël Riou)

### 72.72 The extension of a homological complex by an embedding of complex shapes

*Source:* `Mathlib.Algebra.Homology.Embedding.Extend` (393 lines; 20 definitions/instances, 23 results; Joël Riou)

### 72.73 Homology of the extension of a homological complex

*Source:* `Mathlib.Algebra.Homology.Embedding.ExtendHomology` (428 lines; 18 definitions/instances, 22 results; Joël Riou)

### 72.74 Extension of degreewise splittings

*Source:* `Mathlib.Algebra.Homology.Embedding.Splitting` (48 lines; 1 definitions/instances, 1 results; Joël Riou)

### 72.75 The homotopy fiber of a morphism of homological complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyFiber` (207 lines; 16 definitions/instances, 7 results; Joël Riou)

### 72.76 The stupid truncation of homological complexes

*Source:* `Mathlib.Algebra.Homology.Embedding.StupidTrunc` (323 lines; 20 definitions/instances, 20 results; Joël Riou)

### 72.77 Relations between `extend` and `restriction`

*Source:* `Mathlib.Algebra.Homology.Embedding.HomEquiv` (222 lines; 7 definitions/instances, 14 results; Joël Riou)

### 72.78 The canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncGE` (437 lines; 26 definitions/instances, 19 results; Joël Riou)

### 72.79 The canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncLE` (253 lines; 22 definitions/instances, 12 results; Joël Riou)

### 72.80 Consequences of the homology sequence

*Source:* `Mathlib.Algebra.Homology.HomologySequenceLemmas` (239 lines; 5 definitions/instances, 13 results; Joël Riou)

### 72.81 The total complex of a bicomplex

*Source:* `Mathlib.Algebra.Homology.TotalComplex` (462 lines; 12 definitions/instances, 38 results; Joël Riou)

### 72.82 The action of a bifunctor on homological complexes

*Source:* `Mathlib.Algebra.Homology.Bifunctor` (300 lines; 14 definitions/instances, 17 results; Joël Riou)

### 72.83 The extension functor on the homotopy categories

*Source:* `Mathlib.Algebra.Homology.Embedding.ExtendHomotopy` (236 lines; 9 definitions/instances, 8 results; Joël Riou)

### 72.84 The symmetry of the total complex of a bicomplex

*Source:* `Mathlib.Algebra.Homology.TotalComplexSymmetry` (156 lines; 4 definitions/instances, 8 results; Joël Riou)

### 72.85 The homology of a canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncGEHomology` (244 lines; 6 definitions/instances, 10 results; Joël Riou)

### 72.86 Action of the flip of a bifunctor on homological complexes

*Source:* `Mathlib.Algebra.Homology.BifunctorFlip` (84 lines; 2 definitions/instances, 5 results; Joël Riou)

### 72.87 The associator for actions of bifunctors on homological complexes

*Source:* `Mathlib.Algebra.Homology.BifunctorAssociator` (816 lines; 25 definitions/instances, 35 results; Joël Riou)

### 72.88 The spectral sequence of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.SpectralSequence` (694 lines; 23 definitions/instances, 17 results; Joël Riou)

- 72.88.1 Outline of the construction
- 72.88.2 Spectral objects indexed by `EInt`.

### 72.89 The first page of the spectral sequence of a spectral object

*Source:* `Mathlib.Algebra.Homology.SpectralObject.FirstPage` (137 lines; 5 definitions/instances, 3 results; Joël Riou)

### 72.90 The category of homological complexes up to quasi-isomorphisms

*Source:* `Mathlib.Algebra.Homology.Localization` (423 lines; 24 definitions/instances, 15 results; Joël Riou)

### 72.91 The monoidal category structure on homological complexes

*Source:* `Mathlib.Algebra.Homology.Monoidal` (332 lines; 24 definitions/instances, 6 results; Joël Riou, Kim Morrison)

### 72.92 Precylinder and pre-path objects in the category of homological complexes

*Source:* `Mathlib.Algebra.Homology.Precylinder` (52 lines; 2 definitions/instances, 0 results; Joël Riou)

### 72.93 The homology of a canonical truncation

*Source:* `Mathlib.Algebra.Homology.Embedding.TruncLEHomology` (169 lines; 7 definitions/instances, 12 results; Joël Riou)

### 72.94 Complementary embeddings

*Source:* `Mathlib.Algebra.Homology.Embedding.AreComplementary` (333 lines; 12 definitions/instances, 27 results; Joël Riou)

### 72.95 Homological complexes in a Grothendieck abelian category

*Source:* `Mathlib.Algebra.Homology.GrothendieckAbelian` (81 lines; 5 definitions/instances, 0 results; Joël Riou)

### 72.96 Homology and exactness of short complexes of abelian groups

*Source:* `Mathlib.Algebra.Homology.ShortComplex.Ab` (174 lines; 4 definitions/instances, 12 results; Joël Riou)

### 72.97 The action of a bifunctor on homological complexes factors through homotopies

*Source:* `Mathlib.Algebra.Homology.BifunctorHomotopy` (225 lines; 4 definitions/instances, 5 results; Joël Riou)

### 72.98 The shift on cochain complexes and on the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Shift` (323 lines; 23 definitions/instances, 18 results; Joël Riou)

### 72.99 Single functors from the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.SingleFunctors` (151 lines; 13 definitions/instances, 2 results; Joël Riou)

### 72.100 The alternating constant complex

*Source:* `Mathlib.Algebra.Homology.AlternatingConst` (217 lines; 13 definitions/instances, 5 results; Andrew Yang)

### 72.101 Behaviour of the total complex with respect to shifts

*Source:* `Mathlib.Algebra.Homology.TotalComplexShift` (379 lines; 13 definitions/instances, 14 results; Joël Riou)

### 72.102 Euler characteristic of homological complexes

*Source:* `Mathlib.Algebra.Homology.EulerCharacteristic` (178 lines; 10 definitions/instances, 7 results; Jesse Alama)

- 72.102.1 Junk values

### 72.103 Behavior of the action of a bifunctor on cochain complexes with respect to shifts

*Source:* `Mathlib.Algebra.Homology.BifunctorShift` (311 lines; 14 definitions/instances, 9 results; Joël Riou)

### 72.104 Compatibilities of the homology functor with the shift

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ShiftSequence` (210 lines; 7 definitions/instances, 11 results; Joël Riou)

### 72.105 Exactness of short complexes in concrete abelian categories

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ConcreteCategory` (193 lines; 1 definitions/instances, 12 results; Joël Riou)

### 72.106 Homology and exactness of short complexes of modules

*Source:* `Mathlib.Algebra.Homology.ShortComplex.ModuleCat` (278 lines; 11 definitions/instances, 27 results; Joël Riou)

### 72.107 Truncations on cochain complexes indexed by the integers.

*Source:* `Mathlib.Algebra.Homology.Embedding.CochainComplex` (507 lines; 32 definitions/instances, 42 results; Joël Riou)

### 72.108 Bounded above cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexMinus` (245 lines; 22 definitions/instances, 8 results; Joël Riou)

### 72.109 Bounded below cochain complexes

*Source:* `Mathlib.Algebra.Homology.CochainComplexPlus` (245 lines; 22 definitions/instances, 8 results; Joël Riou)

### 72.110 Homology of complexes in concrete categories

*Source:* `Mathlib.Algebra.Homology.ConcreteCategory` (130 lines; 1 definitions/instances, 4 results; Joël Riou)

### 72.111 The cochain complex of homomorphisms between cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplex` (993 lines; 34 definitions/instances, 101 results; Joël Riou) · *cites* [conrad2000]

### 72.112 Construction of cochains by induction

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexInduction` (86 lines; 3 definitions/instances, 2 results; Joël Riou)

### 72.113 Lifting properties in cochain complexes

*Source:* `Mathlib.Algebra.Homology.ModelCategory.Lifting` (177 lines; 4 definitions/instances, 6 results; Joël Riou)

### 72.114 The mapping cone of a morphism of cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.MappingCone` (661 lines; 17 definitions/instances, 58 results; Joël Riou)

### 72.115 Shifting cochains

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexShift` (610 lines; 20 definitions/instances, 53 results; Joël Riou) · *cites* [conrad2000]

### 72.116 The pretriangulated structure on the homotopy category of complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Pretriangulated` (505 lines; 18 definitions/instances, 20 results; Joël Riou) · *cites* [verdier1996], [conrad2000]

### 72.117 Degreewise split exact sequences of cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.DegreewiseSplit` (263 lines; 12 definitions/instances, 8 results; Joël Riou)

### 72.118 The mapping cocone

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.MappingCocone` (323 lines; 13 definitions/instances, 22 results; Joël Riou)

### 72.119 The triangulated structure on the homotopy category of complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Triangulated` (214 lines; 7 definitions/instances, 7 results; Joël Riou)

### 72.120 Cohomology of the hom complex

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexCohomology` (319 lines; 17 definitions/instances, 15 results; Joël Riou)

### 72.121 Cochains from or to single complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexSingle` (437 lines; 8 definitions/instances, 46 results; Joël Riou)

### 72.122 Homotopy equivalences between chain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ChainComplex` (61 lines; 0 definitions/instances, 2 results; Joël Riou)

### 72.123 Conditions under which the complex of morphisms is bounded below

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomComplexIsStrictlyGE` (54 lines; 1 definitions/instances, 2 results; Joël Riou)

### 72.124 The spectral object with values in the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.SpectralObject` (64 lines; 2 definitions/instances, 0 results; Joël Riou)

### 72.125 The homological functor

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.HomologicalFunctor` (44 lines; 1 definitions/instances, 0 results; Joël Riou)

### 72.126 The triangulated subcategory of acyclic complex in the homotopy category

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Acyclic` (82 lines; 4 definitions/instances, 4 results; Joël Riou)

### 72.127 The mapping cone of a monomorphism, up to a quasi-isomorphism

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.ShortExact` (187 lines; 1 definitions/instances, 9 results; Joël Riou)

### 72.128 Factorization lemma

*Source:* `Mathlib.Algebra.Homology.Factorizations.CM5b` (134 lines; 11 definitions/instances, 4 results; Joël Riou)

### 72.129 The derived category of an abelian category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Basic` (290 lines; 36 definitions/instances, 9 results; Joël Riou) · *cites* [verdier1996], [hovey-2001]

- 72.129.1 TODO (@joelriou)

### 72.130 The homology sequence

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.HomologySequence` (282 lines; 7 definitions/instances, 24 results; Joël Riou)

### 72.131 The distinguished triangle attached to a short exact sequence of cochain complexes

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.ShortExact` (122 lines; 4 definitions/instances, 3 results; Joël Riou)

### 72.132 The distinguished triangle of a short exact sequence in an abelian category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.SingleTriangle` (106 lines; 4 definitions/instances, 2 results; Joël Riou)

### 72.133 The derived category of a linear abelian category is linear

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Linear` (46 lines; 5 definitions/instances, 0 results; Joël Riou)

### 72.134 An exact functor induces a functor on derived categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.ExactFunctor` (318 lines; 23 definitions/instances, 12 results; Joël Riou)

### 72.135 Calculus of fractions in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Fractions` (198 lines; 2 definitions/instances, 7 results; Joël Riou)

### 72.136 K-injective cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.KInjective` (195 lines; 4 definitions/instances, 10 results; Joël Riou) · *cites* [spaltenstein1988]

- 72.136.1 TODO (@joelriou)

### 72.137 Cohomology of `HomComplex` and morphisms in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.SmallShiftedHom` (94 lines; 2 definitions/instances, 3 results; Joël Riou)

### 72.138 The fully faithful embedding of the abelian category in its derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.FullyFaithful` (65 lines; 3 definitions/instances, 0 results; Joël Riou)

### 72.139 K-projective cochain complexes

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.KProjective` (131 lines; 4 definitions/instances, 8 results; Joël Riou) · *cites* [spaltenstein1988]

- 72.139.1 TODO (@joelriou)

### 72.140 Ext groups in abelian categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Basic` (565 lines; 24 definitions/instances, 39 results; Joël Riou)

### 72.141 The canonical t-structure on the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.TStructure` (218 lines; 13 definitions/instances, 10 results; Joël Riou)

### 72.142 The Ext class of a short exact sequence

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.ExtClass` (136 lines; 2 definitions/instances, 9 results; Joël Riou)

### 72.143 Ext-modules in linear categories

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Linear` (198 lines; 12 definitions/instances, 9 results; Joël Riou)

### 72.144 Morphisms between bounded complexes are small

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.TStructure` (69 lines; 1 definitions/instances, 1 results; Joël Riou)

### 72.145 The triangulated subcategory of bounded below cochain complexes up to homotopy

*Source:* `Mathlib.Algebra.Homology.HomotopyCategory.Plus` (427 lines; 36 definitions/instances, 11 results; Joël Riou)

### 72.146 Factorization lemma

*Source:* `Mathlib.Algebra.Homology.Factorizations.CM5a` (694 lines; 39 definitions/instances, 40 results; Joël Riou)

### 72.147 Map between Ext groups induced by an exact functor

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.Map` (281 lines; 4 definitions/instances, 19 results; Nailin Guan, Jingting Wang, Joël Riou)

- 72.147.1 Main definitions and results

### 72.148 Adjunctions between exact functors and Ext-groups

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.MapAdjunction` (150 lines; 2 definitions/instances, 12 results; Joël Riou)

### 72.149 Morphisms to K-injective complexes in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.KInjective` (106 lines; 1 definitions/instances, 4 results; Joël Riou)

### 72.150 Morphisms from K-projective complexes in the derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.KProjective` (111 lines; 1 definitions/instances, 4 results; Joël Riou)

### 72.151 The model category structure on bounded below complexes

*Source:* `Mathlib.Algebra.Homology.ModelCategory.Injective` (208 lines; 9 definitions/instances, 5 results; Joël Riou) · *cites* [Quillen1967]

### 72.152 Long exact sequences of `Ext`-groups

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.ExactSequences` (359 lines; 3 definitions/instances, 24 results; Joël Riou) · *cites* [conrad2000]

### 72.153 Smallness of Ext-groups from the existence of enough injectives

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.EnoughInjectives` (145 lines; 0 definitions/instances, 5 results; Joël Riou)

### 72.154 Smallness of Ext-groups from the existence of enough projectives

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.EnoughProjectives` (157 lines; 0 definitions/instances, 6 results; Joël Riou)

### 72.155 Computing `Ext` groups using a projective resolution

*Source:* `Mathlib.Algebra.Homology.LinearYonedaObj` (153 lines; 6 definitions/instances, 1 results; Kim Morrison, Adam Topaz, Joël Riou)

### 72.156 Bijections Between Ext

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Ext.MapBijective` (86 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 72.157 The bounded below derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.Plus` (287 lines; 32 definitions/instances, 8 results; Joël Riou)

### 72.158 Local cohomology.

*Source:* `Mathlib.Algebra.Homology.LocalCohomology` (271 lines; 20 definitions/instances, 0 results; Emily Witt, Kim Morrison, Jake Levinson, Sam van Gool)

### 72.159 The injective derivability structure

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.DerivabilityStructureInjectives` (380 lines; 28 definitions/instances, 5 results; Joël Riou)

### 72.160 The right derived functor on the bounded below derived category

*Source:* `Mathlib.Algebra.Homology.DerivedCategory.RightDerivedFunctorPlus` (247 lines; 13 definitions/instances, 11 results; Joël Riou)

## 73. Polynomial

### 73.1 Cancel the leading terms of two polynomials

*Source:* `Mathlib.Algebra.Polynomial.CancelLeads` (93 lines; 1 definitions/instances, 4 results; Aaron Anderson)

- 73.1.1 Definition

### 73.2 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Basic` (1080 lines; 13 definitions/instances, 207 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

- 73.2.1 Implementation
- 73.2.2 Conversions to and from `AddMonoidAlgebra`

### 73.3 Basis of a polynomial ring

*Source:* `Mathlib.Algebra.Polynomial.Basis` (36 lines; 1 definitions/instances, 1 results; Jz Pan)

### 73.4 Evaluating a polynomial

*Source:* `Mathlib.Algebra.Polynomial.Eval.Defs` (793 lines; 12 definitions/instances, 143 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.5 Univariate monomials

*Source:* `Mathlib.Algebra.Polynomial.Monomial` (69 lines; 1 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.6 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Coeff` (368 lines; 5 definitions/instances, 58 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.7 Evaluation of polynomials in an algebra

*Source:* `Mathlib.Algebra.Polynomial.Eval.Algebra` (66 lines; 0 definitions/instances, 3 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.8 Degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Defs` (573 lines; 6 definitions/instances, 113 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.9 Evaluation of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Eval.Coeff` (237 lines; 1 definitions/instances, 29 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.10 Degree of univariate monomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Monomial` (52 lines; 0 definitions/instances, 3 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.11 Lemmas for calculating the degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Operations` (823 lines; 3 definitions/instances, 136 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.12 Univariate polynomials form a domain

*Source:* `Mathlib.Algebra.Polynomial.Degree.Domain` (97 lines; 0 definitions/instances, 10 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.13 Degree and support of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Support` (139 lines; 0 definitions/instances, 20 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.14 Results on polynomials of specific small degrees

*Source:* `Mathlib.Algebra.Polynomial.Degree.SmallDegree` (155 lines; 0 definitions/instances, 28 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.15 Trailing degree of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.TrailingDegree` (474 lines; 6 definitions/instances, 76 results; Damiano Testa)

### 73.16 Evaluating polynomials and scalar multiplication

*Source:* `Mathlib.Algebra.Polynomial.Eval.SMul` (98 lines; 1 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.17 Degree of polynomials that are units

*Source:* `Mathlib.Algebra.Polynomial.Degree.Units` (101 lines; 0 definitions/instances, 13 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.18 The derivative map on polynomials

*Source:* `Mathlib.Algebra.Polynomial.Derivative` (808 lines; 2 definitions/instances, 103 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.19 Evaluation of polynomials in subrings

*Source:* `Mathlib.Algebra.Polynomial.Eval.Subring` (61 lines; 0 definitions/instances, 4 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.20 Evaluation of polynomials and degrees

*Source:* `Mathlib.Algebra.Polynomial.Eval.Degree` (255 lines; 1 definitions/instances, 23 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.21 Theory of degrees of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Degree.Lemmas` (509 lines; 0 definitions/instances, 70 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.22 Mapping irreducible polynomials

*Source:* `Mathlib.Algebra.Polynomial.Eval.Irreducible` (58 lines; 0 definitions/instances, 1 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.23 Cardinality of Polynomial Ring

*Source:* `Mathlib.Algebra.Polynomial.Cardinal` (40 lines; 0 definitions/instances, 2 results; Chris Hughes, Junyan Xu)

### 73.24 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Identities` (118 lines; 5 definitions/instances, 2 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.25 Erase the leading term of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.EraseLead` (486 lines; 1 definitions/instances, 52 results; Damiano Testa, Alex Meiburg)

- 73.25.1 Definition

### 73.26 Induction on polynomials

*Source:* `Mathlib.Algebra.Polynomial.Inductions` (244 lines; 4 definitions/instances, 17 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Damiano Testa, Jens Wagemaker)

### 73.27 Reverse of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Reverse` (362 lines; 4 definitions/instances, 52 results; Damiano Testa)

### 73.28 A list of coefficients of a polynomial

*Source:* `Mathlib.Algebra.Polynomial.CoeffList` (300 lines; 2 definitions/instances, 25 results; Alex Meiburg)

- 73.28.1 Definition
- 73.28.2 Polynomials from coefficient lists

### 73.29 "Mirror" of a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Mirror` (220 lines; 1 definitions/instances, 22 results; Thomas Browning)

### 73.30 Theory of monic polynomials

*Source:* `Mathlib.Algebra.Polynomial.Monic` (597 lines; 3 definitions/instances, 74 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.31 Lemmas for the interaction between polynomials and `∑` and `∏`.

*Source:* `Mathlib.Algebra.Polynomial.BigOperators` (420 lines; 0 definitions/instances, 41 results; Aaron Anderson, Jalex Stark)

### 73.32 Denominators of evaluation of polynomials at ratios

*Source:* `Mathlib.Algebra.Polynomial.DenomsClearable` (109 lines; 1 definitions/instances, 6 results; Damiano Testa)

### 73.33 Unit Trinomials

*Source:* `Mathlib.Algebra.Polynomial.UnitTrinomial` (315 lines; 2 definitions/instances, 25 results; Thomas Browning)

### 73.34 Division of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Div` (859 lines; 4 definitions/instances, 94 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.35 Hasse derivative of polynomials

*Source:* `Mathlib.Algebra.Polynomial.HasseDeriv` (253 lines; 1 definitions/instances, 18 results; Johan Commelin)

### 73.36 `Polynomial.ofFn` and `Polynomial.toFn`

*Source:* `Mathlib.Algebra.Polynomial.OfFn` (116 lines; 2 definitions/instances, 13 results; Fabrizio Barroero)

### 73.37 Partial fractions

*Source:* `Mathlib.Algebra.Polynomial.PartialFractions` (514 lines; 0 definitions/instances, 12 results; Kevin Buzzard, Sidharth Hariharan, Aaron Liu)

- 73.37.1 Naming

### 73.38 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.AlgebraMap` (780 lines; 14 definitions/instances, 109 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.39 Scalar-multiple polynomial evaluation

*Source:* `Mathlib.Algebra.Polynomial.Smeval` (329 lines; 3 definitions/instances, 35 results; Scott Carnahan)

### 73.40 Bounding the coefficients of the quotient and remainder of polynomials

*Source:* `Mathlib.Algebra.Polynomial.CoeffMem` (125 lines; 0 definitions/instances, 4 results; Yaël Dillies, Andrew Yang)

### 73.41 Monic polynomials of given degree

*Source:* `Mathlib.Algebra.Polynomial.Degree.IsMonicOfDegree` (294 lines; 1 definitions/instances, 31 results; Michael Stoll)

### 73.42 Polynomials that lift

*Source:* `Mathlib.Algebra.Polynomial.Lifts` (240 lines; 2 definitions/instances, 23 results; Riccardo Brasca)

### 73.43 Sum of iterated derivatives

*Source:* `Mathlib.Algebra.Polynomial.SumIteratedDerivative` (266 lines; 1 definitions/instances, 16 results; Yuyang Zhao)

### 73.44 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.RingDivision` (371 lines; 2 definitions/instances, 39 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Johan Commelin)

### 73.45 Taylor expansions of polynomials

*Source:* `Mathlib.Algebra.Polynomial.Taylor` (228 lines; 3 definitions/instances, 35 results; Johan Commelin)

### 73.46 Group action on rings applied to polynomials

*Source:* `Mathlib.Algebra.Polynomial.GroupRingAction` (136 lines; 3 definitions/instances, 10 results; Kenny Lau)

### 73.47 Laurent polynomials

*Source:* `Mathlib.Algebra.Polynomial.Laurent` (697 lines; 16 definitions/instances, 88 results; Damiano Testa)

- 73.47.1 The functions `C` and `T`.

### 73.48 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Roots` (1052 lines; 9 definitions/instances, 155 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Johan Commelin)

### 73.49 Action of the polynomial ring on module induced by an algebra element.

*Source:* `Mathlib.Algebra.Polynomial.Module.AEval` (216 lines; 15 definitions/instances, 14 results; Richard M. Hill)

### 73.50 Polynomial module

*Source:* `Mathlib.Algebra.Polynomial.Module.Basic` (397 lines; 20 definitions/instances, 48 results; Andrew Yang)

### 73.51 PolynomialModule is isomorphic to a tensor product

*Source:* `Mathlib.Algebra.Polynomial.Module.TensorProduct` (49 lines; 1 definitions/instances, 0 results; George McNinch)

### 73.52 Descartes' Rule of Signs

*Source:* `Mathlib.Algebra.Polynomial.RuleOfSigns` (362 lines; 1 definitions/instances, 14 results; Alex Meiburg)

- 73.52.1 Main theorem

### 73.53 Derivations of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Derivation` (155 lines; 4 definitions/instances, 11 results; Kevin Buzzard, Richard M. Hill)

### 73.54 Roots of Laurent polynomials

*Source:* `Mathlib.Algebra.Polynomial.Laurent.Roots` (59 lines; 0 definitions/instances, 2 results; Riccardo Brasca)

### 73.55 Theory of univariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.FieldDivision` (813 lines; 7 definitions/instances, 111 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 73.56 Polynomials of specific degree

*Source:* `Mathlib.Algebra.Polynomial.SpecificDegree` (73 lines; 0 definitions/instances, 3 results; Anne Baanen, Alex J. Best)

### 73.57 Sturm sequences

*Source:* `Mathlib.Algebra.Polynomial.Sturm.Sequence` (148 lines; 1 definitions/instances, 10 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira) · *cites* [basu2006], [li2014]

### 73.58 Absolute value on polynomials over a finite field.

*Source:* `Mathlib.Algebra.Polynomial.Degree.CardPowDegree` (103 lines; 1 definitions/instances, 4 results; Anne Baanen)

### 73.59 Split polynomials

*Source:* `Mathlib.Algebra.Polynomial.Splits` (675 lines; 2 definitions/instances, 99 results; Thomas Browning, Chris Hughes)

### 73.60 Polynomial sequences

*Source:* `Mathlib.Algebra.Polynomial.Sequence` (218 lines; 3 definitions/instances, 12 results; Aaron Hill, Julian Berman, Austin Letson, Matej Penciak)

### 73.61 Expand a polynomial by a factor of p, so `∑ aₙ xⁿ` becomes `∑ aₙ xⁿᵖ`.

*Source:* `Mathlib.Algebra.Polynomial.Expand` (332 lines; 2 definitions/instances, 43 results; Kenny Lau)

### 73.62 Homogenize a univariate polynomial

*Source:* `Mathlib.Algebra.Polynomial.Homogenize` (301 lines; 3 definitions/instances, 33 results; Yury Kudryashov)

### 73.63 Polynomial modules in finite dimensions

*Source:* `Mathlib.Algebra.Polynomial.Module.FiniteDimensional` (52 lines; 0 definitions/instances, 2 results; Oliver Nash)

### 73.64 Bivariate polynomials

*Source:* `Mathlib.Algebra.Polynomial.Bivariate` (393 lines; 8 definitions/instances, 59 results; Junyan Xu)

## 74. Order

### 74.1 Interaction between `Sum.elim`, `≤`, and `0` or `1`

*Source:* `Mathlib.Algebra.Order.Sum` (35 lines; 0 definitions/instances, 2 results; Martin Dvorak)

### 74.2 Typeclass expressing `0 ≤ 1`.

*Source:* `Mathlib.Algebra.Order.ZeroLEOne` (69 lines; 8 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.3 Typeclasses expressing `IsBot 1` and `IsBot 0`

*Source:* `Mathlib.Algebra.Order.IsBotOne` (221 lines; 8 definitions/instances, 28 results; Violeta Hernández Palacios)

### 74.4 Lattice structures on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Lattice` (66 lines; 8 definitions/instances, 1 results; Floris van Doorn)

### 74.5 Bernoulli's inequality

*Source:* `Mathlib.Algebra.Order.Ring.Pow` (109 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 74.6 Covariants and contravariants

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Defs` (581 lines; 35 definitions/instances, 37 results; Damiano Testa)

- 74.6.1 Formalization notes

### 74.7 Group structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.Group.Synonym` (485 lines; 78 definitions/instances, 60 results; Yury Kudryashov, Yaël Dillies)

- 74.7.1 `OrderDual`
- 74.7.2 Lexicographical order
- 74.7.3 Colexicographical order

### 74.8 Group with zero structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Synonym` (87 lines; 22 definitions/instances, 0 results; Johan Commelin)

- 74.8.1 Order dual
- 74.8.2 Lexicographic order

### 74.9 (Strict) monotonicity of multiplication by nonnegative (positive) elements

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Defs` (474 lines; 26 definitions/instances, 50 results; Damiano Testa, Yuyang Zhao)

- 74.9.1 Implications

### 74.10 Defs

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Unbundled.Defs` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 74.11 Add/Mul equivalence for order type synonyms

*Source:* `Mathlib.Algebra.Order.Group.Equiv` (51 lines; 2 definitions/instances, 6 results; Weiyi Wang)

### 74.12 Ring structure on the order type synonyms

*Source:* `Mathlib.Algebra.Order.Ring.Synonym` (184 lines; 46 definitions/instances, 12 results; Yury Kudryashov, Yaël Dillies)

- 74.12.1 Order dual
- 74.12.2 Lexicographical order

### 74.13 Unbundled ordered monoid structures on the order dual.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.OrderDual` (61 lines; 8 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.14 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.Basic` (138 lines; 5 definitions/instances, 5 results; Yaël Dillies)

- 74.14.1 Typeclasses
- 74.14.2 Basics

### 74.15 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Basic` (1224 lines; 7 definitions/instances, 165 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Damiano Testa,)

- 74.15.1 Remark

### 74.16 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Defs` (143 lines; 10 definitions/instances, 8 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 74.17 Unbundled and weaker forms of canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.ExistsOfLE` (97 lines; 3 definitions/instances, 8 results; Peter Nelson, Yaël Dillies)

### 74.18 Lemmas about `min` and `max` in an ordered monoid.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.MinMax` (135 lines; 0 definitions/instances, 16 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.19 Ordered Subtraction

*Source:* `Mathlib.Algebra.Order.Sub.Defs` (412 lines; 1 definitions/instances, 65 results; Floris van Doorn)

- 74.19.1 Preorder
- 74.19.2 Lemmas where addition is order-reflecting
- 74.19.3 Partial order
- 74.19.4 Lemmas that assume that an element is `AddLECancellable`.
- 74.19.5 Lemmas in a linearly ordered monoid.

### 74.20 Ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Basic` (799 lines; 1 definitions/instances, 103 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.21 Products of `OrderedSub` types.

*Source:* `Mathlib.Algebra.Order.Sub.Prod` (35 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 74.22 The integers form a linear ordered group

*Source:* `Mathlib.Algebra.Order.Group.Int` (27 lines; 1 definitions/instances, 0 results; Jeremy Avigad)

### 74.23 Lemmas about subtraction in an unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Unbundled.Basic` (272 lines; 0 definitions/instances, 57 results; Floris van Doorn)

- 74.23.1 Lemmas where addition is order-reflecting.

### 74.24 Ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Defs` (153 lines; 3 definitions/instances, 12 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

- 74.24.1 Linearly ordered commutative groups

### 74.25 Order of numerals in an `AddMonoidWithOne`.

*Source:* `Mathlib.Algebra.Order.Monoid.NatCast` (106 lines; 3 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 74.26 Ordered monoid structures on the order dual.

*Source:* `Mathlib.Algebra.Order.Monoid.OrderDual` (35 lines; 2 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.27 Lemmas about the interaction of power operations with order in terms of `CovariantClass`

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Pow` (331 lines; 1 definitions/instances, 42 results; Jeremy Avigad, Robert Y. Lewis, Yury Kudryashov)

### 74.28 Lemmas about the interaction of power operations with order

*Source:* `Mathlib.Algebra.Order.Group.Basic` (123 lines; 0 definitions/instances, 15 results; Jeremy Avigad, Robert Y. Lewis)

### 74.29 Lemmas about densely linearly ordered groups.

*Source:* `Mathlib.Algebra.Order.Group.DenselyOrdered` (136 lines; 0 definitions/instances, 12 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.30 Adjoining top/bottom elements to ordered monoids.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.WithTop` (765 lines; 43 definitions/instances, 138 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.31 Ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Basic` (82 lines; 2 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.32 Lemma about subtraction in ordered monoids with a top element adjoined.

*Source:* `Mathlib.Algebra.Order.Sub.WithTop` (90 lines; 3 definitions/instances, 6 results; Floris van Doorn)

### 74.33 Ordered monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.Monoid` (767 lines; 28 definitions/instances, 86 results; Yaël Dillies)

- 74.33.1 Types of morphisms
- 74.33.2 Removed typeclasses

### 74.34 Ordered instances on submonoids

*Source:* `Mathlib.Algebra.Order.Monoid.Submonoid` (80 lines; 5 definitions/instances, 1 results; Damiano Testa)

### 74.35 Images of intervals under `(+ d)`

*Source:* `Mathlib.Algebra.Order.Interval.Set.Monoid` (118 lines; 0 definitions/instances, 18 results; Yury Kudryashov, Patrick Massot)

- 74.35.1 Images under `x ↦ x + a`
- 74.35.2 Images under `x ↦ a + x`

### 74.36 Least upper bound and the greatest lower bound in linear ordered additive commutative groups

*Source:* `Mathlib.Algebra.Order.Group.Bounds` (41 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Yury Kudryashov)

### 74.37 Theory of quantales

*Source:* `Mathlib.Algebra.Order.Quantale` (190 lines; 8 definitions/instances, 10 results; Pieter Cuijpers) · *cites* [Vickers1989], [Mulvey1986]

### 74.38 Multisets form an ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Multiset` (210 lines; 10 definitions/instances, 21 results; Mario Carneiro)

- 74.38.1 Additive monoid
- 74.38.2 Cardinality
- 74.38.3 `Multiset.replicate`
- 74.38.4 `Multiset.map`
- 74.38.5 Subtraction
- 74.38.6 `Multiset.filter`
- 74.38.7 countP
- 74.38.8 Multiplicity of an element

### 74.39 Interaction between successors and arithmetic

*Source:* `Mathlib.Algebra.Order.SuccPred` (380 lines; 2 definitions/instances, 66 results; Violeta Hernández Palacios, Yaël Dillies)

### 74.40 Set intervals in an additive successor-predecessor order

*Source:* `Mathlib.Algebra.Order.Interval.Set.SuccPred` (266 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 74.40.1 Notes
- 74.40.2 Two-sided intervals
- 74.40.3 One-sided interval towards `⊥`
- 74.40.4 One-sided interval towards `⊤`

### 74.41 Algebraic properties of the successor function on `WithBot`

*Source:* `Mathlib.Algebra.Order.SuccPred.WithBot` (41 lines; 0 definitions/instances, 5 results; Yaël Dillies, Andrew Yang)

### 74.42 Lemmas about (finite domain) functions into fields.

*Source:* `Mathlib.Algebra.Order.Field.Pi` (39 lines; 0 definitions/instances, 1 results; Yaël Dillies)

### 74.43 Algebraic properties of finset intervals

*Source:* `Mathlib.Algebra.Order.Interval.Finset.Basic` (98 lines; 0 definitions/instances, 16 results; Yaël Dillies)

### 74.44 Algebraic properties of multiset intervals

*Source:* `Mathlib.Algebra.Order.Interval.Multiset` (61 lines; 0 definitions/instances, 8 results; Yaël Dillies)

### 74.45 Finset intervals in an additive successor-predecessor order

*Source:* `Mathlib.Algebra.Order.Interval.Finset.SuccPred` (277 lines; 0 definitions/instances, 43 results; Yaël Dillies)

- 74.45.1 Notes
- 74.45.2 Two-sided intervals
- 74.45.3 One-sided interval towards `⊥`
- 74.45.4 One-sided interval towards `⊤`

### 74.46 Results on order homomorphism classes and lattice operations

*Source:* `Mathlib.Algebra.Order.Hom.Lattice` (32 lines; 0 definitions/instances, 1 results; Michael Stoll)

### 74.47 `PartialSups` in a `SuccAddOrder`

*Source:* `Mathlib.Algebra.Order.SuccPred.PartialSups` (46 lines; 0 definitions/instances, 3 results; Kim Morrison, Oliver Butterley, Lua Viana Reis)

### 74.48 `Disjointed` for functions on a `SuccAddOrder`

*Source:* `Mathlib.Algebra.Order.Disjointed` (90 lines; 1 definitions/instances, 5 results; David Loeffler)

### 74.49 Lexicographic product of algebraic order structures

*Source:* `Mathlib.Algebra.Order.Group.PiLex` (40 lines; 1 definitions/instances, 0 results; Chris Hughes)

### 74.50 Units in ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Units` (77 lines; 7 definitions/instances, 5 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.51 Ordered monoid structures on `Multiplicative α` and `Additive α`.

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.TypeTags` (175 lines; 18 definitions/instances, 24 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.52 Lemmas for units in an ordered monoid

*Source:* `Mathlib.Algebra.Order.Monoid.Unbundled.Units` (117 lines; 0 definitions/instances, 16 results; Kenny Lau)

### 74.53 Order instances for `MulOpposite`/`AddOpposite`

*Source:* `Mathlib.Algebra.Order.Group.Opposite` (81 lines; 5 definitions/instances, 14 results; Yaël Dillies)

### 74.54 Canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Canonical.Defs` (240 lines; 5 definitions/instances, 17 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl, Yuyang Zhao)

### 74.55 The naturals form a linear ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Nat` (56 lines; 4 definitions/instances, 2 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 74.55.1 Instances
- 74.55.2 Miscellaneous lemmas

### 74.56 Bundled ordered monoid structures on `Multiplicative α` and `Additive α`.

*Source:* `Mathlib.Algebra.Order.Monoid.TypeTags` (49 lines; 6 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.57 The units of an ordered commutative monoid form an ordered commutative group

*Source:* `Mathlib.Algebra.Order.Group.Units` (30 lines; 1 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.58 Adjoining top/bottom elements to ordered monoids.

*Source:* `Mathlib.Algebra.Order.Monoid.WithTop` (76 lines; 2 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.59 Linearly ordered commutative additive groups and monoids with a top element adjoined

*Source:* `Mathlib.Algebra.Order.AddGroupWithTop` (275 lines; 8 definitions/instances, 46 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.60 Instances on PUnit

*Source:* `Mathlib.Algebra.Order.PUnit` (40 lines; 3 definitions/instances, 0 results; Kenny Lau)

### 74.61 Inverse and multiplication as order isomorphisms in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.OrderIso` (118 lines; 5 definitions/instances, 4 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.62 Products of ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Prod` (75 lines; 6 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.63 Lattice ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Lattice` (132 lines; 1 definitions/instances, 12 results; Christopher Hoskin, Yaël Dillies) · *cites* [birkhoff1942], [fuchs1963], [bourbaki1981], [zaanen1966]

### 74.64 Boolean algebra structure on idempotents in a commutative (semi)ring

*Source:* `Mathlib.Algebra.Order.Ring.Idempotent` (163 lines; 10 definitions/instances, 3 results; Junyan Xu)

### 74.65 Lemmas about subtraction in unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Basic` (233 lines; 2 definitions/instances, 33 results; Floris van Doorn)

- 74.65.1 Lemmas in a linearly canonically ordered monoid.
- 74.65.2 Lemmas about `max` and `min`.
- 74.65.3 `Sub` structure in linearly canonically ordered monoid using choice.

### 74.66 Isomorphism of ordered monoids descends to units

*Source:* `Mathlib.Algebra.Order.Hom.Units` (26 lines; 1 definitions/instances, 1 results; Kenny Lau)

### 74.67 Order Monoid Isomorphisms on `Additive` and `Multiplicative`.

*Source:* `Mathlib.Algebra.Order.Hom.TypeTags` (111 lines; 12 definitions/instances, 0 results; Yakov Pechersky)

### 74.68 Absolute values in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Abs` (318 lines; 3 definitions/instances, 55 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.69 Positive & negative parts

*Source:* `Mathlib.Algebra.Order.Group.PosPart` (301 lines; 2 definitions/instances, 55 results; Christopher Hoskin, Yaël Dillies) · *cites* [birkhoff1942], [bourbaki1981], [fuchs1963], [zaanen1966]

### 74.70 Facts about `ℤ` as an (unbundled) ordered group

*Source:* `Mathlib.Algebra.Order.Group.Unbundled.Int` (145 lines; 0 definitions/instances, 24 results; Jeremy Avigad)

- 74.70.1 Recursors
- 74.70.2 Miscellaneous lemmas
- 74.70.3 properties of `/` and `%`

### 74.71 Order homomorphisms for products of ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Lex` (160 lines; 7 definitions/instances, 15 results; Yakov Pechersky)

### 74.72 Absolute values in ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Abs` (262 lines; 0 definitions/instances, 42 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.73 `min` and `max` in linearly ordered groups.

*Source:* `Mathlib.Algebra.Order.Group.MinMax` (102 lines; 0 definitions/instances, 13 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.74 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.GroupNorm` (170 lines; 6 definitions/instances, 9 results; Yaël Dillies)

- 74.74.1 Typeclasses
- 74.74.2 Group (semi)norms

### 74.75 Lemmas about subtraction in unbundled canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Sub.Unbundled.Hom` (72 lines; 0 definitions/instances, 6 results; Floris van Doorn)

- 74.75.1 Preorder

### 74.76 Lemmas on the monotone multiplication typeclasses

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Basic` (1491 lines; 4 definitions/instances, 308 results; Damiano Testa, Yuyang Zhao)

### 74.77 Basic

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Unbundled.Basic` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 74.78 Big operators on a list in ordered groups with zeros

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.List` (101 lines; 0 definitions/instances, 6 results; Stuart Presnell, Daniel Weber)

### 74.79 The submonoid of positive elements

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Submonoid` (38 lines; 1 definitions/instances, 1 results; Chris Birkbeck)

### 74.80 Basic facts for ordered rings and semirings

*Source:* `Mathlib.Algebra.Order.Ring.Unbundled.Basic` (791 lines; 1 definitions/instances, 115 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Yaël Dillies)

- 74.80.1 Generality

### 74.81 Multiplication by a positive element as an order isomorphism

*Source:* `Mathlib.Algebra.Order.GroupWithZero.OrderIso` (95 lines; 3 definitions/instances, 6 results; Eric Wieser)

### 74.82 Order Iso

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Unbundled.OrderIso` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 74.83 Lemmas about `BddAbove`

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Bounds` (43 lines; 0 definitions/instances, 2 results; María Inés de Frutos-Fernández)

### 74.84 Ordered rings and semirings

*Source:* `Mathlib.Algebra.Order.Ring.Defs` (192 lines; 11 definitions/instances, 8 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Yaël Dillies, Yuyang Zhao)

- 74.84.1 Typeclasses
- 74.84.2 Hierarchy

### 74.85 Algebraic structures on the set of positive numbers

*Source:* `Mathlib.Algebra.Order.Positive.Ring` (137 lines; 21 definitions/instances, 4 results; Yury Kudryashov)

### 74.86 Pulling back ordered rings along injective maps

*Source:* `Mathlib.Algebra.Order.Ring.InjSurj` (53 lines; 0 definitions/instances, 2 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 74.87 Algebraic structures on the set of positive numbers

*Source:* `Mathlib.Algebra.Order.Positive.Field` (48 lines; 3 definitions/instances, 2 results; Yury Kudryashov)

### 74.88 Algebraic instances for unit intervals

*Source:* `Mathlib.Algebra.Order.Interval.Set.Instances` (492 lines; 57 definitions/instances, 44 results; Stuart Presnell, Eric Wieser, Yaël Dillies, Patrick Massot, Kim Morrison)

- 74.88.1 Instances for `↥(Set.Icc 0 1)`
- 74.88.2 Instances for `↥(Set.Ico 0 1)`
- 74.88.3 Instances for `↥(Set.Ioc 0 1)`
- 74.88.4 Instances for `↥(Set.Ioo 0 1)`

### 74.89 Distributivity of group operations over supremum/infimum

*Source:* `Mathlib.Algebra.Order.Group.CompleteLattice` (57 lines; 0 definitions/instances, 6 results; Yury G. Kudryashov)

### 74.90 Definitions of Archimedean monoids

*Source:* `Mathlib.Algebra.Order.Archimedean.Defs` (106 lines; 2 definitions/instances, 8 results; Mario Carneiro)

### 74.91 Upper/lower bounds in ordered monoids and groups

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.Bounds` (150 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

### 74.92 Infima/suprema in ordered monoids and groups

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.CompleteLattice` (125 lines; 0 definitions/instances, 16 results; Yury Kudryashov)

### 74.93 Algebraic order homomorphism classes

*Source:* `Mathlib.Algebra.Order.Hom.RingNorm` (101 lines; 7 definitions/instances, 1 results; Yaël Dillies)

- 74.93.1 Typeclasses
- 74.93.2 Ring (semi)norms

### 74.94 Lemmas about arithmetic operations and intervals

*Source:* `Mathlib.Algebra.Order.Interval.Set.Group` (245 lines; 0 definitions/instances, 38 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov, Rémy Degenne)

- 74.94.1 Lemmas about disjointness of translates of intervals

### 74.95 Support of a function in an order

*Source:* `Mathlib.Algebra.Order.Group.Indicator` (241 lines; 0 definitions/instances, 29 results; Yury Kudryashov)

### 74.96 Big operators on a list in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.List` (300 lines; 0 definitions/instances, 26 results; Yakov Pechersky)

### 74.97 Ordered ring instances for `MulOpposite`/`AddOpposite`

*Source:* `Mathlib.Algebra.Order.Ring.Opposite` (42 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 74.98 Order on associates of a monoid

*Source:* `Mathlib.Algebra.Order.Monoid.Associated` (64 lines; 3 definitions/instances, 9 results; Johannes Hölzl, Jens Wagemaker)

### 74.99 The rational numbers possess a linear order

*Source:* `Mathlib.Algebra.Order.Ring.Unbundled.Rat` (147 lines; 11 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro)

- 74.99.1 Extra instances to short-circuit type class resolution
- 74.99.2 Miscellaneous lemmas

### 74.100 Order on associates of a monoid with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Associated` (79 lines; 5 definitions/instances, 7 results; Johannes Hölzl, Jens Wagemaker, Paul Lezeau)

### 74.101 Multisets as ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Multiset` (36 lines; 2 definitions/instances, 0 results; Mario Carneiro)

### 74.102 Big operators on a multiset in ordered groups with zeros

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.Multiset` (80 lines; 0 definitions/instances, 8 results; Ruben Van de Velde, Daniel Weber)

### 74.103 Successor and predecessor on type tags

*Source:* `Mathlib.Algebra.Order.SuccPred.TypeTags` (63 lines; 8 definitions/instances, 8 results; Yakov Pechersky)

### 74.104 The type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Basic` (306 lines; 24 definitions/instances, 21 results; Floris van Doorn)

### 74.105 Big operators on a multiset in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.Multiset` (199 lines; 0 definitions/instances, 23 results; Johannes Hölzl)

### 74.106 The rational numbers form a linear ordered commutative ring

*Source:* `Mathlib.Algebra.Order.Ring.Rat` (41 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 74.107 Linearly ordered commutative groups and monoids with a zero element adjoined

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Canonical` (655 lines; 41 definitions/instances, 80 results; Kenny Lau, Johan Commelin, Patrick Massot)

- 74.107.1 Exponential and logarithm

### 74.108 Covariant instances on `WithZero`

*Source:* `Mathlib.Algebra.Order.GroupWithZero.WithZero` (91 lines; 6 definitions/instances, 2 results; Kevin Buzzard)

- 74.108.1 Example
- 74.108.2 Application

### 74.109 Kleene algebras

*Source:* `Mathlib.Algebra.Order.Kleene` (380 lines; 18 definitions/instances, 34 results; Siddhartha Prasad, Yaël Dillies) · *cites* [kozen1994]

### 74.110 `WithZero (Multiplicative α)` is equivalent to `Multiplicative (WithBot α)`

*Source:* `Mathlib.Algebra.Order.Monoid.ToMulBot` (67 lines; 1 definitions/instances, 7 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Johannes Hölzl)

### 74.111 Ordered monoid and group homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.MonoidWithZero` (322 lines; 16 definitions/instances, 29 results; Yaël Dillies)

- 74.111.1 Types of morphisms

### 74.112 Basic lemmas about ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Basic` (229 lines; 1 definitions/instances, 25 results; Jeremy Avigad, Robert Y. Lewis)

- 74.112.1 Lemmas for canonically linear ordered semirings or linear ordered rings

### 74.113 Canonically ordered rings and semirings.

*Source:* `Mathlib.Algebra.Order.Ring.Canonical` (156 lines; 3 definitions/instances, 15 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 74.114 Big operators on a list in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.List` (30 lines; 0 definitions/instances, 1 results; Stuart Presnell)

### 74.115 Order homomorphisms for products of linearly ordered groups with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Lex` (146 lines; 3 definitions/instances, 10 results; Yakov Pechersky)

### 74.116 Products of ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Prod` (30 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 74.117 Structures involving `*` and `0` on `WithTop` and `WithBot`

*Source:* `Mathlib.Algebra.Order.Ring.WithTop` (442 lines; 23 definitions/instances, 26 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 74.118 Conversion from WithTop to Base Type

*Source:* `Mathlib.Algebra.Order.WithTop.Untop0` (150 lines; 1 definitions/instances, 18 results; Stefan Kebekus)

- 74.118.1 Simplifying Lemmas in cases where α is an Instance of Zero
- 74.118.2 Simplifying Lemmas involving addition and negation

### 74.119 Ordered ring homomorphisms

*Source:* `Mathlib.Algebra.Order.Hom.Ring` (494 lines; 26 definitions/instances, 54 results; Alex J. Best, Yaël Dillies)

- 74.119.1 Ordered ring isomorphisms

### 74.120 The integers form a linear ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.Int` (97 lines; 1 definitions/instances, 5 results; Jeremy Avigad, Emirhan Duysak, Adem Alp Gök, Junyan Xu)

- 74.120.1 Recursors
- 74.120.2 Miscellaneous lemmas

### 74.121 Ordered instances on subfields

*Source:* `Mathlib.Algebra.Order.Field.Subfield` (30 lines; 1 definitions/instances, 0 results; Damiano Testa)

### 74.122 Big operators on a multiset in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.Multiset` (70 lines; 0 definitions/instances, 4 results; Ruben Van de Velde)

### 74.123 The natural numbers form an ordered semiring

*Source:* `Mathlib.Algebra.Order.Ring.Nat` (42 lines; 2 definitions/instances, 1 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 74.123.1 Instances
- 74.123.2 Miscellaneous lemmas

### 74.124 Canonically ordered semifields

*Source:* `Mathlib.Algebra.Order.Field.Canonical` (37 lines; 1 definitions/instances, 1 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn)

### 74.125 Lemmas about `invOf` in ordered (semi)rings.

*Source:* `Mathlib.Algebra.Order.Invertible` (48 lines; 0 definitions/instances, 7 results; Yury Kudryashov)

### 74.126 Order properties of cast of integers

*Source:* `Mathlib.Algebra.Order.Ring.Cast` (111 lines; 0 definitions/instances, 16 results; Mario Carneiro)

### 74.127 Floor and ceil

*Source:* `Mathlib.Algebra.Order.Floor.Defs` (414 lines; 16 definitions/instances, 46 results; Mario Carneiro, Kevin Kappelmann)

- 74.127.1 Floor semiring
- 74.127.2 Floor rings

### 74.128 Lemmas on `Nat.floor` and `Nat.ceil` for semirings

*Source:* `Mathlib.Algebra.Order.Floor.Semiring` (450 lines; 0 definitions/instances, 84 results; Mario Carneiro, Kevin Kappelmann)

### 74.129 Nonnegative elements are archimedean

*Source:* `Mathlib.Algebra.Order.Nonneg.Floor` (56 lines; 1 definitions/instances, 2 results; Floris van Doorn)

### 74.130 Absolute values in linear ordered rings.

*Source:* `Mathlib.Algebra.Order.Ring.Abs` (288 lines; 2 definitions/instances, 57 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro)

### 74.131 `Finset.sup` in a group

*Source:* `Mathlib.Algebra.Order.Group.Finset` (124 lines; 0 definitions/instances, 13 results; Yaël Dillies, Andrew Yang)

### 74.132 Bundled ordered algebra instance on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Ring` (105 lines; 11 definitions/instances, 0 results; Floris van Doorn)

### 74.133 Absolute values

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Basic` (573 lines; 23 definitions/instances, 50 results; Mario Carneiro, Anne Baanen)

### 74.134 Euclidean absolute values

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Euclidean` (78 lines; 1 definitions/instances, 3 results; Anne Baanen)

### 74.135 Lemmas about powers in ordered fields.

*Source:* `Mathlib.Algebra.Order.Field.Power` (197 lines; 0 definitions/instances, 21 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn, Sabbir Rahman)

- 74.135.1 Bernoulli's inequality

### 74.136 `Finset.sup` in a group with zero

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Finset` (81 lines; 0 definitions/instances, 8 results; Eric Wieser, Yaël Dillies, Andrew Yang)

### 74.137 The nonnegative rational numbers form a linear ordered commutative semiring

*Source:* `Mathlib.Algebra.Order.Ring.NNRat` (39 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 74.138 Lemmas about (linear) ordered (semi)fields

*Source:* `Mathlib.Algebra.Order.Field.Basic` (816 lines; 1 definitions/instances, 143 results; Robert Y. Lewis, Leonardo de Moura, Mario Carneiro, Floris van Doorn)

- 74.138.1 Relating one division and involving `1`
- 74.138.2 Relating two divisions, involving `1`
- 74.138.3 Results about halving.
- 74.138.4 Miscellaneous lemmas
- 74.138.5 Results about `IsGLB`
- 74.138.6 Results about `IsLUB`
- 74.138.7 Lemmas about pos, nonneg, nonpos, neg
- 74.138.8 Relating one division with another term
- 74.138.9 Bi-implications of inequalities using inversions
- 74.138.10 Monotonicity results involving inversion
- 74.138.11 Relating two divisions
- 74.138.12 Relating one division and involving `1`
- 74.138.13 Relating two divisions, involving `1`
- 74.138.14 Results about halving
- 74.138.15 Miscellaneous lemmas

### 74.139 Antidiagonal with values in general types

*Source:* `Mathlib.Algebra.Order.Antidiag.Prod` (314 lines; 8 definitions/instances, 17 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Bhavik Mehta, Eric Wieser)

### 74.140 Semifield structure on the type of nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Field` (135 lines; 9 definitions/instances, 12 results; Floris van Doorn)

### 74.141 The rational numbers form a linear ordered field

*Source:* `Mathlib.Algebra.Order.Field.Rat` (39 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro)

### 74.142 `Finset.sup` and ring operations

*Source:* `Mathlib.Algebra.Order.Ring.Finset` (70 lines; 0 definitions/instances, 5 results; Eric Wieser, Yaël Dillies, Andrew Yang)

### 74.143 Results about `partialSups` of functions taking values in a `Group`

*Source:* `Mathlib.Algebra.Order.Group.PartialSups` (32 lines; 0 definitions/instances, 2 results; Lua Viana Reis)

### 74.144 Antidiagonal tendsto

*Source:* `Mathlib.Algebra.Order.Antidiag.Tendsto` (41 lines; 0 definitions/instances, 1 results; William Coram)

### 74.145 Lemmas on `Nat.floor` and `Nat.ceil` for semifields

*Source:* `Mathlib.Algebra.Order.Floor.Semifield` (160 lines; 0 definitions/instances, 13 results; Mario Carneiro, Kevin Kappelmann)

- 74.145.1 `norm_num` extension for `Nat.floor`

### 74.146 Intervals of integers in strict ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Interval` (39 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 74.147 Lemmas on `Int.floor`, `Int.ceil` and `Int.fract`

*Source:* `Mathlib.Algebra.Order.Floor.Ring` (991 lines; 0 definitions/instances, 174 results; Mario Carneiro, Kevin Kappelmann)

- 74.147.1 Floor rings

### 74.148 Rounding

*Source:* `Mathlib.Algebra.Order.Round` (234 lines; 1 definitions/instances, 30 results; Mario Carneiro, Kevin Kappelmann)

- 74.148.1 Round

### 74.149 Archimedean groups and fields

*Source:* `Mathlib.Algebra.Order.Archimedean.Basic` (518 lines; 17 definitions/instances, 39 results; Mario Carneiro)

### 74.150 Submonoids of archimedean monoids

*Source:* `Mathlib.Algebra.Order.Archimedean.Submonoid` (43 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

### 74.151 Semigroup ideals in a canonically ordered and well-quasi-ordered monoid

*Source:* `Mathlib.Algebra.Order.Group.Ideal` (73 lines; 1 definitions/instances, 1 results; Dexin Zhang) · *cites* [eilenberg1969]

### 74.152 Uniqueness of ring homomorphisms to archimedean fields

*Source:* `Mathlib.Algebra.Order.Archimedean.Hom` (69 lines; 3 definitions/instances, 4 results; Alex J. Best, Yaël Dillies)

### 74.153 Conditionally complete linear ordered fields

*Source:* `Mathlib.Algebra.Order.CompleteField` (318 lines; 5 definitions/instances, 24 results; Alex J. Best, Yaël Dillies)

- 74.153.1 Rational cut map
- 74.153.2 Induced map

### 74.154 The real numbers are an Archimedean floor ring, and a conditionally complete linear order.

*Source:* `Mathlib.Algebra.Order.Archimedean.Real.Basic` (410 lines; 6 definitions/instances, 52 results; Mario Carneiro, Floris van Doorn)

### 74.155 Uniqueness of ring homomorphisms to the real numbers

*Source:* `Mathlib.Algebra.Order.Archimedean.Real.Hom` (52 lines; 2 definitions/instances, 2 results; Alex J. Best)

### 74.156 Extra lemmas about canonically ordered monoids

*Source:* `Mathlib.Algebra.Order.Monoid.Canonical.Basic` (114 lines; 0 definitions/instances, 13 results; Yaël Dillies)

### 74.157 Big operators on a finset in groups with zero involving order

*Source:* `Mathlib.Algebra.Order.BigOperators.GroupWithZero.Finset` (187 lines; 0 definitions/instances, 19 results; Michael Stoll, Floris van Doorn)

### 74.158 Big operators on a finset in ordered groups

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.Finset` (838 lines; 0 definitions/instances, 89 results; Johannes Hölzl)

### 74.159 Sharp bounds for sums of bounded finsets of integers

*Source:* `Mathlib.Algebra.Order.Group.Int.Sum` (87 lines; 0 definitions/instances, 4 results; Jeremy Tan)

### 74.160 Big operators indexed by intervals

*Source:* `Mathlib.Algebra.Order.BigOperators.Group.LocallyFinite` (171 lines; 0 definitions/instances, 20 results; Yaël Dillies)

### 74.161 Interval arithmetic

*Source:* `Mathlib.Algebra.Order.Interval.Basic` (682 lines; 22 definitions/instances, 65 results; Yaël Dillies)

- 74.161.1 One/zero
- 74.161.2 Addition/multiplication
- 74.161.3 Powers
- 74.161.4 Semiring structure
- 74.161.5 Subtraction
- 74.161.6 Division in ordered groups
- 74.161.7 Negation/inversion

### 74.162 Big operators on a finset in ordered rings

*Source:* `Mathlib.Algebra.Order.BigOperators.Ring.Finset` (283 lines; 0 definitions/instances, 19 results; Floris van Doorn)

- 74.162.1 Named inequalities
- 74.162.2 Absolute values
- 74.162.3 Positivity extension

### 74.163 Partial sums of geometric series in an ordered field

*Source:* `Mathlib.Algebra.Order.Field.GeomSum` (65 lines; 0 definitions/instances, 6 results; Neil Strickland)

### 74.164 Partial sums of geometric series in an ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.GeomSum` (203 lines; 0 definitions/instances, 14 results; Neil Strickland)

- 74.164.1 Geometric sum with `ℕ`-division

### 74.165 Results about big operators with values in floor rings

*Source:* `Mathlib.Algebra.Order.Floor.BigOperators` (58 lines; 0 definitions/instances, 2 results; Seewoo Lee)

### 74.166 Cardinality and limit of sum of indicators

*Source:* `Mathlib.Algebra.Order.Archimedean.IndicatorCard` (87 lines; 0 definitions/instances, 3 results; Damien Thomine)

### 74.167 Actions by and on order synonyms

*Source:* `Mathlib.Algebra.Order.Group.Action.Synonym` (98 lines; 16 definitions/instances, 0 results; Yaël Dillies)

- 74.167.1 See also

### 74.168 Actions by and on order synonyms

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Action.Synonym` (93 lines; 18 definitions/instances, 0 results; Yaël Dillies)

- 74.168.1 See also

### 74.169 Results about `CovariantClass G α HSMul.hSMul LE.le`

*Source:* `Mathlib.Algebra.Order.Group.Action` (87 lines; 0 definitions/instances, 9 results; Eric Wieser)

### 74.170 Action instances for `OrderDual`

*Source:* `Mathlib.Algebra.Order.Module.Synonym` (50 lines; 4 definitions/instances, 0 results; Yaël Dillies)

- 74.170.1 See also

### 74.171 (Pre)images of intervals

*Source:* `Mathlib.Algebra.Order.Group.Pointwise.Interval` (916 lines; 0 definitions/instances, 162 results; Yury Kudryashov, Patrick Massot)

- 74.171.1 Binary pointwise operations
- 74.171.2 Preimages under `x ↦ a * x`
- 74.171.3 Preimages under `x ↦ x * a`
- 74.171.4 Preimages under `x ↦ x / a`
- 74.171.5 Preimages under `x ↦ a / x`
- 74.171.6 Images under `x ↦ a * x`
- 74.171.7 Images under `x ↦ x * a`
- 74.171.8 Images under `x ↦ x⁻¹`
- 74.171.9 Images under `x ↦ a / x`
- 74.171.10 Images under `x ↦ x / a`
- 74.171.11 Bijections
- 74.171.12 Commutative group with zero
- 74.171.13 Images under `x ↦ a * x + b` in a semifield
- 74.171.14 Multiplication and inverse in a field

### 74.172 Nonarchimedean functions

*Source:* `Mathlib.Algebra.Order.Ring.IsNonarchimedean` (268 lines; 0 definitions/instances, 19 results; María Inés de Frutos-Fernández, Fabrizio Barroero)

### 74.173 Isomorphism of submonoids of ordered monoids

*Source:* `Mathlib.Algebra.Order.Hom.Submonoid` (25 lines; 1 definitions/instances, 0 results; Kenny Lau)

### 74.174 Linearly ordered subgroups

*Source:* `Mathlib.Algebra.Order.Group.Subgroup` (31 lines; 1 definitions/instances, 0 results; María Inés de Frutos-Fernández, Xavier Généreux)

### 74.175 Algebraic operations on upper/lower sets

*Source:* `Mathlib.Algebra.Order.UpperLower` (271 lines; 14 definitions/instances, 34 results; Yaël Dillies)

### 74.176 Monotonicity of scalar multiplication by positive elements

*Source:* `Mathlib.Algebra.Order.Module.Defs` (1367 lines; 66 definitions/instances, 136 results; Yaël Dillies)

- 74.176.1 Constructors
- 74.176.2 Implications

### 74.177 Positive linear maps

*Source:* `Mathlib.Algebra.Order.Module.PositiveLinearMap` (218 lines; 15 definitions/instances, 20 results; Frédéric Dupuis)

- 74.177.1 Notes

### 74.178 Monovarying functions and algebraic operations

*Source:* `Mathlib.Algebra.Order.Monovary` (471 lines; 0 definitions/instances, 88 results; Yaël Dillies)

- 74.178.1 See also
- 74.178.2 Algebraic operations on monovarying functions
- 74.178.3 Rearrangement inequality characterisation

### 74.179 Further lemmas about monotonicity of scalar multiplication

*Source:* `Mathlib.Algebra.Order.Module.Basic` (65 lines; 0 definitions/instances, 5 results; Weiyi Wang)

### 74.180 Modules over nonnegative elements

*Source:* `Mathlib.Algebra.Order.Nonneg.Module` (98 lines; 6 definitions/instances, 2 results; Apurva Nakade)

### 74.181 Ordered vector spaces

*Source:* `Mathlib.Algebra.Order.Module.Field` (140 lines; 3 definitions/instances, 9 results; Yaël Dillies)

### 74.182 Ordered algebras

*Source:* `Mathlib.Algebra.Order.Algebra` (142 lines; 0 definitions/instances, 8 results; Yaël Dillies, Kim Morrison)

- 74.182.1 Implementation

### 74.183 Bounds on scalar multiplication of set

*Source:* `Mathlib.Algebra.Order.Module.Pointwise` (108 lines; 0 definitions/instances, 16 results; Yaël Dillies)

### 74.184 Rearrangement inequality

*Source:* `Mathlib.Algebra.Order.Rearrangement` (518 lines; 0 definitions/instances, 48 results; Mantas Bakšys)

- 74.184.1 Scalar multiplication versions
- 74.184.2 Multiplication versions

### 74.185 Star ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Basic` (610 lines; 13 definitions/instances, 62 results; Kim Morrison) · *cites* [kelleyVaught1953]

### 74.186 Commutative star-ordered rings are ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Star` (44 lines; 1 definitions/instances, 0 results; Jireh Loreaux)

### 74.187 Pi-types of star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Pi` (45 lines; 1 definitions/instances, 0 results; Monica Omar)

### 74.188 Star ordered ring structure on `ℤ`

*Source:* `Mathlib.Algebra.Order.Star.Int` (45 lines; 1 definitions/instances, 2 results; Yaël Dillies)

### 74.189 Products of star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Prod` (37 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 74.190 Construct ordered groups from groups with a specified positive cone.

*Source:* `Mathlib.Algebra.Order.Group.Cone` (197 lines; 13 definitions/instances, 9 results; Mario Carneiro, Kim Morrison, Artie Khovanov)

### 74.191 Locally Finite Linearly Ordered Abelian Groups

*Source:* `Mathlib.Algebra.Order.Monoid.LocallyFiniteOrder` (211 lines; 7 definitions/instances, 9 results; Andrew Yang)

### 74.192 Construct ordered rings from rings with a specified positive cone.

*Source:* `Mathlib.Algebra.Order.Ring.Cone` (124 lines; 7 definitions/instances, 10 results; Jeremy Avigad, Leonardo de Moura, Mario Carneiro, Artie Khovanov)

### 74.193 Star ordered ring structures on `ℚ` and `ℚ≥0`

*Source:* `Mathlib.Algebra.Order.Star.Rat` (69 lines; 2 definitions/instances, 4 results; Jireh Loreaux, Yaël Dillies)

### 74.194 The range of a MonoidWithZeroHom

*Source:* `Mathlib.Algebra.Order.GroupWithZero.Range` (67 lines; 3 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 74.195 `ℝ` and `ℝ≥0` are \*-ordered rings.

*Source:* `Mathlib.Algebra.Order.Star.Real` (47 lines; 3 definitions/instances, 0 results; Kim Morrison)

### 74.196 Archimedean classes of a linearly ordered group

*Source:* `Mathlib.Algebra.Order.Archimedean.Class` (917 lines; 40 definitions/instances, 90 results; Weiyi Wang)

### 74.197 Equivalence between `ℕ+` and `nonZeroDivisors ℕ`

*Source:* `Mathlib.Algebra.Order.Monoid.PNat` (28 lines; 1 definitions/instances, 0 results; Weiyi Wang)

### 74.198 Archimedean classes for ordered module

*Source:* `Mathlib.Algebra.Order.Module.Archimedean` (100 lines; 3 definitions/instances, 9 results; Weiyi Wang)

### 74.199 Ring orderings

*Source:* `Mathlib.Algebra.Order.Ring.Ordering.Defs` (292 lines; 12 definitions/instances, 27 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

### 74.200 Linear equivalence for order type synonyms

*Source:* `Mathlib.Algebra.Order.Module.Equiv` (35 lines; 2 definitions/instances, 4 results; Weiyi Wang)

### 74.201 Absolute values and the integers

*Source:* `Mathlib.Algebra.Order.AbsoluteValue.Int` (39 lines; 0 definitions/instances, 3 results; Anne Baanen)

### 74.202 Cauchy sequences

*Source:* `Mathlib.Algebra.Order.CauSeq.Basic` (881 lines; 41 definitions/instances, 122 results; Mario Carneiro)

- 74.202.1 Important definitions

### 74.203 Cauchy completion

*Source:* `Mathlib.Algebra.Order.CauSeq.Completion` (415 lines; 27 definitions/instances, 45 results; Mario Carneiro, Robert Y. Lewis)

### 74.204 Flooring, ceiling division

*Source:* `Mathlib.Algebra.Order.Floor.Div` (283 lines; 8 definitions/instances, 35 results; Yaël Dillies)

### 74.205 Monotonicity of the action by rational numbers

*Source:* `Mathlib.Algebra.Order.Module.Rat` (65 lines; 4 definitions/instances, 1 results; Yaël Dillies)

### 74.206 Cauchy sequences and big operators

*Source:* `Mathlib.Algebra.Order.CauSeq.BigOperators` (235 lines; 0 definitions/instances, 8 results; Chris Hughes, Yaël Dillies)

### 74.207 Ordering star projections in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Projection` (150 lines; 0 definitions/instances, 10 results; Monica Omar, Jireh Loreaux)

### 74.208 Star-orthogonality in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Orthogonal` (157 lines; 0 definitions/instances, 18 results; Jireh Loreaux)

### 74.209 Order properties of the average over a finset

*Source:* `Mathlib.Algebra.Order.BigOperators.Expect` (260 lines; 0 definitions/instances, 25 results; Yaël Dillies)

### 74.210 The star order on `Unitization R A`

*Source:* `Mathlib.Algebra.Order.Star.Unitization` (124 lines; 4 definitions/instances, 12 results; Jireh Loreaux)

### 74.211 Ordered scalar multiplication and vector addition

*Source:* `Mathlib.Algebra.Order.AddTorsor` (151 lines; 9 definitions/instances, 4 results; Scott Carnahan)

- 74.211.1 Instances

### 74.212 Pointwise operations on ordered algebraic objects

*Source:* `Mathlib.Algebra.Order.Field.Pointwise` (45 lines; 0 definitions/instances, 8 results; Alex J. Best, Yaël Dillies)

### 74.213 Relation isomorphisms form a group

*Source:* `Mathlib.Algebra.Order.Group.End` (119 lines; 8 definitions/instances, 22 results; Mario Carneiro)

### 74.214 Tautological action by relation automorphisms

*Source:* `Mathlib.Algebra.Order.Group.Action.End` (66 lines; 6 definitions/instances, 3 results; Yaël Dillies)

### 74.215 Pi instances for ordered groups and monoids

*Source:* `Mathlib.Algebra.Order.Pi` (168 lines; 5 definitions/instances, 12 results; Simon Hudon, Patrick Massot)

### 74.216 Extended floor and ceil

*Source:* `Mathlib.Algebra.Order.Floor.Extended` (276 lines; 2 definitions/instances, 73 results; Yaël Dillies)

### 74.217 Action on flags

*Source:* `Mathlib.Algebra.Order.Group.Action.Flag` (38 lines; 2 definitions/instances, 1 results; Yaël Dillies)

### 74.218 Conjugation in star-ordered rings

*Source:* `Mathlib.Algebra.Order.Star.Conjugate` (148 lines; 5 definitions/instances, 11 results; Jireh Loreaux)

### 74.219 Order properties of conjugation-negation

*Source:* `Mathlib.Algebra.Order.Star.Conjneg` (47 lines; 0 definitions/instances, 4 results; Yaël Dillies)

### 74.220 Antidiagonal of functions as finsets

*Source:* `Mathlib.Algebra.Order.Antidiag.Pi` (259 lines; 3 definitions/instances, 16 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Eric Wieser, Bhavik Mehta,)

- 74.220.1 See also
- 74.220.2 `Fin d → μ`
- 74.220.3 `ι → μ`

### 74.221 Antidiagonal of finitely supported functions as finsets

*Source:* `Mathlib.Algebra.Order.Antidiag.Finsupp` (164 lines; 1 definitions/instances, 11 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Eric Wieser, Bhavik Mehta,)

### 74.222 Ring orderings

*Source:* `Mathlib.Algebra.Order.Ring.Ordering.Basic` (280 lines; 4 definitions/instances, 29 results; Florent Schaffhauser, Artie Khovanov) · *cites* [lam_1984]

### 74.223 Equivalence between `Finset.finsuppAntidiag` and `Sym`

*Source:* `Mathlib.Algebra.Order.Antidiag.FinsuppEquiv` (85 lines; 2 definitions/instances, 4 results; Weiyi Wang)

### 74.224 Lemmas about units of ordered rings

*Source:* `Mathlib.Algebra.Order.Ring.Units` (25 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 74.225 Archimedean classes of a linearly ordered ring

*Source:* `Mathlib.Algebra.Order.Ring.Archimedean` (338 lines; 11 definitions/instances, 42 results; Weiyi Wang, Violeta Hernández Palacios)

### 74.226 Reducing to an interval modulo its length

*Source:* `Mathlib.Algebra.Order.ToIntervalMod` (1475 lines; 9 definitions/instances, 258 results; Joseph Myers)

- 74.226.1 Links between the `Ico` and `Ioc` variants applied to the same element
- 74.226.2 The circular order structure on `α ⧸ AddSubgroup.zmultiples p`
- 74.226.3 `simp` confluence lemmas for rings
- 74.226.4 Connections to `Int.floor` and `Int.fract`
- 74.226.5 Lemmas about unions of translates of intervals

### 74.227 Chebyshev's sum inequality and Abel's inequality

*Source:* `Mathlib.Algebra.Order.Chebyshev` (255 lines; 0 definitions/instances, 17 results; Mantas Bakšys, Yaël Dillies)

- 74.227.1 Scalar multiplication versions
- 74.227.2 Multiplication versions

### 74.228 Sets of tuples with a fixed product

*Source:* `Mathlib.Algebra.Order.Antidiag.Nat` (319 lines; 4 definitions/instances, 21 results; Arend Mellendijk)

### 74.229 Hahn embedding theorem on ordered modules

*Source:* `Mathlib.Algebra.Order.Module.HahnEmbedding` (980 lines; 21 definitions/instances, 49 results; Weiyi Wang) · *cites* [hausnerwendel1952]

- 74.229.1 Main theorem
- 74.229.2 Step 1: base embedding
- 74.229.3 Step 2: characterize partial embedding
- 74.229.4 Step 3: extend the embedding
- 74.229.5 Step 4: use Zorn's lemma

### 74.230 Cyclic linearly ordered groups

*Source:* `Mathlib.Algebra.Order.Group.Cyclic` (128 lines; 2 definitions/instances, 10 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 74.231 Standard part function

*Source:* `Mathlib.Algebra.Order.Ring.StandardPart` (475 lines; 13 definitions/instances, 64 results; Violeta Hernández Palacios)

- 74.231.1 Finite residue field
- 74.231.2 Standard part

## 75. Category

### 75.1 Category instances for `Monoid`, `AddMonoid`, `CommMonoid`, and `AddCommMonoid`.

*Source:* `Mathlib.Algebra.Category.MonCat.Basic` (549 lines; 42 definitions/instances, 40 results; Kim Morrison)

### 75.2 Category instances for `Mul`, `Add`, `Semigroup` and `AddSemigroup`

*Source:* `Mathlib.Algebra.Category.Semigrp.Basic` (477 lines; 34 definitions/instances, 34 results; Julian Kuelshammer)

### 75.3 Category instances for Group, AddGroup, CommGroup, and AddCommGroup.

*Source:* `Mathlib.Algebra.Category.Grp.Basic` (648 lines; 56 definitions/instances, 44 results; Johan Commelin)

### 75.4 Equivalence between `Group` and `AddGroup`

*Source:* `Mathlib.Algebra.Category.Grp.EquivalenceGroupAddGroup` (86 lines; 6 definitions/instances, 0 results; Jujian Zhang)

### 75.5 The category of finite groups

*Source:* `Mathlib.Algebra.Category.Grp.FiniteGrp` (97 lines; 9 definitions/instances, 1 results; Jujian Zhang, Nailin Guan, Yuyang Zhao)

- 75.5.1 Main definitions and results

### 75.6 The forgetful functor is corepresentable

*Source:* `Mathlib.Algebra.Category.MonCat.ForgetCorepresentable` (87 lines; 10 definitions/instances, 0 results; Sophie Morel)

- 75.6.1 `(ULift ℕ →+ G) ≃ G`

### 75.7 Yoneda embeddings

*Source:* `Mathlib.Algebra.Category.MonCat.Yoneda` (60 lines; 3 definitions/instances, 0 results; Yaël Dillies, Andrew Yang)

### 75.8 Category instances for `Semiring`, `Ring`, `CommSemiring`, and `CommRing`.

*Source:* `Mathlib.Algebra.Category.Ring.Basic` (736 lines; 67 definitions/instances, 67 results; Kim Morrison, Johannes Hölzl, Yury Kudryashov)

### 75.9 Yoneda embeddings

*Source:* `Mathlib.Algebra.Category.Grp.Yoneda` (59 lines; 3 definitions/instances, 0 results; Yaël Dillies, Andrew Yang)

### 75.10 The category of groups with zero

*Source:* `Mathlib.Algebra.Category.GrpWithZero` (109 lines; 9 definitions/instances, 5 results; Yaël Dillies)

### 75.11 Adjunctions regarding the category of monoids

*Source:* `Mathlib.Algebra.Category.MonCat.Adjunctions` (122 lines; 11 definitions/instances, 0 results; Julian Kuelshammer)

### 75.12 Shrinking a functor to `MonCat`

*Source:* `Mathlib.Algebra.Category.MonCat.Shrink` (54 lines; 3 definitions/instances, 0 results; Christian Merten)

### 75.13 Shrinking a functor to `GrpCat`

*Source:* `Mathlib.Algebra.Category.Grp.Shrink` (54 lines; 3 definitions/instances, 0 results; Christian Merten)

### 75.14 The category of monoids has all colimits.

*Source:* `Mathlib.Algebra.Category.MonCat.Colimits` (234 lines; 17 definitions/instances, 4 results; Kim Morrison)

### 75.15 The category of commutative rings has all colimits.

*Source:* `Mathlib.Algebra.Category.Ring.Colimits` (595 lines; 43 definitions/instances, 14 results; Kim Morrison)

### 75.16 The category of (commutative) (additive) monoids has all limits

*Source:* `Mathlib.Algebra.Category.MonCat.Limits` (349 lines; 37 definitions/instances, 0 results; Kim Morrison)

### 75.17 The category of Boolean rings

*Source:* `Mathlib.Algebra.Category.BoolRing` (139 lines; 15 definitions/instances, 2 results; Yaël Dillies)

- 75.17.1 Equivalence between `BoolAlg` and `BoolRing`

### 75.18 The category of (commutative) (additive) groups has a zero object.

*Source:* `Mathlib.Algebra.Category.Grp.Zero` (88 lines; 2 definitions/instances, 8 results; Kim Morrison)

### 75.19 The category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Semi` (474 lines; 33 definitions/instances, 36 results; Robert A. Spencer, Junyan Xu)

### 75.20 The category of additive commutative groups is preadditive.

*Source:* `Mathlib.Algebra.Category.Grp.Preadditive` (75 lines; 9 definitions/instances, 7 results; Markus Himmel)

### 75.21 The forget functor is corepresentable

*Source:* `Mathlib.Algebra.Category.Grp.ForgetCorepresentable` (91 lines; 11 definitions/instances, 1 results; Joël Riou)

- 75.21.1 `(ULift ℤ →+ G) ≃ G`

### 75.22 The forgetful functor from (commutative) (additive) monoids preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.MonCat.FilteredColimits` (349 lines; 20 definitions/instances, 9 results; Justus Springer)

### 75.23 The forgetful functor from (commutative) (additive) groups preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.Grp.FilteredColimits` (222 lines; 17 definitions/instances, 6 results; Justus Springer)

### 75.24 The forgetful functor from (commutative) (semi-) rings preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.Ring.FilteredColimits` (392 lines; 34 definitions/instances, 4 results; Justus Springer)

### 75.25 The category of additive commutative groups has all colimits.

*Source:* `Mathlib.Algebra.Category.Grp.Colimits` (325 lines; 17 definitions/instances, 10 results; Kim Morrison, Sophie Morel)

### 75.26 Adjunctions regarding the category of (abelian) groups

*Source:* `Mathlib.Algebra.Category.Grp.Adjunctions` (228 lines; 16 definitions/instances, 2 results; Kim Morrison, Johannes Hölzl)

### 75.27 The category of (commutative) (additive) groups has all limits

*Source:* `Mathlib.Algebra.Category.Grp.Limits` (480 lines; 46 definitions/instances, 4 results; Kim Morrison)

### 75.28 Monomorphisms and epimorphisms in `Group`

*Source:* `Mathlib.Algebra.Category.Grp.EpiMono` (386 lines; 10 definitions/instances, 34 results; Jujian Zhang)

### 75.29 The category of (commutative) rings has all limits

*Source:* `Mathlib.Algebra.Category.Ring.Limits` (542 lines; 65 definitions/instances, 0 results; Kim Morrison)

### 75.30 The concrete (co)kernels in the category of abelian groups are categorical (co)kernels.

*Source:* `Mathlib.Algebra.Category.Grp.Kernels` (56 lines; 4 definitions/instances, 0 results; David Kurniadi Angdinata, Moritz Firsching, Nikolas Kuhn)

### 75.31 The category of abelian groups has finite biproducts

*Source:* `Mathlib.Algebra.Category.Grp.Biproducts` (129 lines; 7 definitions/instances, 6 results; Kim Morrison)

### 75.32 Adjunctions in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Adjunctions` (126 lines; 12 definitions/instances, 2 results; Kim Morrison, Johannes Hölzl, Andrew Yang)

### 75.33 The category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Basic` (652 lines; 47 definitions/instances, 52 results; Robert A. Spencer, Markus Himmel)

### 75.34 ℤ-modules are equivalent to additive commutative groups

*Source:* `Mathlib.Algebra.Category.Grp.ZModuleEquivalence` (58 lines; 3 definitions/instances, 0 results; Kim Morrison)

### 75.35 Tannaka duality for rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Tannaka` (49 lines; 1 definitions/instances, 0 results; Kim Morrison)

### 75.36 Additional typeclass for modules over an algebra

*Source:* `Mathlib.Algebra.Category.ModuleCat.Algebra` (67 lines; 2 definitions/instances, 1 results; Kim Morrison)

- 75.36.1 Note

### 75.37 Chosen finite products in `GrpCat` and friends

*Source:* `Mathlib.Algebra.Category.Grp.CartesianMonoidal` (141 lines; 15 definitions/instances, 8 results; Markus Himmel)

### 75.38 The monoidal category structure on R-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Basic` (486 lines; 17 definitions/instances, 52 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 75.39 Monomorphisms in `Module R`

*Source:* `Mathlib.Algebra.Category.ModuleCat.EpiMono` (78 lines; 5 definitions/instances, 6 results; Kim Morrison)

### 75.40 The concrete (co)kernels in the category of modules are (co)kernels in the categorical sense.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Kernels` (144 lines; 8 definitions/instances, 7 results; Markus Himmel)

### 75.41 Injective objects in the category of $R$-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Injective` (53 lines; 1 definitions/instances, 3 results; Jujian Zhang)

### 75.42 The symmetric monoidal structure on `Module R`.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Symmetric` (146 lines; 5 definitions/instances, 13 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 75.43 The concrete products in the category of modules are products in the categorical sense.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Products` (116 lines; 6 definitions/instances, 4 results; Kim Morrison)

### 75.44 The forgetful functor `(C ⥤ₗ AddCommGroup) ⥤ (C ⥤ₗ Type v)` is an equivalence

*Source:* `Mathlib.Algebra.Category.Grp.LeftExactFunctor` (135 lines; 6 definitions/instances, 0 results; Markus Himmel)

### 75.45 Ring-theoretic results in terms of categorical language

*Source:* `Mathlib.Algebra.Category.Ring.Instances` (62 lines; 4 definitions/instances, 4 results; Andrew Yang)

### 75.46 Category instance for algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.AlgCat.Basic` (328 lines; 30 definitions/instances, 18 results; Kim Morrison)

### 75.47 The category of R-modules has all colimits.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Colimits` (182 lines; 16 definitions/instances, 0 results; Kim Morrison, Joël Riou)

### 75.48 The monoidal closed structure on `Module R`.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Closed` (95 lines; 2 definitions/instances, 6 results; Kevin Buzzard, Kim Morrison, Jakob von Raumer)

### 75.49 The forgetful functor from `R`-modules preserves filtered colimits.

*Source:* `Mathlib.Algebra.Category.ModuleCat.FilteredColimits` (211 lines; 15 definitions/instances, 9 results; Justus Springer)

### 75.50 Filtered colimits in the category of `R`-algebras

*Source:* `Mathlib.Algebra.Category.AlgCat.FilteredColimits` (96 lines; 7 definitions/instances, 0 results; Christian Merten)

### 75.51 The category of R-modules has all limits

*Source:* `Mathlib.Algebra.Category.ModuleCat.Limits` (263 lines; 27 definitions/instances, 2 results; Kim Morrison)

### 75.52 Subobjects in the category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Subobject` (92 lines; 3 definitions/instances, 2 results; Markus Himmel)

### 75.53 The category of coalgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CoalgCat.Basic` (195 lines; 12 definitions/instances, 16 results; Amelia Livingston)

### 75.54 The category of abelian groups is well-powered

*Source:* `Mathlib.Algebra.Category.Grp.Subobject` (32 lines; 1 definitions/instances, 0 results; Markus Himmel)

### 75.55 The category of `R`-modules has enough projectives.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Projective` (72 lines; 3 definitions/instances, 2 results; Markus Himmel, Kim Morrison)

### 75.56 The monoidal category structure on R-algebras

*Source:* `Mathlib.Algebra.Category.AlgCat.Monoidal` (114 lines; 4 definitions/instances, 9 results; Eric Wieser)

### 75.57 Adjunctions

*Source:* `Mathlib.Algebra.Category.ModuleCat.Adjunctions` (397 lines; 22 definitions/instances, 14 results; Kim Morrison, Johan Commelin)

### 75.58 Epimorphisms in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Epi` (54 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 75.59 The monoidal category structure on `R`-coalgebras

*Source:* `Mathlib.Algebra.Category.CoalgCat.Monoidal` (68 lines; 3 definitions/instances, 0 results; Amelia Livingston)

### 75.60 Change Of Rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.ChangeOfRings` (1062 lines; 58 definitions/instances, 42 results; Jujian Zhang)

### 75.61 Presheaves of modules over a presheaf of rings.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf` (478 lines; 33 definitions/instances, 26 results; Kim Morrison, Joël Riou)

- 75.61.1 `PresheafOfModules R ⥤ Cᵒᵖ ⥤ ModuleCat (R.obj X)` when `X` is initial

### 75.62 The monoidal structure on `AlgCat` is symmetric.

*Source:* `Mathlib.Algebra.Category.AlgCat.Symmetric` (44 lines; 3 definitions/instances, 0 results; Eric Wieser)

### 75.63 Change of presheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.ChangeOfRings` (75 lines; 6 definitions/instances, 0 results; Joël Riou)

### 75.64 Colimits in categories of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Colimits` (177 lines; 17 definitions/instances, 0 results; Joël Riou)

### 75.65 Limits in categories of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Limits` (157 lines; 17 definitions/instances, 0 results; Joël Riou)

### 75.66 Pushforward of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Pushforward` (161 lines; 8 definitions/instances, 7 results; Joël Riou)

### 75.67 The category of R-algebras has all limits

*Source:* `Mathlib.Algebra.Category.AlgCat.Limits` (193 lines; 18 definitions/instances, 1 results; Kim Morrison)

### 75.68 Epimorphisms and monomorphisms in the category of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.EpiMono` (71 lines; 2 definitions/instances, 6 results; Joël Riou)

### 75.69 Injective objects in the category of abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.Injective` (60 lines; 1 definitions/instances, 2 results; Jujian Zhang)

### 75.70 The category of left R-modules is abelian.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Abelian` (107 lines; 8 definitions/instances, 0 results; Markus Himmel)

### 75.71 The category of R-modules has images.

*Source:* `Mathlib.Algebra.Category.ModuleCat.Images` (113 lines; 8 definitions/instances, 4 results; Kim Morrison)

### 75.72 Submodules of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Submodule` (151 lines; 9 definitions/instances, 6 results; Christian Merten)

### 75.73 The pseudofunctors which send a commutative ring to its category of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Pseudofunctor` (72 lines; 3 definitions/instances, 0 results; Joël Riou)

### 75.74 The category equivalence between `R`-coalgebras and comonoid objects in `R-Mod`

*Source:* `Mathlib.Algebra.Category.CoalgCat.ComonEquivalence` (221 lines; 8 definitions/instances, 11 results; Amelia Livingston)

### 75.75 The category of abelian groups is abelian

*Source:* `Mathlib.Algebra.Category.Grp.Abelian` (50 lines; 3 definitions/instances, 0 results; Markus Himmel)

### 75.76 The monoidal adjunction between the extension and the restriction of scalars

*Source:* `Mathlib.Algebra.Category.ModuleCat.Monoidal.Adjunction` (130 lines; 2 definitions/instances, 9 results; Joël Riou)

### 75.77 The category of commutative additive groups has images.

*Source:* `Mathlib.Algebra.Category.Grp.Images` (110 lines; 8 definitions/instances, 2 results; Kim Morrison)

### 75.78 The category of bialgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.BialgCat.Basic` (215 lines; 13 definitions/instances, 17 results; Amelia Livingston)

### 75.79 The category of Hopf algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.HopfAlgCat.Basic` (197 lines; 12 definitions/instances, 15 results; Amelia Livingston)

### 75.80 The category of presheaves of modules is abelian

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Abelian` (44 lines; 3 definitions/instances, 0 results; Joël Riou)

### 75.81 The free presheaf of modules on a presheaf of sets

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Free` (127 lines; 6 definitions/instances, 3 results; Johan Commelin, Joel Riou)

- 75.81.1 Notes

### 75.82 The monoidal structure on the category of bialgebras

*Source:* `Mathlib.Algebra.Category.BialgCat.Monoidal` (78 lines; 5 definitions/instances, 0 results; Amelia Livingston)

### 75.83 `TensorAlgebra` as a functor `ModuleCat R ⥤ AlgCat R`

*Source:* `Mathlib.Algebra.Category.AlgCat.TensorAlgebra` (81 lines; 4 definitions/instances, 0 results; Christian Merten)

### 75.84 The Serre class of finite abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.IsFinite` (62 lines; 2 definitions/instances, 1 results; Joël Riou)

### 75.85 The monoidal structure on the category of Hopf algebras

*Source:* `Mathlib.Algebra.Category.HopfAlgCat.Monoidal` (69 lines; 4 definitions/instances, 0 results; Amelia Livingston)

### 75.86 The category `TopModuleCat R` of topological modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Topology.Basic` (494 lines; 53 definitions/instances, 17 results; Richard Hill, Andrew Yang)

### 75.87 Functorial projective resolutions of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.LeftResolution` (50 lines; 2 definitions/instances, 0 results; Joël Riou)

### 75.88 The colimit module of a presheaf of modules on a cofiltered category

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.ColimitFunctor` (386 lines; 13 definitions/instances, 21 results; Joël Riou)

- 75.88.1 TODO (@joelriou)

### 75.89 Filtered colimits of local rings via local homomorphisms are local rings

*Source:* `Mathlib.Algebra.Category.Ring.FilteredColimitsLocal` (215 lines; 7 definitions/instances, 11 results; Nailin Guan, Jingting Wang)

### 75.90 The category of `R`-modules has finite biproducts

*Source:* `Mathlib.Algebra.Category.ModuleCat.Biproducts` (207 lines; 11 definitions/instances, 5 results; Kim Morrison)

### 75.91 Category of abelian groups has enough injectives

*Source:* `Mathlib.Algebra.Category.Grp.EnoughInjectives` (58 lines; 2 definitions/instances, 0 results; Jujian Zhang, Junyan Xu)

### 75.92 Existence of "big" colimits in the category of additive commutative groups

*Source:* `Mathlib.Algebra.Category.Grp.LargeColimits` (80 lines; 0 definitions/instances, 2 results; Sophie Morel)

### 75.93 Exactness of functors for change of rings.

*Source:* `Mathlib.Algebra.Category.ModuleCat.ChangeOfRingsExact` (52 lines; 2 definitions/instances, 1 results; Nailin Guan)

### 75.94 Properties of the universe lift functor for groups

*Source:* `Mathlib.Algebra.Category.Grp.Ulift` (210 lines; 17 definitions/instances, 0 results; Sophie Morel)

### 75.95 Ulift functor for ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ulift` (109 lines; 12 definitions/instances, 1 results; Nailin Guan)

### 75.96 `TopModuleCat` is a `CategoryWithHomology`

*Source:* `Mathlib.Algebra.Category.ModuleCat.Topology.Homology` (128 lines; 9 definitions/instances, 5 results; Richard Hill, Andrew Yang)

### 75.97 Generators for the category of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Generator` (222 lines; 17 definitions/instances, 9 results; Joël Riou)

### 75.98 Pullback of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Pullback` (166 lines; 9 definitions/instances, 5 results; Joël Riou)

### 75.99 Modules over presheaves of commutative rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.OfCommRing` (133 lines; 13 definitions/instances, 1 results; Brian Nugent)

### 75.100 AB axioms for the category of abelian groups

*Source:* `Mathlib.Algebra.Category.Grp.AB` (126 lines; 12 definitions/instances, 0 results; David Kurniadi Angdinata, Moritz Firsching, Nikolas Kuhn, Amelia Livingston)

### 75.101 The monoidal category structure on presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Monoidal` (284 lines; 8 definitions/instances, 13 results; Dagur Asgeirsson, Jack McKoen, Joël Riou)

- 75.101.1 Notes

### 75.102 AB axioms in module categories

*Source:* `Mathlib.Algebra.Category.ModuleCat.AB` (56 lines; 5 definitions/instances, 1 results; Dagur Asgeirsson)

### 75.103 The pushforward functor is monoidal

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.PushforwardZeroMonoidal` (51 lines; 1 definitions/instances, 0 results; Joël Riou)

### 75.104 Localized Module in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.Localization` (114 lines; 10 definitions/instances, 2 results; Nailin Guan)

### 75.105 Category of $R$-modules has enough injectives

*Source:* `Mathlib.Algebra.Category.ModuleCat.EnoughInjectives` (38 lines; 2 definitions/instances, 1 results; Jujian Zhang)

### 75.106 Sheaves of modules over a sheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf` (250 lines; 26 definitions/instances, 9 results; Joël Riou)

### 75.107 Change of sheaf of rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.ChangeOfRings` (73 lines; 3 definitions/instances, 0 results; Joël Riou)

### 75.108 Limits in categories of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Limits` (121 lines; 15 definitions/instances, 1 results; Joël Riou)

### 75.109 Constructions of (co)limits in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Constructions` (495 lines; 24 definitions/instances, 16 results; Andrew Yang)

### 75.110 The associated sheaf of a presheaf of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Sheafify` (409 lines; 16 definitions/instances, 14 results; Joël Riou)

### 75.111 Topology on `Hom(R, S)`

*Source:* `Mathlib.Algebra.Category.Ring.Topology` (188 lines; 4 definitions/instances, 8 results; Andrew Yang, Christian Merten)

### 75.112 Submodules of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Submodule` (126 lines; 8 definitions/instances, 6 results; Christian Merten)

### 75.113 Under `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Basic` (183 lines; 9 definitions/instances, 12 results; Christian Merten)

### 75.114 Module structure on stalks

*Source:* `Mathlib.Algebra.Category.ModuleCat.Stalk` (215 lines; 5 definitions/instances, 3 results; Andrew Yang)

### 75.115 The sheafification functor for presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Presheaf.Sheafification` (193 lines; 13 definitions/instances, 6 results; Joël Riou)

### 75.116 Colimits in categories of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Colimits` (46 lines; 2 definitions/instances, 0 results; Joël Riou)

### 75.117 The category of sheaves of modules as a localization of presheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Localization` (54 lines; 1 definitions/instances, 1 results; Joël Riou)

### 75.118 Free sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Free` (220 lines; 12 definitions/instances, 17 results; Joël Riou)

### 75.119 The category of sheaves of modules is abelian

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Abelian` (47 lines; 1 definitions/instances, 0 results; Joël Riou)

### 75.120 Pushforward of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PushforwardContinuous` (433 lines; 23 definitions/instances, 16 results; Joël Riou)

### 75.121 Generating sections of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Generators` (207 lines; 15 definitions/instances, 4 results; Joël Riou)

### 75.122 Exact sequences with free modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Free` (192 lines; 1 definitions/instances, 8 results; Dagur Asgeirsson)

### 75.123 The category of commutative algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommAlgCat.Basic` (230 lines; 26 definitions/instances, 18 results; Yaël Dillies, Christian Merten, Michał Mrugała, Andrew Yang)

### 75.124 The co-Cartesian monoidal category structure on commutative `R`-algebras

*Source:* `Mathlib.Algebra.Category.CommAlgCat.Monoidal` (122 lines; 6 definitions/instances, 16 results; Yaël Dillies, Christian Merten, Michał Mrugała, Andrew Yang)

### 75.125 HasExt instance for Module Category

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.HasExt` (30 lines; 1 definitions/instances, 0 results; Nailin Guan)

### 75.126 Finitely presentable objects in `Under R` with `R : CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.FinitePresentation` (180 lines; 0 definitions/instances, 6 results; Andrew Yang, Christian Merten)

### 75.127 The category of commutative bialgebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommBialgCat` (246 lines; 24 definitions/instances, 20 results; Yaël Dillies, Michał Mrugała, Andrew Yang)

### 75.128 Quasicoherent sheaves

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.Quasicoherent` (455 lines; 30 definitions/instances, 9 results; Joël Riou)

### 75.129 Locally Free Sheaves

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.LocallyFree` (141 lines; 9 definitions/instances, 3 results; Brian Nugent)

### 75.130 Results on the category of rings requiring linear algebra

*Source:* `Mathlib.Algebra.Category.Ring.LinearAlgebra` (42 lines; 0 definitions/instances, 1 results; Christian Merten)

### 75.131 The category of commutative Hopf algebras over a commutative ring

*Source:* `Mathlib.Algebra.Category.CommHopfAlgCat` (236 lines; 21 definitions/instances, 17 results; Yaël Dillies, Michał Mrugała)

### 75.132 Pullback of sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PullbackContinuous` (216 lines; 11 definitions/instances, 5 results; Joël Riou)

### 75.133 Pullbacks of free sheaves of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Sheaf.PullbackFree` (147 lines; 6 definitions/instances, 7 results; Joël Riou)

### 75.134 The category of finitely generated modules over a ring

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Basic` (289 lines; 28 definitions/instances, 20 results; Jakob von Raumer)

### 75.135 Simple objects in the category of `R`-modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Simple` (55 lines; 2 definitions/instances, 3 results; Pierre-Alexandre Bazin, Kim Morrison)

### 75.136 The category of finitely generated modules over a ring is essentially small

*Source:* `Mathlib.Algebra.Category.FGModuleCat.EssentiallySmall` (95 lines; 12 definitions/instances, 0 results; Kenny Lau)

### 75.137 Some basic lemmas for manipulating `Ext` over `ModuleCat`

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Basic` (54 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 75.138 Dimension Shifting

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.DimensionShifting` (63 lines; 2 definitions/instances, 3 results; Nailin Guan)

### 75.139 Projective Dimension in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.ProjectiveDimension` (128 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 75.140 `forget₂ (FGModuleCat K) (ModuleCat K)` creates all finite colimits.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Colimits` (76 lines; 7 definitions/instances, 0 results; Sophie Morel)

### 75.141 The category of finitely generated `R`-algebras

*Source:* `Mathlib.Algebra.Category.CommAlgCat.FiniteType` (125 lines; 10 definitions/instances, 3 results; Christian Merten, Andrew Yang)

### 75.142 Smallness results on the category of `CommRing`

*Source:* `Mathlib.Algebra.Category.Ring.Small` (62 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 75.143 `forget₂ (FGModuleCat K) (ModuleCat K)` creates all finite limits.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Limits` (83 lines; 7 definitions/instances, 0 results; Kim Morrison)

### 75.144 `FGModuleCat K` is an abelian category.

*Source:* `Mathlib.Algebra.Category.FGModuleCat.Abelian` (41 lines; 2 definitions/instances, 0 results; Sophie Morel)

### 75.145 Injective Dimension in ModuleCat

*Source:* `Mathlib.Algebra.Category.ModuleCat.InjectiveDimension` (159 lines; 0 definitions/instances, 6 results; Nailin Guan)

### 75.146 Baer's criterion for injective dimension

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Baer` (159 lines; 1 definitions/instances, 7 results; Nailin Guan)

### 75.147 `Ext`-modules between finitely generated modules over Noetherian rings are finitely generated

*Source:* `Mathlib.Algebra.Category.ModuleCat.Ext.Finite` (36 lines; 1 definitions/instances, 0 results; Nailin Guan)

### 75.148 The differentials of a morphism in the category of commutative rings

*Source:* `Mathlib.Algebra.Category.ModuleCat.Differentials.Basic` (184 lines; 8 definitions/instances, 6 results; Joël Riou)

### 75.149 The exterior powers as functors on the category of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.ExteriorPower` (154 lines; 12 definitions/instances, 9 results; Joël Riou)

### 75.150 The presheaf of differentials of a presheaf of modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Differentials.Presheaf` (236 lines; 13 definitions/instances, 6 results; Joël Riou)

### 75.151 Equalizer of inclusions to pushouts in `CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.EqualizerPushout` (96 lines; 2 definitions/instances, 3 results; Yong-Gyu Choi)

### 75.152 Limits in `Under R` for a commutative ring `R`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Limits` (219 lines; 20 definitions/instances, 5 results; Christian Merten)

### 75.153 Properties of `P.Under ⊤ R` for `R : CommRingCat`

*Source:* `Mathlib.Algebra.Category.Ring.Under.Property` (211 lines; 3 definitions/instances, 10 results; Christian Merten)

### 75.154 Faithfully flat descent for modules

*Source:* `Mathlib.Algebra.Category.ModuleCat.Descent` (71 lines; 1 definitions/instances, 3 results; Dagur Asgeirsson, Jack McKoen, Christian Merten, Joël Riou, Adam Topaz)

- 75.154.1 Notes

## 76. Module

### 76.1 Submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.Defs` (383 lines; 26 definitions/instances, 44 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.2 Images of pairs of submodules under bilinear maps

*Source:* `Mathlib.Algebra.Module.Submodule.Bilinear` (190 lines; 1 definitions/instances, 21 results; Kenny Lau, Eric Wieser)

- 76.2.1 Notes

### 76.3 The snake lemma in terms of modules

*Source:* `Mathlib.Algebra.Module.SnakeLemma` (288 lines; 2 definitions/instances, 8 results; Andrew Yang)

### 76.4 Presentations of modules

*Source:* `Mathlib.Algebra.Module.Presentation.Basic` (516 lines; 21 definitions/instances, 47 results; Joël Riou)

### 76.5 Presentation of a cokernel

*Source:* `Mathlib.Algebra.Module.Presentation.Cokernel` (158 lines; 8 definitions/instances, 1 results; Joël Riou)

### 76.6 The tautological presentation of a module

*Source:* `Mathlib.Algebra.Module.Presentation.Tautological` (90 lines; 6 definitions/instances, 1 results; Joël Riou)

### 76.7 Presentation of the tensor product of two modules

*Source:* `Mathlib.Algebra.Module.Presentation.Tensor` (124 lines; 4 definitions/instances, 1 results; Joël Riou)

### 76.8 Ordered instances on submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Order` (42 lines; 2 definitions/instances, 0 results; Damiano Testa)

### 76.9 Modules over a ring

*Source:* `Mathlib.Algebra.Module.Defs` (175 lines; 6 definitions/instances, 13 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.10 Minimal Axioms for a Module

*Source:* `Mathlib.Algebra.Module.MinimalAxioms` (46 lines; 1 definitions/instances, 0 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Martin C. Martin)

### 76.11 Modules over `ℕ` and `ℤ`

*Source:* `Mathlib.Algebra.Module.NatInt` (229 lines; 13 definitions/instances, 13 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.12 Module structure and endomorphisms

*Source:* `Mathlib.Algebra.Module.End` (83 lines; 2 definitions/instances, 5 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.13 Prod instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.Prod` (33 lines; 1 definitions/instances, 0 results; Simon Hudon, Patrick Massot, Eric Wieser)

### 76.14 Composing modules with a ring hom

*Source:* `Mathlib.Algebra.Module.RingHom` (98 lines; 5 definitions/instances, 1 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.15 Instances on PUnit

*Source:* `Mathlib.Algebra.Module.PUnit` (103 lines; 17 definitions/instances, 2 results; Kenny Lau)

### 76.16 Pointwise actions on sets in Pi types

*Source:* `Mathlib.Algebra.Module.PointwisePi` (51 lines; 0 definitions/instances, 4 results; Alex J. Best)

### 76.17 Module operations on `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Module.Opposite` (51 lines; 2 definitions/instances, 0 results; Eric Wieser)

### 76.18 Torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Free` (222 lines; 7 definitions/instances, 28 results; Yaël Dillies)

### 76.19 Bundled Hom instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.Hom` (121 lines; 11 definitions/instances, 3 results; Eric Wieser)

- 76.19.1 Instances for `AddMonoidHom`
- 76.19.2 Instances for `AddMonoid.End`
- 76.19.3 Miscellaneous morphisms

### 76.20 (Semi)linear maps

*Source:* `Mathlib.Algebra.Module.LinearMap.Defs` (1072 lines; 53 definitions/instances, 104 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

- 76.20.1 Arithmetic on the codomain

### 76.21 Vector spaces are torsion-free

*Source:* `Mathlib.Algebra.Module.Torsion.Field` (33 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 76.22 (Semi)linear equivalences

*Source:* `Mathlib.Algebra.Module.Equiv.Defs` (648 lines; 19 definitions/instances, 88 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 76.23 Product of torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Prod` (34 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 76.24 `ULift` instances for module and multiplicative actions

*Source:* `Mathlib.Algebra.Module.ULift` (152 lines; 22 definitions/instances, 1 results; Kim Morrison)

### 76.25 Module operations on `Mᵐᵒᵖ`

*Source:* `Mathlib.Algebra.Module.Equiv.Opposite` (78 lines; 1 definitions/instances, 9 results; Eric Wieser)

### 76.26 Endomorphisms of a module

*Source:* `Mathlib.Algebra.Module.LinearMap.End` (447 lines; 30 definitions/instances, 37 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

- 76.26.1 Monoid structure of endomorphisms
- 76.26.2 Action by a module endomorphism.
- 76.26.3 Actions as module endomorphisms

### 76.27 Notation for star-linear maps

*Source:* `Mathlib.Algebra.Module.LinearMap.Star` (29 lines; 0 definitions/instances, 0 results; Frédéric Dupuis)

### 76.28 Addition and subtraction are linear maps from the product space

*Source:* `Mathlib.Algebra.Module.LinearMap.Prod` (47 lines; 0 definitions/instances, 2 results; Alexander Bentkamp)

### 76.29 Transfer algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Algebra.Module.TransferInstance` (106 lines; 2 definitions/instances, 5 results; Johannes Hölzl)

### 76.30 Transfer module and algebra structures from `α` to `Shrink α`

*Source:* `Mathlib.Algebra.Module.Shrink` (33 lines; 2 definitions/instances, 0 results; Kim Morrison)

### 76.31 Congruence relations respecting scalar multiplication

*Source:* `Mathlib.Algebra.Module.Congruence.Defs` (164 lines; 32 definitions/instances, 0 results; Junyan Xu)

### 76.32 Submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.Basic` (181 lines; 6 definitions/instances, 16 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

- 76.32.1 Additive actions by `Submodule`s

### 76.33 The lattice structure on `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Lattice` (437 lines; 16 definitions/instances, 56 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

- 76.33.1 Bottom element of a submodule
- 76.33.2 Top element of a submodule
- 76.33.3 Infima & suprema in a submodule
- 76.33.4 Disjointness of submodules
- 76.33.5 ℕ-submodules
- 76.33.6 ℤ-submodules

### 76.34 Restriction of scalars for submodules

*Source:* `Mathlib.Algebra.Module.Submodule.RestrictScalars` (197 lines; 6 definitions/instances, 25 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Andrew Yang,)

### 76.35 Cardinality of a module

*Source:* `Mathlib.Algebra.Module.Card` (39 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

### 76.36 Linear maps involving submodules of a module

*Source:* `Mathlib.Algebra.Module.Submodule.LinearMap` (363 lines; 9 definitions/instances, 36 results; Mario Carneiro)

### 76.37 `map` and `comap` for `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Map` (802 lines; 15 definitions/instances, 108 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

- 76.37.1 Linear equivalences

### 76.38 Kernel of a linear map

*Source:* `Mathlib.Algebra.Module.Submodule.Ker` (342 lines; 2 definitions/instances, 44 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

- 76.38.1 Properties of linear maps
- 76.38.2 Linear equivalences

### 76.39 The submodule of elements `x : M` such that `f x = g x`

*Source:* `Mathlib.Algebra.Module.Submodule.EqLocus` (108 lines; 1 definitions/instances, 9 results; Eric Wieser)

- 76.39.1 Properties of linear maps

### 76.40 Iterate maps and comaps of submodules

*Source:* `Mathlib.Algebra.Module.Submodule.IterateMapComap` (97 lines; 1 definitions/instances, 3 results; Jz Pan) · *cites* [djokovic1973]

### 76.41 Range of linear maps

*Source:* `Mathlib.Algebra.Module.Submodule.Range` (506 lines; 8 definitions/instances, 67 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 76.42 Linear equivalences involving submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Equiv` (296 lines; 11 definitions/instances, 28 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 76.43 Some lemmas about linear functionals on division rings

*Source:* `Mathlib.Algebra.Module.LinearMap.DivisionRing` (53 lines; 0 definitions/instances, 3 results; Monica Omar)

### 76.44 Pointwise instances on `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Pointwise` (489 lines; 14 definitions/instances, 45 results; Eric Wieser, Jujian Zhang)

- 76.44.1 Sets acting on Submodules

### 76.45 Results for pointwise instances on `Submodule`s using Finsupp

*Source:* `Mathlib.Algebra.Module.Submodule.Finsupp` (123 lines; 2 definitions/instances, 2 results; Eric Wieser, Jujian Zhang)

### 76.46 Injective modules

*Source:* `Mathlib.Algebra.Module.Injective` (493 lines; 18 definitions/instances, 29 results; Jujian Zhang)

### 76.47 Further basic results about modules.

*Source:* `Mathlib.Algebra.Module.Basic` (176 lines; 0 definitions/instances, 22 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.48 Pi instances for modules

*Source:* `Mathlib.Algebra.Module.Pi` (145 lines; 6 definitions/instances, 13 results; Simon Hudon, Patrick Massot)

### 76.49 Product of torsion-free modules

*Source:* `Mathlib.Algebra.Module.Torsion.Pi` (33 lines; 1 definitions/instances, 0 results; Yaël Dillies)

### 76.50 Module instances for `FunLike` types

*Source:* `Mathlib.Algebra.Module.FunLike` (36 lines; 1 definitions/instances, 1 results; Moritz Doll)

### 76.51 Further results on (semi)linear maps

*Source:* `Mathlib.Algebra.Module.LinearMap.Basic` (194 lines; 8 definitions/instances, 12 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 76.52 Basic results about modules over the rationals.

*Source:* `Mathlib.Algebra.Module.Rat` (133 lines; 8 definitions/instances, 10 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro)

### 76.53 Further results on (semi)linear equivalences.

*Source:* `Mathlib.Algebra.Module.Equiv.Basic` (1021 lines; 45 definitions/instances, 87 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 76.54 Reinterpret an additive homomorphism as a `ℚ`-linear map.

*Source:* `Mathlib.Algebra.Module.LinearMap.Rat` (40 lines; 1 definitions/instances, 2 results; Nathaniel Thomas, Jeremy Avigad, Johannes Hölzl, Mario Carneiro, Anne Baanen,)

### 76.55 Finite sums over modules over a ring

*Source:* `Mathlib.Algebra.Module.BigOperators` (74 lines; 0 definitions/instances, 9 results; Chris Hughes, Yury Kudryashov, Yaël Dillies)

### 76.56 The lattice of invariant submodules

*Source:* `Mathlib.Algebra.Module.Submodule.Invariant` (222 lines; 2 definitions/instances, 30 results; Oliver Nash)

### 76.57 Localized Module

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Basic` (1463 lines; 42 definitions/instances, 132 results; Andrew Yang, Jujian Zhang)

- 76.57.1 Localizations of modules away from an element

### 76.58 API for localized modules away from an element

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Away` (85 lines; 0 definitions/instances, 7 results; Christian Merten)

### 76.59 Integer elements of a localized module

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Int` (143 lines; 5 definitions/instances, 10 results; Christian Merten)

### 76.60 Localizations of modules at the complement of a prime ideal

*Source:* `Mathlib.Algebra.Module.LocalizedModule.AtPrime` (31 lines; 2 definitions/instances, 0 results; Yongle Hu)

### 76.61 Equivalence between `IsLocalizedModule` and `IsLocalization`

*Source:* `Mathlib.Algebra.Module.LocalizedModule.IsLocalization` (71 lines; 2 definitions/instances, 4 results; Andrew Yang, Jujian Zhang)

### 76.62 Localization of modules is an exact functor

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Exact` (61 lines; 0 definitions/instances, 2 results; Andrew Yang, Jujian Zhang)

### 76.63 Projective modules

*Source:* `Mathlib.Algebra.Module.Projective` (302 lines; 9 definitions/instances, 19 results; Kevin Buzzard, Antoine Labelle)

### 76.64 Presentation of a direct sum

*Source:* `Mathlib.Algebra.Module.Presentation.DirectSum` (148 lines; 6 definitions/instances, 4 results; Joël Riou)

### 76.65 Presentation of the restriction of scalars of a module

*Source:* `Mathlib.Algebra.Module.Presentation.RestrictScalars` (74 lines; 2 definitions/instances, 0 results; Joël Riou)

### 76.66 Bimodules

*Source:* `Mathlib.Algebra.Module.Bimodule` (142 lines; 6 definitions/instances, 2 results; Oliver Nash)

### 76.67 Presentation of free modules

*Source:* `Mathlib.Algebra.Module.Presentation.Free` (93 lines; 3 definitions/instances, 3 results; Joël Riou)

### 76.68 Graded Module

*Source:* `Mathlib.Algebra.Module.GradedModule` (234 lines; 12 definitions/instances, 5 results; Jujian Zhang)

### 76.69 Localization of Submodules

*Source:* `Mathlib.Algebra.Module.LocalizedModule.Submodule` (385 lines; 18 definitions/instances, 29 results; Andrew Yang)

### 76.70 `HasFiniteRange` predicate on linear maps, and the associated equivalence relation

*Source:* `Mathlib.Algebra.Module.LinearMap.FiniteRange` (480 lines; 6 definitions/instances, 64 results; Patrick Massot, Anatole Dedecker, Yongxi Lin)

### 76.71 Minimum Cardinality of generating set of a submodule

*Source:* `Mathlib.Algebra.Module.SpanRank` (460 lines; 4 definitions/instances, 55 results; Wanyi He, Jiedong Jiang, Xuchun Li, Christian Merten, Jingting Wang, Andrew Yang)

- 76.71.1 Remark

### 76.72 The `ZMod n`-module structure on Abelian groups whose elements have order dividing `n`

*Source:* `Mathlib.Algebra.Module.ZMod` (141 lines; 6 definitions/instances, 10 results; Lawrence Wu)

### 76.73 Torsion submodules

*Source:* `Mathlib.Algebra.Module.Torsion.Basic` (1032 lines; 34 definitions/instances, 88 results; Pierre-Alexandre Bazin)

### 76.74 Stably free modules

*Source:* `Mathlib.Algebra.Module.StablyFree.Basic` (89 lines; 5 definitions/instances, 7 results; Yongle Hu)

### 76.75 The index of a linear map

*Source:* `Mathlib.Algebra.Module.LinearMap.Index` (147 lines; 1 definitions/instances, 15 results; Oliver Nash)

- 76.75.1 Main definitions / results:

### 76.76 Finitely Presented Modules

*Source:* `Mathlib.Algebra.Module.FinitePresentation` (718 lines; 15 definitions/instances, 30 results; Andrew Yang)

### 76.77 Characterization of finitely presented modules

*Source:* `Mathlib.Algebra.Module.Presentation.Finite` (73 lines; 0 definitions/instances, 3 results; Joël Riou)

### 76.78 Unions of `Submodule`s

*Source:* `Mathlib.Algebra.Module.Submodule.Union` (120 lines; 0 definitions/instances, 5 results; Oliver Nash)

### 76.79 Character module of a module

*Source:* `Mathlib.Algebra.Module.CharacterModule` (258 lines; 14 definitions/instances, 17 results; Jujian Zhang, Junyan Xu)

### 76.80 Lattices

*Source:* `Mathlib.Algebra.Module.Lattice.Basic` (257 lines; 6 definitions/instances, 16 results; Anouk Brose, Judith Ludwig, Christian Merten, Justus Springer) · *cites* [viguie2011]

### 76.81 Full lattices

*Source:* `Mathlib.Algebra.Module.Lattice.Full` (189 lines; 6 definitions/instances, 10 results; Anouk Brose, Judith Ludwig, Christian Merten, Justus Springer)

### 76.82 Lattice

*Source:* `Mathlib.Algebra.Module.Lattice` (12 lines; 0 definitions/instances, 0 results; Judith Ludwig, Christian Merten)

> ⚠ no module docstring — this section has no source narrative to start from.

### 76.83 Presentation of the module of differentials

*Source:* `Mathlib.Algebra.Module.Presentation.Differentials` (207 lines; 4 definitions/instances, 7 results; Joël Riou)

### 76.84 Modules over a Dedekind domain

*Source:* `Mathlib.Algebra.Module.DedekindDomain` (84 lines; 0 definitions/instances, 3 results; Pierre-Alexandre Bazin)

### 76.85 Characteristic polynomials of linear families of endomorphisms

*Source:* `Mathlib.Algebra.Module.LinearMap.Polynomial` (567 lines; 7 definitions/instances, 49 results; Johan Commelin) · *cites* [barnes1967]

### 76.86 Span rank under operations

*Source:* `Mathlib.Algebra.Module.SpanRankOperations` (138 lines; 0 definitions/instances, 9 results; Nailin Guan)

### 76.87 Equivalence between two set of minimal generators over local ring

*Source:* `Mathlib.Algebra.Module.MinimalGenerators` (103 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 76.88 Structure of finitely generated modules over a PID

*Source:* `Mathlib.Algebra.Module.PID` (288 lines; 0 definitions/instances, 10 results; Pierre-Alexandre Bazin)

### 76.89 Invertible finite stably free modules are free

*Source:* `Mathlib.Algebra.Module.StablyFree.FreeOfInvertible` (70 lines; 2 definitions/instances, 2 results; Yongle Hu)

### 76.90 ℤ-lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Basic` (807 lines; 20 definitions/instances, 61 results; Xavier Roblot)

- 76.90.1 Main results and definitions
- 76.90.2 Note

### 76.91 Convergence of `p`-series on lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Summable` (278 lines; 2 definitions/instances, 17 results; Andrew Yang)

### 76.92 I-Primary Components of modules

*Source:* `Mathlib.Algebra.Module.Torsion.PrimaryComponent` (218 lines; 2 definitions/instances, 9 results; Xavier Généreux, María Inés de Frutos Fernández)

### 76.93 Covolume of ℤ-lattices

*Source:* `Mathlib.Algebra.Module.ZLattice.Covolume` (397 lines; 1 definitions/instances, 19 results; Xavier Roblot)

- 76.93.1 Main definitions and results
- 76.93.2 Naming convention

## 77. Lie

### 77.1 Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basic` (1023 lines; 83 definitions/instances, 102 results; Oliver Nash) · *cites* [bourbaki1975]

### 77.2 Transfer Lie brackets along AddEquiv, LinearEquiv and Equiv

*Source:* `Mathlib.Algebra.Lie.TransferInstance` (93 lines; 4 definitions/instances, 4 results; Leonid Ryvkin)

### 77.3 Lie algebras as non-unital, non-associative algebras

*Source:* `Mathlib.Algebra.Lie.NonUnitalNonAssocAlgebra` (95 lines; 9 definitions/instances, 1 results; Oliver Nash)

### 77.4 Lie subalgebras

*Source:* `Mathlib.Algebra.Lie.Subalgebra` (847 lines; 49 definitions/instances, 91 results; Oliver Nash)

### 77.5 Lie submodules of a Lie algebra

*Source:* `Mathlib.Algebra.Lie.Submodule` (1019 lines; 49 definitions/instances, 133 results; Oliver Nash)

### 77.6 Lie Ideals

*Source:* `Mathlib.Algebra.Lie.Ideal` (583 lines; 20 definitions/instances, 79 results; Oliver Nash)

### 77.7 Lie algebras of associative algebras

*Source:* `Mathlib.Algebra.Lie.OfAssociative` (458 lines; 15 definitions/instances, 40 results; Oliver Nash)

### 77.8 Ideal operations for Lie algebras

*Source:* `Mathlib.Algebra.Lie.IdealOperations` (307 lines; 1 definitions/instances, 35 results; Oliver Nash)

### 77.9 Products of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Prod` (221 lines; 9 definitions/instances, 36 results; Leonid Ryvkin)

### 77.10 Direct sums of Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.DirectSum` (230 lines; 12 definitions/instances, 6 results; Oliver Nash)

### 77.11 Quotients of Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.Quotient` (258 lines; 19 definitions/instances, 14 results; Oliver Nash)

### 77.12 Trivial Lie modules and Abelian Lie algebras

*Source:* `Mathlib.Algebra.Lie.Abelian` (405 lines; 20 definitions/instances, 35 results; Oliver Nash)

### 77.13 Lie algebra cohomology in low degree

*Source:* `Mathlib.Algebra.Lie.Cochain` (183 lines; 7 definitions/instances, 13 results; Scott Carnahan) · *cites* [cartan-eilenberg-1956]

### 77.14 Extensions of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Extension` (469 lines; 21 definitions/instances, 25 results; Scott Carnahan) · *cites* [chevalley_eilenberg_1948], [bourbaki1975]

### 77.15 The normalizer of Lie submodules and subalgebras.

*Source:* `Mathlib.Algebra.Lie.Normalizer` (193 lines; 3 definitions/instances, 19 results; Oliver Nash)

### 77.16 Tensor products of Lie modules

*Source:* `Mathlib.Algebra.Lie.TensorProduct` (209 lines; 8 definitions/instances, 9 results; Oliver Nash)

### 77.17 Extension and restriction of scalars for Lie algebras and Lie modules

*Source:* `Mathlib.Algebra.Lie.BaseChange` (248 lines; 11 definitions/instances, 13 results; Oliver Nash)

### 77.18 Universal enveloping algebra

*Source:* `Mathlib.Algebra.Lie.UniversalEnveloping` (154 lines; 6 definitions/instances, 6 results; Oliver Nash)

### 77.19 Lie derivations

*Source:* `Mathlib.Algebra.Lie.Derivation.Basic` (425 lines; 30 definitions/instances, 39 results; Frédéric Marbach)

### 77.20 Free Lie algebras

*Source:* `Mathlib.Algebra.Lie.Free` (276 lines; 20 definitions/instances, 15 results; Oliver Nash) · *cites* [bourbaki1975]

- 77.20.1 Quotient of free non-unital, non-associative algebra
- 77.20.2 Alternative construction (needs PBW)

### 77.21 Graded Lie algebras

*Source:* `Mathlib.Algebra.Lie.Graded` (194 lines; 10 definitions/instances, 6 results; Scott Carnahan)

### 77.22 Adjoint action of a Lie algebra on itself

*Source:* `Mathlib.Algebra.Lie.AdjointAction.Derivation` (104 lines; 1 definitions/instances, 9 results; Frédéric Marbach)

### 77.23 Semi-direct products

*Source:* `Mathlib.Algebra.Lie.SemiDirect` (169 lines; 14 definitions/instances, 20 results; Leonid Ryvkin)

### 77.24 LieDerivations of a Lie algebra created through BaseChange

*Source:* `Mathlib.Algebra.Lie.Derivation.BaseChange` (117 lines; 2 definitions/instances, 5 results; Leonid Ryvkin)

### 77.25 Solvable Lie algebras

*Source:* `Mathlib.Algebra.Lie.Solvable` (482 lines; 16 definitions/instances, 44 results; Oliver Nash)

### 77.26 Characters of Lie algebras

*Source:* `Mathlib.Algebra.Lie.Character` (74 lines; 2 definitions/instances, 3 results; Oliver Nash)

### 77.27 Semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Defs` (114 lines; 6 definitions/instances, 3 results; Oliver Nash, Johan Commelin) · *cites* [seligman1967]

### 77.28 Semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Basic` (341 lines; 7 definitions/instances, 18 results; Oliver Nash)

### 77.29 Nilpotent Lie algebras

*Source:* `Mathlib.Algebra.Lie.Nilpotent` (976 lines; 18 definitions/instances, 87 results; Oliver Nash)

### 77.30 Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.CartanSubalgebra` (126 lines; 5 definitions/instances, 5 results; Oliver Nash)

### 77.31 Lie algebras with non-degenerate invariant bilinear forms are semisimple

*Source:* `Mathlib.Algebra.Lie.InvariantForm` (217 lines; 2 definitions/instances, 10 results; Johan Commelin) · *cites* [dieudonne1953]

### 77.32 Loop Lie algebras and their central extensions

*Source:* `Mathlib.Algebra.Lie.Loop` (215 lines; 7 definitions/instances, 3 results; Scott Carnahan)

### 77.33 Lie algebras of matrices

*Source:* `Mathlib.Algebra.Lie.Matrix` (128 lines; 6 definitions/instances, 8 results; Oliver Nash)

### 77.34 Lie algebras of skew-adjoint endomorphisms of a bilinear form

*Source:* `Mathlib.Algebra.Lie.SkewAdjoint` (169 lines; 5 definitions/instances, 9 results; Oliver Nash)

### 77.35 Serre construction of Lie algebras from Cartan matrices

*Source:* `Mathlib.Algebra.Lie.SerreConstruction` (187 lines; 20 definitions/instances, 2 results; Oliver Nash, Jonathan Reich) · *cites* [bourbaki1968], [bourbaki1975b], [serre1965]

- 77.35.1 Exceptional Lie algebras
- 77.35.2 Classical Lie algebras
- 77.35.3 Alternative construction

### 77.36 Properties of the adjoint action

*Source:* `Mathlib.Algebra.Lie.AdjointAction.Basic` (88 lines; 0 definitions/instances, 5 results; Janos Wolosz)

### 77.37 Jordan–Chevalley decomposition and the adjoint action

*Source:* `Mathlib.Algebra.Lie.AdjointAction.JordanChevalley` (63 lines; 0 definitions/instances, 2 results; Janos Wolosz)

### 77.38 Engel's theorem

*Source:* `Mathlib.Algebra.Lie.Engel` (278 lines; 1 definitions/instances, 12 results; Oliver Nash) · *cites* [zorn1937]

- 77.38.1 Remarks about the proof

### 77.39 Engel subalgebras

*Source:* `Mathlib.Algebra.Lie.EngelSubalgebra` (169 lines; 1 definitions/instances, 6 results; Johan Commelin)

### 77.40 Rank of a Lie algebra and regular elements

*Source:* `Mathlib.Algebra.Lie.Rank` (215 lines; 4 definitions/instances, 23 results; Johan Commelin) · *cites* [barnes1967]

### 77.41 Existence of Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.CartanExists` (381 lines; 1 definitions/instances, 7 results; Johan Commelin) · *cites* [barnes1967]

- 77.41.1 Implementation details for the proof of `LieAlgebra.engel_isBot_of_isMin`

### 77.42 Weight spaces of Lie modules of nilpotent Lie algebras

*Source:* `Mathlib.Algebra.Lie.Weights.Basic` (793 lines; 23 definitions/instances, 64 results; Oliver Nash) · *cites* [bourbaki1975b]

### 77.43 The Lie algebra `sl₂` and its representations

*Source:* `Mathlib.Algebra.Lie.Sl2` (279 lines; 3 definitions/instances, 17 results; Oliver Nash)

### 77.44 Lie modules with linear weights

*Source:* `Mathlib.Algebra.Lie.Weights.Linear` (249 lines; 12 definitions/instances, 11 results; Oliver Nash) · *cites* [bourbaki1975b]

### 77.45 Lie's theorem for Solvable Lie algebras.

*Source:* `Mathlib.Algebra.Lie.LieTheorem` (259 lines; 2 definitions/instances, 4 results; Lucas Whitfield, Johan Commelin)

### 77.46 Weights and roots of Lie modules and Lie algebras with respect to Cartan subalgebras

*Source:* `Mathlib.Algebra.Lie.Weights.Cartan` (347 lines; 7 definitions/instances, 24 results; Oliver Nash)

### 77.47 Bases of semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basis.Basic` (498 lines; 6 definitions/instances, 21 results; Oliver Nash) · *cites* [serre1965], [Geck2017]

- 77.47.1 Main definitions / results:

### 77.48 Chains of roots and weights

*Source:* `Mathlib.Algebra.Lie.Weights.Chain` (419 lines; 5 definitions/instances, 35 results; Oliver Nash) · *cites* [carter2005]

- 77.48.1 Main definitions / results

### 77.49 Lemmas about semisimple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Semisimple.Lemmas` (97 lines; 0 definitions/instances, 3 results; Oliver Nash)

- 77.49.1 Main definitions / results

### 77.50 Products of bases Lie algebras

*Source:* `Mathlib.Algebra.Lie.Basis.Prod` (313 lines; 11 definitions/instances, 9 results; Oliver Nash) · *cites* [humphreys1972]

### 77.51 The trace and Killing forms of a Lie algebra.

*Source:* `Mathlib.Algebra.Lie.TraceForm` (488 lines; 3 definitions/instances, 37 results; Oliver Nash)

### 77.52 Lie algebras with non-degenerate Killing forms.

*Source:* `Mathlib.Algebra.Lie.Killing` (157 lines; 3 definitions/instances, 7 results; Oliver Nash)

### 77.53 Derivations of finite-dimensional Killing Lie algebras

*Source:* `Mathlib.Algebra.Lie.Derivation.Killing` (118 lines; 2 definitions/instances, 7 results; Frédéric Marbach)

### 77.54 Roots of Lie algebras with non-degenerate Killing forms

*Source:* `Mathlib.Algebra.Lie.Weights.Killing` (792 lines; 9 definitions/instances, 52 results; Oliver Nash) · *cites* [carter2005]

### 77.55 Cartan's criteria

*Source:* `Mathlib.Algebra.Lie.CartanCriterion` (269 lines; 1 definitions/instances, 7 results; Janos Wolosz) · *cites* [bourbaki1975], [humphreys1972]

### 77.56 Classical Lie algebras

*Source:* `Mathlib.Algebra.Lie.Classical` (389 lines; 21 definitions/instances, 18 results; Oliver Nash)

- 77.56.1 Matrices or endomorphisms
- 77.56.2 Diagonal quadratic form or diagonal Cartan subalgebra

### 77.57 The root system associated with a Lie algebra

*Source:* `Mathlib.Algebra.Lie.Weights.RootSystem` (489 lines; 6 definitions/instances, 37 results; Andrew Yang)

### 77.58 Lie ideals, invariant root submodules, and simple Lie algebras

*Source:* `Mathlib.Algebra.Lie.Weights.IsSimple` (584 lines; 6 definitions/instances, 21 results; Janos Wolosz)

### 77.59 The root system base associated to a Lie algebra basis

*Source:* `Mathlib.Algebra.Lie.Basis.Base` (286 lines; 4 definitions/instances, 10 results; Oliver Nash)

### 77.60 Basis

*Source:* `Mathlib.Algebra.Lie.Basis` (11 lines; 0 definitions/instances, 0 results; Oliver Nash)

> ⚠ no module docstring — this section has no source narrative to start from.


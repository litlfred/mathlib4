# Data — narrative outline

> Linearised from the import graph of `Mathlib/Data` at revision `76aee2b` by `lean-library-ingest`. 569 modules, 21042 declarations (3575 with docstrings), in 32 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. `Ineq` datatype, and 14 further short topics

## 1. `Ineq` datatype

### 1.1 `Ineq` datatype

*Source:* `Mathlib.Data.Ineq` (61 lines; 5 definitions/instances, 0 results; Robert Y. Lewis)

- 1.1.1 Inequalities

## 2. Ordering

### 2.1 Helper definitions and instances for `Ordering`

*Source:* `Mathlib.Data.Ordering.Basic` (53 lines; 3 definitions/instances, 3 results; Leonardo de Moura)

### 2.2 Some `Ordering` lemmas

*Source:* `Mathlib.Data.Ordering.Lemmas` (62 lines; 0 definitions/instances, 6 results; Leonardo de Moura)

## 3. Subtypes

### 3.1 Subtypes

*Source:* `Mathlib.Data.Subtype` (228 lines; 5 definitions/instances, 40 results; Johannes Hölzl)

## 4. Option

### 4.1 Extra definitions on `Option`

*Source:* `Mathlib.Data.Option.Defs` (52 lines; 2 definitions/instances, 4 results; Mario Carneiro)

### 4.2 Binary map of options

*Source:* `Mathlib.Data.Option.NAry` (195 lines; 1 definitions/instances, 32 results; Yaël Dillies)

- 4.2.1 Notes
- 4.2.2 Algebraic replacement rules

### 4.3 Option of a type

*Source:* `Mathlib.Data.Option.Basic` (233 lines; 1 definitions/instances, 44 results; Mario Carneiro)

## 5. Extending a function from the complement of a singleton

### 5.1 Extending a function from the complement of a singleton

*Source:* `Mathlib.Data.SubtypeNeLift` (50 lines; 1 definitions/instances, 3 results; Joël Riou)

## 6. Quotient types

### 6.1 Quotient types

*Source:* `Mathlib.Data.Quot` (779 lines; 59 definitions/instances, 75 results; Johannes Hölzl)

- 6.1.1 Truncation
- 6.1.2 `Quotient` with implicit `Setoid`

## 7. A type for VM-erased data

### 7.1 A type for VM-erased data

*Source:* `Mathlib.Data.Erased` (120 lines; 11 definitions/instances, 8 results; Mario Carneiro)

## 8. Extra lemmas about `ULift` and `PLift`

### 8.1 Extra lemmas about `ULift` and `PLift`

*Source:* `Mathlib.Data.ULift` (139 lines; 8 definitions/instances, 23 results; Yury Kudryashov)

## 9. Dyadic rationals form an ordered ring

### 9.1 Dyadic rationals form an ordered ring

*Source:* `Mathlib.Data.Dyadic.Basic` (120 lines; 3 definitions/instances, 10 results; Aaron Liu)

## 10. Finiteness of `DFunLike` types

### 10.1 Finiteness of `DFunLike` types

*Source:* `Mathlib.Data.FunLike.Fintype` (83 lines; 3 definitions/instances, 2 results; Anne Baanen)

## 11. Sum

### 11.1 Additional lemmas about sum types

*Source:* `Mathlib.Data.Sum.Basic` (319 lines; 3 definitions/instances, 51 results; Mario Carneiro, Yury Kudryashov)

- 11.1.1 Ternary sum
- 11.1.2 PSum

### 11.2 Finite intervals in a disjoint union

*Source:* `Mathlib.Data.Sum.Interval` (464 lines; 8 definitions/instances, 64 results; Yaël Dillies)

- 11.2.1 Disjoint sum of orders
- 11.2.2 Lexicographical sum of orders

## 12. Sigma

### 12.1 Sigma types

*Source:* `Mathlib.Data.Sigma.Basic` (261 lines; 10 definitions/instances, 33 results; Johannes Hölzl)

- 12.1.1 Notes

### 12.2 Finite intervals in a sigma type

*Source:* `Mathlib.Data.Sigma.Interval` (144 lines; 3 definitions/instances, 12 results; Yaël Dillies)

- 12.2.1 Disjoint sum of orders

## 13. Analysis

### 13.1 Computational realization of filters (experimental)

*Source:* `Mathlib.Data.Analysis.Filter` (321 lines; 22 definitions/instances, 17 results; Mario Carneiro)

### 13.2 Computational realization of topological spaces (experimental)

*Source:* `Mathlib.Data.Analysis.Topology` (255 lines; 15 definitions/instances, 19 results; Mario Carneiro)

## 14. Traversable instance for DLists

### 14.1 Traversable instance for DLists

*Source:* `Mathlib.Data.DList.Instances` (47 lines; 3 definitions/instances, 0 results; Simon Hudon)

## 15. W

### 15.1 W types

*Source:* `Mathlib.Data.W.Basic` (185 lines; 14 definitions/instances, 6 results; Jeremy Avigad)

### 15.2 Examples of W-types

*Source:* `Mathlib.Data.W.Constructions` (194 lines; 16 definitions/instances, 4 results; Joseph Hua)

### 15.3 Cardinality of W-types

*Source:* `Mathlib.Data.W.Cardinal` (98 lines; 0 definitions/instances, 6 results; Chris Hughes)

# Part II. PFunctor

## 16. Univariate

### 16.1 Polynomial Functors

*Source:* `Mathlib.Data.PFunctor.Univariate.Basic` (262 lines; 23 definitions/instances, 18 results; Jeremy Avigad)

### 16.2 M-types

*Source:* `Mathlib.Data.PFunctor.Univariate.M` (638 lines; 34 definitions/instances, 42 results; Simon Hudon)

## 17. Multivariate

### 17.1 Multivariate polynomial functors.

*Source:* `Mathlib.Data.PFunctor.Multivariate.Basic` (229 lines; 17 definitions/instances, 13 results; Jeremy Avigad, Simon Hudon)

### 17.2 The W construction as a multivariate polynomial functor.

*Source:* `Mathlib.Data.PFunctor.Multivariate.W` (267 lines; 19 definitions/instances, 12 results; Jeremy Avigad, Simon Hudon) · *cites* [avigad-carneiro-hudon2019]

### 17.3 The M construction as a multivariate polynomial functor.

*Source:* `Mathlib.Data.PFunctor.Multivariate.M` (315 lines; 17 definitions/instances, 10 results; Jeremy Avigad, Mario Carneiro, Simon Hudon) · *cites* [avigad-carneiro-hudon2019]

# Part III. QPF

## 18. Quotients of Polynomial Functors

### 18.1 Quotients of Polynomial Functors

*Source:* `Mathlib.Data.QPF.Univariate.Basic` (613 lines; 22 definitions/instances, 35 results; Jeremy Avigad) · *cites* [avigad-carneiro-hudon2019]

## 19. Multivariate

### 19.1 Multivariate quotients of polynomial functors.

*Source:* `Mathlib.Data.QPF.Multivariate.Basic` (293 lines; 11 definitions/instances, 13 results; Jeremy Avigad, Simon Hudon) · *cites* [avigad-carneiro-hudon2019]

- 19.1.1 Related modules
- 19.1.2 Show that every MvQPF is a lawful MvFunctor.

### 19.2 The composition of QPFs is itself a QPF

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Comp` (96 lines; 8 definitions/instances, 4 results; Jeremy Avigad, Simon Hudon)

### 19.3 Constant functors are QPFs

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Const` (77 lines; 7 definitions/instances, 4 results; Simon Hudon)

### 19.4 Projection functors as QPFs

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Prj` (63 lines; 8 definitions/instances, 0 results; Simon Hudon)

### 19.5 The quotient of QPF is itself a QPF

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Quot` (95 lines; 6 definitions/instances, 0 results; Jeremy Avigad, Simon Hudon)

### 19.6 Dependent product and sum of QPFs are QPFs

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Sigma` (109 lines; 14 definitions/instances, 0 results; Simon Hudon)

### 19.7 The initial algebra of a multivariate qpf is again a qpf.

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Fix` (332 lines; 13 definitions/instances, 16 results; Jeremy Avigad, Simon Hudon) · *cites* [avigad-carneiro-hudon2019]

### 19.8 The final co-algebra of a multivariate qpf is again a qpf.

*Source:* `Mathlib.Data.QPF.Multivariate.Constructions.Cofix` (525 lines; 17 definitions/instances, 18 results; Jeremy Avigad, Simon Hudon) · *cites* [avigad-carneiro-hudon2019]

- 19.8.1 Bisimulation principles for `Cofix F`

# Part IV. Tree, and 6 further short topics

## 20. Tree

### 20.1 Binary tree

*Source:* `Mathlib.Data.Tree.Basic` (189 lines; 20 definitions/instances, 7 results; Mario Carneiro, Wojciech Nawrocki)

### 20.2 Binary tree get operation

*Source:* `Mathlib.Data.Tree.Get` (73 lines; 6 definitions/instances, 0 results; Mario Carneiro, Wojciech Nawrocki)

### 20.3 Traversable Binary Tree

*Source:* `Mathlib.Data.Tree.Traversable` (76 lines; 2 definitions/instances, 3 results; Edward van de Meent)

## 21. More `Char` instances

### 21.1 More `Char` instances

*Source:* `Mathlib.Data.Char` (38 lines; 1 definitions/instances, 0 results; Mario Carneiro)

## 22. Bundle

### 22.1 Bundle

*Source:* `Mathlib.Data.Bundle` (150 lines; 11 definitions/instances, 7 results; Nicolò Cavalleri)

## 23. Partial values of a type

### 23.1 Partial values of a type

*Source:* `Mathlib.Data.Part` (766 lines; 32 definitions/instances, 139 results; Mario Carneiro, Jeremy Avigad, Simon Hudon)

## 24. Partial functions

### 24.1 Partial functions

*Source:* `Mathlib.Data.PFun` (668 lines; 30 definitions/instances, 90 results; Mario Carneiro, Jeremy Avigad, Simon Hudon)

- 24.1.1 Partial functions as relations
- 24.1.2 `PFun α` as a monad

## 25. String

### 25.1 Definitions for `String`

*Source:* `Mathlib.Data.String.Defs` (58 lines; 7 definitions/instances, 0 results; Simon Hudon, Keeley Hoek, Floris van Doorn, Chris Bailey)

### 25.2 Miscellaneous lemmas about strings

*Source:* `Mathlib.Data.String.Lemmas` (43 lines; 0 definitions/instances, 6 results; Chris Bailey)

### 25.3 Strings

*Source:* `Mathlib.Data.String.Basic` (156 lines; 3 definitions/instances, 8 results; Mario Carneiro)

## 26. Semiquotients

### 26.1 Semiquotients

*Source:* `Mathlib.Data.Semiquot` (235 lines; 21 definitions/instances, 27 results; Mario Carneiro)

# Part V. Vector

## 27. The type `List.Vector`

### 27.1 The type `List.Vector`

*Source:* `Mathlib.Data.Vector.Defs` (263 lines; 25 definitions/instances, 18 results; Leonardo de Moura)

- 27.1.1 Shift Primitives
- 27.1.2 Basic Theorems

## 28. Additional theorems and definitions about the `Vector` type

### 28.1 Additional theorems and definitions about the `Vector` type

*Source:* `Mathlib.Data.Vector.Basic` (762 lines; 21 definitions/instances, 82 results; Mario Carneiro)

## 29. Theorems about membership of elements in vectors

### 29.1 Theorems about membership of elements in vectors

*Source:* `Mathlib.Data.Vector.Mem` (93 lines; 0 definitions/instances, 15 results; Devon Tuma)

## 30. Appending to the back of a vector

### 30.1 Appending to the back of a vector

*Source:* `Mathlib.Data.Vector.Snoc` (170 lines; 4 definitions/instances, 11 results; Alex Keizer)

- 30.1.1 Simplification lemmas
- 30.1.2 Reverse induction principle
- 30.1.3 More simplification lemmas

## 31. The `zipWith` operation on vectors.

### 31.1 The `zipWith` operation on vectors.

*Source:* `Mathlib.Data.Vector.Zip` (59 lines; 1 definitions/instances, 4 results; Kim Morrison)

## 32. Normalization lemmas for `map` and `mapAccumr` on vectors

### 32.1 Normalization lemmas for `map` and `mapAccumr` on vectors

*Source:* `Mathlib.Data.Vector.MapLemmas` (411 lines; 0 definitions/instances, 36 results; Alex Keizer)

- 32.1.1 Fold nested `mapAccumr`s into one
- 32.1.2 Bisimulations
- 32.1.3 Redundant state optimization
- 32.1.4 Unused input optimizations
- 32.1.5 Commutativity
- 32.1.6 Argument Flipping

# Part VI. Implementation of floating-point numbers (experimental), and 9 further short topics

## 33. Implementation of floating-point numbers (experimental).

### 33.1 Implementation of floating-point numbers (experimental).

*Source:* `Mathlib.Data.FP.Basic` (270 lines; 32 definitions/instances, 1 results; Mario Carneiro)

## 34. Prod

### 34.1 Extra facts about `PProd`

*Source:* `Mathlib.Data.Prod.PProd` (58 lines; 1 definitions/instances, 6 results; Eric Wieser)

### 34.2 Extra facts about `Prod`

*Source:* `Mathlib.Data.Prod.Basic` (346 lines; 11 definitions/instances, 46 results; Johannes Hölzl)

### 34.3 Finite products of types

*Source:* `Mathlib.Data.Prod.TProd` (169 lines; 7 definitions/instances, 10 results; Floris van Doorn)

## 35. Lawful Xor

### 35.1 The `LawfulXor` typeclass

*Source:* `Mathlib.Data.LawfulXor.Basic` (165 lines; 17 definitions/instances, 17 results; Eric Wieser)

### 35.2 LawfulXor equivalences

*Source:* `Mathlib.Data.LawfulXor.Equiv` (49 lines; 1 definitions/instances, 6 results; Wrenna Robson)

## 36. Tuples of types, and their categorical structure.

### 36.1 Tuples of types, and their categorical structure.

*Source:* `Mathlib.Data.TypeVec` (686 lines; 51 definitions/instances, 68 results; Jeremy Avigad, Mario Carneiro, Simon Hudon)

- 36.1.1 Features

## 37. Alternate definition of `Vector` in terms of `Fin2`

### 37.1 Alternate definition of `Vector` in terms of `Fin2`

*Source:* `Mathlib.Data.Vector3` (264 lines; 16 definitions/instances, 23 results; Mario Carneiro)

## 38. Fin Enum

### 38.1 Finitely enumerable types

*Source:* `Mathlib.Data.FinEnum` (343 lines; 41 definitions/instances, 32 results; Simon Hudon)

### 38.2 FinEnum instance for Option

*Source:* `Mathlib.Data.FinEnum.Option` (123 lines; 4 definitions/instances, 2 results; Tom Kranz)

## 39. Ordmap

### 39.1 Ordered sets

*Source:* `Mathlib.Data.Ordmap.Ordnode` (1404 lines; 105 definitions/instances, 4 results; Mario Carneiro)

### 39.2 Invariants for the verification of `Ordnode`

*Source:* `Mathlib.Data.Ordmap.Invariants` (847 lines; 17 definitions/instances, 113 results; Mario Carneiro)

- 39.2.1 delta and ratio
- 39.2.2 `singleton`
- 39.2.3 `size` and `empty`
- 39.2.4 `Sized`
- 39.2.5 `rotate` and `balance`
- 39.2.6 `All`, `Any`, `Emem`, `Amem`
- 39.2.7 `toList`
- 39.2.8 `mem`
- 39.2.9 `(find/erase/split)(Min/Max)`
- 39.2.10 `glue`
- 39.2.11 `merge`
- 39.2.12 `insert`
- 39.2.13 `balance` properties

### 39.3 Verification of `Ordnode`

*Source:* `Mathlib.Data.Ordmap.Ordset` (753 lines; 20 definitions/instances, 68 results; Mario Carneiro)

## 40. Set-like fintype

### 40.1 Set-like fintype

*Source:* `Mathlib.Data.SetLike.Fintype` (35 lines; 2 definitions/instances, 0 results; Chris Hughes)

## 41. Basic Theorems About Bitvectors

### 41.1 Basic Theorems About Bitvectors

*Source:* `Mathlib.Data.BitVec` (113 lines; 3 definitions/instances, 7 results; Simon Hudon, Harun Khan, Alex Keizer)

- 41.1.1 Injectivity
- 41.1.2 Scalar Multiplication and Powers
- 41.1.3 Ring

## 42. Adds Mathlib specific instances to the `UIntX` data types.

### 42.1 Adds Mathlib specific instances to the `UIntX` data types.

*Source:* `Mathlib.Data.UInt` (160 lines; 6 definitions/instances, 0 results; Mario Carneiro)

# Part VII. Num

## 43. Binary representation of integers using inductive types

### 43.1 Binary representation of integers using inductive types

*Source:* `Mathlib.Data.Num.Basic` (620 lines; 107 definitions/instances, 0 results; Leonardo de Moura, Mario Carneiro)

## 44. Bitwise operations using binary representation of integers

### 44.1 Bitwise operations using binary representation of integers

*Source:* `Mathlib.Data.Num.Bitwise` (452 lines; 64 definitions/instances, 13 results; Mario Carneiro)

## 45. Properties of the binary representation of integers

### 45.1 Properties of the binary representation of integers

*Source:* `Mathlib.Data.Num.Lemmas` (873 lines; 16 definitions/instances, 117 results; Mario Carneiro)

## 46. Properties of the `ZNum` representation of integers

### 46.1 Properties of the `ZNum` representation of integers

*Source:* `Mathlib.Data.Num.ZNum` (698 lines; 12 definitions/instances, 80 results; Mario Carneiro)

## 47. Primality for binary natural numbers

### 47.1 Primality for binary natural numbers

*Source:* `Mathlib.Data.Num.Prime` (131 lines; 7 definitions/instances, 3 results; Mario Carneiro)

# Part VIII. Intervals in a pi type

## 48. Intervals in a pi type

### 48.1 Intervals in a pi type

*Source:* `Mathlib.Data.Pi.Interval` (92 lines; 3 definitions/instances, 11 results; Yaël Dillies)

# Part IX. NNRat

## 49. Nonnegative rationals

### 49.1 Nonnegative rationals

*Source:* `Mathlib.Data.NNRat.Defs` (433 lines; 11 definitions/instances, 94 results; Yaël Dillies, Bhavik Mehta)

- 49.1.1 Huge warning
- 49.1.2 Numerator and denominator

## 50. The nonnegative rationals are `Encodable`.

### 50.1 The nonnegative rationals are `Encodable`.

*Source:* `Mathlib.Data.NNRat.Encodable` (27 lines; 1 definitions/instances, 0 results; Aaron Liu)

## 51. Field and action structures on the nonnegative rationals

### 51.1 Field and action structures on the nonnegative rationals

*Source:* `Mathlib.Data.NNRat.Lemmas` (88 lines; 1 definitions/instances, 8 results; Yaël Dillies, Bhavik Mehta)

- 51.1.1 Numerator and denominator

## 52. Casting lemmas for non-negative rational numbers involving sums and products

### 52.1 Casting lemmas for non-negative rational numbers involving sums and products

*Source:* `Mathlib.Data.NNRat.BigOperators` (72 lines; 0 definitions/instances, 8 results; Yaël Dillies, Bhavik Mehta)

## 53. Floor Function for Non-negative Rational Numbers

### 53.1 Floor Function for Non-negative Rational Numbers

*Source:* `Mathlib.Data.NNRat.Floor` (162 lines; 1 definitions/instances, 14 results; Eric Wieser)

- 53.1.1 Summary
- 53.1.2 `norm_num` extension for `Nat.ceil`

# Part X. Basic properties of holors; Stream

## 54. Basic properties of holors

### 54.1 Basic properties of holors

*Source:* `Mathlib.Data.Holor` (344 lines; 26 definitions/instances, 26 results; Alexander Bentkamp)

## 55. Stream

### 55.1 Definition of `Stream'` and functions on streams

*Source:* `Mathlib.Data.Stream.Defs` (175 lines; 33 definitions/instances, 0 results; Leonardo de Moura)

### 55.2 Streams a.k.a. infinite lists a.k.a. infinite sequences

*Source:* `Mathlib.Data.Stream.Init` (704 lines; 2 definitions/instances, 147 results; Leonardo de Moura)

# Part XI. Fintype

## 56. Finite types

### 56.1 Finite types

*Source:* `Mathlib.Data.Fintype.Defs` (302 lines; 28 definitions/instances, 10 results; Mario Carneiro)

- 56.1.1 Instances
- 56.1.2 Preparatory lemmas

## 57. Constructors for `Fintype`

### 57.1 Constructors for `Fintype`

*Source:* `Mathlib.Data.Fintype.OfMap` (104 lines; 10 definitions/instances, 2 results; Mario Carneiro)

## 58. Quotients of families indexed by a finite type

### 58.1 Quotients of families indexed by a finite type

*Source:* `Mathlib.Data.Fintype.Quotient` (254 lines; 10 definitions/instances, 14 results; Mario Carneiro, Yuyang Zhao)

## 59. Fintype instances for pi types

### 59.1 Fintype instances for pi types

*Source:* `Mathlib.Data.Fintype.Pi` (242 lines; 5 definitions/instances, 30 results; Mario Carneiro)

- 59.1.1 pi
- 59.1.2 Diagonal
- 59.1.3 Constructors for `Set.Finite`

## 60. fintype instances for sigma types

### 60.1 fintype instances for sigma types

*Source:* `Mathlib.Data.Fintype.Sigma` (45 lines; 2 definitions/instances, 5 results; Mario Carneiro)

## 61. Fintype instance for nodup lists

### 61.1 Fintype instance for nodup lists

*Source:* `Mathlib.Data.Fintype.List` (103 lines; 2 definitions/instances, 3 results; Yakov Pechersky)

## 62. `Vector α n` and `Sym α n` are fintypes when `α` is.

### 62.1 `Vector α n` and `Sym α n` are fintypes when `α` is.

*Source:* `Mathlib.Data.Fintype.Vector` (53 lines; 6 definitions/instances, 0 results; Mario Carneiro)

## 63. The structure of `Fintype (Fin n)`

### 63.1 The structure of `Fintype (Fin n)`

*Source:* `Mathlib.Data.Fintype.Fin` (119 lines; 0 definitions/instances, 15 results; Anne Baanen)

## 64. Order structures on finite types

### 64.1 Order structures on finite types

*Source:* `Mathlib.Data.Fintype.Order` (368 lines; 15 definitions/instances, 32 results; Peter Nelson, Yaël Dillies)

- 64.1.1 Computable instances
- 64.1.2 Completion instances
- 64.1.3 Concrete instances
- 64.1.4 Concrete instances
- 64.1.5 Directed Orders
- 64.1.6 Suprema and infima over finite types

## 65. Computable inverses for injective/surjective functions on finite types

### 65.1 Computable inverses for injective/surjective functions on finite types

*Source:* `Mathlib.Data.Fintype.Inv` (163 lines; 5 definitions/instances, 13 results; Mario Carneiro)

## 66. Subsets of finite types

### 66.1 Subsets of finite types

*Source:* `Mathlib.Data.Fintype.Sets` (330 lines; 12 definitions/instances, 42 results; Mario Carneiro)

- 66.1.1 `Fintype (s : Finset α)`

## 67. Instances for finite types

### 67.1 Instances for finite types

*Source:* `Mathlib.Data.Fintype.Basic` (298 lines; 20 definitions/instances, 28 results; Mario Carneiro)

## 68. Cardinalities of finite types

### 68.1 Cardinalities of finite types

*Source:* `Mathlib.Data.Fintype.Card` (528 lines; 11 definitions/instances, 83 results; Mario Carneiro)

## 69. Equivalences between `Fintype`, `Fin` and `Finite`

### 69.1 Equivalences between `Fintype`, `Fin` and `Finite`

*Source:* `Mathlib.Data.Fintype.EquivFin` (590 lines; 44 definitions/instances, 44 results; Mario Carneiro)

- 69.1.1 Instances
- 69.1.2 Relation to `Finite`

## 70. Fintype instance for `Shrink`

### 70.1 Fintype instance for `Shrink`

*Source:* `Mathlib.Data.Fintype.Shrink` (30 lines; 2 definitions/instances, 1 results; Yaël Dillies)

## 71. The cardinality of `Fin 2` is even.

### 71.1 The cardinality of `Fin 2` is even.

*Source:* `Mathlib.Data.Fintype.Parity` (34 lines; 2 definitions/instances, 0 results; Mario Carneiro)

## 72. Fintypes and sum types

### 72.1 Fintypes and sum types

*Source:* `Mathlib.Data.Fintype.Sum` (159 lines; 2 definitions/instances, 16 results; Mario Carneiro)

## 73. `Fintype` instances for `Equiv` and `Perm`

### 73.1 `Fintype` instances for `Equiv` and `Perm`

*Source:* `Mathlib.Data.Fintype.Perm` (161 lines; 5 definitions/instances, 9 results; Mario Carneiro)

## 74. Lemmas relating fintypes and order/lattice structure.

### 74.1 Lemmas relating fintypes and order/lattice structure.

*Source:* `Mathlib.Data.Fintype.Lattice` (63 lines; 0 definitions/instances, 7 results; Mario Carneiro)

## 75. Pigeonhole principles in finite types

### 75.1 Pigeonhole principles in finite types

*Source:* `Mathlib.Data.Fintype.Pigeonhole` (96 lines; 0 definitions/instances, 4 results; Mario Carneiro)

## 76. Fintype instances for `Option`

### 76.1 Fintype instances for `Option`

*Source:* `Mathlib.Data.Fintype.Option` (127 lines; 5 definitions/instances, 6 results; Mario Carneiro)

## 77. Fintype instances for `WithTop α` and `WithBot α`

### 77.1 Fintype instances for `WithTop α` and `WithBot α`

*Source:* `Mathlib.Data.Fintype.WithTopBot` (30 lines; 2 definitions/instances, 0 results; Sébastien Gouëzel)

## 78. fintype instance for the product of two fintypes.

### 78.1 fintype instance for the product of two fintypes.

*Source:* `Mathlib.Data.Fintype.Prod` (111 lines; 5 definitions/instances, 8 results; Mario Carneiro)

## 79. fintype instance for `Set α`, when `α` is a fintype

### 79.1 fintype instance for `Set α`, when `α` is a fintype

*Source:* `Mathlib.Data.Fintype.Powerset` (73 lines; 3 definitions/instances, 8 results; Mario Carneiro)

## 80. Big operators over a fintype

### 80.1 Big operators over a fintype

*Source:* `Mathlib.Data.Fintype.BigOperators` (301 lines; 0 definitions/instances, 35 results; Mario Carneiro)

## 81. Number of embeddings

### 81.1 Number of embeddings

*Source:* `Mathlib.Data.Fintype.CardEmbedding` (64 lines; 0 definitions/instances, 3 results; Eric Rodriguez)

## 82. Sorting a finite type

### 82.1 Sorting a finite type

*Source:* `Mathlib.Data.Fintype.Sort` (54 lines; 2 definitions/instances, 2 results; Mario Carneiro)

# Part XII. Properties of `Equiv.Perm` on `Finite` types

## 83. Properties of `Equiv.Perm` on `Finite` types

### 83.1 Properties of `Equiv.Perm` on `Finite` types

*Source:* `Mathlib.Data.Finite.Perm` (66 lines; 0 definitions/instances, 4 results; Antoine Chambert-Loir)

# Part XIII. PNat

## 84. Definition and notation for positive natural numbers

### 84.1 Definition and notation for positive natural numbers

*Source:* `Mathlib.Data.PNat.Notation` (34 lines; 4 definitions/instances, 0 results; Mario Carneiro, Simon Hudon, Yury Kudryashov)

## 85. The positive natural numbers

### 85.1 The positive natural numbers

*Source:* `Mathlib.Data.PNat.Defs` (254 lines; 18 definitions/instances, 24 results; Mario Carneiro, Neil Strickland)

## 86. The equivalence between `ℕ+` and `ℕ`

### 86.1 The equivalence between `ℕ+` and `ℕ`

*Source:* `Mathlib.Data.PNat.Equiv` (27 lines; 1 definitions/instances, 0 results; Mario Carneiro, Ralf Stephan, Neil Strickland, Ruben Van de Velde)

## 87. The positive natural numbers

### 87.1 The positive natural numbers

*Source:* `Mathlib.Data.PNat.Basic` (369 lines; 9 definitions/instances, 56 results; Mario Carneiro, Ralf Stephan, Neil Strickland, Ruben Van de Velde)

## 88. Explicit least witnesses to existentials on positive natural numbers

### 88.1 Explicit least witnesses to existentials on positive natural numbers

*Source:* `Mathlib.Data.PNat.Find` (115 lines; 3 definitions/instances, 13 results; Yakov Pechersky, Floris van Doorn)

## 89. Primality and GCD on pnat

### 89.1 Primality and GCD on pnat

*Source:* `Mathlib.Data.PNat.Prime` (268 lines; 10 definitions/instances, 44 results; Mario Carneiro, Neil Strickland)

- 89.1.1 Prime numbers
- 89.1.2 Coprime numbers and gcd

## 90. Euclidean algorithm for ℕ

### 90.1 Euclidean algorithm for ℕ

*Source:* `Mathlib.Data.PNat.Xgcd` (481 lines; 31 definitions/instances, 40 results; Neil Strickland)

- 90.1.1 Notes

## 91. Finite intervals of positive naturals

### 91.1 Finite intervals of positive naturals

*Source:* `Mathlib.Data.PNat.Interval` (104 lines; 1 definitions/instances, 20 results; Yaël Dillies)

## 92. Prime factors of nonzero naturals

### 92.1 Prime factors of nonzero naturals

*Source:* `Mathlib.Data.PNat.Factors` (415 lines; 17 definitions/instances, 41 results; Neil Strickland)

# Part XIV. Bool

## 93. Booleans

### 93.1 Booleans

*Source:* `Mathlib.Data.Bool.Basic` (217 lines; 4 definitions/instances, 64 results; Leonardo de Moura, Jeremy Avigad)

- 93.1.1 De Morgan's laws for Booleans

## 94. Booleans and set operations

### 94.1 Booleans and set operations

*Source:* `Mathlib.Data.Bool.Set` (36 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

## 95. List of Booleans

### 95.1 List of Booleans

*Source:* `Mathlib.Data.Bool.Count` (119 lines; 0 definitions/instances, 15 results; Yury Kudryashov)

## 96. Boolean quantifiers

### 96.1 Boolean quantifiers

*Source:* `Mathlib.Data.Bool.AllAny` (36 lines; 0 definitions/instances, 3 results; Mario Carneiro)

# Part XV. Finite maps over `Multiset`

## 97. Finite maps over `Multiset`

### 97.1 Finite maps over `Multiset`

*Source:* `Mathlib.Data.Finmap` (621 lines; 29 definitions/instances, 85 results; Sean Leather, Mario Carneiro)

- 97.1.1 Multisets of sigma types
- 97.1.2 Finmap
- 97.1.3 Lifting from AList
- 97.1.4 Induction
- 97.1.5 extensionality
- 97.1.6 mem
- 97.1.7 keys
- 97.1.8 empty
- 97.1.9 singleton
- 97.1.10 lookup
- 97.1.11 replace
- 97.1.12 foldl
- 97.1.13 erase
- 97.1.14 sdiff
- 97.1.15 insert
- 97.1.16 extract
- 97.1.17 union
- 97.1.18 Disjoint

# Part XVI. ENat

## 98. Definition and notation for extended natural numbers

### 98.1 Definition and notation for extended natural numbers

*Source:* `Mathlib.Data.ENat.Defs` (48 lines; 3 definitions/instances, 2 results; Mario Carneiro, Simon Hudon, Yury Kudryashov)

## 99. Definition and basic properties of extended natural numbers

### 99.1 Definition and basic properties of extended natural numbers

*Source:* `Mathlib.Data.ENat.Basic` (435 lines; 8 definitions/instances, 90 results; Yury Kudryashov)

## 100. `LinearOrderedAddCommMonoidWithTop` structure on `ENat`

### 100.1 `LinearOrderedAddCommMonoidWithTop` structure on `ENat`

*Source:* `Mathlib.Data.ENat.Monoid` (296 lines; 5 definitions/instances, 51 results; Yury Kudryashov)

## 101. Powers of extended natural numbers

### 101.1 Powers of extended natural numbers

*Source:* `Mathlib.Data.ENat.Pow` (173 lines; 1 definitions/instances, 19 results; Damien Thomine)

- 101.1.1 Naming convention

## 102. Extended natural numbers form a complete linear order

### 102.1 Extended natural numbers form a complete linear order

*Source:* `Mathlib.Data.ENat.Lattice` (330 lines; 1 definitions/instances, 63 results; Yury Kudryashov, Bhavik Mehta)

## 103. Sum of suprema in `ENat`

### 103.1 Sum of suprema in `ENat`

*Source:* `Mathlib.Data.ENat.BigOperators` (115 lines; 0 definitions/instances, 13 results; Joachim Breitner, Yaël Dillies, Bhavik Mehta)

# Part XVII. Finset

## 104. Products (respectively, sums) over a finset or a multiset, and 34 further short topics

### 104.1 Products (respectively, sums) over a finset or a multiset.

*Source:* `Mathlib.Data.Finset.NoncommProd` (439 lines; 4 definitions/instances, 42 results; Yakov Pechersky)

### 104.2 Antidiagonals in ℕ × ℕ as finsets

*Source:* `Mathlib.Data.Finset.NatAntidiagonal` (173 lines; 3 definitions/instances, 15 results; Johan Commelin)

### 104.3 Finsets and multisets form a graded order

*Source:* `Mathlib.Data.Finset.Grade` (178 lines; 3 definitions/instances, 33 results; Yaël Dillies)

### 104.4 Multiplication antidiagonal as a `Finset`.

*Source:* `Mathlib.Data.Finset.MulAntidiagonal` (123 lines; 1 definitions/instances, 10 results; Floris van Doorn, Yaël Dillies)

### 104.5 Density of a finite set

*Source:* `Mathlib.Data.Finset.Density` (211 lines; 1 definitions/instances, 38 results; Yaël Dillies)

### 104.6 Finitely supported product of finsets

*Source:* `Mathlib.Data.Finset.Finsupp` (105 lines; 2 definitions/instances, 5 results; Yaël Dillies)

### 104.7 Finite sets

*Source:* `Mathlib.Data.Finset.Defs` (385 lines; 24 definitions/instances, 50 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.7.1 File structure
- 104.7.2 set coercion
- 104.7.3 extensionality
- 104.7.4 type coercion
- 104.7.5 Subset and strict subset relations
- 104.7.6 Order embedding from `Finset α` to `Set α`
- 104.7.7 Assorted results

### 104.8 Empty and nonempty finite sets

*Source:* `Mathlib.Data.Finset.Empty` (242 lines; 7 definitions/instances, 35 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.8.1 Nonempty
- 104.8.2 empty

### 104.9 Finsets of ordered types

*Source:* `Mathlib.Data.Finset.Order` (40 lines; 0 definitions/instances, 2 results; Mario Carneiro, Kenny Lau)

### 104.10 Erasing an element from a finite set

*Source:* `Mathlib.Data.Finset.Erase` (109 lines; 1 definitions/instances, 18 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.10.1 erase

### 104.11 Filtering a finite set

*Source:* `Mathlib.Data.Finset.Filter` (239 lines; 1 definitions/instances, 30 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.11.1 filter

### 104.12 Deduplicating Multisets to make Finsets

*Source:* `Mathlib.Data.Finset.Dedup` (206 lines; 4 definitions/instances, 32 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.12.1 dedup on list and multiset

### 104.13 Constructing finite sets by adding one element

*Source:* `Mathlib.Data.Finset.Insert` (666 lines; 17 definitions/instances, 119 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.13.1 Subset and strict subset relations
- 104.13.2 singleton
- 104.13.3 cons
- 104.13.4 insert

### 104.14 Disjoint finite sets

*Source:* `Mathlib.Data.Finset.Disjoint` (212 lines; 2 definitions/instances, 30 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.14.1 disjoint
- 104.14.2 disjoint union
- 104.14.3 insert

### 104.15 Finite sets made of a range of elements.

*Source:* `Mathlib.Data.Finset.Range` (147 lines; 2 definitions/instances, 24 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.15.1 Finset constructions
- 104.15.2 range

### 104.16 Attaching a proof of membership to a finite set

*Source:* `Mathlib.Data.Finset.Attach` (60 lines; 1 definitions/instances, 3 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.16.1 attach

### 104.17 `r`-sets and slice

*Source:* `Mathlib.Data.Finset.Slice` (158 lines; 2 definitions/instances, 22 results; Bhavik Mehta, Alena Gusakov, Yaël Dillies)

- 104.17.1 Families of `r`-sets
- 104.17.2 Slices

### 104.18 `Nat.divisors` as a multiplicative homomorphism

*Source:* `Mathlib.Data.Finset.NatDivisors` (75 lines; 1 definitions/instances, 7 results; Damiano Testa, Yury Kudryashov, Lawrence Wu)

### 104.19 Antidiagonal for scalar multiplication as a `Finset`.

*Source:* `Mathlib.Data.Finset.SMulAntidiagonal` (127 lines; 1 definitions/instances, 9 results; Scott Carnahan)

### 104.20 Functions defined piecewise on a finset

*Source:* `Mathlib.Data.Finset.Piecewise` (182 lines; 1 definitions/instances, 30 results; Sébastien Gouëzel)

### 104.21 Difference of finite sets

*Source:* `Mathlib.Data.Finset.SDiff` (237 lines; 2 definitions/instances, 60 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.21.1 sdiff

### 104.22 Basic lemmas on finite sets

*Source:* `Mathlib.Data.Finset.Basic` (708 lines; 8 definitions/instances, 131 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.22.1 Equivalences between finsets
- 104.22.2 Lattice structure
- 104.22.3 erase
- 104.22.4 sdiff
- 104.22.5 attach
- 104.22.6 filter
- 104.22.7 range
- 104.22.8 dedup on list and multiset
- 104.22.9 choose

### 104.23 Image and map operations on finite sets

*Source:* `Mathlib.Data.Finset.Image` (835 lines; 11 definitions/instances, 141 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.23.1 map
- 104.23.2 image
- 104.23.3 filterMap
- 104.23.4 Subtype

### 104.24 Symmetric difference of finite sets

*Source:* `Mathlib.Data.Finset.SymmDiff` (74 lines; 0 definitions/instances, 11 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 104.24.1 Symmetric difference

### 104.25 Cardinality of a finite set

*Source:* `Mathlib.Data.Finset.Card` (994 lines; 5 definitions/instances, 149 results; Leonardo de Moura, Jeremy Avigad)

- 104.25.1 Induction principles
- 104.25.2 Lattice structure
- 104.25.3 Explicit description of a finset from its card
- 104.25.4 Inductions

### 104.26 The fold operation for a commutative associative operation over a finset.

*Source:* `Mathlib.Data.Finset.Fold` (232 lines; 1 definitions/instances, 29 results; Mario Carneiro)

- 104.26.1 fold

### 104.27 Finsets in `Fin n`

*Source:* `Mathlib.Data.Finset.Fin` (85 lines; 1 definitions/instances, 9 results; Chris Hughes, Kim Morrison, Johan Commelin)

### 104.28 Cardinality of a finite set and subtraction

*Source:* `Mathlib.Data.Finset.CastCard` (53 lines; 0 definitions/instances, 4 results; Leonardo de Moura, Jeremy Avigad)

### 104.29 Disjoint sum of finsets

*Source:* `Mathlib.Data.Finset.Sum` (258 lines; 4 definitions/instances, 62 results; Yaël Dillies, Bhavik Mehta)

### 104.30 Unions of finite sets

*Source:* `Mathlib.Data.Finset.Union` (321 lines; 2 definitions/instances, 55 results; Mario Carneiro)

### 104.31 Finite sets in `Option α`

*Source:* `Mathlib.Data.Finset.Option` (178 lines; 3 definitions/instances, 28 results; Yury Kudryashov, Mario Carneiro, Sean Leather)

### 104.32 The Cartesian product of finsets

*Source:* `Mathlib.Data.Finset.Pi` (218 lines; 6 definitions/instances, 25 results; Johannes Hölzl)

- 104.32.1 pi
- 104.32.2 Diagonal
- 104.32.3 Restriction

### 104.33 Update a function on a set of values

*Source:* `Mathlib.Data.Finset.Update` (129 lines; 1 definitions/instances, 15 results; Floris van Doorn)

### 104.34 Image of a `Finset α` under a partially defined function

*Source:* `Mathlib.Data.Finset.PImage` (108 lines; 2 definitions/instances, 14 results; Yury Kudryashov)

### 104.35 Finsets in product types

*Source:* `Mathlib.Data.Finset.Prod` (379 lines; 5 definitions/instances, 71 results; Johannes Hölzl, Mario Carneiro, Oliver Nash)

- 104.35.1 prod

## 105. Lattice

### 105.1 Lattice structure on finite sets

*Source:* `Mathlib.Data.Finset.Lattice.Basic` (300 lines; 4 definitions/instances, 79 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 105.1.1 Lattice structure

### 105.2 Lemmas about the lattice structure of finite sets

*Source:* `Mathlib.Data.Finset.Lattice.Lemmas` (188 lines; 0 definitions/instances, 30 results; Leonardo de Moura, Jeremy Avigad, Minchao Wu, Mario Carneiro)

- 105.2.1 Lattice structure

### 105.3 Lattice operations on finsets

*Source:* `Mathlib.Data.Finset.Lattice.Fold` (821 lines; 2 definitions/instances, 120 results; Mario Carneiro)

- 105.3.1 sup and inf

### 105.4 Relating `Finset.biUnion` with lattice operations

*Source:* `Mathlib.Data.Finset.Lattice.Union` (88 lines; 0 definitions/instances, 5 results; Mario Carneiro)

### 105.5 Lattice operations on finsets of products

*Source:* `Mathlib.Data.Finset.Lattice.Prod` (128 lines; 0 definitions/instances, 9 results; Mario Carneiro)

### 105.6 Lattice operations on finsets of functions

*Source:* `Mathlib.Data.Finset.Lattice.Pi` (64 lines; 0 definitions/instances, 2 results; Mario Carneiro)

## 106. Maximum and minimum of finite sets, and 13 further short topics

### 106.1 Maximum and minimum of finite sets

*Source:* `Mathlib.Data.Finset.Max` (418 lines; 2 definitions/instances, 56 results; Mario Carneiro)

- 106.1.1 max and min of finite sets

### 106.2 Relations holding pairwise on finite sets

*Source:* `Mathlib.Data.Finset.Pairwise` (104 lines; 1 definitions/instances, 9 results; Yaël Dillies)

### 106.3 Dense orders and finsets

*Source:* `Mathlib.Data.Finset.DenselyOrdered` (51 lines; 0 definitions/instances, 4 results; Kenny Lau)

### 106.4 Finite sets in a sigma type

*Source:* `Mathlib.Data.Finset.Sigma` (232 lines; 2 definitions/instances, 28 results; Mario Carneiro, Yaël Dillies, Bhavik Mehta)

### 106.5 The powerset of a finset

*Source:* `Mathlib.Data.Finset.Powerset` (388 lines; 11 definitions/instances, 48 results; Mario Carneiro)

- 106.5.1 powerset

### 106.6 Induction principles for `∀ i, Finset (α i)`

*Source:* `Mathlib.Data.Finset.PiInduction` (115 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 106.7 Preimage of a `Finset` under an injective map.

*Source:* `Mathlib.Data.Finset.Preimage` (229 lines; 2 definitions/instances, 32 results; Johannes Hölzl, Mario Carneiro)

### 106.8 N-ary images of finsets

*Source:* `Mathlib.Data.Finset.NAry` (606 lines; 1 definitions/instances, 96 results; Yaël Dillies)

- 106.8.1 Notes
- 106.8.2 Algebraic replacement rules

### 106.9 Intervals of finsets as finsets

*Source:* `Mathlib.Data.Finset.Interval` (168 lines; 1 definitions/instances, 22 results; Yaël Dillies, Yury Kudryashov)

### 106.10 `Finset`s are a Boolean algebra

*Source:* `Mathlib.Data.Finset.BooleanAlgebra` (298 lines; 4 definitions/instances, 64 results; Mario Carneiro)

### 106.11 Construct a sorted list from a finset.

*Source:* `Mathlib.Data.Finset.Sort` (361 lines; 6 definitions/instances, 47 results; Mario Carneiro)

- 106.11.1 sort

### 106.12 Functoriality of `Finset`

*Source:* `Mathlib.Data.Finset.Functor` (228 lines; 11 definitions/instances, 11 results; Yaël Dillies, Kim Morrison)

- 106.12.1 Functor
- 106.12.2 Pure
- 106.12.3 Applicative functor
- 106.12.4 Monad
- 106.12.5 Alternative functor
- 106.12.6 Traversable functor

### 106.13 Set family operations

*Source:* `Mathlib.Data.Finset.Sups` (683 lines; 7 definitions/instances, 175 results; Yaël Dillies) · *cites* [bollobas1986]

### 106.14 Symmetric powers of a finset

*Source:* `Mathlib.Data.Finset.Sym` (307 lines; 4 definitions/instances, 42 results; Yaël Dillies)

# Part XVIII. Int

## 107. Basic lemmas about division and modulo for integers

### 107.1 Basic lemmas about division and modulo for integers

*Source:* `Mathlib.Data.Int.DivMod` (40 lines; 0 definitions/instances, 3 results; Kim Morrison)

- 107.1.1 `ediv` and `fdiv`
- 107.1.2 `emod`

## 108. Basic operations on the integers

### 108.1 Basic operations on the integers

*Source:* `Mathlib.Data.Int.Init` (361 lines; 8 definitions/instances, 62 results; Jeremy Avigad)

- 108.1.1 succ and pred
- 108.1.2 mul
- 108.1.3 natAbs
- 108.1.4 `/`
- 108.1.5 mod
- 108.1.6 properties of `/` and `%`
- 108.1.7 dvd
- 108.1.8 sign
- 108.1.9 toNat

## 109. Basic operations on the integers

### 109.1 Basic operations on the integers

*Source:* `Mathlib.Data.Int.Basic` (93 lines; 1 definitions/instances, 12 results; Jeremy Avigad)

- 109.1.1 nat abs
- 109.1.2 dvd

## 110. Lemmas about `Int.natAbs`

### 110.1 Lemmas about `Int.natAbs`

*Source:* `Mathlib.Data.Int.NatAbs` (45 lines; 1 definitions/instances, 2 results; Anne Baanen, Jeremy Tan)

## 111. Intervals in ℤ

### 111.1 Intervals in ℤ

*Source:* `Mathlib.Data.Int.Range` (57 lines; 5 definitions/instances, 1 results; Mario Carneiro, Kenny Lau)

- 111.1.1 Note

## 112. Square root of integers

### 112.1 Square root of integers

*Source:* `Mathlib.Data.Int.Sqrt` (50 lines; 1 definitions/instances, 5 results; Kenny Lau)

## 113. Extended GCD and divisibility over ℤ

### 113.1 Extended GCD and divisibility over ℤ

*Source:* `Mathlib.Data.Int.GCD` (326 lines; 7 definitions/instances, 33 results; Sangwoo Jo (aka Jason), Guy Leroy, Johannes Hölzl, Mario Carneiro)

- 113.1.1 Extended Euclidean algorithm
- 113.1.2 Divisibility over ℤ

## 114. Associated elements and the integers

### 114.1 Associated elements and the integers

*Source:* `Mathlib.Data.Int.Associated` (37 lines; 0 definitions/instances, 1 results; Anne Baanen)

## 115. Cast

### 115.1 Cast of integers to function types

*Source:* `Mathlib.Data.Int.Cast.Pi` (49 lines; 1 definitions/instances, 3 results; Mario Carneiro)

### 115.2 Cast of integers

*Source:* `Mathlib.Data.Int.Cast.Defs` (53 lines; 3 definitions/instances, 0 results; Mario Carneiro, Gabriel Ebner)

- 115.2.1 Additive groups with one

### 115.3 Cast of integers (additional theorems)

*Source:* `Mathlib.Data.Int.Cast.Basic` (130 lines; 0 definitions/instances, 17 results; Mario Carneiro, Gabriel Ebner)

### 115.4 Cast of integers into fields

*Source:* `Mathlib.Data.Int.Cast.Field` (49 lines; 0 definitions/instances, 2 results; Bhavik Mehta)

### 115.5 The product of two `AddGroupWithOne`s.

*Source:* `Mathlib.Data.Int.Cast.Prod` (40 lines; 1 definitions/instances, 2 results; Mario Carneiro)

### 115.6 Cast of integers (additional theorems)

*Source:* `Mathlib.Data.Int.Cast.Lemmas` (363 lines; 8 definitions/instances, 53 results; Mario Carneiro)

## 116. Bitwise operations on integers

### 116.1 Bitwise operations on integers

*Source:* `Mathlib.Data.Int.Bitwise` (428 lines; 13 definitions/instances, 50 results; Jeremy Avigad)

- 116.1.1 Recursors
- 116.1.2 bitwise ops
- 116.1.3 bitwise ops

## 117. Lemmas about `Nat.Prime` using `Int`s

### 117.1 Lemmas about `Nat.Prime` using `Int`s

*Source:* `Mathlib.Data.Int.NatPrime` (47 lines; 0 definitions/instances, 3 results; Kevin Lacker, Bryan Gin-ge Chen)

## 118. Injectivity of `Int.Cast` into characteristic zero rings and fields.

### 118.1 Injectivity of `Int.Cast` into characteristic zero rings and fields.

*Source:* `Mathlib.Data.Int.CharZero` (58 lines; 0 definitions/instances, 5 results; Mario Carneiro)

## 119. Congruences modulo an integer

### 119.1 Congruences modulo an integer

*Source:* `Mathlib.Data.Int.ModEq` (406 lines; 3 definitions/instances, 87 results; Chris Hughes)

## 120. Order

### 120.1 The order relation on the integers

*Source:* `Mathlib.Data.Int.Order.Basic` (78 lines; 3 definitions/instances, 8 results; Jeremy Avigad)

### 120.2 Further lemmas about the integers

*Source:* `Mathlib.Data.Int.Order.Lemmas` (50 lines; 0 definitions/instances, 5 results; Jeremy Avigad)

- 120.2.1 nat abs
- 120.2.2 Integer sqrt

### 120.3 Lemmas about units in `ℤ`, which interact with the order structure.

*Source:* `Mathlib.Data.Int.Order.Units` (65 lines; 0 definitions/instances, 11 results; Jeremy Avigad)

## 121. Miscellaneous lemmas about the integers

### 121.1 Miscellaneous lemmas about the integers

*Source:* `Mathlib.Data.Int.Lemmas` (128 lines; 0 definitions/instances, 17 results; Jeremy Avigad)

- 121.1.1 `succ` and `pred`
- 121.1.2 `natAbs`
- 121.1.3 bitwise ops

## 122. Finite intervals of integers

### 122.1 Finite intervals of integers

*Source:* `Mathlib.Data.Int.Interval` (194 lines; 1 definitions/instances, 24 results; Yaël Dillies)

## 123. Integer logarithms in a field with respect to a natural base

### 123.1 Integer logarithms in a field with respect to a natural base

*Source:* `Mathlib.Data.Int.Log` (309 lines; 5 definitions/instances, 36 results; Eric Wieser)

## 124. WithZero

### 124.1 WithZero

*Source:* `Mathlib.Data.Int.WithZero` (107 lines; 1 definitions/instances, 8 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 125. Counting elements in an interval with given residue

### 125.1 Counting elements in an interval with given residue

*Source:* `Mathlib.Data.Int.CardIntervalMod` (162 lines; 0 definitions/instances, 14 results; Jeremy Tan)

## 126. Fib

### 126.1 Fibonacci numbers extended onto the integers

*Source:* `Mathlib.Data.Int.Fib.Basic` (164 lines; 1 definitions/instances, 27 results; Monica Omar)

### 126.2 Cassini and Catalan identities for the Fibonacci numbers

*Source:* `Mathlib.Data.Int.Fib.Lemmas` (54 lines; 0 definitions/instances, 3 results; Monica Omar)

# Part XIX. Set

## 127. Sets, and 22 further short topics

### 127.1 Sets

*Source:* `Mathlib.Data.Set.Defs` (279 lines; 22 definitions/instances, 4 results; Leonardo de Moura)

- 127.1.1 Implementation issues

### 127.2 Coercing sets to types.

*Source:* `Mathlib.Data.Set.CoeSort` (47 lines; 2 definitions/instances, 1 results; Jeremy Avigad, Johannes Hölzl, Reid Barton, Kim Morrison, Patrick Massot, Kyle Miller,)

### 127.3 Basic definitions about sets

*Source:* `Mathlib.Data.Set.Operations` (358 lines; 25 definitions/instances, 42 results; Jeremy Avigad, Johannes Hölzl, Reid Barton, Kim Morrison, Patrick Massot, Kyle Miller,)

- 127.3.1 Lemmas about `mem` and `Set.ofPred`
- 127.3.2 Operations

### 127.4 Set Notation

*Source:* `Mathlib.Data.Set.Notation` (60 lines; 1 definitions/instances, 0 results; Peter Nelson)

### 127.5 The opposite of a set

*Source:* `Mathlib.Data.Set.Opposite` (95 lines; 4 definitions/instances, 10 results; Markus Himmel)

### 127.6 Basic properties of sets

*Source:* `Mathlib.Data.Set.Basic` (1167 lines; 23 definitions/instances, 264 results; Jeremy Avigad, Leonardo de Moura)

- 127.6.1 Set coercion to a type
- 127.6.2 Lemmas about `mem` and `ofPred`
- 127.6.3 Subset and strict subset relations
- 127.6.4 Definition of strict subsets `s ⊂ t` and basic properties.
- 127.6.5 Non-empty sets
- 127.6.6 Lemmas about the empty set
- 127.6.7 Universal set.
- 127.6.8 Lemmas about union
- 127.6.9 Lemmas about intersection
- 127.6.10 Distributivity laws
- 127.6.11 Lemmas about sets defined as `{x ∈ s | p x}`.
- 127.6.12 Powerset
- 127.6.13 Sets defined as an if-then-else
- 127.6.14 Decidability instances for sets

### 127.7 Theorems about the `Disjoint` relation on `Set`.

*Source:* `Mathlib.Data.Set.Disjoint` (121 lines; 0 definitions/instances, 28 results; Jeremy Avigad, Leonardo de Moura)

- 127.7.1 Set coercion to a type
- 127.7.2 Disjointness
- 127.7.3 Disjoint sets

### 127.8 Lemmas about `inclusion`, the injection of subtypes induced by `⊆`

*Source:* `Mathlib.Data.Set.Inclusion` (77 lines; 1 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura)

### 127.9 Order structures and monotonicity lemmas for `Set`

*Source:* `Mathlib.Data.Set.Order` (126 lines; 0 definitions/instances, 17 results; Jeremy Avigad, Leonardo de Moura)

- 127.9.1 Monotone lemmas for sets

### 127.10 Lemmas about insertion, singleton, and pairs

*Source:* `Mathlib.Data.Set.Insert` (432 lines; 5 definitions/instances, 99 results; Jeremy Avigad, Leonardo de Moura)

- 127.10.1 Set coercion to a type
- 127.10.2 Lemmas about `insert`
- 127.10.3 Lemmas about singletons
- 127.10.4 Disjointness
- 127.10.5 Lemmas about pairs
- 127.10.6 Powerset
- 127.10.7 Lemmas about `inclusion`, the injection of subtypes induced by `⊆`
- 127.10.8 Decidability instances for sets

### 127.11 Subsingleton

*Source:* `Mathlib.Data.Set.Subsingleton` (365 lines; 4 definitions/instances, 75 results; Jeremy Avigad, Leonardo de Moura)

- 127.11.1 Nontrivial
- 127.11.2 Monotonicity on singletons

### 127.12 Indicator function valued in bool

*Source:* `Mathlib.Data.Set.BoolIndicator` (61 lines; 1 definitions/instances, 6 results; Dagur Asgeirsson, Leonardo de Moura)

### 127.13 Symmetric differences of sets

*Source:* `Mathlib.Data.Set.SymmDiff` (68 lines; 0 definitions/instances, 14 results; Jeremy Avigad, Leonardo de Moura)

### 127.14 Images and preimages of sets

*Source:* `Mathlib.Data.Set.Image` (1437 lines; 3 definitions/instances, 299 results; Jeremy Avigad, Leonardo de Moura)

- 127.14.1 Inverse image
- 127.14.2 Image of a set under a function
- 127.14.3 Lemmas about the powerset and image.
- 127.14.4 Lemmas about range of a function.
- 127.14.5 Image and preimage on subtypes
- 127.14.6 Images and preimages on `Option`
- 127.14.7 Injectivity and surjectivity lemmas for image and preimage
- 127.14.8 Disjoint lemmas for image and preimage

### 127.15 Restrict the domain of a function to a set

*Source:* `Mathlib.Data.Set.Restrict` (366 lines; 3 definitions/instances, 52 results; Jeremy Avigad, Andrew Zipperer, Haitao Zhang, Minchao Wu, Yury Kudryashov)

- 127.15.1 Domain restriction
- 127.15.2 Restriction onto preimage
- 127.15.3 Injectivity on a set
- 127.15.4 Surjectivity on a set

### 127.16 Sets in product and pi types

*Source:* `Mathlib.Data.Set.Prod` (1038 lines; 11 definitions/instances, 200 results; Mario Carneiro, Johannes Hölzl, Patrick Massot)

- 127.16.1 Cartesian binary product of sets
- 127.16.2 Diagonal
- 127.16.3 Cartesian set-indexed product of sets
- 127.16.4 Vertical line test

### 127.17 N-ary images of sets

*Source:* `Mathlib.Data.Set.NAry` (350 lines; 0 definitions/instances, 70 results; Floris van Doorn)

- 127.17.1 Notes

### 127.18 Functions over sets

*Source:* `Mathlib.Data.Set.Function` (1369 lines; 1 definitions/instances, 289 results; Jeremy Avigad, Andrew Zipperer, Haitao Zhang, Minchao Wu, Yury Kudryashov)

- 127.18.1 Equality on a set
- 127.18.2 Injectivity on a set
- 127.18.3 Surjectivity on a set
- 127.18.4 Bijectivity
- 127.18.5 left inverse
- 127.18.6 Right inverse
- 127.18.7 Two-side inverses
- 127.18.8 `invFunOn` is a left/right inverse
- 127.18.9 Equivalences, permutations

### 127.19 Lemmas about `List`s and `Set.range`

*Source:* `Mathlib.Data.Set.List` (79 lines; 1 definitions/instances, 6 results; Yury Kudryashov)

### 127.20 Monotone functions over sets

*Source:* `Mathlib.Data.Set.Monotone` (247 lines; 0 definitions/instances, 37 results; Jeremy Avigad, Andrew Zipperer, Haitao Zhang, Minchao Wu, Yury Kudryashov)

- 127.20.1 Congruence lemmas for monotonicity and antitonicity
- 127.20.2 Monotonicity lemmas
- 127.20.3 Monotone

### 127.21 Piecewise functions

*Source:* `Mathlib.Data.Set.Piecewise` (188 lines; 0 definitions/instances, 32 results; Jeremy Avigad, Andrew Zipperer, Haitao Zhang, Minchao Wu, Yury Kudryashov)

### 127.22 Sets are a complete atomic Boolean algebra.

*Source:* `Mathlib.Data.Set.BooleanAlgebra` (42 lines; 2 definitions/instances, 0 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 127.22.1 Complete lattice and complete Boolean algebra instances

### 127.23 Sets in sigma types

*Source:* `Mathlib.Data.Set.Sigma` (230 lines; 1 definitions/instances, 55 results; Yaël Dillies)

## 128. Lattice

### 128.1 Disjoint indexed families of sets

*Source:* `Mathlib.Data.Set.Lattice.Disjoint` (140 lines; 3 definitions/instances, 12 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 128.1.1 Disjoint sets

### 128.2 Indexed unions and intersections of sets

*Source:* `Mathlib.Data.Set.Lattice.Indexed` (656 lines; 0 definitions/instances, 153 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 128.2.1 Basic membership lemmas
- 128.2.2 Union and intersection over an indexed family of sets
- 128.2.3 Unions and intersections indexed by `Prop`

### 128.3 Bounded and set-indexed unions and intersections

*Source:* `Mathlib.Data.Set.Lattice.Bounded` (673 lines; 1 definitions/instances, 151 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 128.3.1 Bounded unions and intersections

### 128.4 The set lattice and (pre)images of functions

*Source:* `Mathlib.Data.Set.Lattice.Image` (626 lines; 0 definitions/instances, 118 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 128.4.1 Naming convention
- 128.4.2 Bounded unions and intersections
- 128.4.3 Lemmas about `Set.MapsTo`
- 128.4.4 `restrictPreimage`
- 128.4.5 `InjOn`
- 128.4.6 `SurjOn`
- 128.4.7 `BijOn`
- 128.4.8 `image`, `preimage`

### 128.5 Set unions, intersections, and order

*Source:* `Mathlib.Data.Set.Lattice.Order` (112 lines; 0 definitions/instances, 18 results; Jeremy Avigad, Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 128.5.1 Intervals

## 129. Union lift, and 8 further short topics

### 129.1 Union lift

*Source:* `Mathlib.Data.Set.UnionLift` (176 lines; 2 definitions/instances, 10 results; Chris Hughes)

### 129.2 Functoriality of `Set`

*Source:* `Mathlib.Data.Set.Functor` (190 lines; 10 definitions/instances, 20 results; Leonardo de Moura)

- 129.2.1 Monadic coercion lemmas
- 129.2.2 Coercion applying functoriality for `Subtype.val`
- 129.2.3 Wrapper to enable the `Set` monad

### 129.3 Sets in subtypes

*Source:* `Mathlib.Data.Set.Subset` (145 lines; 0 definitions/instances, 25 results; Miguel Marco)

- 129.3.1 Naming conventions

### 129.4 Relations holding pairwise

*Source:* `Mathlib.Data.Set.Pairwise.Basic` (485 lines; 1 definitions/instances, 79 results; Johannes Hölzl)

- 129.4.1 Notes
- 129.4.2 Pairwise disjoint set of sets

### 129.5 Relations holding pairwise

*Source:* `Mathlib.Data.Set.Pairwise.Lattice` (210 lines; 1 definitions/instances, 18 results; Johannes Hölzl)

### 129.6 Translating pairwise relations on sets to lists

*Source:* `Mathlib.Data.Set.Pairwise.List` (44 lines; 0 definitions/instances, 2 results; Mario Carneiro, Kenny Lau)

### 129.7 Constructions involving sets of sets.

*Source:* `Mathlib.Data.Set.Constructions` (131 lines; 3 definitions/instances, 8 results; Adam Topaz)

- 129.7.1 Finite Intersections

### 129.8 Support of a function composed with a scalar action

*Source:* `Mathlib.Data.Set.Pointwise.Support` (55 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 129.9 Countable sets

*Source:* `Mathlib.Data.Set.Countable` (341 lines; 3 definitions/instances, 51 results; Johannes Hölzl)

### 129.10 Sets as a semiring under union

*Source:* `Mathlib.Data.Set.Semiring` (220 lines; 31 definitions/instances, 31 results; Floris van Doorn)

### 129.11 Finite Exhaustions

*Source:* `Mathlib.Data.Set.FiniteExhaustion` (112 lines; 6 definitions/instances, 7 results; David Ledvinka)

## 130. Finite

### 130.1 Finite sets

*Source:* `Mathlib.Data.Set.Finite.Basic` (976 lines; 39 definitions/instances, 137 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.1.1 Implementation
- 130.1.2 Basic properties of `Set.Finite.toFinset`
- 130.1.3 Fintype instances
- 130.1.4 Finset
- 130.1.5 Finite instances
- 130.1.6 Constructors for `Set.Finite`
- 130.1.7 Properties
- 130.1.8 Cardinality
- 130.1.9 Infinite sets

### 130.2 Finiteness of `Set.range`

*Source:* `Mathlib.Data.Set.Finite.Range` (115 lines; 3 definitions/instances, 4 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.2.1 Fintype instances
- 130.2.2 Finite instances
- 130.2.3 Constructors for `Set.Finite`

### 130.3 Finiteness of the powerset of a finite set

*Source:* `Mathlib.Data.Set.Finite.Powerset` (61 lines; 0 definitions/instances, 2 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.3.1 Constructors for `Set.Finite`

### 130.4 Finiteness of unions and intersections

*Source:* `Mathlib.Data.Set.Finite.Lattice` (481 lines; 9 definitions/instances, 46 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.4.1 Fintype instances
- 130.4.2 Finite instances
- 130.4.3 Constructors for `Set.Finite`
- 130.4.4 Properties
- 130.4.5 Infinite sets
- 130.4.6 Order properties

### 130.5 Lemmas on finiteness of sets

*Source:* `Mathlib.Data.Set.Finite.Lemmas` (91 lines; 0 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.5.1 Properties
- 130.5.2 Infinite sets
- 130.5.3 Order properties

### 130.6 Finiteness of the Set monad operations

*Source:* `Mathlib.Data.Set.Finite.Monad` (129 lines; 6 definitions/instances, 4 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

- 130.6.1 Fintype instances
- 130.6.2 Finite instances
- 130.6.3 Constructors for `Set.Finite`

### 130.7 Finiteness of sets of lists

*Source:* `Mathlib.Data.Set.Finite.List` (40 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro, Kyle Miller)

## 131. Partitions based on membership of a sequence of sets, and 7 further short topics

### 131.1 Partitions based on membership of a sequence of sets

*Source:* `Mathlib.Data.Set.MemPartition` (163 lines; 4 definitions/instances, 11 results; Rémy Degenne)

### 131.2 Set family operations

*Source:* `Mathlib.Data.Set.Sups` (374 lines; 4 definitions/instances, 80 results; Yaël Dillies) · *cites* [bollobas1986]

### 131.3 Equitable functions

*Source:* `Mathlib.Data.Set.Equitable` (132 lines; 1 definitions/instances, 11 results; Yaël Dillies, Bhavik Mehta)

### 131.4 Multiplication antidiagonal

*Source:* `Mathlib.Data.Set.MulAntidiagonal` (132 lines; 1 definitions/instances, 11 results; Johan Commelin, Floris van Doorn)

### 131.5 Noncomputable Set Cardinality

*Source:* `Mathlib.Data.Set.Card` (1518 lines; 2 definitions/instances, 247 results; Peter Nelson)

- 131.5.1 Explicit description of a set from its cardinality

### 131.6 Results using cardinal arithmetic

*Source:* `Mathlib.Data.Set.Card.Arithmetic` (162 lines; 0 definitions/instances, 19 results; Pim Otte)

### 131.7 Set enumeration

*Source:* `Mathlib.Data.Set.Enumerate` (97 lines; 1 definitions/instances, 4 results; Johannes Hölzl)

### 131.8 Antidiagonal for scalar multiplication

*Source:* `Mathlib.Data.Set.SMulAntidiagonal` (121 lines; 1 definitions/instances, 9 results; Scott Carnahan)

### 131.9 Combinations

*Source:* `Mathlib.Data.Set.PowersetCard` (319 lines; 13 definitions/instances, 35 results; Daniel Morrison, Antoine Chambert-Loir)

# Part XX. Fin

## 132. Basic operations on bounded natural numbers.

### 132.1 Basic operations on bounded natural numbers.

*Source:* `Mathlib.Data.Fin.Init` (38 lines; 0 definitions/instances, 4 results; Wrenna Robson)

## 133. The finite type with `n` elements

### 133.1 The finite type with `n` elements

*Source:* `Mathlib.Data.Fin.Basic` (555 lines; 8 definitions/instances, 80 results; Robert Y. Lewis, Keeley Hoek)

- 133.1.1 coercions and constructions
- 133.1.2 order
- 133.1.3 Coercions to `ℤ` and the `fin_omega` tactic.
- 133.1.4 addition, numerals, and coercion from Nat
- 133.1.5 recursion and induction principles

## 134. Successors and predecessor operations of `Fin n`

### 134.1 Successors and predecessor operations of `Fin n`

*Source:* `Mathlib.Data.Fin.SuccPred` (957 lines; 4 definitions/instances, 194 results; Eric Rodriguez)

- 134.1.1 succ and casts into larger Fin types
- 134.1.2 pred

## 135. Reverse on `Fin n`

### 135.1 Reverse on `Fin n`

*Source:* `Mathlib.Data.Fin.Rev` (127 lines; 1 definitions/instances, 23 results; Eric Rodriguez, Joel Riou, Yury Kudryashov)

## 136. Embeddings of `Fin n`

### 136.1 Embeddings of `Fin n`

*Source:* `Mathlib.Data.Fin.Embedding` (160 lines; 9 definitions/instances, 11 results; Robert Y. Lewis, Keeley Hoek)

- 136.1.1 order
- 136.1.2 succ and casts into larger Fin types

## 137. Equiv Of Injective

### 137.1 Equiv Of Injective

*Source:* `Mathlib.Data.Fin.EquivOfInjective` (23 lines; 0 definitions/instances, 2 results)

> ⚠ no module docstring — this section has no source narrative to start from.

## 138. Range of `f : Fin (n + 1) → α` as a `Flag`

### 138.1 Range of `f : Fin (n + 1) → α` as a `Flag`

*Source:* `Mathlib.Data.Fin.FlagRange` (67 lines; 1 definitions/instances, 2 results; Yury Kudryashov)

## 139. Inductive type variant of `Fin`

### 139.1 Inductive type variant of `Fin`

*Source:* `Mathlib.Data.Fin.Fin2` (199 lines; 21 definitions/instances, 10 results; Mario Carneiro)

## 140. Pigeonhole-like results for Fin

### 140.1 Pigeonhole-like results for Fin

*Source:* `Mathlib.Data.Fin.Pigeonhole` (65 lines; 0 definitions/instances, 5 results; Martin Dvorak)

## 141. Parity in `Fin n`

### 141.1 Parity in `Fin n`

*Source:* `Mathlib.Data.Fin.Parity` (131 lines; 0 definitions/instances, 18 results; Yury Kudryashov, Iván Renison)

## 142. Tuple

### 142.1 Operation on tuples

*Source:* `Mathlib.Data.Fin.Tuple.Basic` (1351 lines; 20 definitions/instances, 179 results; Floris van Doorn, Yury Kudryashov, Sébastien Gouëzel, Chris Hughes, Antoine Chambert-Loir)

- 142.1.1 Adding at the start
- 142.1.2 Adding at the end
- 142.1.3 Adding in the middle
- 142.1.4 Miscellaneous

### 142.2 Constructions of embeddings of `Fin n` into a type

*Source:* `Mathlib.Data.Fin.Tuple.Embedding` (133 lines; 7 definitions/instances, 10 results; Antoine Chambert-Loir)

### 142.3 Take operations on tuples

*Source:* `Mathlib.Data.Fin.Tuple.Take` (166 lines; 1 definitions/instances, 19 results; Quang Dao)

### 142.4 Currying and uncurrying of n-ary functions

*Source:* `Mathlib.Data.Fin.Tuple.Curry` (141 lines; 6 definitions/instances, 12 results; Eric Wieser, Brendan Murphy)

### 142.5 Fin-indexed tuples of finsets

*Source:* `Mathlib.Data.Fin.Tuple.Finset` (108 lines; 0 definitions/instances, 15 results; Bolton Bailey)

### 142.6 Sorting tuples by their values

*Source:* `Mathlib.Data.Fin.Tuple.Sort` (307 lines; 6 definitions/instances, 33 results; Kyle Miller)

### 142.7 "Bubble sort" induction

*Source:* `Mathlib.Data.Fin.Tuple.BubbleSortInduction` (59 lines; 0 definitions/instances, 2 results; Michael Stoll)

### 142.8 Lemmas for tuples `Fin m → α`

*Source:* `Mathlib.Data.Fin.Tuple.Reflection` (255 lines; 7 definitions/instances, 6 results; Eric Wieser)

### 142.9 Collections of tuples of naturals with the same sum

*Source:* `Mathlib.Data.Fin.Tuple.NatAntidiagonal` (247 lines; 4 definitions/instances, 21 results; Eric Wieser)

- 142.9.1 Lists
- 142.9.2 Multisets
- 142.9.3 Finsets

## 143. Matrix and vector notation

### 143.1 Matrix and vector notation

*Source:* `Mathlib.Data.Fin.VecNotation` (510 lines; 8 definitions/instances, 47 results; Anne Baanen, Eric Wieser)

- 143.1.1 Examples
- 143.1.2 `bit0` and `bit1` indices
- 143.1.3 Interaction between cons and Equiv.swap

# Part XXI. List

## 144. Induction principles for lists, and 63 further short topics

### 144.1 Induction principles for lists

*Source:* `Mathlib.Data.List.Induction` (181 lines; 7 definitions/instances, 12 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.2 The Following Are Equivalent

*Source:* `Mathlib.Data.List.TFAE` (108 lines; 1 definitions/instances, 11 results; Johan Commelin, Simon Hudon)

### 144.3 Bird–Wadler duality of list folds

*Source:* `Mathlib.Data.List.Fold` (80 lines; 0 definitions/instances, 8 results; Jeremy Tan)

### 144.4 Monad instances for `List`

*Source:* `Mathlib.Data.List.Monad` (53 lines; 4 definitions/instances, 1 results; Leonardo de Moura)

### 144.5 Palindromes

*Source:* `Mathlib.Data.List.Palindrome` (79 lines; 2 definitions/instances, 5 results; Chris Wong)

### 144.6 Triplewise predicates on list.

*Source:* `Mathlib.Data.List.Triplewise` (101 lines; 1 definitions/instances, 11 results; Joseph Myers, Yaël Dillies)

### 144.7 Join of a list of lists

*Source:* `Mathlib.Data.List.Flatten` (79 lines; 0 definitions/instances, 9 results; Sébastien Gouëzel, Floris van Doorn, Mario Carneiro, Martin Dvorak)

### 144.8 Definitions on lists

*Source:* `Mathlib.Data.List.Defs` (496 lines; 42 definitions/instances, 6 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.9 Lemmas about `List.*Idx` functions.

*Source:* `Mathlib.Data.List.Indexes` (82 lines; 0 definitions/instances, 5 results; Jannis Limperg)

### 144.10 getD and getI

*Source:* `Mathlib.Data.List.GetD` (132 lines; 1 definitions/instances, 23 results; Bolton Bailey, Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn,)

### 144.11 Pairwise relations on a list

*Source:* `Mathlib.Data.List.Pairwise` (204 lines; 0 definitions/instances, 30 results; Mario Carneiro)

- 144.11.1 Pairwise
- 144.11.2 Pairwise filtering
- 144.11.3 TFAE

### 144.12 `List.takeWhile` and `List.dropWhile`

*Source:* `Mathlib.Data.List.TakeWhile` (137 lines; 0 definitions/instances, 13 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.13 Dropping or taking from lists on the right

*Source:* `Mathlib.Data.List.DropRight` (218 lines; 4 definitions/instances, 35 results; Yakov Pechersky)

- 144.13.1 Implementation detail

### 144.14 Splitting a list to chunks of specified lengths

*Source:* `Mathlib.Data.List.SplitLengths` (111 lines; 1 definitions/instances, 10 results; Daniel Weber)

### 144.15 Lemmas about `List.find?`

*Source:* `Mathlib.Data.List.Find` (45 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 144.16 insertIdx

*Source:* `Mathlib.Data.List.InsertIdx` (133 lines; 0 definitions/instances, 17 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.17 Counting in lists

*Source:* `Mathlib.Data.List.Count` (70 lines; 0 definitions/instances, 6 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.18 Double universal quantification on a list

*Source:* `Mathlib.Data.List.Forall2` (353 lines; 3 definitions/instances, 44 results; Mario Carneiro, Johannes Hölzl)

### 144.19 Lists in product and sigma types

*Source:* `Mathlib.Data.List.ProdSigma` (91 lines; 0 definitions/instances, 10 results; Leonardo de Moura, Mario Carneiro)

- 144.19.1 product
- 144.19.2 sigma
- 144.19.3 Miscellaneous lemmas

### 144.20 List sections

*Source:* `Mathlib.Data.List.Sections` (54 lines; 0 definitions/instances, 3 results; Mario Carneiro)

### 144.21 `Take` and `Drop` lemmas for lists

*Source:* `Mathlib.Data.List.TakeDrop` (196 lines; 0 definitions/instances, 30 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

- 144.21.1 take, drop
- 144.21.2 filter
- 144.21.3 Miscellaneous lemmas

### 144.22 iterate

*Source:* `Mathlib.Data.List.Iterate` (70 lines; 0 definitions/instances, 9 results; Miyahara Kō)

### 144.23 Lists from functions

*Source:* `Mathlib.Data.List.OfFn` (193 lines; 2 definitions/instances, 24 results; Mario Carneiro)

### 144.24 Products of lists of prime elements.

*Source:* `Mathlib.Data.List.Prime` (83 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Jens Wagemaker, Anne Baanen)

### 144.25 The Cartesian product of lists

*Source:* `Mathlib.Data.List.Pi` (109 lines; 5 definitions/instances, 9 results; Yuyang Zhao)

### 144.26 Cycles of a list

*Source:* `Mathlib.Data.List.Cycle` (912 lines; 31 definitions/instances, 111 results; Yakov Pechersky)

### 144.27 Lists as finsupp

*Source:* `Mathlib.Data.List.ToFinsupp` (137 lines; 1 definitions/instances, 13 results; Yakov Pechersky)

### 144.28 Periods of words (Lists)

*Source:* `Mathlib.Data.List.PeriodicityLemma` (230 lines; 1 definitions/instances, 12 results; Štěpán Holub)

### 144.29 Basic properties of lists

*Source:* `Mathlib.Data.List.Basic` (1192 lines; 9 definitions/instances, 220 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

- 144.29.1 mem
- 144.29.2 length
- 144.29.3 set-theoretic notation of lists
- 144.29.4 bounded quantifiers over lists
- 144.29.5 list subset
- 144.29.6 append
- 144.29.7 replicate
- 144.29.8 pure
- 144.29.9 bind
- 144.29.10 concat
- 144.29.11 reverse
- 144.29.12 getLast
- 144.29.13 getLast?
- 144.29.14 head(!?) and tail
- 144.29.15 sublists
- 144.29.16 indexOf
- 144.29.17 nth element
- 144.29.18 map
- 144.29.19 foldl, foldr
- 144.29.20 foldlM, foldrM, mapM
- 144.29.21 filter
- 144.29.22 filterMap
- 144.29.23 filter
- 144.29.24 eraseP
- 144.29.25 erase
- 144.29.26 diff
- 144.29.27 Forall
- 144.29.28 Miscellaneous lemmas

### 144.30 Properties of `List.enum`

*Source:* `Mathlib.Data.List.Enum` (42 lines; 0 definitions/instances, 4 results; Mario Carneiro, Yakov Pechersky, Eric Wieser)

### 144.31 Lattice structure of lists

*Source:* `Mathlib.Data.List.Lattice` (278 lines; 1 definitions/instances, 45 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro,)

- 144.31.1 `Disjoint`
- 144.31.2 `union`
- 144.31.3 `inter`
- 144.31.4 `bagInter`

### 144.32 Lexicographic ordering of lists.

*Source:* `Mathlib.Data.List.Lex` (173 lines; 6 definitions/instances, 13 results; Mario Carneiro)

- 144.32.1 See also
- 144.32.2 lexicographic ordering

### 144.33 Intervals in ℕ

*Source:* `Mathlib.Data.List.Intervals` (204 lines; 1 definitions/instances, 30 results; Kim Morrison)

### 144.34 Minimum and maximum of lists

*Source:* `Mathlib.Data.List.MinMax` (402 lines; 4 definitions/instances, 43 results; Minchao Wu, Chris Hughes, Mantas Bakšys)

### 144.35 Lists with no duplicates

*Source:* `Mathlib.Data.List.Nodup` (410 lines; 0 definitions/instances, 71 results; Mario Carneiro, Kenny Lau)

### 144.36 List duplicates

*Source:* `Mathlib.Data.List.Duplicate` (140 lines; 2 definitions/instances, 20 results; Yakov Pechersky, Chris Hughes)

### 144.37 Antidiagonals in ℕ × ℕ as lists

*Source:* `Mathlib.Data.List.NatAntidiagonal` (87 lines; 1 definitions/instances, 8 results; Johan Commelin)

- 144.37.1 Notes

### 144.38 Erasure of duplicates in a list

*Source:* `Mathlib.Data.List.Dedup` (204 lines; 0 definitions/instances, 31 results; Mario Carneiro)

### 144.39 zip & unzip

*Source:* `Mathlib.Data.List.Zip` (159 lines; 1 definitions/instances, 18 results; Mario Carneiro, Kenny Lau)

### 144.40 Prefixes, suffixes, infixes

*Source:* `Mathlib.Data.List.Infix` (361 lines; 4 definitions/instances, 51 results; Mario Carneiro)

- 144.40.1 prefix, suffix, infix
- 144.40.2 insert

### 144.41 List rotation

*Source:* `Mathlib.Data.List.Rotate` (653 lines; 6 definitions/instances, 96 results; Chris Hughes, Yakov Pechersky)

### 144.42 Relation chain

*Source:* `Mathlib.Data.List.Chain` (532 lines; 3 definitions/instances, 81 results; Mario Carneiro, Kenny Lau, Yury Kudryashov)

### 144.43 Ranges of naturals as lists

*Source:* `Mathlib.Data.List.Range` (105 lines; 1 definitions/instances, 6 results; Mario Carneiro, Kenny Lau, Kim Morrison)

### 144.44 Split a list into contiguous runs of elements which pairwise satisfy a relation.

*Source:* `Mathlib.Data.List.SplitBy` (241 lines; 0 definitions/instances, 22 results; Violeta Hernández Palacios)

### 144.45 Destuttering of Lists

*Source:* `Mathlib.Data.List.Destutter` (291 lines; 0 definitions/instances, 34 results; Eric Rodriguez, Eric Wieser)

### 144.46 Lists of elements of `Fin n`

*Source:* `Mathlib.Data.List.FinRange` (80 lines; 0 definitions/instances, 9 results; Mario Carneiro, Kenny Lau, Kim Morrison, Alex Keizer)

### 144.47 Sorting algorithms on lists

*Source:* `Mathlib.Data.List.Sort` (901 lines; 10 definitions/instances, 137 results; Jeremy Avigad, Wrenna Robson)

- 144.47.1 Insertion sort
- 144.47.2 Merge sort
- 144.47.3 The predicates `List.SortedLE`, `List.SortedGE`, `List.SortedLT` and `List.SortedGT`

### 144.48 Equivalence between `Fin (length l)` and elements of a list

*Source:* `Mathlib.Data.List.NodupEquivFin` (226 lines; 5 definitions/instances, 6 results; Yury Kudryashov)

### 144.49 Shortlex ordering of lists.

*Source:* `Mathlib.Data.List.Shortlex` (176 lines; 3 definitions/instances, 12 results; Hannah Fechtner)

- 144.49.1 See also
- 144.49.2 shortlex ordering

### 144.50 Lemmas about `IsChain` and `ofFn`

*Source:* `Mathlib.Data.List.ChainOfFn` (33 lines; 0 definitions/instances, 1 results; Joseph Myers)

### 144.51 Some lemmas about lists involving sets

*Source:* `Mathlib.Data.List.Lemmas` (109 lines; 0 definitions/instances, 8 results; Yakov Pechersky, Yury Kudryashov)

- 144.51.1 MapAccumr and Foldr

### 144.52 Map₂ Lemmas

*Source:* `Mathlib.Data.List.Map2` (277 lines; 0 definitions/instances, 35 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

- 144.52.1 map₂Left'
- 144.52.2 map₂Right'
- 144.52.3 zipWith
- 144.52.4 zipLeft'
- 144.52.5 zipRight'
- 144.52.6 map₂Left
- 144.52.7 map₂Right
- 144.52.8 zipLeft
- 144.52.9 zipRight

### 144.53 List Permutations

*Source:* `Mathlib.Data.List.Perm.Basic` (273 lines; 2 definitions/instances, 31 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 144.54 List Permutations and list lattice operations.

*Source:* `Mathlib.Data.List.Perm.Lattice` (99 lines; 0 definitions/instances, 8 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 144.55 List Sub-permutations

*Source:* `Mathlib.Data.List.Perm.Subperm` (85 lines; 0 definitions/instances, 7 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 144.56 Definition and basic properties of `List.offDiag`

*Source:* `Mathlib.Data.List.OffDiag` (132 lines; 1 definitions/instances, 13 results; Yury Kudryashov)

### 144.57 Permutations of a list

*Source:* `Mathlib.Data.List.Permutation` (545 lines; 0 definitions/instances, 54 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

- 144.57.1 Order of the permutations
- 144.57.2 `List.Permutations`
- 144.57.3 `List.Permutations'`

### 144.58 sublists

*Source:* `Mathlib.Data.List.Sublists` (436 lines; 4 definitions/instances, 52 results; Mario Carneiro)

- 144.58.1 sublistsLen

### 144.59 Properties of `List.reduceOption`

*Source:* `Mathlib.Data.List.ReduceOption` (150 lines; 0 definitions/instances, 20 results; Yakov Pechersky, Anthony DeRossi)

### 144.60 Interleaving lists

*Source:* `Mathlib.Data.List.Interleave` (141 lines; 1 definitions/instances, 14 results; Yaël Dillies)

- 144.60.1 See also

### 144.61 `List.lookmap`

*Source:* `Mathlib.Data.List.Lookmap` (117 lines; 0 definitions/instances, 13 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.62 `List.modifyLast`

*Source:* `Mathlib.Data.List.ModifyLast` (66 lines; 0 definitions/instances, 3 results; Parikshit Khanna, Jeremy Avigad, Leonardo de Moura, Floris van Doorn, Mario Carneiro)

### 144.63 Utilities for lists of sigmas

*Source:* `Mathlib.Data.List.Sigma` (769 lines; 10 definitions/instances, 105 results; Mario Carneiro, Sean Leather)

- 144.63.1 `keys`
- 144.63.2 `NodupKeys`
- 144.63.3 `dlookup`
- 144.63.4 `lookupAll`
- 144.63.5 `kreplace`
- 144.63.6 `kerase`
- 144.63.7 `kinsert`
- 144.63.8 `kextract`
- 144.63.9 `dedupKeys`
- 144.63.10 `kunion`

### 144.64 Association Lists

*Source:* `Mathlib.Data.List.AList` (478 lines; 19 definitions/instances, 61 results; Sean Leather, Mario Carneiro)

- 144.64.1 keys
- 144.64.2 mem
- 144.64.3 empty
- 144.64.4 singleton
- 144.64.5 lookup
- 144.64.6 replace
- 144.64.7 erase
- 144.64.8 insert
- 144.64.9 extract
- 144.64.10 union
- 144.64.11 disjoint

### 144.65 Unordered tuples of elements of a list

*Source:* `Mathlib.Data.List.Sym` (307 lines; 2 definitions/instances, 26 results; Kyle Miller)

### 144.66 Sign variations of a list

*Source:* `Mathlib.Data.List.SignVariations` (146 lines; 1 definitions/instances, 12 results; Tomaz Mascarenhas)

# Part XXII. EReal

## 145. The extended real numbers

### 145.1 The extended real numbers

*Source:* `Mathlib.Data.EReal.Basic` (967 lines; 18 definitions/instances, 160 results; Kevin Buzzard)

- 145.1.1 Real coercion
- 145.1.2 Intervals and coercion from reals
- 145.1.3 ennreal coercion
- 145.1.4 toENNReal
- 145.1.5 nat coercion
- 145.1.6 Miscellaneous lemmas

## 146. Addition, negation, subtraction and multiplication on extended real numbers

### 146.1 Addition, negation, subtraction and multiplication on extended real numbers

*Source:* `Mathlib.Data.EReal.Operations` (919 lines; 8 definitions/instances, 149 results; Kevin Buzzard)

- 146.1.1 Addition
- 146.1.2 Negation
- 146.1.3 Subtraction
- 146.1.4 Addition and order
- 146.1.5 Multiplication

## 147. The Dedekind completion of the rationals

### 147.1 The Dedekind completion of the rationals

*Source:* `Mathlib.Data.EReal.DedekindCut` (96 lines; 1 definitions/instances, 7 results; Eric Paul, Violeta Hernández Palacios)

## 148. Absolute value, sign, inversion and division on extended real numbers

### 148.1 Absolute value, sign, inversion and division on extended real numbers

*Source:* `Mathlib.Data.EReal.Inv` (594 lines; 10 definitions/instances, 89 results; Kevin Buzzard)

- 148.1.1 Absolute value
- 148.1.2 Sign
- 148.1.3 Min and Max
- 148.1.4 Inverse
- 148.1.5 Division

## 149. Big operators on extended real numbers

### 149.1 Big operators on extended real numbers

*Source:* `Mathlib.Data.EReal.BigOperators` (61 lines; 0 definitions/instances, 5 results; David Loeffler)

# Part XXIII. Multiset

## 150. Disjoint sum of multisets

### 150.1 Disjoint sum of multisets

*Source:* `Mathlib.Data.Multiset.Sum` (103 lines; 1 definitions/instances, 15 results; Yaël Dillies)

## 151. Dershowitz-Manna ordering

### 151.1 Dershowitz-Manna ordering

*Source:* `Mathlib.Data.Multiset.DershowitzManna` (174 lines; 3 definitions/instances, 10 results; Haitian Wang, Malvin Gattinger)

## 152. Multisets

### 152.1 Multisets

*Source:* `Mathlib.Data.Multiset.Defs` (388 lines; 30 definitions/instances, 36 results; Mario Carneiro)

- 152.1.1 Notation (defined later)
- 152.1.2 `Multiset.Subset`
- 152.1.3 Partial order on `Multiset`s
- 152.1.4 Cardinality
- 152.1.5 Map for partial functions

## 153. Definition of `0` and `::ₘ`

### 153.1 Definition of `0` and `::ₘ`

*Source:* `Mathlib.Data.Multiset.ZeroCons` (634 lines; 13 definitions/instances, 98 results; Mario Carneiro)

- 153.1.1 Empty multiset
- 153.1.2 `Multiset.cons`
- 153.1.3 Singleton
- 153.1.4 `Multiset.Subset`
- 153.1.5 Partial order on `Multiset`s
- 153.1.6 Cardinality
- 153.1.7 Map for partial functions
- 153.1.8 Lift a relation to `Multiset`s

## 154. Basic results on multisets

### 154.1 Basic results on multisets

*Source:* `Mathlib.Data.Multiset.Basic` (176 lines; 7 definitions/instances, 17 results; Mario Carneiro)

- 154.1.1 `Multiset.toList`
- 154.1.2 Induction principles

## 155. Counting multiplicity in a multiset

### 155.1 Counting multiplicity in a multiset

*Source:* `Mathlib.Data.Multiset.Count` (245 lines; 2 definitions/instances, 42 results; Mario Carneiro)

- 155.1.1 countP
- 155.1.2 Multiplicity of an element
- 155.1.3 Lift a relation to `Multiset`s

## 156. Sum and difference of multisets

### 156.1 Sum and difference of multisets

*Source:* `Mathlib.Data.Multiset.AddSub` (420 lines; 6 definitions/instances, 79 results; Mario Carneiro)

- 156.1.1 Notation (defined later)
- 156.1.2 Additive monoid
- 156.1.3 Erasing one copy of an element
- 156.1.4 Subtraction
- 156.1.5 Lift a relation to `Multiset`s

## 157. Repeating elements in multisets

### 157.1 Repeating elements in multisets

*Source:* `Mathlib.Data.Multiset.Replicate` (176 lines; 1 definitions/instances, 28 results; Mario Carneiro)

- 157.1.1 `Multiset.replicate`
- 157.1.2 Multiplicity of an element
- 157.1.3 Lift a relation to `Multiset`s

## 158. Finding subsingleton elements within multisets

### 158.1 Finding subsingleton elements within multisets

*Source:* `Mathlib.Data.Multiset.Find` (109 lines; 1 definitions/instances, 10 results; Eric Wieser)

## 159. Mapping and folding multisets

### 159.1 Mapping and folding multisets

*Source:* `Mathlib.Data.Multiset.MapFold` (486 lines; 4 definitions/instances, 75 results; Mario Carneiro)

- 159.1.1 `Multiset.map`
- 159.1.2 `Multiset.fold`
- 159.1.3 Map for partial functions
- 159.1.4 Subtraction
- 159.1.5 Lift a relation to `Multiset`s

## 160. Antidiagonals in ℕ × ℕ as multisets

### 160.1 Antidiagonals in ℕ × ℕ as multisets

*Source:* `Mathlib.Data.Multiset.NatAntidiagonal` (82 lines; 1 definitions/instances, 8 results; Johan Commelin)

- 160.1.1 Notes

## 161. Filtering multisets by a predicate

### 161.1 Filtering multisets by a predicate

*Source:* `Mathlib.Data.Multiset.Filter` (469 lines; 3 definitions/instances, 72 results; Mario Carneiro, Rudy Peterson)

- 161.1.1 `Multiset.filter`
- 161.1.2 Simultaneously filter and map elements of a multiset
- 161.1.3 countP
- 161.1.4 Multiplicity of an element
- 161.1.5 Subtraction

## 162. Distributive lattice structure on multisets

### 162.1 Distributive lattice structure on multisets

*Source:* `Mathlib.Data.Multiset.UnionInter` (375 lines; 6 definitions/instances, 71 results; Mario Carneiro)

- 162.1.1 Union
- 162.1.2 Intersection
- 162.1.3 Disjoint multisets

## 163. `Multiset.range n` gives `{0, 1, ..., n-1}` as a multiset.

### 163.1 `Multiset.range n` gives `{0, 1, ..., n-1}` as a multiset.

*Source:* `Mathlib.Data.Multiset.Range` (83 lines; 1 definitions/instances, 13 results; Mario Carneiro)

## 164. Erasing duplicates in a multiset.

### 164.1 Erasing duplicates in a multiset.

*Source:* `Mathlib.Data.Multiset.Dedup` (135 lines; 1 definitions/instances, 26 results; Mario Carneiro)

- 164.1.1 dedup

## 165. The fold operation for a commutative associative operation over a multiset.

### 165.1 The fold operation for a commutative associative operation over a multiset.

*Source:* `Mathlib.Data.Multiset.Fold` (104 lines; 1 definitions/instances, 15 results; Mario Carneiro)

- 165.1.1 fold

## 166. Preparations for defining operations on `Finset`.

### 166.1 Preparations for defining operations on `Finset`.

*Source:* `Mathlib.Data.Multiset.FinsetOps` (261 lines; 3 definitions/instances, 48 results; Mario Carneiro)

- 166.1.1 finset insert
- 166.1.2 finset union
- 166.1.3 finset inter

## 167. Lattice operations on multisets

### 167.1 Lattice operations on multisets

*Source:* `Mathlib.Data.Multiset.Lattice` (94 lines; 1 definitions/instances, 13 results; Mario Carneiro)

## 168. Bind operation for multisets

### 168.1 Bind operation for multisets

*Source:* `Mathlib.Data.Multiset.Bind` (421 lines; 5 definitions/instances, 68 results; Mario Carneiro, Rudy Peterson)

- 168.1.1 Join
- 168.1.2 Bind
- 168.1.3 Product of two multisets
- 168.1.4 Disjoint sum of multisets

## 169. The Cartesian product of multisets

### 169.1 The Cartesian product of multisets

*Source:* `Mathlib.Data.Multiset.Pi` (186 lines; 3 definitions/instances, 12 results; Johannes Hölzl)

## 170. Sections of a multiset

### 170.1 Sections of a multiset

*Source:* `Mathlib.Data.Multiset.Sections` (71 lines; 1 definitions/instances, 6 results; Johannes Hölzl)

## 171. The powerset of a multiset

### 171.1 The powerset of a multiset

*Source:* `Mathlib.Data.Multiset.Powerset` (352 lines; 5 definitions/instances, 52 results; Mario Carneiro)

- 171.1.1 powerset
- 171.1.2 powersetCard

## 172. The antidiagonal on a multiset.

### 172.1 The antidiagonal on a multiset.

*Source:* `Mathlib.Data.Multiset.Antidiagonal` (116 lines; 1 definitions/instances, 11 results; Mario Carneiro)

## 173. Pairwise relations on a multiset

### 173.1 Pairwise relations on a multiset

*Source:* `Mathlib.Data.Multiset.Pairwise` (34 lines; 0 definitions/instances, 1 results; Chris Hughes)

## 174. Construct a sorted list from a multiset.

### 174.1 Construct a sorted list from a multiset.

*Source:* `Mathlib.Data.Multiset.Sort` (117 lines; 2 definitions/instances, 10 results; Mario Carneiro)

## 175. Multiset coercion to type

### 175.1 Multiset coercion to type

*Source:* `Mathlib.Data.Multiset.Fintype` (336 lines; 15 definitions/instances, 29 results; Kyle Miller)

## 176. Functoriality of `Multiset`.

### 176.1 Functoriality of `Multiset`.

*Source:* `Mathlib.Data.Multiset.Functor` (131 lines; 5 definitions/instances, 9 results; Mario Carneiro, Johannes Hölzl, Simon Hudon, Kenny Lau)

## 177. Unordered tuples of elements of a multiset

### 177.1 Unordered tuples of elements of a multiset

*Source:* `Mathlib.Data.Multiset.Sym` (101 lines; 1 definitions/instances, 13 results; Kyle Miller)

## 178. Finite intervals of multisets

### 178.1 Finite intervals of multisets

*Source:* `Mathlib.Data.Multiset.Interval` (86 lines; 1 definitions/instances, 8 results; Eric Wieser)

# Part XXIV. Seq

## 179. Coinductive formalization of unbounded computations.

### 179.1 Coinductive formalization of unbounded computations.

*Source:* `Mathlib.Data.Seq.Computation` (1037 lines; 49 definitions/instances, 132 results; Mario Carneiro)

## 180. Possibly infinite lists

### 180.1 Possibly infinite lists

*Source:* `Mathlib.Data.Seq.Defs` (773 lines; 50 definitions/instances, 57 results; Mario Carneiro)

- 180.1.1 Constructors
- 180.1.2 Destructors
- 180.1.3 Recursion and corecursion principles
- 180.1.4 Bisimulation
- 180.1.5 Termination
- 180.1.6 Membership
- 180.1.7 Converting from/to other types
- 180.1.8 Operations on sequences

## 181. Basic properties of sequences (possibly infinite lists)

### 181.1 Basic properties of sequences (possibly infinite lists)

*Source:* `Mathlib.Data.Seq.Basic` (1104 lines; 11 definitions/instances, 128 results; Mario Carneiro, Vasilii Nesterov)

## 182. Parallel computation

### 182.1 Parallel computation

*Source:* `Mathlib.Data.Seq.Parallel` (365 lines; 4 definitions/instances, 10 results; Mario Carneiro)

# Part XXV. WSeq

## 183. Partially defined possibly infinite lists

### 183.1 Partially defined possibly infinite lists

*Source:* `Mathlib.Data.WSeq.Basic` (820 lines; 31 definitions/instances, 85 results; Mario Carneiro)

## 184. Relations between and equivalence of weak sequences

### 184.1 Relations between and equivalence of weak sequences

*Source:* `Mathlib.Data.WSeq.Relation` (581 lines; 8 definitions/instances, 50 results; Mario Carneiro)

## 185. Miscellaneous definitions concerning weak sequences

### 185.1 Miscellaneous definitions concerning weak sequences

*Source:* `Mathlib.Data.WSeq.Defs` (248 lines; 25 definitions/instances, 1 results; Mario Carneiro)

## 186. Productive weak sequences

### 186.1 Productive weak sequences

*Source:* `Mathlib.Data.WSeq.Productive` (74 lines; 7 definitions/instances, 3 results; Mario Carneiro)

# Part XXVI. DFinsupp

## 187. Dependent functions with finite support

### 187.1 Dependent functions with finite support

*Source:* `Mathlib.Data.DFinsupp.Defs` (1266 lines; 47 definitions/instances, 140 results; Johannes Hölzl, Kenny Lau)

- 187.1.1 Bundled versions of `DFinsupp.mapRange`

## 188. Locus of unequal values of finitely supported dependent functions

### 188.1 Locus of unequal values of finitely supported dependent functions

*Source:* `Mathlib.Data.DFinsupp.NeLocus` (163 lines; 1 definitions/instances, 23 results; Damiano Testa, Junyan Xu)

## 189. Notation for `DFinsupp`

### 189.1 Notation for `DFinsupp`

*Source:* `Mathlib.Data.DFinsupp.Notation` (86 lines; 1 definitions/instances, 0 results; Eric Wieser)

## 190. Extensionality principles for `DFinsupp`

### 190.1 Extensionality principles for `DFinsupp`

*Source:* `Mathlib.Data.DFinsupp.Ext` (69 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Kenny Lau)

## 191. Finiteness and infiniteness of the `DFinsupp` type

### 191.1 Finiteness and infiniteness of the `DFinsupp` type

*Source:* `Mathlib.Data.DFinsupp.FiniteInfinite` (56 lines; 3 definitions/instances, 1 results; Johannes Hölzl, Kenny Lau)

## 192. Group actions on `DFinsupp`

### 192.1 Group actions on `DFinsupp`

*Source:* `Mathlib.Data.DFinsupp.Module` (197 lines; 10 definitions/instances, 11 results; Johannes Hölzl, Kenny Lau)

## 193. `DFinsupp` on `Sigma` types

### 193.1 `DFinsupp` on `Sigma` types

*Source:* `Mathlib.Data.DFinsupp.Sigma` (171 lines; 3 definitions/instances, 10 results; Johannes Hölzl, Kenny Lau)

## 194. Dependent functions with finite support

### 194.1 Dependent functions with finite support

*Source:* `Mathlib.Data.DFinsupp.BigOperators` (512 lines; 5 definitions/instances, 51 results; Johannes Hölzl, Kenny Lau)

- 194.1.1 Product and sum lemmas for bundled morphisms.

## 195. `DFinsupp` and submonoids

### 195.1 `DFinsupp` and submonoids

*Source:* `Mathlib.Data.DFinsupp.Submonoid` (104 lines; 0 definitions/instances, 7 results; Johannes Hölzl, Kenny Lau)

## 196. `Encodable` and `Countable` instances for `Π₀ i, α i`

### 196.1 `Encodable` and `Countable` instances for `Π₀ i, α i`

*Source:* `Mathlib.Data.DFinsupp.Encodable` (36 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

## 197. Smallness of the `DFinsupp` type

### 197.1 Smallness of the `DFinsupp` type

*Source:* `Mathlib.Data.DFinsupp.Small` (42 lines; 3 definitions/instances, 0 results; Sophie Morel, Antoine Chambert-Loir)

## 198. Pointwise order on finitely supported dependent functions

### 198.1 Pointwise order on finitely supported dependent functions

*Source:* `Mathlib.Data.DFinsupp.Order` (317 lines; 23 definitions/instances, 33 results; Yaël Dillies)

- 198.1.1 Order structures
- 198.1.2 Algebraic order structures

## 199. Finite intervals of finitely supported functions

### 199.1 Finite intervals of finitely supported functions

*Source:* `Mathlib.Data.DFinsupp.Interval` (205 lines; 5 definitions/instances, 17 results; Yaël Dillies)

## 200. Equivalence between `Multiset` and `ℕ`-valued finitely supported functions

### 200.1 Equivalence between `Multiset` and `ℕ`-valued finitely supported functions

*Source:* `Mathlib.Data.DFinsupp.Multiset` (148 lines; 4 definitions/instances, 19 results; Eric Wieser)

## 201. Lexicographic order on finitely supported dependent functions

### 201.1 Lexicographic order on finitely supported dependent functions

*Source:* `Mathlib.Data.DFinsupp.Lex` (313 lines; 32 definitions/instances, 13 results; Damiano Testa, Junyan Xu)

## 202. Well-foundedness of the lexicographic and product orders on `DFinsupp` and `Pi`

### 202.1 Well-foundedness of the lexicographic and product orders on `DFinsupp` and `Pi`

*Source:* `Mathlib.Data.DFinsupp.WellFounded` (266 lines; 11 definitions/instances, 11 results; Junyan Xu)

# Part XXVII. Sym

## 203. Symmetric powers

### 203.1 Symmetric powers

*Source:* `Mathlib.Data.Sym.Basic` (643 lines; 37 definitions/instances, 80 results; Kyle Miller)

- 203.1.1 Combinatorial equivalences

## 204. Stars and bars

### 204.1 Stars and bars

*Source:* `Mathlib.Data.Sym.Card` (165 lines; 2 definitions/instances, 10 results; Yaël Dillies, Bhavik Mehta, Huỳnh Trần Khanh, Stuart Presnell)

- 204.1.1 Informal statement
- 204.1.2 Formal statement

## 205. Sym2

### 205.1 The symmetric square

*Source:* `Mathlib.Data.Sym.Sym2` (1082 lines; 55 definitions/instances, 132 results; Kyle Miller)

- 205.1.1 Membership and set coercion
- 205.1.2 Diagonal
- 205.1.3 Declarations about symmetric relations
- 205.1.4 Equivalence to the second symmetric power
- 205.1.5 The other element of an element of the symmetric square

### 205.2 Finitely supported functions from the symmetric square

*Source:* `Mathlib.Data.Sym.Sym2.Finsupp` (49 lines; 1 definitions/instances, 5 results; Christopher Hoskin)

### 205.3 Cardinality of `Sym2`

*Source:* `Mathlib.Data.Sym.Sym2.Card` (173 lines; 2 definitions/instances, 20 results; Snir Broshi)

## 206. `Nat.card` versions of `Fintype.card` lemmas on `Sym`

### 206.1 `Nat.card` versions of `Fintype.card` lemmas on `Sym`

*Source:* `Mathlib.Data.Sym.NatCard` (87 lines; 4 definitions/instances, 7 results; Eric Wieser)

# Part XXVIII. Finsupp

## 207. Type of functions with finite support

### 207.1 Type of functions with finite support

*Source:* `Mathlib.Data.Finsupp.Defs` (531 lines; 17 definitions/instances, 57 results; Johannes Hölzl, Kim Morrison)

- 207.1.1 Basic declarations about `Finsupp`
- 207.1.2 Declarations about `onFinset`
- 207.1.3 Declarations about `mapRange`
- 207.1.4 Declarations about `embDomain`
- 207.1.5 Declarations about `zipWith`

## 208. Finitely supported functions on exactly one point

### 208.1 Finitely supported functions on exactly one point

*Source:* `Mathlib.Data.Finsupp.Single` (469 lines; 6 definitions/instances, 70 results; Johannes Hölzl, Kim Morrison)

- 208.1.1 Declarations about `single`
- 208.1.2 Declarations about `update`
- 208.1.3 Declarations about `erase`
- 208.1.4 Declarations about `mapRange`
- 208.1.5 Declarations about `embDomain`
- 208.1.6 Declarations about `zipWith`

## 209. `cons` and `tail` for maps `Fin n →₀ M`

### 209.1 `cons` and `tail` for maps `Fin n →₀ M`

*Source:* `Mathlib.Data.Finsupp.Fin` (120 lines; 2 definitions/instances, 18 results; Ivan Sadofschi Costa)

## 210. Building finitely supported functions off finsets

### 210.1 Building finitely supported functions off finsets

*Source:* `Mathlib.Data.Finsupp.Indicator` (95 lines; 1 definitions/instances, 10 results; Yaël Dillies)

## 211. Notation for `Finsupp`

### 211.1 Notation for `Finsupp`

*Source:* `Mathlib.Data.Finsupp.Notation` (113 lines; 1 definitions/instances, 0 results; Eric Wieser)

## 212. Locus of unequal values of finitely supported functions

### 212.1 Locus of unequal values of finitely supported functions

*Source:* `Mathlib.Data.Finsupp.NeLocus` (162 lines; 1 definitions/instances, 23 results; Damiano Testa)

## 213. Extensionality for maps on `Finsupp`

### 213.1 Extensionality for maps on `Finsupp`

*Source:* `Mathlib.Data.Finsupp.Ext` (79 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Kim Morrison)

## 214. Scalar multiplication on `Finsupp`

### 214.1 Scalar multiplication on `Finsupp`

*Source:* `Mathlib.Data.Finsupp.SMulWithZero` (108 lines; 6 definitions/instances, 6 results; Johannes Hölzl, Kim Morrison)

## 215. Lifts a `Finsupp` from an underlying type to a `Finsupp` on a quotient

### 215.1 Lifts a `Finsupp` from an underlying type to a `Finsupp` on a quotient

*Source:* `Mathlib.Data.Finsupp.Quotient` (92 lines; 3 definitions/instances, 4 results; Yuyang Zhao)

## 216. The pointwise product on `Finsupp`.

### 216.1 The pointwise product on `Finsupp`.

*Source:* `Mathlib.Data.Finsupp.Pointwise` (125 lines; 13 definitions/instances, 8 results; Kim Morrison)

- 216.1.1 Declarations about the pointwise product on `Finsupp`s

## 217. Finiteness and infiniteness of `Finsupp`

### 217.1 Finiteness and infiniteness of `Finsupp`

*Source:* `Mathlib.Data.Finsupp.Fintype` (38 lines; 3 definitions/instances, 1 results; Anne Baanen, Alex J. Best)

## 218. Partial well ordering on finsupps

### 218.1 Partial well ordering on finsupps

*Source:* `Mathlib.Data.Finsupp.PWO` (39 lines; 1 definitions/instances, 0 results; Alex J. Best)

## 219. Miscellaneous definitions, lemmas, and constructions using finsupp

### 219.1 Miscellaneous definitions, lemmas, and constructions using finsupp

*Source:* `Mathlib.Data.Finsupp.Basic` (1450 lines; 31 definitions/instances, 182 results; Johannes Hölzl, Kim Morrison)

- 219.1.1 Declarations about `graph`
- 219.1.2 Declarations about `mapRange`
- 219.1.3 Declarations about `equivCongrLeft`
- 219.1.4 Declarations about `mapDomain`
- 219.1.5 Declarations about `comapDomain`
- 219.1.6 Declarations about `Finsupp.filter`
- 219.1.7 Declarations about `frange`
- 219.1.8 Declarations about `Finsupp.subtypeDomain`
- 219.1.9 Declarations about `curry` and `uncurry`
- 219.1.10 Declarations about finitely supported functions whose support is a `Sum` type
- 219.1.11 Declarations about sigma types

## 220. Sums of collections of Finsupp, and their support

### 220.1 Sums of collections of Finsupp, and their support

*Source:* `Mathlib.Data.Finsupp.BigOperators` (123 lines; 0 definitions/instances, 9 results; Yakov Pechersky)

## 221. Operations on `Finsupp`s with an `Option` domain

### 221.1 Operations on `Finsupp`s with an `Option` domain

*Source:* `Mathlib.Data.Finsupp.Option` (224 lines; 3 definitions/instances, 23 results; Kim Morrison)

## 222. Embedding a finitely supported function into a sigma type summand

### 222.1 Embedding a finitely supported function into a sigma type summand

*Source:* `Mathlib.Data.Finsupp.Sigma` (147 lines; 1 definitions/instances, 12 results; Kim Morrison)

## 223. Declarations about scalar multiplication on `Finsupp`

### 223.1 Declarations about scalar multiplication on `Finsupp`

*Source:* `Mathlib.Data.Finsupp.SMul` (219 lines; 8 definitions/instances, 17 results; Johannes Hölzl, Kim Morrison)

## 224. Equivalence between `Multiset` and `ℕ`-valued finitely supported functions

### 224.1 Equivalence between `Multiset` and `ℕ`-valued finitely supported functions

*Source:* `Mathlib.Data.Finsupp.Multiset` (276 lines; 6 definitions/instances, 36 results; Johannes Hölzl)

- 224.1.1 As an order isomorphism

## 225. Conversion between `Finsupp` and homogeneous `DFinsupp`

### 225.1 Conversion between `Finsupp` and homogeneous `DFinsupp`

*Source:* `Mathlib.Data.Finsupp.ToDFinsupp` (345 lines; 8 definitions/instances, 26 results; Eric Wieser)

- 225.1.1 Theorems
- 225.1.2 Basic definitions and lemmas
- 225.1.3 Lemmas about arithmetic operations
- 225.1.4 Bundled `Equiv`s
- 225.1.5 Stronger versions of `Finsupp.split`

## 226. `Encodable` and `Countable` instances for `α →₀ β`

### 226.1 `Encodable` and `Countable` instances for `α →₀ β`

*Source:* `Mathlib.Data.Finsupp.Encodable` (29 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

## 227. Connections between `Finsupp` and `AList`

### 227.1 Connections between `Finsupp` and `AList`

*Source:* `Mathlib.Data.Finsupp.AList` (127 lines; 2 definitions/instances, 11 results; Violeta Hernández Palacios)

## 228. Pointwise order on finitely supported functions

### 228.1 Pointwise order on finitely supported functions

*Source:* `Mathlib.Data.Finsupp.Order` (367 lines; 17 definitions/instances, 44 results; Johan Commelin, Aaron Anderson)

- 228.1.1 Order structures
- 228.1.2 Algebraic order structures
- 228.1.3 Some lemmas about `ℕ`

## 229. Finite intervals of finitely supported functions

### 229.1 Finite intervals of finitely supported functions

*Source:* `Mathlib.Data.Finsupp.Interval` (137 lines; 3 definitions/instances, 12 results; Yaël Dillies)

## 230. The `Finsupp` counterpart of `Multiset.antidiagonal`.

### 230.1 The `Finsupp` counterpart of `Multiset.antidiagonal`.

*Source:* `Mathlib.Data.Finsupp.Antidiagonal` (109 lines; 2 definitions/instances, 5 results; Johannes Hölzl, Yury Kudryashov)

## 231. weights of Finsupp functions

### 231.1 weights of Finsupp functions

*Source:* `Mathlib.Data.Finsupp.Weight` (352 lines; 3 definitions/instances, 34 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 231.1.1 Weight
- 231.1.2 Degree

## 232. Lexicographic order on finitely supported functions

### 232.1 Lexicographic order on finitely supported functions

*Source:* `Mathlib.Data.Finsupp.Lex` (255 lines; 23 definitions/instances, 20 results; Damiano Testa)

## 233. Well-foundedness of the lexicographic and product orders on `Finsupp`

### 233.1 Well-foundedness of the lexicographic and product orders on `Finsupp`

*Source:* `Mathlib.Data.Finsupp.WellFounded` (96 lines; 4 definitions/instances, 7 results; Junyan Xu)

## 234. Monomial Order

### 234.1 Monomial orders

*Source:* `Mathlib.Data.Finsupp.MonomialOrder` (226 lines; 7 definitions/instances, 19 results; Antoine Chambert-Loir) · *cites* [coxlittleoshea1997], [Becker-Weispfenning1993]

- 234.1.1 Examples
- 234.1.2 Note

### 234.2 Homogeneous lexicographic monomial ordering

*Source:* `Mathlib.Data.Finsupp.MonomialOrder.DegLex` (251 lines; 13 definitions/instances, 26 results; Antoine Chambert-Loir) · *cites* [coxlittleoshea1997], [Becker-Weispfenning1993]

# Part XXIX. Matrix

## 235. Dependent-typed matrices

### 235.1 Dependent-typed matrices

*Source:* `Mathlib.Data.Matrix.DMatrix` (167 lines; 21 definitions/instances, 12 results; Kim Morrison)

## 236. Diagonal matrices

### 236.1 Diagonal matrices

*Source:* `Mathlib.Data.Matrix.Diagonal` (475 lines; 9 definitions/instances, 75 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

## 237. Matrix multiplication

### 237.1 Matrix multiplication

*Source:* `Mathlib.Data.Matrix.Mul` (1343 lines; 24 definitions/instances, 190 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

## 238. partial equivalences for matrices

### 238.1 partial equivalences for matrices

*Source:* `Mathlib.Data.Matrix.PEquiv` (202 lines; 1 definitions/instances, 20 results; Chris Hughes)

## 239. Matrices

### 239.1 Matrices

*Source:* `Mathlib.Data.Matrix.Basic` (1155 lines; 53 definitions/instances, 103 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

- 239.1.1 Bundled versions of `Matrix.map`

## 240. Matrices with a single non-zero element.

### 240.1 Matrices with a single non-zero element.

*Source:* `Mathlib.Data.Matrix.Basis` (443 lines; 4 definitions/instances, 56 results; Jalex Stark, Kim Morrison, Eric Wieser, Oliver Nash, Wen Yang)

## 241. Composition of matrices

### 241.1 Composition of matrices

*Source:* `Mathlib.Data.Matrix.Composition` (207 lines; 6 definitions/instances, 18 results; Kevin Buzzard, Yunzhou Xie, Eric Wieser)

## 242. Block Matrices

### 242.1 Block Matrices

*Source:* `Mathlib.Data.Matrix.Block` (879 lines; 19 definitions/instances, 108 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin)

## 243. Block Matrices from Rows and Columns

### 243.1 Block Matrices from Rows and Columns

*Source:* `Mathlib.Data.Matrix.ColumnRowPartitioned` (316 lines; 6 definitions/instances, 44 results; Mohanad Ahmed)

## 244. Lemmas for concrete matrices `Matrix (Fin m) (Fin n) α`

### 244.1 Lemmas for concrete matrices `Matrix (Fin m) (Fin n) α`

*Source:* `Mathlib.Data.Matrix.Reflection` (233 lines; 8 definitions/instances, 8 results; Eric Wieser)

# Part XXX. Rat

## 245. Basic definitions around the rational numbers

### 245.1 Basic definitions around the rational numbers

*Source:* `Mathlib.Data.Rat.Init` (86 lines; 9 definitions/instances, 6 results; Johannes Hölzl, Mario Carneiro, Yaël Dillies)

- 245.1.1 Cast from `NNRat`
- 245.1.2 Numerator and denominator of a nonnegative rational

## 246. Basics for the Rational Numbers

### 246.1 Basics for the Rational Numbers

*Source:* `Mathlib.Data.Rat.Defs` (288 lines; 15 definitions/instances, 46 results; Johannes Hölzl, Mario Carneiro)

- 246.1.1 Summary
- 246.1.2 The rational numbers are a group

## 247. The rationals are `Encodable`.

### 247.1 The rationals are `Encodable`.

*Source:* `Mathlib.Data.Rat.Encodable` (30 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

## 248. Further lemmas for the Rational Numbers

### 248.1 Further lemmas for the Rational Numbers

*Source:* `Mathlib.Data.Rat.Lemmas` (358 lines; 1 definitions/instances, 63 results; Johannes Hölzl, Mario Carneiro)

- 248.1.1 Denominator as `ℕ+`

## 249. Square root on rational numbers

### 249.1 Square root on rational numbers

*Source:* `Mathlib.Data.Rat.Sqrt` (60 lines; 2 definitions/instances, 6 results; Johannes Hölzl, Mario Carneiro)

## 250. Denumerability of ℚ

### 250.1 Denumerability of ℚ

*Source:* `Mathlib.Data.Rat.Denumerable` (36 lines; 1 definitions/instances, 0 results; Chris Hughes)

## 251. Cast

### 251.1 Casts for Rational Numbers

*Source:* `Mathlib.Data.Rat.Cast.Defs` (299 lines; 2 definitions/instances, 39 results; Johannes Hölzl, Mario Carneiro)

- 251.1.1 Summary

### 251.2 Casts of rational numbers into characteristic zero fields (or division rings).

*Source:* `Mathlib.Data.Rat.Cast.CharZero` (125 lines; 2 definitions/instances, 23 results; Johannes Hölzl, Mario Carneiro)

### 251.3 Casts of rational numbers into linear ordered fields.

*Source:* `Mathlib.Data.Rat.Cast.Order` (316 lines; 2 definitions/instances, 63 results; Johannes Hölzl, Mario Carneiro)

### 251.4 Some exiled lemmas about casting

*Source:* `Mathlib.Data.Rat.Cast.Lemmas` (97 lines; 0 definitions/instances, 9 results; Johannes Hölzl, Mario Carneiro)

### 251.5 Scientific notation for characteristic-zero fields

*Source:* `Mathlib.Data.Rat.Cast.OfScientific` (37 lines; 1 definitions/instances, 0 results; Kim Morrison)

## 252. Floor Function for Rational Numbers

### 252.1 Floor Function for Rational Numbers

*Source:* `Mathlib.Data.Rat.Floor` (402 lines; 1 definitions/instances, 31 results; Johannes Hölzl, Mario Carneiro, Kevin Kappelmann)

- 252.1.1 Summary
- 252.1.2 `norm_num` extension for `round`

## 253. Rational approximations to square roots of naturals

### 253.1 Rational approximations to square roots of naturals

*Source:* `Mathlib.Data.Rat.NatSqrt.Defs` (52 lines; 1 definitions/instances, 3 results; Kim Morrison)

## 254. Casting lemmas for rational numbers involving sums and products

### 254.1 Casting lemmas for rational numbers involving sums and products

*Source:* `Mathlib.Data.Rat.BigOperators` (57 lines; 0 definitions/instances, 6 results; Johannes Hölzl, Mario Carneiro)

## 255. Squarefree rationals

### 255.1 Squarefree rationals

*Source:* `Mathlib.Data.Rat.Squarefree` (36 lines; 0 definitions/instances, 1 results; Xavier Roblot)

# Part XXXI. ZMod

## 256. Definition of `ZMod n` + basic results.

### 256.1 Definition of `ZMod n` + basic results.

*Source:* `Mathlib.Data.ZMod.Defs` (235 lines; 15 definitions/instances, 3 results; Eric Rodriguez)

- 256.1.1 Ring structure on `Fin n`

## 257. Integers mod `n`

### 257.1 Integers mod `n`

*Source:* `Mathlib.Data.ZMod.Basic` (1317 lines; 25 definitions/instances, 179 results; Chris Hughes)

- 257.1.1 Groups of bounded torsion

## 258. Absolute value in `ZMod n`

### 258.1 Absolute value in `ZMod n`

*Source:* `Mathlib.Data.ZMod.ValMinAbs` (202 lines; 1 definitions/instances, 25 results; Chris Hughes)

## 259. The power operator on `ℤˣ` by `ZMod 2`, `ℕ`, and `ℤ`

### 259.1 The power operator on `ℤˣ` by `ZMod 2`, `ℕ`, and `ℤ`

*Source:* `Mathlib.Data.ZMod.IntUnitsPower` (118 lines; 3 definitions/instances, 15 results; Eric Wieser)

## 260. Automorphism Group of `ZMod`.

### 260.1 Automorphism Group of `ZMod`.

*Source:* `Mathlib.Data.ZMod.Aut` (40 lines; 1 definitions/instances, 0 results; Thomas Browning)

## 261. Facts about factorials in ZMod

### 261.1 Facts about factorials in ZMod

*Source:* `Mathlib.Data.ZMod.Factorial` (49 lines; 0 definitions/instances, 1 results; Moritz Firsching)

- 261.1.1 See also

## 262. Lemmas about units in `ZMod`.

### 262.1 Lemmas about units in `ZMod`.

*Source:* `Mathlib.Data.ZMod.Units` (190 lines; 3 definitions/instances, 15 results; Moritz Firsching, Ashvni Narayanan, Michael Stoll)

## 263. Coprimality and vanishing

### 263.1 Coprimality and vanishing

*Source:* `Mathlib.Data.ZMod.Coprime` (47 lines; 0 definitions/instances, 3 results; Michael Stoll)

## 264. `ZMod n` and quotient groups / rings

### 264.1 `ZMod n` and quotient groups / rings

*Source:* `Mathlib.Data.ZMod.QuotientGroup` (213 lines; 8 definitions/instances, 13 results; Anne Baanen)

## 265. `ZMod n` and quotient groups / rings

### 265.1 `ZMod n` and quotient groups / rings

*Source:* `Mathlib.Data.ZMod.QuotientRing` (103 lines; 5 definitions/instances, 5 results; Anne Baanen)

# Part XXXII. Nat

## 266. Binary recursion on `Nat`, and 19 further short topics

### 266.1 Binary recursion on `Nat`

*Source:* `Mathlib.Data.Nat.BinaryRec` (220 lines; 5 definitions/instances, 26 results; Mario Carneiro, Praneeth Kolichala, Yuyang Zhao)

### 266.2 The maximal power of one natural number dividing another

*Source:* `Mathlib.Data.Nat.MaxPowDiv` (113 lines; 2 definitions/instances, 10 results; Matthew Robert Ballard, Yury Kudryashov)

### 266.3 Basic operations on the natural numbers

*Source:* `Mathlib.Data.Nat.Init` (465 lines; 14 definitions/instances, 42 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 266.3.1 `succ`, `pred`
- 266.3.2 `add`
- 266.3.3 `sub`
- 266.3.4 `mul`
- 266.3.5 `div`
- 266.3.6 `pow`
- 266.3.7 Recursion and induction principles
- 266.3.8 `mod`, `dvd`
- 266.3.9 Decidability of predicates
- 266.3.10 `Nat.AtLeastTwo`

### 266.4 Additional properties of binary recursion on `Nat`

*Source:* `Mathlib.Data.Nat.Bits` (256 lines; 6 definitions/instances, 43 results; Praneeth Kolichala)

- 266.4.1 `boddDiv2_eq` and `bodd`
- 266.4.2 `bit0` and `bit1`

### 266.5 Lemmas about `Nat.size` and `Nat.shiftLeft`

*Source:* `Mathlib.Data.Nat.Size` (109 lines; 0 definitions/instances, 17 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 266.5.1 `shiftLeft`
- 266.5.2 `size`

### 266.6 Basic operations on the natural numbers

*Source:* `Mathlib.Data.Nat.Basic` (171 lines; 4 definitions/instances, 15 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 266.6.1 `succ`, `pred`
- 266.6.2 `div`
- 266.6.3 `pow`
- 266.6.4 Recursion and induction principles
- 266.6.5 `mod`, `dvd`
- 266.6.6 Miscellaneous

### 266.7 Properties of the natural number square root function.

*Source:* `Mathlib.Data.Nat.Sqrt` (140 lines; 0 definitions/instances, 34 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 266.7.1 `sqrt`

### 266.8 `Nat.find` and `Nat.findGreatest`

*Source:* `Mathlib.Data.Nat.Find` (256 lines; 4 definitions/instances, 33 results; Leonardo de Moura, Johannes Hölzl, Mario Carneiro)

- 266.8.1 `Nat.find`
- 266.8.2 `Nat.findGreatest`

### 266.9 Partial predecessor and partial subtraction on the natural numbers

*Source:* `Mathlib.Data.Nat.PSub` (109 lines; 3 definitions/instances, 14 results; Mario Carneiro)

### 266.10 Natural number logarithms

*Source:* `Mathlib.Data.Nat.Log` (516 lines; 3 definitions/instances, 71 results; Simon Hudon, Yaël Dillies, Yury Kudryashov)

- 266.10.1 Floor logarithm
- 266.10.2 Ceil logarithm

### 266.11 Further lemmas about the natural numbers

*Source:* `Mathlib.Data.Nat.Order.Lemmas` (56 lines; 2 definitions/instances, 3 results; Floris van Doorn, Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 266.11.1 Sets

### 266.12 Hyperoperation sequence

*Source:* `Mathlib.Data.Nat.Hyperoperation` (88 lines; 1 definitions/instances, 10 results; Mark Andrew Gerads, Junyan Xu, Eric Wieser)

### 266.13 Recursion on the natural numbers and `Set.range`

*Source:* `Mathlib.Data.Nat.Set` (56 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 266.14 `Nat.Upto`

*Source:* `Mathlib.Data.Nat.Upto` (78 lines; 5 definitions/instances, 1 results; Simon Hudon)

### 266.15 Naturals pairing function

*Source:* `Mathlib.Data.Nat.Pairing` (187 lines; 3 definitions/instances, 21 results; Leonardo de Moura, Mario Carneiro)

### 266.16 A recursion principle based on even and odd numbers.

*Source:* `Mathlib.Data.Nat.EvenOddRec` (61 lines; 2 definitions/instances, 3 results; Stuart Presnell)

### 266.17 Bitwise operations on natural numbers

*Source:* `Mathlib.Data.Nat.Bitwise` (365 lines; 0 definitions/instances, 39 results; Markus Himmel, Alex Keizer)

### 266.18 Counting on ℕ

*Source:* `Mathlib.Data.Nat.Count` (157 lines; 2 definitions/instances, 25 results; Yaël Dillies, Vladimir Goryachev, Kyle Miller, Kim Morrison, Eric Rodriguez)

### 266.19 Bit Indices

*Source:* `Mathlib.Data.Nat.BitIndices` (141 lines; 1 definitions/instances, 15 results; Peter Nelson)

### 266.20 Distance function on ℕ

*Source:* `Mathlib.Data.Nat.Dist` (78 lines; 1 definitions/instances, 21 results; Floris van Doorn, Jeremy Avigad)

## 267. Cast

### 267.1 Cast of natural numbers to function types

*Source:* `Mathlib.Data.Nat.Cast.Pi` (48 lines; 1 definitions/instances, 3 results; Mario Carneiro, Moritz Doll)

### 267.2 Cast of natural numbers

*Source:* `Mathlib.Data.Nat.Cast.Defs` (191 lines; 7 definitions/instances, 17 results; Mario Carneiro, Gabriel Ebner)

- 267.2.1 Additive monoids with one

### 267.3 Lemmas about nonzero elements of an `AddMonoidWithOne`

*Source:* `Mathlib.Data.Nat.Cast.NeZero` (34 lines; 0 definitions/instances, 4 results; Mario Carneiro, Gabriel Ebner)

### 267.4 The product of two `AddMonoidWithOne`s.

*Source:* `Mathlib.Data.Nat.Cast.Prod` (50 lines; 1 definitions/instances, 4 results; Mario Carneiro)

### 267.5 Lemma about the coercion `ℕ → WithBot ℕ`.

*Source:* `Mathlib.Data.Nat.Cast.WithTop` (29 lines; 1 definitions/instances, 2 results; Mario Carneiro)

### 267.6 Cast of natural numbers: lemmas about `Commute`

*Source:* `Mathlib.Data.Nat.Cast.Commute` (105 lines; 0 definitions/instances, 18 results; Mario Carneiro)

### 267.7 Cast of natural numbers (additional theorems)

*Source:* `Mathlib.Data.Nat.Cast.Basic` (204 lines; 4 definitions/instances, 23 results; Mario Carneiro)

### 267.8 Cast of naturals into fields

*Source:* `Mathlib.Data.Nat.Cast.Field` (53 lines; 0 definitions/instances, 3 results; Mario Carneiro, Yaël Dillies, Patrick Stevens)

### 267.9 Cast of natural numbers: lemmas about order

*Source:* `Mathlib.Data.Nat.Cast.Order.Basic` (165 lines; 2 definitions/instances, 25 results; Mario Carneiro)

### 267.10 Images of intervals under `Nat.cast : ℕ → ℤ`

*Source:* `Mathlib.Data.Nat.Cast.SetInterval` (60 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 267.11 Cast of natural numbers: lemmas about bundled ordered semirings

*Source:* `Mathlib.Data.Nat.Cast.Order.Ring` (111 lines; 0 definitions/instances, 12 results; Mario Carneiro)

### 267.12 Cast of naturals into ordered fields

*Source:* `Mathlib.Data.Nat.Cast.Order.Field` (86 lines; 0 definitions/instances, 11 results; Mario Carneiro, Yaël Dillies, Patrick Stevens)

## 268. `WithBot ℕ`, and 7 further short topics

### 268.1 `WithBot ℕ`

*Source:* `Mathlib.Data.Nat.WithBot` (89 lines; 1 definitions/instances, 9 results; Chris Hughes)

### 268.2 Digits of a natural number

*Source:* `Mathlib.Data.Nat.Digits.Defs` (553 lines; 5 definitions/instances, 61 results; Kim Morrison, Shing Tak Lam, Mario Carneiro)

- 268.2.1 Properties
- 268.2.2 `Nat.toDigits` length

### 268.3 Digits of a natural number

*Source:* `Mathlib.Data.Nat.Digits.Lemmas` (579 lines; 3 definitions/instances, 59 results; Kim Morrison, Shing Tak Lam, Mario Carneiro)

- 268.3.1 Properties
- 268.3.2 Binary
- 268.3.3 Modular Arithmetic
- 268.3.4 Bijection

### 268.4 Divisibility tests for natural numbers in terms of digits.

*Source:* `Mathlib.Data.Nat.Digits.Div` (72 lines; 0 definitions/instances, 9 results; Kim Morrison, Shing Tak Lam, Mario Carneiro)

- 268.4.1 Divisibility

### 268.5 The p-adic valuation on natural numbers

*Source:* `Mathlib.Data.Nat.PadicValNat` (208 lines; 1 definitions/instances, 25 results; Matthew Robert Ballard, Yury Kudryashov)

### 268.6 The `n`th Number Satisfying a Predicate

*Source:* `Mathlib.Data.Nat.Nth` (533 lines; 2 definitions/instances, 77 results; Yaël Dillies, Vladimir Goryachev, Kyle Miller, Kim Morrison, Eric Rodriguez)

- 268.6.1 Lemmas about `Nat.nth` on a finite set
- 268.6.2 Lemmas about `Nat.nth` on an infinite set
- 268.6.3 Lemmas that work for finite and infinite sets

### 268.7 Definition of `Nat.nthRoot`

*Source:* `Mathlib.Data.Nat.NthRoot.Defs` (49 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 268.8 Divisibility sequences

*Source:* `Mathlib.Data.Nat.DvdSequence` (99 lines; 2 definitions/instances, 10 results; Thomas Browning)

### 268.9 Periodic Functions on ℕ

*Source:* `Mathlib.Data.Nat.Periodic` (72 lines; 0 definitions/instances, 6 results; Bolton Bailey)

### 268.10 Congruences modulo a natural number

*Source:* `Mathlib.Data.Nat.ModEq` (617 lines; 5 definitions/instances, 109 results; Mario Carneiro)

## 269. Factorial

### 269.1 Factorial and variants

*Source:* `Mathlib.Data.Nat.Factorial.Basic` (574 lines; 6 definitions/instances, 70 results; Mario Carneiro, Chris Hughes, Floris van Doorn, Yaël Dillies)

- 269.1.1 Ascending and descending factorials
- 269.1.2 Factorial via binary splitting.

### 269.2 Cast of factorials

*Source:* `Mathlib.Data.Nat.Factorial.Cast` (47 lines; 0 definitions/instances, 1 results; Yaël Dillies)

### 269.3 Invertibility of factorials

*Source:* `Mathlib.Data.Nat.Factorial.NatCast` (114 lines; 0 definitions/instances, 7 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 269.4 Factorial with big operators

*Source:* `Mathlib.Data.Nat.Factorial.BigOperators` (77 lines; 0 definitions/instances, 9 results; Kyle Miller, Pim Otte)

### 269.5 Superfactorial

*Source:* `Mathlib.Data.Nat.Factorial.SuperFactorial` (94 lines; 1 definitions/instances, 9 results; Moritz Firsching)

### 269.6 Double factorials

*Source:* `Mathlib.Data.Nat.Factorial.DoubleFactorial` (100 lines; 1 definitions/instances, 8 results; Jake Levinson)

## 270. Prime

### 270.1 Prime numbers

*Source:* `Mathlib.Data.Nat.Prime.Defs` (479 lines; 16 definitions/instances, 60 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 270.1.1 Important declarations
- 270.1.2 Specific small primes

### 270.2 Infinitude of the primes

*Source:* `Mathlib.Data.Nat.Prime.Infinite` (58 lines; 0 definitions/instances, 2 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 270.3 Prime numbers

*Source:* `Mathlib.Data.Nat.Prime.Basic` (276 lines; 0 definitions/instances, 50 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 270.4 Prime numbers

*Source:* `Mathlib.Data.Nat.Prime.Pow` (37 lines; 0 definitions/instances, 2 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 270.5 Prime natural numbers and the factorial operator

*Source:* `Mathlib.Data.Nat.Prime.Factorial` (54 lines; 0 definitions/instances, 4 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 270.6 Prime numbers in the naturals and the integers

*Source:* `Mathlib.Data.Nat.Prime.Int` (70 lines; 0 definitions/instances, 6 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 270.7 The Nth primes

*Source:* `Mathlib.Data.Nat.Prime.Nth` (38 lines; 0 definitions/instances, 5 results; Ralf Stephan)

## 271. GCD, and 5 further short topics

### 271.1 Properties of `Nat.gcd`, `Nat.lcm`, and `Nat.Coprime`

*Source:* `Mathlib.Data.Nat.GCD.Basic` (301 lines; 1 definitions/instances, 53 results; Jeremy Avigad, Leonardo de Moura)

- 271.1.1 `gcd`
- 271.1.2 `lcm` and divisibility
- 271.1.3 `Coprime`

### 271.2 Lemmas related to `Nat.Prime` and `lcm`

*Source:* `Mathlib.Data.Nat.GCD.Prime` (46 lines; 0 definitions/instances, 3 results; Yongshun Ye)

### 271.3 Lemmas about coprimality with big products.

*Source:* `Mathlib.Data.Nat.GCD.BigOperators` (61 lines; 0 definitions/instances, 8 results; Jeremy Avigad, Leonardo de Moura)

### 271.4 Chinese Remainder Theorem

*Source:* `Mathlib.Data.Nat.ChineseRemainder` (177 lines; 3 definitions/instances, 8 results; Shogo Saito. Adapted for mathlib by Hunter Monroe)

### 271.5 Prime numbers

*Source:* `Mathlib.Data.Nat.Factors` (323 lines; 1 definitions/instances, 38 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

- 271.5.1 Important declarations

### 271.6 Prime numbers

*Source:* `Mathlib.Data.Nat.PrimeFin` (140 lines; 3 definitions/instances, 26 results; Leonardo de Moura, Jeremy Avigad, Mario Carneiro)

### 271.7 Greatest prime factor of a natural number

*Source:* `Mathlib.Data.Nat.MaxPrimeFac` (149 lines; 1 definitions/instances, 16 results; Bo Cowgill)

### 271.8 Fibonacci numbers

*Source:* `Mathlib.Data.Nat.Fib.Basic` (260 lines; 3 definitions/instances, 33 results; Kevin Kappelmann, Kyle Miller, Mario Carneiro)

### 271.9 Zeckendorf's Theorem

*Source:* `Mathlib.Data.Nat.Fib.Zeckendorf` (182 lines; 4 definitions/instances, 19 results; Yaël Dillies)

## 272. Factorization

### 272.1 Prime factorizations

*Source:* `Mathlib.Data.Nat.Factorization.Defs` (373 lines; 4 definitions/instances, 39 results; Stuart Presnell)

- 272.1.1 Basic facts about factorization
- 272.1.2 Lemmas characterising when `n.factorization p = 0`
- 272.1.3 Lemmas about factorizations of products and powers
- 272.1.4 Criterion for a natural number or integer being a square through even factorization
- 272.1.5 Lemmas about factorizations of primes and prime powers
- 272.1.6 Equivalence between `ℕ+` and `ℕ →₀ ℕ` with support in the primes.
- 272.1.7 Factorization and coprimes
- 272.1.8 Generalisation of the "even part" and "odd part" of a natural number
- 272.1.9 Factorization LCM definitions

### 272.2 Basic lemmas on prime factorizations

*Source:* `Mathlib.Data.Nat.Factorization.Basic` (605 lines; 0 definitions/instances, 77 results; Stuart Presnell)

- 272.2.1 Basic facts about factorization
- 272.2.2 Lemmas characterising when `n.factorization p = 0`
- 272.2.3 Lemmas about factorizations of products and powers
- 272.2.4 Lemmas about factorizations of primes and prime powers
- 272.2.5 Equivalence between `ℕ+` and `ℕ →₀ ℕ` with support in the primes.
- 272.2.6 Factorization and divisibility
- 272.2.7 Factorization and coprimes
- 272.2.8 Lemmas about factorizations of particular functions

### 272.3 Induction principles involving factorizations

*Source:* `Mathlib.Data.Nat.Factorization.Induction` (133 lines; 4 definitions/instances, 4 results; Stuart Presnell)

- 272.3.1 Lemmas on multiplicative functions

### 272.4 Roots of natural numbers, rounded up and down

*Source:* `Mathlib.Data.Nat.Factorization.Root` (166 lines; 2 definitions/instances, 22 results; Yaël Dillies)

### 272.5 Lemmas about `factorizationLCMLeft`

*Source:* `Mathlib.Data.Nat.Factorization.LCM` (109 lines; 0 definitions/instances, 10 results; Paul Lezeau)

### 272.6 Prime powers and factorizations

*Source:* `Mathlib.Data.Nat.Factorization.PrimePow` (211 lines; 1 definitions/instances, 18 results; Bhavik Mehta)

### 272.7 Results about divisors and factorizations

*Source:* `Mathlib.Data.Nat.Factorization.Divisors` (87 lines; 0 definitions/instances, 8 results; Snir Broshi)

## 273. Lemmas about squarefreeness of natural numbers; Euler's totient function

### 273.1 Lemmas about squarefreeness of natural numbers

*Source:* `Mathlib.Data.Nat.Squarefree` (606 lines; 9 definitions/instances, 46 results; Aaron Anderson)

- 273.1.1 Square-free prover

### 273.2 Euler's totient function

*Source:* `Mathlib.Data.Nat.Totient` (466 lines; 2 definitions/instances, 43 results; Chris Hughes)

- 273.2.1 Euler's product formula for the totient function

## 274. Choose

### 274.1 Binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Basic` (426 lines; 3 definitions/instances, 58 results; Chris Hughes, Bhavik Mehta, Stuart Presnell, Antoine Chambert-Loir,)

- 274.1.1 Main definition and results
- 274.1.2 Inequalities

### 274.2 Cast of binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Cast` (54 lines; 0 definitions/instances, 3 results; Yaël Dillies)

### 274.3 Divisibility properties of binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Dvd` (50 lines; 0 definitions/instances, 4 results; Chris Hughes, Patrick Stevens)

### 274.4 Inequalities for binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Bounds` (105 lines; 0 definitions/instances, 12 results; Yaël Dillies, Eric Rodriguez)

### 274.5 Central binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Central` (163 lines; 1 definitions/instances, 18 results; Patrick Stevens, Thomas Browning)

- 274.5.1 Main definition and results

### 274.6 Binomial coefficients and consecutive products

*Source:* `Mathlib.Data.Nat.Choose.Consecutive` (52 lines; 0 definitions/instances, 2 results; Adam Kiezun)

### 274.7 Sums of binomial coefficients

*Source:* `Mathlib.Data.Nat.Choose.Sum` (276 lines; 0 definitions/instances, 23 results; Chris Hughes, Patrick Stevens)

### 274.8 Vandermonde's identity

*Source:* `Mathlib.Data.Nat.Choose.Vandermonde` (45 lines; 0 definitions/instances, 2 results; Johan Commelin)

### 274.9 Multinomial

*Source:* `Mathlib.Data.Nat.Choose.Multinomial` (528 lines; 5 definitions/instances, 40 results; Kyle Miller, Pim Otte)

- 274.9.1 Implementation note for `Multiset.multinomial`.
- 274.9.2 Connection to binomial coefficients
- 274.9.3 Simple cases
- 274.9.4 Alternative definitions
- 274.9.5 Multinomial theorem

### 274.10 Factorization of Binomial Coefficients

*Source:* `Mathlib.Data.Nat.Choose.Factorization` (292 lines; 0 definitions/instances, 24 results; Bolton Bailey, Patrick Stevens, Thomas Browning)

### 274.11 Lucas's theorem

*Source:* `Mathlib.Data.Nat.Choose.Lucas` (228 lines; 0 definitions/instances, 16 results; Gareth Ma)

## 275. Natural number multiplicity

### 275.1 Natural number multiplicity

*Source:* `Mathlib.Data.Nat.Multiplicity` (294 lines; 0 definitions/instances, 21 results; Chris Hughes)

- 275.1.1 Multiplicity calculations
- 275.1.2 Other declarations

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.Data.Bracket`, `Mathlib.Data.Complex.Basic`, `Mathlib.Data.Complex.BigOperators`, `Mathlib.Data.Countable.Basic`, `Mathlib.Data.Countable.Defs`, `Mathlib.Data.Countable.Small`, `Mathlib.Data.Dyadic`, `Mathlib.Data.ENNReal.Action`, `Mathlib.Data.ENNReal.Basic`, `Mathlib.Data.ENNReal.BigOperators`, `Mathlib.Data.ENNReal.Holder`, `Mathlib.Data.ENNReal.Inv`, `Mathlib.Data.ENNReal.Lemmas`, `Mathlib.Data.ENNReal.Operations`, `Mathlib.Data.ENNReal.Real`, `Mathlib.Data.ENat.SuccOrder`, `Mathlib.Data.Fin.SuccPredOrder`, `Mathlib.Data.Finite.Card`, `Mathlib.Data.Finite.Defs`, `Mathlib.Data.Finite.Prod`, `Mathlib.Data.Finite.Set`, `Mathlib.Data.Finite.Sigma`, `Mathlib.Data.Finite.Sum`, `Mathlib.Data.Finite.Vector`, `Mathlib.Data.Finset.Attr`, `Mathlib.Data.Fintype.Units`, `Mathlib.Data.FunLike.Basic`, `Mathlib.Data.FunLike.Embedding`, `Mathlib.Data.FunLike.Equiv`, `Mathlib.Data.FunLike.Graded`, `Mathlib.Data.FunLike.Group`, `Mathlib.Data.FunLike.IsApply`, `Mathlib.Data.FunLike.Module`, `Mathlib.Data.FunLike.Ring`, `Mathlib.Data.Int.AbsoluteValue`, `Mathlib.Data.Int.ConditionallyCompleteOrder`, `Mathlib.Data.Int.LeastGreatest`, `Mathlib.Data.Int.Notation`, `Mathlib.Data.Int.Star`, `Mathlib.Data.Int.SuccPred`, `Mathlib.Data.Matrix.Action`, `Mathlib.Data.Matrix.Auto`, `Mathlib.Data.Matrix.Bilinear`, `Mathlib.Data.Matrix.Cartan`, `Mathlib.Data.Matrix.DualNumber`, `Mathlib.Data.Matrix.Invertible`, `Mathlib.Data.Multiset.OrderedMonoid`, `Mathlib.Data.NNReal.Basic`, `Mathlib.Data.NNReal.Defs`, `Mathlib.Data.NNReal.Star`, `Mathlib.Data.Nat.Cast.Synonym`, `Mathlib.Data.Nat.Lattice`, `Mathlib.Data.Nat.Notation`, `Mathlib.Data.Nat.SuccPred`, `Mathlib.Data.Opposite`, `Mathlib.Data.PEquiv`, `Mathlib.Data.PNat.Order`, `Mathlib.Data.PSigma.Order`, `Mathlib.Data.Prod.Lex`, `Mathlib.Data.Rat.Cardinal`, `Mathlib.Data.Rat.NatSqrt.Real`, `Mathlib.Data.Rat.Star`, `Mathlib.Data.Real.Archimedean`, `Mathlib.Data.Real.Basic`, `Mathlib.Data.Real.ConjExponents`, `Mathlib.Data.Real.ENatENNReal`, `Mathlib.Data.Real.Embedding`, `Mathlib.Data.Real.Hom`, `Mathlib.Data.Real.Pointwise`, `Mathlib.Data.Real.Sign`, `Mathlib.Data.Real.Sqrt`, `Mathlib.Data.Real.Star`, `Mathlib.Data.Real.StarOrdered`, `Mathlib.Data.Rel`, `Mathlib.Data.Rel.Cover`, `Mathlib.Data.Rel.Separated`, `Mathlib.Data.SProd`, `Mathlib.Data.Set.Accumulate`, `Mathlib.Data.Set.Dissipate`, `Mathlib.Data.Set.Lattice`, `Mathlib.Data.Set.Pairwise.Chain`, `Mathlib.Data.SetLike.Basic`, `Mathlib.Data.Setoid.Basic`, `Mathlib.Data.Setoid.Partition`, `Mathlib.Data.Setoid.Partition.Card`, `Mathlib.Data.Sigma.Lex`, `Mathlib.Data.Sigma.Order`, `Mathlib.Data.Sign.Basic`, `Mathlib.Data.Sign.Defs`, `Mathlib.Data.Sum.Lattice`, `Mathlib.Data.Sum.Order`, `Mathlib.Data.Sym.Sym2.Init`, `Mathlib.Data.Sym.Sym2.Order`, `Mathlib.Data.TwoPointing`.

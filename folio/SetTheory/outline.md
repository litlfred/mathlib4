# Set Theory — narrative outline

> Linearised from the import graph of `Mathlib/SetTheory` at revision `c3e54ab` by `lean-library-ingest`. 57 modules, 3177 declarations (446 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. A computable model of ZFA without infinity

### 1.1 A computable model of ZFA without infinity

*Source:* `Mathlib.SetTheory.Lists` (428 lines; 26 definitions/instances, 24 results; Mario Carneiro)

## 2. Trees in the sense of descriptive set theory

### 2.1 Trees in the sense of descriptive set theory

*Source:* `Mathlib.SetTheory.Descriptive.Tree` (157 lines; 7 definitions/instances, 21 results; Sven Manthe)

## 3. Ordinal

### 3.1 Ordinals

*Source:* `Mathlib.SetTheory.Ordinal.Basic` (1342 lines; 50 definitions/instances, 188 results; Mario Carneiro, Floris van Doorn)

- 3.1.1 Definition of ordinals
- 3.1.2 Basic properties of the order type
- 3.1.3 The order on ordinals
- 3.1.4 Enumerating elements in a well-order with ordinals
- 3.1.5 Cardinality of ordinals
- 3.1.6 Lifting ordinals to a higher universe
- 3.1.7 A small type with a given order type
- 3.1.8 The first infinite ordinal ω
- 3.1.9 Definition and first properties of addition on ordinals
- 3.1.10 Successor order properties
- 3.1.11 Extra properties of typein and enum
- 3.1.12 Representing a cardinal with an ordinal
- 3.1.13 Sorted lists

### 3.2 Universal ordinal and cardinal

*Source:* `Mathlib.SetTheory.Ordinal.Univ` (193 lines; 3 definitions/instances, 22 results; Mario Carneiro, Floris van Doorn)

- 3.2.1 Universal ordinal
- 3.2.2 Universal cardinal

### 3.3 Ordinal arithmetic

*Source:* `Mathlib.SetTheory.Ordinal.Arithmetic` (1008 lines; 24 definitions/instances, 170 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 3.3.1 Main definitions and results
- 3.3.2 Further properties of addition on ordinals
- 3.3.3 Limit ordinals
- 3.3.4 The predecessor of an ordinal
- 3.3.5 Subtraction on ordinals
- 3.3.6 Multiplication of ordinals
- 3.3.7 Division on ordinals
- 3.3.8 Casting naturals into ordinals, compatibility with operations
- 3.3.9 Properties of `ω`

### 3.4 Ordinal arithmetic commutativity

*Source:* `Mathlib.SetTheory.Ordinal.Commute` (44 lines; 0 definitions/instances, 1 results; Snir Broshi) · *cites* [sierpinski1958]

### 3.5 Arithmetic on families of ordinals

*Source:* `Mathlib.SetTheory.Ordinal.Family` (279 lines; 1 definitions/instances, 41 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 3.5.1 Supremum of a family of ordinals
- 3.5.2 Results about injectivity and surjectivity
- 3.5.3 Casting naturals into ordinals, compatibility with operations

### 3.6 Ordinal Approximants for the Fixed points on complete lattices

*Source:* `Mathlib.SetTheory.Ordinal.FixedPointApproximants` (348 lines; 2 definitions/instances, 39 results; Ira Fesefeldt) · *cites* [Cousot1979], [Echenique2005]

### 3.7 Enumerating sets of ordinals by ordinals

*Source:* `Mathlib.SetTheory.Ordinal.Enum` (165 lines; 2 definitions/instances, 20 results; Violeta Hernández Palacios)

### 3.8 Rank in a well-founded relation

*Source:* `Mathlib.SetTheory.Ordinal.Rank` (101 lines; 2 definitions/instances, 9 results; Yaël Dillies)

- 3.8.1 Rank of an accessible value

### 3.9 Ordinal exponential

*Source:* `Mathlib.SetTheory.Ordinal.Exponential` (569 lines; 2 definitions/instances, 81 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 3.9.1 Ordinal logarithm
- 3.9.2 Interaction with `Nat.cast`

### 3.10 Fixed points of normal functions

*Source:* `Mathlib.SetTheory.Ordinal.FixedPoint` (515 lines; 4 definitions/instances, 71 results; Violeta Hernández Palacios, Mario Carneiro)

- 3.10.1 Main definitions and results
- 3.10.2 Fixed points of type-indexed families of ordinals
- 3.10.3 Fixed points of a single function
- 3.10.4 Fixed points of addition
- 3.10.5 Fixed points of multiplication

### 3.11 Principal ordinals

*Source:* `Mathlib.SetTheory.Ordinal.Principal` (473 lines; 1 definitions/instances, 59 results; Violeta Hernández Palacios)

- 3.11.1 Main definitions and results
- 3.11.2 Principal ordinals under an arbitrary operation
- 3.11.3 Additive principal ordinals
- 3.11.4 Multiplicative principal ordinals
- 3.11.5 Exponential principal ordinals

### 3.12 Fundamental sequences

*Source:* `Mathlib.SetTheory.Ordinal.FundamentalSequence` (125 lines; 1 definitions/instances, 9 results; Violeta Hernández Palacios, Mario Carneiro)

### 3.13 Veblen hierarchy

*Source:* `Mathlib.SetTheory.Ordinal.Veblen` (777 lines; 8 definitions/instances, 136 results; Violeta Hernández Palacios) · *cites* [Miller_1976]

- 3.13.1 Veblen function with a given starting function
- 3.13.2 Veblen function
- 3.13.3 Inverse Veblen function
- 3.13.4 Epsilon function
- 3.13.5 Gamma function

### 3.14 Ordinal notation

*Source:* `Mathlib.SetTheory.Ordinal.Notation` (1242 lines; 73 definitions/instances, 80 results; Mario Carneiro)

### 3.15 Topology of ordinals

*Source:* `Mathlib.SetTheory.Ordinal.Topology` (188 lines; 4 definitions/instances, 14 results; Violeta Hernández Palacios)

### 3.16 Cantor Normal Form

*Source:* `Mathlib.SetTheory.Ordinal.CantorNormalForm` (370 lines; 4 definitions/instances, 35 results; Mario Carneiro, Violeta Hernández Palacios)

- 3.16.1 Cantor normal form as a list
- 3.16.2 Cantor normal form as a finsupp
- 3.16.3 Evaluate a Cantor normal form

## 4. Cardinal

### 4.1 Cardinal Numbers

*Source:* `Mathlib.SetTheory.Cardinal.Defs` (548 lines; 19 definitions/instances, 81 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 4.1.1 Definition of cardinals
- 4.1.2 Lifting cardinals to a higher universe
- 4.1.3 Basic cardinals
- 4.1.4 Indexed cardinal `sum`
- 4.1.5 Indexed cardinal `prod`
- 4.1.6 The first infinite cardinal `aleph0`
- 4.1.7 Cardinalities of basic sets and types

### 4.2 Schröder-Bernstein theorem, well-ordering of cardinals

*Source:* `Mathlib.SetTheory.Cardinal.SchroederBernstein` (160 lines; 1 definitions/instances, 5 results; Johannes Hölzl, Mario Carneiro)

- 4.2.1 Notes

### 4.3 Order on cardinal numbers

*Source:* `Mathlib.SetTheory.Cardinal.Order` (707 lines; 26 definitions/instances, 101 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 4.3.1 Main instances
- 4.3.2 Order on cardinals
- 4.3.3 `lift` sends `Cardinal.{u}` to an initial segment of `Cardinal.{max u v}`.
- 4.3.4 Basic cardinals
- 4.3.5 Order properties
- 4.3.6 Limit cardinals
- 4.3.7 Indexed cardinal `sum`
- 4.3.8 Well-ordering theorem
- 4.3.9 Indexed cardinal `prod`
- 4.3.10 The first infinite cardinal `aleph0`
- 4.3.11 Properties about the cast from `ℕ`

### 4.4 Basic results on cardinal numbers

*Source:* `Mathlib.SetTheory.Cardinal.Basic` (1039 lines; 9 definitions/instances, 203 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 4.4.1 Lifting cardinals to a higher universe
- 4.4.2 Basic cardinals
- 4.4.3 Order properties
- 4.4.4 Small sets of cardinals
- 4.4.5 Bounds on suprema
- 4.4.6 Properties about the cast from `ℕ`
- 4.4.7 Properties about `aleph0`
- 4.4.8 Cardinalities of basic sets and types
- 4.4.9 `powerlt` operation

### 4.5 Cofinality of an order

*Source:* `Mathlib.SetTheory.Cardinal.Cofinality.Basic` (205 lines; 1 definitions/instances, 30 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 4.5.1 Cofinality of orders

### 4.6 Cardinality of ℚ

*Source:* `Mathlib.SetTheory.Cardinal.Rat` (30 lines; 0 definitions/instances, 1 results; Chris Hughes, Floris Van Doorn)

### 4.7 UnivLE and cardinals

*Source:* `Mathlib.SetTheory.Cardinal.UnivLE` (45 lines; 0 definitions/instances, 4 results; Junyan Xu)

### 4.8 Enumerating a cofinal set

*Source:* `Mathlib.SetTheory.Cardinal.Cofinality.Enum` (160 lines; 5 definitions/instances, 13 results; Violeta Hernández Palacios)

### 4.9 Club sets and stationary sets

*Source:* `Mathlib.SetTheory.Cardinal.Cofinality.Club` (431 lines; 2 definitions/instances, 57 results; Violeta Hernández Palacios)

- 4.9.1 Club sets
- 4.9.2 Stationary sets

### 4.10 Conversion between `Cardinal` and `ℕ∞`

*Source:* `Mathlib.SetTheory.Cardinal.ENat` (343 lines; 7 definitions/instances, 90 results; Yury Kudryashov)

### 4.11 Projection from cardinal numbers to natural numbers

*Source:* `Mathlib.SetTheory.Cardinal.ToNat` (189 lines; 1 definitions/instances, 40 results; Aaron Anderson)

### 4.12 Finite Cardinality Functions

*Source:* `Mathlib.SetTheory.Cardinal.Finite` (404 lines; 4 definitions/instances, 82 results; Aaron Anderson)

### 4.13 Cardinality of finite types

*Source:* `Mathlib.SetTheory.Cardinal.NatCard` (328 lines; 2 definitions/instances, 49 results; Kyle Miller)

### 4.14 Counting on ℕ

*Source:* `Mathlib.SetTheory.Cardinal.NatCount` (41 lines; 0 definitions/instances, 3 results; Vladimir Goryachev)

### 4.15 Omega, aleph, and beth functions

*Source:* `Mathlib.SetTheory.Cardinal.Aleph` (963 lines; 9 definitions/instances, 195 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 4.15.1 Omega ordinals
- 4.15.2 Aleph cardinals
- 4.15.3 Beth cardinals
- 4.15.4 Simp lemmas with `lift`

### 4.16 Existence of embeddings from finite types

*Source:* `Mathlib.SetTheory.Cardinal.Embedding` (94 lines; 0 definitions/instances, 6 results; Antoine Chambert-Loir)

### 4.17 Cardinal arithmetic

*Source:* `Mathlib.SetTheory.Cardinal.Arithmetic` (937 lines; 0 definitions/instances, 134 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 4.17.1 Properties of `mul`
- 4.17.2 Properties of `add`
- 4.17.3 Properties of `ciSup`
- 4.17.4 Properties of `aleph`
- 4.17.5 Properties about `power`
- 4.17.6 Computing cardinality of various types
- 4.17.7 Properties of `sdiff`
- 4.17.8 Properties of `compl`
- 4.17.9 Extending an injection to an equiv

### 4.18 Cofinality

*Source:* `Mathlib.SetTheory.Cardinal.Cofinality` (8 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 4.19 Cofinality of an ordinal

*Source:* `Mathlib.SetTheory.Cardinal.Cofinality.Ordinal` (426 lines; 1 definitions/instances, 56 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios)

- 4.19.1 Cofinality of ordinals
- 4.19.2 Cofinalities and suprema
- 4.19.3 Cofinality arithmetic
- 4.19.4 Results on sets
- 4.19.5 Consequences of König's lemma

### 4.20 Cardinality of continuum

*Source:* `Mathlib.SetTheory.Cardinal.Continuum` (188 lines; 1 definitions/instances, 34 results; Yury Kudryashov)

- 4.20.1 Inequalities
- 4.20.2 Addition
- 4.20.3 Multiplication
- 4.20.4 Power

### 4.21 Ordinal arithmetic with cardinals

*Source:* `Mathlib.SetTheory.Cardinal.Ordinal` (267 lines; 0 definitions/instances, 31 results; Violeta Hernández Palacios)

- 4.21.1 Cardinal operations with ordinal indices
- 4.21.2 Cardinality of ordinals
- 4.21.3 Initial ordinals are principal

### 4.22 Regular cardinals

*Source:* `Mathlib.SetTheory.Cardinal.Regular` (404 lines; 3 definitions/instances, 72 results; Mario Carneiro, Floris van Doorn, Violeta Hernández Palacios, Nir Paz)

- 4.22.1 Singular cardinals
- 4.22.2 Inaccessible cardinals

### 4.23 Cardinal Divisibility

*Source:* `Mathlib.SetTheory.Cardinal.Divisibility` (117 lines; 1 definitions/instances, 5 results; Eric Rodriguez)

### 4.24 The property of being of cardinality less than a cardinal

*Source:* `Mathlib.SetTheory.Cardinal.HasCardinalLT` (225 lines; 1 definitions/instances, 22 results; Joël Riou)

### 4.25 Infinite pigeonhole principle

*Source:* `Mathlib.SetTheory.Cardinal.Pigeonhole` (128 lines; 0 definitions/instances, 8 results; Mario Carneiro, Floris van Doorn)

### 4.26 Cardinality of a set with a countable cover

*Source:* `Mathlib.SetTheory.Cardinal.CountableCover` (107 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 4.27 Cardinality of direct limits

*Source:* `Mathlib.SetTheory.Cardinal.DirectLimit` (96 lines; 0 definitions/instances, 4 results; Zikang Yu)

### 4.28 Eventually constant monotone functions

*Source:* `Mathlib.SetTheory.Cardinal.EventuallyConst` (78 lines; 0 definitions/instances, 7 results; Violeta Hernández Palacios)

### 4.29 Lemmas about `Nat.card` and `ENNReal`

*Source:* `Mathlib.SetTheory.Cardinal.ENNReal` (26 lines; 0 definitions/instances, 1 results; Yaël Dillies)

### 4.30 Results on the cardinality of finitely supported functions and multisets.

*Source:* `Mathlib.SetTheory.Cardinal.Finsupp` (74 lines; 0 definitions/instances, 10 results; Violeta Hernández Palacios, Junyan Xu)

### 4.31 Cardinality of the division ring generated by a set

*Source:* `Mathlib.SetTheory.Cardinal.Subfield` (94 lines; 3 definitions/instances, 4 results; Junyan Xu)

### 4.32 Cardinalities of free constructions

*Source:* `Mathlib.SetTheory.Cardinal.Free` (152 lines; 9 definitions/instances, 11 results; Eric Wieser, Daniel Weber)

## 5. ZFC

### 5.1 Pre-sets

*Source:* `Mathlib.SetTheory.ZFC.PSet` (430 lines; 31 definitions/instances, 54 results; Mario Carneiro)

### 5.2 A model of ZFC

*Source:* `Mathlib.SetTheory.ZFC.Basic` (777 lines; 53 definitions/instances, 101 results; Mario Carneiro)

- 5.2.1 Notes

### 5.3 Cardinalities of ZFC sets

*Source:* `Mathlib.SetTheory.ZFC.Cardinal` (96 lines; 1 definitions/instances, 13 results; Dexin Zhang)

### 5.4 ZFC classes

*Source:* `Mathlib.SetTheory.ZFC.Class` (578 lines; 33 definitions/instances, 74 results; Mario Carneiro)

### 5.5 Ordinal ranks of PSet and ZFSet

*Source:* `Mathlib.SetTheory.ZFC.Rank` (230 lines; 2 definitions/instances, 29 results; Dexin Zhang)

- 5.5.1 PSet rank
- 5.5.2 ZFSet rank

### 5.6 Von Neumann ordinals

*Source:* `Mathlib.SetTheory.ZFC.Ordinal` (409 lines; 5 definitions/instances, 54 results; Violeta Hernández Palacios)

- 5.6.1 Transitive sets
- 5.6.2 Ordinals
- 5.6.3 Type-theoretic ordinals to von Neumann ordinals

### 5.7 Von Neumann hierarchy

*Source:* `Mathlib.SetTheory.ZFC.VonNeumann` (163 lines; 1 definitions/instances, 24 results; Violeta Hernández Palacios)


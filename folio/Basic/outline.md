# Basic — narrative outline

> Linearised from the import graph of `Mathlib/Basic` at revision `76aee2b` by `lean-library-ingest`. 52 modules, 2767 declarations (348 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. `ExistsUnique`

### 1.1 `ExistsUnique`

*Source:* `Mathlib.Basic.ExistsUnique` (162 lines; 2 definitions/instances, 18 results; Leonardo de Moura, Jeremy Avigad, Floris van Doorn)

## 2. Nonempty types

### 2.1 Nonempty types

*Source:* `Mathlib.Basic.Nonempty` (154 lines; 3 definitions/instances, 22 results; Johannes Hölzl)

## 3. Set Product Notation

### 3.1 Set Product Notation

*Source:* `Mathlib.Basic.SProd` (41 lines; 1 definitions/instances, 0 results; Miyahara Kō)

## 4. Logic

### 4.1 Basic logic properties

*Source:* `Mathlib.Basic.Logic.Basic` (1076 lines; 21 definitions/instances, 211 results; Jeremy Avigad, Leonardo de Moura)

- 4.1.1 Declarations about propositional connectives
- 4.1.2 Declarations about `implies`
- 4.1.3 Declarations about `not`
- 4.1.4 Declarations about `Xor`
- 4.1.5 Declarations about `and`
- 4.1.6 Declarations about `or`
- 4.1.7 Declarations about `iff`
- 4.1.8 De Morgan's laws
- 4.1.9 Declarations about equality
- 4.1.10 Declarations about quantifiers
- 4.1.11 Classical lemmas
- 4.1.12 Declarations about bounded quantifiers
- 4.1.13 Membership

### 4.2 More basic logic properties

*Source:* `Mathlib.Basic.Logic.Lemmas` (69 lines; 0 definitions/instances, 11 results; Yaël Dillies)

## 5. Is Empty

### 5.1 Types that are empty

*Source:* `Mathlib.Basic.IsEmpty.Defs` (148 lines; 23 definitions/instances, 9 results; Floris van Doorn)

- 5.1.1 Main declaration

### 5.2 Basic properties of `IsEmpty`

*Source:* `Mathlib.Basic.IsEmpty.Basic` (141 lines; 0 definitions/instances, 30 results; Floris van Doorn)

## 6. Types with a unique term

### 6.1 Types with a unique term

*Source:* `Mathlib.Basic.Unique` (278 lines; 19 definitions/instances, 24 results; Johan Commelin)

- 6.1.1 Main declaration

## 7. Fun Like

### 7.1 Typeclass for a type `F` with an injective map to `A → B`

*Source:* `Mathlib.Basic.FunLike.Basic` (246 lines; 13 definitions/instances, 19 results; Anne Baanen)

- 7.1.1 Basic usage of `DFunLike` and `FunLike`
- 7.1.2 `DFunLike F α β` where `β` depends on `a : α`
- 7.1.3 `FunLike F α β` where `β` does not depend on `a : α`

### 7.2 Typeclass for a type `F` with an injective map to `A ↪ B`

*Source:* `Mathlib.Basic.FunLike.Embedding` (158 lines; 12 definitions/instances, 7 results; Anne Baanen)

- 7.2.1 Basic usage of `EmbeddingLike`

### 7.3 Typeclass for a type `F` with an injective map to `A ≃ B`

*Source:* `Mathlib.Basic.FunLike.Equiv` (236 lines; 13 definitions/instances, 19 results; Anne Baanen)

- 7.3.1 Basic usage of `EquivLike`

## 8. Nontrivial

### 8.1 Nontrivial types

*Source:* `Mathlib.Basic.Nontrivial.Defs` (144 lines; 4 definitions/instances, 18 results; Sébastien Gouëzel)

### 8.2 Nontrivial types

*Source:* `Mathlib.Basic.Nontrivial.Basic` (116 lines; 11 definitions/instances, 6 results; Sébastien Gouëzel)

## 9. Two-pointings

### 9.1 Two-pointings

*Source:* `Mathlib.Basic.TwoPointing` (148 lines; 9 definitions/instances, 16 results; Yaël Dillies)

## 10. Opposites

### 10.1 Opposites

*Source:* `Mathlib.Basic.Opposite` (112 lines; 6 definitions/instances, 12 results; Kim Morrison, Reid Barton, Simon Hudon, Kenny Lau)

## 11. UnivLE

### 11.1 UnivLE

*Source:* `Mathlib.Basic.UnivLE` (94 lines; 4 definitions/instances, 4 results; Kim Morrison)

## 12. Partial Equivalences

### 12.1 Partial Equivalences

*Source:* `Mathlib.Basic.PEquiv` (433 lines; 13 definitions/instances, 54 results; Chris Hughes)

- 12.1.1 Canonical order

## 13. Typeclass for types with a set-like extensionality property

### 13.1 Typeclass for types with a set-like extensionality property

*Source:* `Mathlib.Basic.SetLike.Basic` (361 lines; 17 definitions/instances, 30 results; Eric Wieser)

## 14. Rel

### 14.1 Relations as sets of pairs

*Source:* `Mathlib.Basic.Rel` (636 lines; 50 definitions/instances, 133 results; Jeremy Avigad)

- 14.1.1 Reflexive relations
- 14.1.2 Symmetric relations
- 14.1.3 Transitive relations

### 14.2 Uniform separation

*Source:* `Mathlib.Basic.Rel.Separated` (77 lines; 1 definitions/instances, 10 results; Yaël Dillies)

### 14.3 Covers in a uniform space

*Source:* `Mathlib.Basic.Rel.Cover` (89 lines; 1 definitions/instances, 13 results; Yaël Dillies)

## 15. Denumerable types

### 15.1 Denumerable types

*Source:* `Mathlib.Basic.Denumerable` (335 lines; 23 definitions/instances, 22 results; Mario Carneiro)

- 15.1.1 Subsets of `ℕ`

## 16. Finite

### 16.1 Definition of the `Finite` typeclass

*Source:* `Mathlib.Basic.Finite.Defs` (247 lines; 10 definitions/instances, 24 results; Kyle Miller)

- 16.1.1 Finite sets
- 16.1.2 Infinite sets

### 16.2 Lemmas about `Finite` and `Set`s

*Source:* `Mathlib.Basic.Finite.Set` (39 lines; 0 definitions/instances, 2 results; Kyle Miller)

### 16.3 Finiteness of sum types

*Source:* `Mathlib.Basic.Finite.Sum` (44 lines; 2 definitions/instances, 4 results; Kyle Miller)

### 16.4 Finiteness of products

*Source:* `Mathlib.Basic.Finite.Prod` (242 lines; 13 definitions/instances, 19 results; Kyle Miller)

- 16.4.1 Fintype instances
- 16.4.2 Finite instances
- 16.4.3 Constructors for `Set.Finite`
- 16.4.4 Properties
- 16.4.5 Infinite sets

### 16.5 Finiteness of sigma types

*Source:* `Mathlib.Basic.Finite.Sigma` (53 lines; 3 definitions/instances, 1 results; Kyle Miller)

## 17. Countable

### 17.1 Countable and uncountable types

*Source:* `Mathlib.Basic.Countable.Defs` (173 lines; 18 definitions/instances, 18 results; Yury Kudryashov)

- 17.1.1 Definition and basic properties
- 17.1.2 Operations on `Sort*`s
- 17.1.3 Uncountable types

### 17.2 All countable types are small.

*Source:* `Mathlib.Basic.Countable.Small` (31 lines; 1 definitions/instances, 1 results; Kim Morrison)

### 17.3 Countable types

*Source:* `Mathlib.Basic.Countable.Basic` (167 lines; 21 definitions/instances, 12 results; Yury Kudryashov)

- 17.3.1 Definition in terms of `Function.Embedding`
- 17.3.2 Operations on `Type*`s
- 17.3.3 Operations on `Sort*`s

## 18. Sign

### 18.1 Sign type

*Source:* `Mathlib.Basic.Sign.Defs` (376 lines; 16 definitions/instances, 46 results; Eric Rodriguez)

### 18.2 Sign function

*Source:* `Mathlib.Basic.Sign.Basic` (208 lines; 2 definitions/instances, 22 results; Eric Rodriguez)

## 19. Complex

### 19.1 The complex numbers

*Source:* `Mathlib.Basic.Complex.Basic` (879 lines; 41 definitions/instances, 179 results; Kevin Buzzard, Mario Carneiro)

- 19.1.1 Definition and basic arithmetic
- 19.1.2 The imaginary unit, `I`
- 19.1.3 Commutative ring instance and lemmas
- 19.1.4 Casts
- 19.1.5 Ring structure
- 19.1.6 Complex conjugation
- 19.1.7 Norm squared
- 19.1.8 Inversion
- 19.1.9 Field instance and lemmas
- 19.1.10 Characteristic zero

### 19.2 Finite sums and products of complex numbers

*Source:* `Mathlib.Basic.Complex.BigOperators` (77 lines; 0 definitions/instances, 13 results; Kevin Buzzard, Mario Carneiro)

## 20. NNReal

### 20.1 Nonnegative real numbers

*Source:* `Mathlib.Basic.NNReal.Defs` (1099 lines; 39 definitions/instances, 188 results; Johan Commelin)

- 20.1.1 Lemmas about subtraction

### 20.2 The non-negative real numbers are a \*-ring, with the trivial \*-structure

*Source:* `Mathlib.Basic.NNReal.Star` (35 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

### 20.3 Basic results on nonnegative real numbers

*Source:* `Mathlib.Basic.NNReal.Basic` (282 lines; 1 definitions/instances, 52 results; Johan Commelin)

- 20.3.1 Lemmas about subtraction

## 21. ENNReal

### 21.1 Extended non-negative reals

*Source:* `Mathlib.Basic.ENNReal.Basic` (806 lines; 41 definitions/instances, 158 results; Johannes Hölzl, Yury Kudryashov)

### 21.2 Maps between real and extended non-negative real numbers

*Source:* `Mathlib.Basic.ENNReal.Real` (408 lines; 2 definitions/instances, 80 results; Johannes Hölzl, Yury Kudryashov)

### 21.3 Properties of addition, multiplication and subtraction on extended non-negative real numbers

*Source:* `Mathlib.Basic.ENNReal.Operations` (731 lines; 1 definitions/instances, 166 results; Johannes Hölzl, Yury Kudryashov)

### 21.4 Results about division in extended non-negative reals

*Source:* `Mathlib.Basic.ENNReal.Inv` (996 lines; 8 definitions/instances, 194 results; Johannes Hölzl, Yury Kudryashov)

### 21.5 Hölder triples

*Source:* `Mathlib.Basic.ENNReal.Holder` (184 lines; 8 definitions/instances, 23 results; Jireh Loreaux)

- 21.5.1 Hölder conjugates

### 21.6 Some lemmas on extended non-negative reals

*Source:* `Mathlib.Basic.ENNReal.Lemmas` (45 lines; 0 definitions/instances, 2 results; Johannes Hölzl, Yury Kudryashov)

### 21.7 Properties of big operators extended non-negative real numbers

*Source:* `Mathlib.Basic.ENNReal.BigOperators` (192 lines; 0 definitions/instances, 26 results; Johannes Hölzl, Yury Kudryashov)

### 21.8 Scalar multiplication on `ℝ≥0∞`.

*Source:* `Mathlib.Basic.ENNReal.Action` (125 lines; 12 definitions/instances, 10 results; Johannes Hölzl, Yury Kudryashov)

## 22. Real

### 22.1 Real numbers from Cauchy sequences

*Source:* `Mathlib.Basic.Real.Basic` (571 lines; 72 definitions/instances, 53 results; Mario Carneiro, Floris van Doorn)

### 22.2 Real sign function

*Source:* `Mathlib.Basic.Real.Sign` (114 lines; 1 definitions/instances, 13 results; Kexing Ying, Eric Wieser)

### 22.3 The real numbers are a \*-ring, with the trivial \*-structure

*Source:* `Mathlib.Basic.Real.Star` (26 lines; 2 definitions/instances, 0 results; Mario Carneiro, Floris van Doorn, Yury Kudryashov)

### 22.4 Embedding of archimedean groups into reals

*Source:* `Mathlib.Basic.Real.Embedding` (250 lines; 4 definitions/instances, 17 results; Weiyi Wang)

### 22.5 Pointwise operations on sets of reals

*Source:* `Mathlib.Basic.Real.Pointwise` (138 lines; 0 definitions/instances, 16 results; Yaël Dillies, Eric Wieser)

- 22.5.1 Special cases for real multiplication

### 22.6 Coercion from `ℕ∞` to `ℝ≥0∞`

*Source:* `Mathlib.Basic.Real.ENatENNReal` (133 lines; 4 definitions/instances, 26 results; Yury Kudryashov)

### 22.7 Real conjugate exponents

*Source:* `Mathlib.Basic.Real.ConjExponents` (597 lines; 8 definitions/instances, 134 results; Sébastien Gouëzel, Yury Kudryashov)


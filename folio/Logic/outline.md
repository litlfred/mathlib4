# Logic — narrative outline

> Linearised from the import graph of `Mathlib/Logic` at revision `c3e54ab` by `lean-library-ingest`. 47 modules, 2058 declarations (584 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Typeclasses for commuting heterogeneous operations

### 1.1 Typeclasses for commuting heterogeneous operations

*Source:* `Mathlib.Logic.OpClass` (69 lines; 8 definitions/instances, 1 results; Leonardo de Moura)

## 2. Gödel's Beta Function Lemma

### 2.1 Gödel's Beta Function Lemma

*Source:* `Mathlib.Logic.Godel.GodelBetaFunction` (110 lines; 4 definitions/instances, 4 results; Shogo Saito. Adapted for mathlib by Hunter Monroe) · *cites* [kaye1991]

## 3. Function

### 3.1 Propositional typeclasses on several maps

*Source:* `Mathlib.Logic.Function.CompTypeclasses` (71 lines; 5 definitions/instances, 3 results; Antoine Chambert-Loir)

### 3.2 `ULift` and `PLift`

*Source:* `Mathlib.Logic.Function.ULift` (32 lines; 0 definitions/instances, 4 results; Johannes Hölzl, Mario Carneiro)

### 3.3 General operations on functions

*Source:* `Mathlib.Logic.Function.Defs` (254 lines; 11 definitions/instances, 42 results; Leonardo de Moura, Jeremy Avigad, Haitao Zhang)

### 3.4 Miscellaneous function constructions and lemmas

*Source:* `Mathlib.Logic.Function.Basic` (1274 lines; 45 definitions/instances, 214 results; Johannes Hölzl, Mario Carneiro)

- 3.4.1 Bijectivity of `Eq.rec`, `Eq.mp`, `Eq.mpr`, and `cast`

### 3.5 Semiconjugate and commuting maps

*Source:* `Mathlib.Logic.Function.Conjugate` (192 lines; 3 definitions/instances, 27 results; Yury Kudryashov)

### 3.6 Iterations of a function

*Source:* `Mathlib.Logic.Function.Iterate` (254 lines; 2 definitions/instances, 40 results; Yury Kudryashov)

### 3.7 Fiber Partition

*Source:* `Mathlib.Logic.Function.FiberPartition` (79 lines; 5 definitions/instances, 8 results; Dagur Asgeirsson)

### 3.8 Functions depending only on some variables

*Source:* `Mathlib.Logic.Function.DependsOn` (97 lines; 1 definitions/instances, 7 results; Etienne Marion)

- 3.8.1 Main statement

### 3.9 Constant functions

*Source:* `Mathlib.Logic.Function.Const` (317 lines; 2 definitions/instances, 54 results; Martin Winter, Felix Pernegger)

### 3.10 Function types of a given heterogeneous arity

*Source:* `Mathlib.Logic.Function.FromTypes` (92 lines; 7 definitions/instances, 7 results; Brendan Murphy)

### 3.11 Function types of a given arity

*Source:* `Mathlib.Logic.Function.OfArity` (76 lines; 4 definitions/instances, 6 results; Mario Carneiro)

### 3.12 Coequalizer of a pair of functions

*Source:* `Mathlib.Logic.Function.Coequalizer` (62 lines; 4 definitions/instances, 3 results; Christian Merten)

## 4. Relator for functions, pairs, sums, and lists.

### 4.1 Relator for functions, pairs, sums, and lists.

*Source:* `Mathlib.Logic.Relator` (176 lines; 7 definitions/instances, 22 results; Johannes Hölzl)

## 5. Relations holding pairwise

### 5.1 Relations holding pairwise

*Source:* `Mathlib.Logic.Pairwise` (121 lines; 2 definitions/instances, 17 results; Johannes Hölzl)

## 6. Relation closures

### 6.1 Relation closures

*Source:* `Mathlib.Logic.Relation` (1040 lines; 35 definitions/instances, 140 results; Johannes Hölzl)

## 7. Termination of a hydra game

### 7.1 Termination of a hydra game

*Source:* `Mathlib.Logic.Hydra` (183 lines; 2 definitions/instances, 18 results; Junyan Xu)

## 8. Embedding

### 8.1 Injective functions

*Source:* `Mathlib.Logic.Embedding.Basic` (505 lines; 40 definitions/instances, 45 results; Johannes Hölzl, Mario Carneiro)

### 8.2 Interactions between embeddings and sets.

*Source:* `Mathlib.Logic.Embedding.Set` (177 lines; 8 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro)

## 9. Equiv

### 9.1 Interaction of equivalences with `Pairwise`

*Source:* `Mathlib.Logic.Equiv.Pairwise` (29 lines; 0 definitions/instances, 2 results; Joseph Myers)

### 9.2 Equivalence between types

*Source:* `Mathlib.Logic.Equiv.Defs` (976 lines; 80 definitions/instances, 141 results; Leonardo de Moura, Mario Carneiro)

### 9.3 Equivalence between product types

*Source:* `Mathlib.Logic.Equiv.Prod` (560 lines; 42 definitions/instances, 50 results; Leonardo de Moura, Mario Carneiro)

### 9.4 Equivalences for `Option α`

*Source:* `Mathlib.Logic.Equiv.Option` (292 lines; 8 definitions/instances, 30 results; Eric Wieser)

### 9.5 Equivalence between sum types

*Source:* `Mathlib.Logic.Equiv.Sum` (360 lines; 20 definitions/instances, 27 results; Leonardo de Moura, Mario Carneiro)

### 9.6 Equivalence between types

*Source:* `Mathlib.Logic.Equiv.Basic` (1073 lines; 55 definitions/instances, 104 results; Leonardo de Moura, Mario Carneiro)

### 9.7 Equivalences involving `Bool`

*Source:* `Mathlib.Logic.Equiv.Bool` (40 lines; 1 definitions/instances, 7 results; Kenny Lau, Emily Riehl, Wrenna Robson)

### 9.8 Equivalences and sets

*Source:* `Mathlib.Logic.Equiv.Set` (648 lines; 30 definitions/instances, 65 results; Leonardo de Moura, Mario Carneiro)

### 9.9 Partial equivalences

*Source:* `Mathlib.Logic.Equiv.PartialEquiv` (1016 lines; 28 definitions/instances, 144 results; Sébastien Gouëzel)

- 9.9.1 Local coding conventions

### 9.10 Equivalences on embeddings

*Source:* `Mathlib.Logic.Equiv.Embedding` (90 lines; 4 definitions/instances, 0 results; Eric Rodriguez)

### 9.11 Equivalences and sigma types

*Source:* `Mathlib.Logic.Equiv.Sigma` (31 lines; 1 definitions/instances, 0 results; Tian Chen)

### 9.12 Equivalences involving `ℕ`

*Source:* `Mathlib.Logic.Equiv.Nat` (65 lines; 4 definitions/instances, 1 results; Mario Carneiro)

### 9.13 Equivalences for `Fin n`

*Source:* `Mathlib.Logic.Equiv.Fin.Basic` (412 lines; 16 definitions/instances, 54 results; Kenny Lau)

- 9.13.1 Miscellaneous

### 9.14 Cyclic permutations on `Fin n`

*Source:* `Mathlib.Logic.Equiv.Fin.Rotate` (136 lines; 2 definitions/instances, 17 results; Paul Lezeau, Lawrence Wu, Jeremy Tan)

### 9.15 Equivalences involving `List`-like types

*Source:* `Mathlib.Logic.Equiv.List` (193 lines; 14 definitions/instances, 9 results; Mario Carneiro)

### 9.16 Equivalences involving `Array`

*Source:* `Mathlib.Logic.Equiv.Array` (59 lines; 4 definitions/instances, 0 results; Mario Carneiro)

### 9.17 Equivalence between fintypes

*Source:* `Mathlib.Logic.Equiv.Fintype` (176 lines; 5 definitions/instances, 12 results; Yakov Pechersky)

### 9.18 Functor and bifunctors can be applied to `Equiv`s.

*Source:* `Mathlib.Logic.Equiv.Functor` (90 lines; 4 definitions/instances, 6 results; Johan Commelin, Simon Hudon, Kim Morrison)

### 9.19 `Encodable` and `Denumerable` instances for `Multiset`

*Source:* `Mathlib.Logic.Equiv.Multiset` (102 lines; 7 definitions/instances, 5 results; Mario Carneiro)

### 9.20 `Encodable` and `Denumerable` instances for `Finset`

*Source:* `Mathlib.Logic.Equiv.Finset` (121 lines; 7 definitions/instances, 10 results; Mario Carneiro)

## 10. Small

### 10.1 Small types

*Source:* `Mathlib.Logic.Small.Defs` (132 lines; 11 definitions/instances, 9 results; Kim Morrison)

### 10.2 Instances and theorems for `Small`.

*Source:* `Mathlib.Logic.Small.Basic` (83 lines; 9 definitions/instances, 3 results; Kim Morrison)

### 10.3 Results about `Small` on coerced sets

*Source:* `Mathlib.Logic.Small.Set` (130 lines; 19 definitions/instances, 8 results; Markus Himmel, Timothy Carlin-Burns)

### 10.4 Instances for `Small (List α)` and `Small (Vector α)`.

*Source:* `Mathlib.Logic.Small.List` (34 lines; 2 definitions/instances, 0 results; Kim Morrison)

## 11. Encodable

### 11.1 Encodable types

*Source:* `Mathlib.Logic.Encodable.Basic` (612 lines; 50 definitions/instances, 52 results; Leonardo de Moura, Mario Carneiro)

### 11.2 Lattice operations on encodable types

*Source:* `Mathlib.Logic.Encodable.Lattice` (62 lines; 0 definitions/instances, 4 results; Floris van Doorn)

### 11.3 Encodability of Pi types

*Source:* `Mathlib.Logic.Encodable.Pi` (73 lines; 7 definitions/instances, 0 results; Mario Carneiro)


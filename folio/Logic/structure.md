# Logic — volume structure

> Mathlib library `Mathlib.Logic` at revision `22d79a1`. 47 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **E**: Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006)
- **OLP**: The Open Logic Project, *Sets, Logic, Computation* (CC BY)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Formal language and logic

## 1. Propositional logic and basic relations

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. I, §1–§3 · 4 modules

- `Mathlib.Logic.OpClass` — Typeclasses for commuting heterogeneous operations
- `Mathlib.Logic.Pairwise` — Relations holding pairwise
- `Mathlib.Logic.Relation` — Relation closures
- `Mathlib.Logic.Relator` — Relator for functions, pairs, sums, and lists.

## 2. Functions

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II, §3 · 14 modules

- `Mathlib.Logic.Embedding.Basic` — Injective functions
- `Mathlib.Logic.Embedding.Set` — Interactions between embeddings and sets.
- `Mathlib.Logic.Function.Basic` — Miscellaneous function constructions and lemmas
- `Mathlib.Logic.Function.Coequalizer` — Coequalizer of a pair of functions
- `Mathlib.Logic.Function.CompTypeclasses` — Propositional typeclasses on several maps
- `Mathlib.Logic.Function.Conjugate` — Semiconjugate and commuting maps
- `Mathlib.Logic.Function.Const` — Constant functions
- `Mathlib.Logic.Function.Defs` — General operations on functions
- `Mathlib.Logic.Function.DependsOn` — Functions depending only on some variables
- `Mathlib.Logic.Function.FiberPartition`
- `Mathlib.Logic.Function.FromTypes` — Function types of a given heterogeneous arity
- `Mathlib.Logic.Function.Iterate` — Iterations of a function
- `Mathlib.Logic.Function.OfArity` — Function types of a given arity
- `Mathlib.Logic.Function.ULift` — `ULift` and `PLift`

## 3. Equivalences between types

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. II, §3 (bijections) · 20 modules

- `Mathlib.Logic.Equiv.Array` — Equivalences involving `Array`
- `Mathlib.Logic.Equiv.Basic` — Equivalence between types
- `Mathlib.Logic.Equiv.Bool` — Equivalences involving `Bool`
- `Mathlib.Logic.Equiv.Defs` — Equivalence between types
- `Mathlib.Logic.Equiv.Embedding` — Equivalences on embeddings
- `Mathlib.Logic.Equiv.Fin.Basic` — Equivalences for `Fin n`
- `Mathlib.Logic.Equiv.Fin.Rotate` — Cyclic permutations on `Fin n`
- `Mathlib.Logic.Equiv.Finset` — `Encodable` and `Denumerable` instances for `Finset`
- `Mathlib.Logic.Equiv.Fintype` — Equivalence between fintypes
- `Mathlib.Logic.Equiv.Functor` — Functor and bifunctors can be applied to `Equiv`s.
- `Mathlib.Logic.Equiv.List` — Equivalences involving `List`-like types
- `Mathlib.Logic.Equiv.Multiset` — `Encodable` and `Denumerable` instances for `Multiset`
- `Mathlib.Logic.Equiv.Nat` — Equivalences involving `ℕ`
- `Mathlib.Logic.Equiv.Option` — Equivalences for `Option α`
- `Mathlib.Logic.Equiv.Pairwise` — Interaction of equivalences with `Pairwise`
- `Mathlib.Logic.Equiv.PartialEquiv` — Partial equivalences
- `Mathlib.Logic.Equiv.Prod` — Equivalence between product types
- `Mathlib.Logic.Equiv.Set` — Equivalences and sets
- `Mathlib.Logic.Equiv.Sigma` — Equivalences and sigma types
- `Mathlib.Logic.Equiv.Sum` — Equivalence between sum types

## 4. Encodable and countable types

*Source:* Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §6 · 3 modules

- `Mathlib.Logic.Encodable.Basic` — Encodable types
- `Mathlib.Logic.Encodable.Lattice` — Lattice operations on encodable types
- `Mathlib.Logic.Encodable.Pi` — Encodability of Pi types

## 5. Size of types (universe levels)

*Source:* best practice (definitions before use; one subject per chapter) · 4 modules

- `Mathlib.Logic.Small.Basic` — Instances and theorems for `Small`.
- `Mathlib.Logic.Small.Defs` — Small types
- `Mathlib.Logic.Small.List` — Instances for `Small (List α)` and `Small (Vector α)`.
- `Mathlib.Logic.Small.Set` — Results about `Small` on coerced sets

## 6. Gödel's incompleteness, and the Hydra

*Source:* The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Incompleteness" · 2 modules

- `Mathlib.Logic.Godel.GodelBetaFunction` — Gödel's Beta Function Lemma
- `Mathlib.Logic.Hydra` — Termination of a hydra game

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


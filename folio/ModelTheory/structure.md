# ModelTheory — volume structure

> Mathlib library `Mathlib.ModelTheory` at revision `22d79a1`. 34 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **MARKER**: D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Model theory

## 1. Languages, structures and syntax

*Source:* D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents, chap. 1 · 6 modules

- `Mathlib.ModelTheory.Basic` — Basics on First-Order Structures
- `Mathlib.ModelTheory.Bundled` — Bundled First-Order Structures
- `Mathlib.ModelTheory.Complexity` — Quantifier Complexity
- `Mathlib.ModelTheory.Encoding` — Encodings and Cardinality of First-Order Syntax
- `Mathlib.ModelTheory.LanguageMap` — Language Maps
- `Mathlib.ModelTheory.Syntax` — Basics on First-Order Syntax

## 2. Semantics and satisfiability

*Source:* D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents, chap. 1–2 · 7 modules

- `Mathlib.ModelTheory.Definability` — Definable Sets
- `Mathlib.ModelTheory.Equivalence` — Equivalence of Formulas
- `Mathlib.ModelTheory.Satisfiability` — First-Order Satisfiability
- `Mathlib.ModelTheory.Semantics` — Basics on First-Order Semantics
- `Mathlib.ModelTheory.Skolem` — Skolem Functions and Downward Löwenheim–Skolem
- `Mathlib.ModelTheory.Topology.Types` — Topology on the space of complete types
- `Mathlib.ModelTheory.Types` — Type Spaces

## 3. Substructures and elementary maps

*Source:* D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents, chap. 2 · 9 modules

- `Mathlib.ModelTheory.DirectLimit` — Direct Limits of First-Order Structures
- `Mathlib.ModelTheory.ElementaryMaps` — Elementary Maps Between First-Order Structures
- `Mathlib.ModelTheory.ElementarySubstructures` — Elementary Substructures
- `Mathlib.ModelTheory.FinitelyGenerated` — Finitely Generated First-Order Structures
- `Mathlib.ModelTheory.Fraisse` — Fraïssé Classes and Fraïssé Limits
- `Mathlib.ModelTheory.PartialEquiv` — Partial Isomorphisms
- `Mathlib.ModelTheory.Quotients` — Quotients of First-Order Structures
- `Mathlib.ModelTheory.Substructures` — First-Order Substructures
- `Mathlib.ModelTheory.Ultraproducts` — Ultraproducts and Łoś's Theorem

## 4. Theories of particular structures

*Source:* D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents, chap. 3 · 12 modules

- `Mathlib.ModelTheory.Algebra.Field.Basic` — The First-Order Theory of Fields
- `Mathlib.ModelTheory.Algebra.Field.CharP` — First-order theory of fields
- `Mathlib.ModelTheory.Algebra.Field.IsAlgClosed` — The First-Order Theory of Algebraically Closed Fields
- `Mathlib.ModelTheory.Algebra.Ring.Basic` — First-Order Language of Rings
- `Mathlib.ModelTheory.Algebra.Ring.Definability` — Definable Subsets in the language of rings
- `Mathlib.ModelTheory.Algebra.Ring.FreeCommRing` — Making a term in the language of rings from an element of the FreeCommRing
- `Mathlib.ModelTheory.Arithmetic.Presburger.Basic` — Presburger arithmetic
- `Mathlib.ModelTheory.Arithmetic.Presburger.Definability` — Presburger definability and semilinear sets
- `Mathlib.ModelTheory.Arithmetic.Presburger.Semilinear.Basic` — Semilinear sets are closed under intersection, set difference and complement
- `Mathlib.ModelTheory.Arithmetic.Presburger.Semilinear.Defs` — Linear and semilinear sets
- `Mathlib.ModelTheory.Graph` — First-Order Structures in Graph Theory
- `Mathlib.ModelTheory.Order` — Ordered First-Ordered Structures

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


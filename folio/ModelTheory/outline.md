# Model Theory — narrative outline

> Linearised from the import graph of `Mathlib/ModelTheory` at revision `c3e54ab` by `lean-library-ingest`. 34 modules, 1571 declarations (457 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Basics on First-Order Structures

### 1.1 Basics on First-Order Structures

*Source:* `Mathlib.ModelTheory.Basic` (840 lines; 56 definitions/instances, 85 results; Aaron Anderson, Jesse Michael Han, Floris van Doorn)

- 1.1.1 Languages and Structures
- 1.1.2 Maps

## 2. Language Maps

### 2.1 Language Maps

*Source:* `Mathlib.ModelTheory.LanguageMap` (537 lines; 53 definitions/instances, 27 results; Aaron Anderson, Jesse Michael Han, Floris van Doorn)

## 3. Basics on First-Order Syntax

### 3.1 Basics on First-Order Syntax

*Source:* `Mathlib.ModelTheory.Syntax` (916 lines; 88 definitions/instances, 35 results; Aaron Anderson, Jesse Michael Han, Floris van Doorn)

## 4. Basics on First-Order Semantics

### 4.1 Basics on First-Order Semantics

*Source:* `Mathlib.ModelTheory.Semantics` (1159 lines; 11 definitions/instances, 133 results; Aaron Anderson, Jesse Michael Han, Floris van Doorn)

## 5. Definable Sets

### 5.1 Definable Sets

*Source:* `Mathlib.ModelTheory.Definability` (708 lines; 19 definitions/instances, 72 results; Aaron Anderson)

## 6. Quotients of First-Order Structures

### 6.1 Quotients of First-Order Structures

*Source:* `Mathlib.ModelTheory.Quotients` (79 lines; 2 definitions/instances, 3 results; Aaron Anderson)

## 7. Ultraproducts and Łoś's Theorem

### 7.1 Ultraproducts and Łoś's Theorem

*Source:* `Mathlib.ModelTheory.Ultraproducts` (169 lines; 3 definitions/instances, 5 results; Aaron Anderson)

## 8. Encodings and Cardinality of First-Order Syntax

### 8.1 Encodings and Cardinality of First-Order Syntax

*Source:* `Mathlib.ModelTheory.Encoding` (333 lines; 15 definitions/instances, 9 results; Aaron Anderson)

## 9. First-Order Substructures

### 9.1 First-Order Substructures

*Source:* `Mathlib.ModelTheory.Substructures` (989 lines; 34 definitions/instances, 134 results; Aaron Anderson, Gabin Kolly)

- 9.1.1 `comap` and `map`

## 10. Elementary Maps Between First-Order Structures

### 10.1 Elementary Maps Between First-Order Structures

*Source:* `Mathlib.ModelTheory.ElementaryMaps` (318 lines; 14 definitions/instances, 21 results; Aaron Anderson)

## 11. Finitely Generated First-Order Structures

### 11.1 Finitely Generated First-Order Structures

*Source:* `Mathlib.ModelTheory.FinitelyGenerated` (334 lines; 9 definitions/instances, 43 results; Aaron Anderson)

## 12. Elementary Substructures

### 12.1 Elementary Substructures

*Source:* `Mathlib.ModelTheory.ElementarySubstructures` (239 lines; 14 definitions/instances, 13 results; Aaron Anderson)

## 13. Skolem Functions and Downward Löwenheim–Skolem

### 13.1 Skolem Functions and Downward Löwenheim–Skolem

*Source:* `Mathlib.ModelTheory.Skolem` (162 lines; 4 definitions/instances, 6 results; Aaron Anderson)

## 14. Bundled First-Order Structures

### 14.1 Bundled First-Order Structures

*Source:* `Mathlib.ModelTheory.Bundled` (208 lines; 23 definitions/instances, 2 results; Aaron Anderson)

## 15. Direct Limits of First-Order Structures

### 15.1 Direct Limits of First-Order Structures

*Source:* `Mathlib.ModelTheory.DirectLimit` (500 lines; 18 definitions/instances, 29 results; Aaron Anderson, Gabin Kolly)

## 16. Partial Isomorphisms

### 16.1 Partial Isomorphisms

*Source:* `Mathlib.ModelTheory.PartialEquiv` (541 lines; 21 definitions/instances, 40 results; Aaron Anderson, Gabin Kolly, David Wärn)

## 17. First-Order Satisfiability

### 17.1 First-Order Satisfiability

*Source:* `Mathlib.ModelTheory.Satisfiability` (538 lines; 6 definitions/instances, 44 results; Aaron Anderson)

## 18. Equivalence of Formulas

### 18.1 Equivalence of Formulas

*Source:* `Mathlib.ModelTheory.Equivalence` (267 lines; 8 definitions/instances, 39 results; Aaron Anderson)

## 19. Type Spaces

### 19.1 Type Spaces

*Source:* `Mathlib.ModelTheory.Types` (260 lines; 7 definitions/instances, 21 results; Aaron Anderson)

## 20. Quantifier Complexity

### 20.1 Quantifier Complexity

*Source:* `Mathlib.ModelTheory.Complexity` (473 lines; 10 definitions/instances, 55 results; Aaron Anderson)

## 21. Fraïssé Classes and Fraïssé Limits

### 21.1 Fraïssé Classes and Fraïssé Limits

*Source:* `Mathlib.ModelTheory.Fraisse` (437 lines; 8 definitions/instances, 24 results; Aaron Anderson, Gabin Kolly)

- 21.1.1 The Age of a Structure and Fraïssé Classes

## 22. First-Order Structures in Graph Theory

### 22.1 First-Order Structures in Graph Theory

*Source:* `Mathlib.ModelTheory.Graph` (117 lines; 8 definitions/instances, 4 results; Aaron Anderson)

- 22.1.1 Simple Graphs

## 23. Topology on the space of complete types

### 23.1 Topology on the space of complete types

*Source:* `Mathlib.ModelTheory.Topology.Types` (103 lines; 4 definitions/instances, 4 results; Jonas van der Schaaf, Anish Rajeev)

## 24. Ordered First-Ordered Structures

### 24.1 Ordered First-Ordered Structures

*Source:* `Mathlib.ModelTheory.Order` (579 lines; 44 definitions/instances, 26 results; Aaron Anderson)

## 25. Arithmetic

### 25.1 Presburger arithmetic

*Source:* `Mathlib.ModelTheory.Arithmetic.Presburger.Basic` (130 lines; 9 definitions/instances, 13 results; Dexin Zhang)

### 25.2 Linear and semilinear sets

*Source:* `Mathlib.ModelTheory.Arithmetic.Presburger.Semilinear.Defs` (457 lines; 4 definitions/instances, 46 results; Dexin Zhang) · *cites* [ginsburg1964], [eilenberg1969]

- 25.2.1 Naming convention

### 25.3 Semilinear sets are closed under intersection, set difference and complement

*Source:* `Mathlib.ModelTheory.Arithmetic.Presburger.Semilinear.Basic` (807 lines; 12 definitions/instances, 57 results; Dexin Zhang) · *cites* [ginsburg1964], [eilenberg1969]

- 25.3.1 Semilinearity from slice property
- 25.3.2 Semilinearity of linear equations and preimages
- 25.3.3 Semilinear sets are included in finitely generated submonoids
- 25.3.4 Semilinearity of intersection
- 25.3.5 Semilinearity of complement and set difference

### 25.4 Presburger definability and semilinear sets

*Source:* `Mathlib.ModelTheory.Arithmetic.Presburger.Definability` (181 lines; 0 definitions/instances, 8 results; Dexin Zhang) · *cites* [ginsburg1964], [ginsburg1966], [eilenberg1969]

## 26. Algebra

### 26.1 First-Order Language of Rings

*Source:* `Mathlib.ModelTheory.Algebra.Ring.Basic` (324 lines; 22 definitions/instances, 11 results; Chris Hughes)

### 26.2 The First-Order Theory of Fields

*Source:* `Mathlib.ModelTheory.Algebra.Field.Basic` (164 lines; 7 definitions/instances, 2 results; Chris Hughes)

### 26.3 Making a term in the language of rings from an element of the FreeCommRing

*Source:* `Mathlib.ModelTheory.Algebra.Ring.FreeCommRing` (75 lines; 1 definitions/instances, 2 results; Chris Hughes)

### 26.4 First-order theory of fields

*Source:* `Mathlib.ModelTheory.Algebra.Field.CharP` (97 lines; 4 definitions/instances, 3 results; Chris Hughes)

### 26.5 Definable Subsets in the language of rings

*Source:* `Mathlib.ModelTheory.Algebra.Ring.Definability` (50 lines; 0 definitions/instances, 1 results; Chris Hughes)

### 26.6 The First-Order Theory of Algebraically Closed Fields

*Source:* `Mathlib.ModelTheory.Algebra.Field.IsAlgClosed` (247 lines; 6 definitions/instances, 10 results; Chris Hughes)


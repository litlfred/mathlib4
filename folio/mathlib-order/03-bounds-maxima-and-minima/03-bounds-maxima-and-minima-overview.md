Upper and lower bounds, suprema and infima, and greatest and least elements are defined for arbitrary subsets.

This chapter is part of *Ordered sets*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §1, nos. 7–9.

Its principal modules describe themselves as follows.

- **⊤ and ⊥, bounded lattices and variants** (`Mathlib.Order.BoundedOrder.Basic`): This file defines top and bottom elements (greatest and least elements) of a type, the bounded variants of different kinds of lattices, sets up the typeclass hierarchy between them and provides instances for `Prop` and `fun`.
- **Upper / lower bounds** (`Mathlib.Order.Bounds.Basic`): In this file we prove various lemmas about upper/lower bounds of a set: monotonicity, behaviour under `∪`, `∩`, `insert`, and provide formulas for `∅`, `univ`, and intervals.
- **Definition of direct systems, inverse systems, and cardinalities in specific inverse systems** (`Mathlib.Order.DirectedInverseSystem`): The first part of this file concerns directed systems: `DirectLimit` is defined as the quotient of the disjoint union (`Sigma` type) by an equivalence relation (`Setoid`): compare `CategoryTheory.Limits.Types.Quot`, which is a quotient by a plain relation.
- **Minimality and Maximality** (`Mathlib.Order.Minimal`): This file proves basic facts about minimality and maximality of an element with respect to a predicate `P` on an ordered type `α`.

The chapter gathers 16 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

A preorder is a reflexive and transitive relation; a partial order is also antisymmetric. Most other structures in the volume are partial orders with extra properties.

This chapter is part of *Ordered sets*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §1.

Its principal modules describe themselves as follows.

- **Basic definitions about `≤` and `<`** (`Mathlib.Order.Basic`): This file proves basic results about orders, provides extensive dot notation, defines useful order classes and allows to transfer order instances.
- **Unbundled relation classes** (`Mathlib.Order.RelClasses`): In this file we prove some properties of `Is*` classes defined in `Mathlib/Order/Defs/Unbundled.lean`.
- **Orders on a sum type** (`Mathlib.Order.Sum.Order`): This file defines the disjoint sum and the linear (aka lexicographic) sum of two orders and provides relation instances for `Sum.LiftRel` and `Sum.Lex`.
- **`WithBot`, `WithTop`** (`Mathlib.Order.WithBot`): Adding a `bot` or a `top` to an order.

The chapter gathers 40 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

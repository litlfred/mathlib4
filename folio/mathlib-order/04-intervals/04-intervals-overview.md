Intervals are the subsets $[a,b]$, $(a,b)$ and their half-open and unbounded variants. They are the basic sets of an ordered space.

This chapter is part of *Ordered sets*. Its order of subjects follows B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 1.

Its principal modules describe themselves as follows.

- **Intervals as finsets** (`Mathlib.Order.Interval.Finset.Basic`): This file provides basic results about all the `Finset.Ixx`, which are defined in `Order.Interval.Finset.Defs`.
- **Locally finite orders** (`Mathlib.Order.Interval.Finset.Defs`): This file defines locally finite orders.
- **Finite intervals in `Fin n`** (`Mathlib.Order.Interval.Finset.Fin`): This file proves that `Fin n` is a `LocallyFiniteOrder` and calculates the cardinality of its intervals as Finsets and Fintypes.
- **(Pre)images of set intervals under `Fin` operations** (`Mathlib.Order.Interval.Set.Fin`): In this file we prove basic lemmas about preimages and images of the intervals under the following operations: - `Fin.val`, - `Fin.castLE` (preimages only), - `Fin.castAdd`, - `Fin.cast`, - `Fin.castSucc`, - `Fin.natAdd`, - `Fin.addNat`, - `Fin.succ`, - `Fin.rev`.

The chapter gathers 50 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

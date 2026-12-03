Filters are upward-closed families closed under finite meets. They are the order-theoretic tool behind limits in topology.

This chapter is part of *Lattices*. Its order of subjects follows B. A. Davey, H. A. Priestley, *Introduction to Lattices and Order* (CUP 2002), table of contents, chap. 10.

Its principal modules describe themselves as follows.

- **Theory of filters on sets** (`Mathlib.Order.Filter.Basic`): A *filter* on a type `α` is a collection of sets of `α` which contains the whole `α`, is upwards-closed, and is stable under intersection.
- **Theorems about map and comap on filters.** (`Mathlib.Order.Filter.Map`).
- **Pointwise operations on filters** (`Mathlib.Order.Filter.Pointwise`): This file defines pointwise operations on filters.
- **liminfs and limsups of functions and filters** (`Mathlib.Order.LiminfLimsup`): Defines the liminf/limsup of a function taking values in a conditionally complete lattice, with respect to an arbitrary filter.

The chapter gathers 68 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

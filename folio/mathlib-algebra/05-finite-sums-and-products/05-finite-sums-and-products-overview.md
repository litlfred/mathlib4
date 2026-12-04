Finite sums and products over finite sets, $\sum_{i \in s} f(i)$ and $\prod_{i \in s} f(i)$, are used throughout mathematics. Mathlib defines them once, for any commutative monoid, so that the same lemmas serve for numbers, matrices and polynomials. Two classical formulas show the style.

**Key results.** [Gauss's summation formula](#thm:gauss-sum); [Geometric sums](#thm:geom-sum).

A finite family of elements of a commutative monoid has a well-defined product, independent of order and grouping. This chapter defines the notation $\sum_{i\in s} f(i)$ and $\prod_{i\in s} f(i)$ over finite sets and proves its rules of manipulation.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §1, no. 2.

Its principal modules describe themselves as follows.

- **Big operators and `Fin`** (`Mathlib.Algebra.BigOperators.Fin`): Some results about products and sums over the type `Fin`.
- **Finite products and sums over types and sets** (`Mathlib.Algebra.BigOperators.Finprod`): We define products and sums over types and subsets of types, with no finiteness hypotheses.
- **Big operators** (`Mathlib.Algebra.BigOperators.Group.Finset.Basic`): In this file we prove theorems about products and sums indexed by a `Finset`.
- **Big operators** (`Mathlib.Algebra.BigOperators.Group.Finset.Defs`): In this file we define products and sums indexed by finite sets (specifically, `Finset`).

The chapter gathers 41 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

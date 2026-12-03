This chapter is part of *Sets and functions*. Its order of subjects follows Bourbaki, *Théorie des ensembles* (Hermann 1970; Springer 2006), chap. III, §5.

Its principal modules describe themselves as follows.

- **Successors and predecessor operations of `Fin n`** (`Mathlib.Data.Fin.SuccPred`): This file contains a number of definitions and lemmas related to `Fin.succ`, `Fin.pred`, and related operations on `Fin n`.
- **Operation on tuples** (`Mathlib.Data.Fin.Tuple.Basic`): We interpret maps `∀ i : Fin n, α i` as `n`-tuples of elements of possibly varying type `α i`, `(α 0, …, α (n-1))`.
- **Cardinality of a finite set** (`Mathlib.Data.Finset.Card`): This defines the cardinality of a `Finset` and provides induction principles for finsets.
- **The symmetric square** (`Mathlib.Data.Sym.Sym2`): This file defines the symmetric square, which is `α × α` modulo swapping.

The chapter gathers 146 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

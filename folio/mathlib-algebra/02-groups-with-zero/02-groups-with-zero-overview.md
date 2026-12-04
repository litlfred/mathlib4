A field is a group under multiplication once zero is removed. Mathlib packages this as a *group with zero*: a monoid with an absorbing element $0$ in which every other element is invertible. Keeping $0$ inside the structure, with the convention $0^{-1} = 0$, lets one write $a/b$ for all $b$ and state hypotheses like $b \neq 0$ only where they are needed.

**Key results.** [Inverses of nonzero elements](#lem:mul-inv-cancel0).

A group with zero is a monoid that becomes a group once an absorbing zero is set aside. The nonzero elements of a field under multiplication are the model case. Stating division and cancellation here once lets rings and fields reuse them.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §9 (rings and fields).

Its principal modules describe themselves as follows.

- **Associated elements.** (`Mathlib.Algebra.GroupWithZero.Associated`): In this file we define an equivalence relation `Associated` saying that two elements of a monoid differ by a multiplication by a unit.
- **Groups with an adjoined zero element** (`Mathlib.Algebra.GroupWithZero.Basic`): This file describes structures that are not usually studied on their own right in mathematics, namely a special sort of monoid: apart from a distinguished “zero element” they form a group, or in other words, they are groups with an adjoined zero element.
- **Lemmas about units in a `MonoidWithZero` or a `GroupWithZero`.** (`Mathlib.Algebra.GroupWithZero.Units.Basic`): We also define `Ring.inverse`, a globally defined function on any ring (in fact any `MonoidWithZero`), which inverts units and sends non-units to zero.
- **Adjoining a zero to a group** (`Mathlib.Algebra.GroupWithZero.WithZero`): This file proves that one can adjoin a new zero element to a group and get a group with zero.

The chapter gathers 59 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IV.

Its principal modules describe themselves as follows.

- **The extended real numbers** (`Mathlib.Data.EReal.Basic`): This file defines `EReal`, `ℝ` with a top element `⊤` and a bottom element `⊥`, implemented as `WithBot (WithTop ℝ)`.
- **Absolute value, sign, inversion and division on extended real numbers** (`Mathlib.Data.EReal.Inv`): This file defines an absolute value and sign function on `EReal` and uses them to provide a `CommMonoidWithZero` instance, based on the absolute value and sign characterising all `EReal`s.
- **Addition, negation, subtraction and multiplication on extended real numbers** (`Mathlib.Data.EReal.Operations`): Addition and multiplication in `EReal` are problematic in the presence of `±∞`, but negation has a natural definition and satisfies the usual properties.
- **Implementation of floating-point numbers (experimental).** (`Mathlib.Data.FP.Basic`).

The chapter gathers 28 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

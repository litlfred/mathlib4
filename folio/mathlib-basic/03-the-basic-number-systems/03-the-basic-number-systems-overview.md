This chapter is part of *Basic notions*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IV, VIII.

Its principal modules describe themselves as follows.

- **The complex numbers** (`Mathlib.Basic.Complex.Basic`): The complex numbers are modelled as ℝ^2 in the obvious way and it is shown that they form a field of characteristic zero.
- **Extended non-negative reals** (`Mathlib.Basic.ENNReal.Basic`): We define `ENNReal = ℝ≥0∞ := WithTop ℝ≥0` to be the type of extended nonnegative real numbers, i.e., the interval `[0, +∞]`.
- **Results about division in extended non-negative reals** (`Mathlib.Basic.ENNReal.Inv`): This file establishes basic properties related to the inversion and division operations on `ℝ≥0∞`.
- **Nonnegative real numbers** (`Mathlib.Basic.NNReal.Defs`): In this file we define `NNReal` (notation: `ℝ≥0`) to be the type of non-negative real numbers, a.k.a.

The chapter gathers 20 modules of `Mathlib.Basic`, listed with links to their Lean documentation at the end of the chapter.

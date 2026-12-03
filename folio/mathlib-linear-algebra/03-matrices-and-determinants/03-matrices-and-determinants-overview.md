Matrices represent linear maps between free modules once bases are chosen. The determinant of a square matrix is multiplicative and detects invertibility over a commutative ring.

This chapter is part of *Linear algebra (Bourbaki, Algèbre II)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §10; chap. III, §8.

Its principal modules describe themselves as follows.

- **Determinant of a matrix** (`Mathlib.LinearAlgebra.Matrix.Determinant.Basic`): This file defines the determinant of a matrix, `Matrix.det`, and its essential properties.
- **Sesquilinear form** (`Mathlib.LinearAlgebra.Matrix.SesquilinearForm`): This file defines the conversion between sesquilinear maps and matrices.
- **The Special Linear group $SL(n, R)$** (`Mathlib.LinearAlgebra.Matrix.SpecialLinearGroup`): This file defines the elements of the Special Linear group `SpecialLinearGroup n R`, consisting of all square `R`-matrices with determinant `1` on the fintype `n` by `n`.
- **Linear maps and matrices** (`Mathlib.LinearAlgebra.Matrix.ToLin`): This file defines the maps to send matrices to a linear map, and to send linear maps between modules with a finite bases to matrices.

The chapter gathers 102 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

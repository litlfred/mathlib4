This chapter is part of *Numbers*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §10.

Its principal modules describe themselves as follows.

- **Matrices** (`Mathlib.Data.Matrix.Basic`): This file contains basic results on matrices including bundled versions of matrix operators.
- **Block Matrices** (`Mathlib.Data.Matrix.Block`): * `Matrix.fromBlocks`: build a block matrix out of 4 blocks * `Matrix.toBlocks₁₁`, `Matrix.toBlocks₁₂`, `Matrix.toBlocks₂₁`, `Matrix.toBlocks₂₂`:   extract each of the four blocks from `Matrix.fromBlocks`.
- **Diagonal matrices** (`Mathlib.Data.Matrix.Diagonal`): This file defines diagonal matrices and the `AddCommMonoidWithOne` structure on matrices.
- **Matrix multiplication** (`Mathlib.Data.Matrix.Mul`): This file defines vector and matrix multiplication * `dotProduct`: the dot product between two vectors * `Matrix.mul`: multiplication of two matrices * `Matrix.mulVec`: multiplication of a matrix with a vector * `Matrix.vecMul`: multiplication of a vector with a matrix * `Matrix.vecMulVec`: multipli

The chapter gathers 16 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

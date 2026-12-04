For a square [matrix](../mathlib-data/index.html#term-matrix) $A$ over a [commutative ring](../mathlib-algebra/index.html#term-commutative-ring), $A \cdot \operatorname{adj} A = \det A \cdot I$, where the adjugate $\operatorname{adj} A$ is the transpose of the matrix of cofactors. Consequently $A$ is invertible if and only if $\det A$ is a unit (`Matrix.isUnit_iff_isUnit_det`), and the solution of $Ax = b$ is given by Cramer's rule (`Matrix.cramer_eq_adjugate_mulVec`).

*Lean:* `Matrix.mul_adjugate`.

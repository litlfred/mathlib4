Let $Q$ be a :refterm[quadratic form]{#quadratic-form} on a finite-dimensional vector space over an ordered [field](../mathlib-algebra/index.html#term-field), and let $Q$ be equivalent to $\sum_i w_i x_i^2$. Then the number of positive weights $w_i$ equals $\operatorname{sigPos} Q$, the largest dimension of a subspace on which $Q$ is positive definite, and likewise for negative weights (`QuadraticForm.sigNeg_of_equiv_weightedSumSquares`). So the signature does not depend on the diagonalisation.

*Lean:* `QuadraticForm.sigPos_of_equiv_weightedSumSquares`.

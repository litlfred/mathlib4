Let $X_1, X_2, \dots$ be :refterm[independent]{#independent}, identically distributed and square integrable, with mean $m$ and variance $\sigma^2$. Then $\frac{1}{\sqrt{n}} \bigl(\sum_{k<n} X_k - n m\bigr)$ converges in distribution to the Gaussian law with mean $0$ and variance $\sigma^2$.

*Lean:* `ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub`.

Let $f$ be a [polynomial](../mathlib-algebra/index.html#term-polynomial) over an integral domain whose total degree is $\sum_i t_i$, and suppose the coefficient of $\prod_i x_i^{t_i}$ in $f$ is nonzero. If $S_i$ are [finite sets](../mathlib-data/index.html#term-finset) with $|S_i| > t_i$, then $f(s) \ne 0$ for some $s \in \prod_i S_i$.

*Lean:* `MvPolynomial.combinatorial_nullstellensatz_exists_eval_ne_zero`.

In mathlib the divergence takes values in the extended nonnegative reals, so it is nonnegative by definition. Gibbs' inequality therefore appears as a statement about the real number inside the definition. The correction term $\nu(X) - \mu(X)$ vanishes for probability measures, where the definition reduces to the familiar $\int \log\frac{d\mu}{d\nu}\, d\mu$.

For probability vectors $p, q$ on a finite set with $q_i > 0$, [Gibbs' inequality](#thm:gibbs) is the classical inequality of Gibbs (1902),
$$-\sum_i p_i \log p_i \le -\sum_i p_i \log q_i,$$
with equality exactly when $p = q$: the entropy of $p$ is at most its cross-entropy with any other distribution.

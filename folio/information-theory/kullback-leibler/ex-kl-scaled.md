Let $\nu$ be a finite measure and $\mu = c\,\nu$ for a constant $c > 0$. Then $d\mu/d\nu = c$, and
$$\mathrm{KL}(\mu\,\|\,\nu) = c\,\nu(X)\log c + \nu(X) - c\,\nu(X) = \nu(X)\,\phi(c),$$
in agreement with [the $f$-divergence form](#prop:kl-as-f-div). Without the correction term $\nu(X) - \mu(X)$ the value would be $c\,\nu(X)\log c$, which is negative for $c < 1$. So the familiar formula $\int \log\frac{d\mu}{d\nu}\,d\mu$ is not nonnegative on finite measures, and the correction term is what restores Gibbs' inequality there.

For finite measures $\mu, \nu$ with $\mu \ll \nu$ and integrable log-likelihood ratio,
$$\int \operatorname{llr}(\mu,\nu)\, d\mu + \nu(X) - \mu(X) \ge 0.$$
Moreover $\mathrm{KL}(\mu\,\|\,\nu) = 0$ if and only if $\mu = \nu$.

*Lean:* `integral_llr_add_sub_measure_univ_nonneg`, `klDiv_eq_zero_iff`.

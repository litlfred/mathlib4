If $q$ is monic, every :refterm[polynomial]{#polynomial} $p$ can be written $p = q\,(p \,/_{m}\, q) + (p \,\%_{m}\, q)$, where the remainder has degree less than $\deg q$.

*Lean:* `Polynomial.modByMonic_add_div` (the identity) and `Polynomial.degree_modByMonic_lt` (the degree bound).

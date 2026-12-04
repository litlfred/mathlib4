Let $v_p(n)$ be the exponent of the prime $p$ in $n$, so that $v = n.\operatorname{factorization}$ is a :refterm[finitely supported function]{#finsupp} from primes to exponents. Then for $n \neq 0$, $n = \prod_{p} p^{v_p(n)}$, the product taken over the support of $v$.

*Lean:* `Nat.factorization_prod_pow_eq_self`.

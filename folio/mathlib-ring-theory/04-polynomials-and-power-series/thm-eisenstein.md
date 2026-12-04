Let $f = a_n X^n + \dots + a_0$ be a primitive [polynomial](../mathlib-algebra/index.html#term-polynomial) over a domain $R$ and $P$ a :refterm[prime ideal]{#prime-ideal} with $a_n \notin P$, $a_i \in P$ for $i < n$, and $a_0 \notin P^2$. Then $f$ is irreducible.

*Lean:* `Polynomial.irreducible_of_eisenstein_criterion`.

Let $f$ be a contraction of a complete :refterm[metric space]{#metric-space}, $d(f(x), f(y)) \le K\,d(x,y)$ with $K < 1$. Then $f$ has a fixed point $x^*$, and for every starting point $x$ the iterates $f^n(x)$ converge to it, with $d(f^n(x), x^*) \le K^n d(x, f(x))/(1 - K)$.

*Lean:* `ContractingWith.exists_fixedPoint` (in the extended-metric form Mathlib uses).

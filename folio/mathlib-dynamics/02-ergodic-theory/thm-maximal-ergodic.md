Let $f$ preserve a finite [measure](../mathlib-measure-theory/index.html#term-measure) $\mu$, let $g$ be integrable and $a \ge 0$. On the set $E_a$ where $\sup_n \frac1n \sum_{k<n} g(f^k x) > a$, one has $a \, \mu(E_a) \le \int_{E_a} g \, d\mu$.

*Lean:* `mul_measureReal_lt_birkhoffAverageSup_le_integral`.

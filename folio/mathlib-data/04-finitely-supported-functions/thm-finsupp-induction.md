Let $M$ be an additive [monoid](../mathlib-algebra/index.html#term-monoid) and $P$ a property of functions $\alpha \to_0 M$. If $P(0)$ holds, and $P(f)$ implies $P(\operatorname{single}(a, b) + f)$ whenever $a \notin \operatorname{supp} f$ and $b \neq 0$, then $P$ holds for every :refterm[finitely supported function]{#finsupp}.

*Lean:* `Finsupp.induction`.

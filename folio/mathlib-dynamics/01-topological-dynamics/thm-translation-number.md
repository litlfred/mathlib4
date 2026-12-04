Let $f : \mathbb{R} \to \mathbb{R}$ be [monotone](../mathlib-order/index.html#term-monotone) with $f(x + 1) = f(x) + 1$. For every $x$, $(f^n(x) - x)/n$ converges to a number $\tau(f)$, the translation number, which does not depend on $x$.

*Lean:* `CircleDeg1Lift.tendsto_translationNumber`.

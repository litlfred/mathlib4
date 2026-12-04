If $v$ satisfies the Picard–Lindelöf conditions on a time interval and a closed ball ([continuous](../mathlib-topology/index.html#term-continuous) in $t$, Lipschitz in $y$, with a bound compatible with the interval length), then the initial value problem $y' = v(t, y)$, $y(t_0) = y_0$ has a solution on the interval.

*Lean:* `IsPicardLindelof.exists_eq_forall_mem_Icc_hasDerivWithinAt`.

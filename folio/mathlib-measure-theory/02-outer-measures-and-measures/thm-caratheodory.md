For an outer :refterm[measure]{#measure} $\mu^*$, a set $s$ is Carathéodory measurable, that is $\mu^*(t) = \mu^*(t \cap s) + \mu^*(t \setminus s)$ for every $t$, as soon as $\mu^*(t \cap s) + \mu^*(t \setminus s) \le \mu^*(t)$ for every $t$. The Carathéodory measurable sets form a $\sigma$-algebra on which $\mu^*$ is countably additive.

*Lean:* `MeasureTheory.OuterMeasure.isCaratheodory_iff_le'`.

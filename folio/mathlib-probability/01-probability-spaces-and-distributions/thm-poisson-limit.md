If $n p_n \to r$, then for each $k$ the binomial probabilities $\binom{n}{k} p_n^k (1 - p_n)^{n-k}$ tend to the Poisson probability $e^{-r} r^k / k!$.

*Lean:* `ProbabilityTheory.tendsto_choose_mul_pow_of_tendsto_mul_atTop`.

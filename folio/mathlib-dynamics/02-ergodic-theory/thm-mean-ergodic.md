Let $T$ be a [continuous](../mathlib-topology/index.html#term-continuous) linear operator of norm at most $1$ on a Hilbert space. For every $x$ the averages $\frac1n \sum_{k<n} T^k x$ converge to the orthogonal projection of $x$ onto the space of fixed vectors of $T$.

*Lean:* `ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection` (in `Mathlib.Analysis.InnerProductSpace.MeanErgodic`).

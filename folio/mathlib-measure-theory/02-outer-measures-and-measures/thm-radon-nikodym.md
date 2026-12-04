Let $\mu$ and $\nu$ be $\sigma$-finite :refterm[measures]{#measure} with $\mu$ absolutely [continuous](../mathlib-topology/index.html#term-continuous) with respect to $\nu$ (every $\nu$-null set is $\mu$-null). Then $\mu$ has a density with respect to $\nu$: $\mu = \frac{d\mu}{d\nu} \cdot \nu$, where the Radon–Nikodym derivative $\frac{d\mu}{d\nu}$ is a measurable function with values in $[0, \infty]$.

*Lean:* `MeasureTheory.Measure.withDensity_rnDeriv_eq`.

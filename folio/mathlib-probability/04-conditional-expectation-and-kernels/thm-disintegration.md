Let $\rho$ be a finite [measure](../mathlib-measure-theory/index.html#term-measure) on $\alpha \times \Omega$ with $\Omega$ standard Borel. Then $\rho$ is the composition of its first marginal with its conditional :refterm[kernel]{#kernel}: $\rho = \rho_{1} \otimes \rho_{\mathrm{cond}}$, where $\rho_{\mathrm{cond}}$ is a Markov kernel from $\alpha$ to $\Omega$ (`Measure.condKernel`).

*Lean:* `MeasureTheory.Measure.disintegrate`, with the instance `MeasureTheory.Measure.condKernel.instIsCondKernel`.

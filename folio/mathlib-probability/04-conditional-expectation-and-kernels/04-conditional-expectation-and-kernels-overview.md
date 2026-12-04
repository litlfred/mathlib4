Conditional probability given an event of positive probability is elementary, but one also needs to condition on the value of a [continuous](../mathlib-topology/index.html#term-continuous) random variable, an event of probability zero. Kolmogorov solved this with conditional expectation, defined by the Radon–Nikodym theorem, and its measure-valued version is the conditional distribution. Mathlib organises this through :refterm[Markov kernels]{#kernel}, measurable families of [measures](../mathlib-measure-theory/index.html#term-measure) $\kappa(x)$: kernels compose like stochastic matrices, describe conditional distributions and Markov chains, and on standard Borel spaces every joint distribution disintegrates into a marginal and a kernel. The same language serves Bayesian statistics, with posteriors, risk and Bayes estimators.

**Key results.** [Disintegration of measures](#thm:disintegration).

Conditional expectation is the orthogonal projection onto the square-integrable functions measurable for a sub-$\sigma$-algebra. Markov kernels describe conditional distributions.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows *Probability: Theory and Examples* \cite[chap. 4.1]{durrett-pte}.

It follows 3 threads in turn: [conditional expectation and conditional distributions](#sec:04-conditional-expectation-and-kernels-conditioning), [markov kernels and their composition](#sec:04-conditional-expectation-and-kernels-kernels) and [disintegration](#sec:04-conditional-expectation-and-kernels-disintegration). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 53 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

Kolmogorov (1933) placed probability inside measure theory: a probability space is a [measure](../mathlib-measure-theory/index.html#term-measure) space of total mass one, an event is a measurable set, and a random variable is a measurable function whose law is the image measure on its values. Mathlib follows this axiomatisation, writes `ℙ` for the ambient measure and `𝔼` for its integral, and builds the standard distributions as measures on the [reals](../mathlib-data/index.html#term-real) or on [finite sets](../mathlib-data/index.html#term-finset): Bernoulli, binomial, Poisson, geometric, uniform, exponential, Gamma, Beta, Cauchy, Pareto and Gaussian, in one dimension and in several. Discrete distributions also get their own type of probability mass functions, which forms a [monad](../mathlib-category-theory/index.html#term-monad).

**Key results.** [The characteristic function of a Gaussian](#thm:gaussian-charfun); [The Poisson limit theorem](#thm:poisson-limit).

A probability space is a measure space of total mass one. Random variables are measurable functions, and their distributions are the image measures.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows *Probability: Theory and Examples* \cite[chap. 1]{durrett-pte}.

It follows 2 threads in turn: [probability spaces, laws and conditional probability](#sec:01-probability-spaces-and-distributions-foundations) and [the standard distributions](#sec:01-probability-spaces-and-distributions-distributions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 40 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

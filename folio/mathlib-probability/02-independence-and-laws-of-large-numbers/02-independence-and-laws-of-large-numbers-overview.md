Independence is what separates probability from general measure theory. Two events are :refterm[independent]{#independent} when the probability of both is the product of their probabilities, and random variables are independent when the events they define are. With independence, averages of many random variables concentrate around their mean: Bernoulli proved this for coin tosses in 1713, Chebyshev gave the weak law in general with his inequality, and Kolmogorov proved the strong law, almost sure convergence of averages, in 1933. Mathlib defines independence once, for families of $\sigma$-algebras with respect to a :refterm[kernel]{#kernel}, and derives independence of sets, functions and processes from it.

**Key results.** [Kolmogorov's zero-one law](#thm:zero-one); [The strong law of large numbers](#thm:strong-law).

Independent events and random variables are defined through product [measures](../mathlib-measure-theory/index.html#term-measure). The strong law of large numbers says sample means converge almost surely.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows *Probability: Theory and Examples* \cite[chap. 2]{durrett-pte}.

It follows 2 threads in turn: [independence](#sec:02-independence-and-laws-of-large-numbers-independence) and [moments and concentration](#sec:02-independence-and-laws-of-large-numbers-moments). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 26 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

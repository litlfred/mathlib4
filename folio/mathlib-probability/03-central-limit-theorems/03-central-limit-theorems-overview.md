The law of large numbers says that averages concentrate at the mean; the central [limit](../mathlib-category-theory/index.html#term-limit) theorem describes the fluctuations around it, which are of order $1/\sqrt{n}$ and Gaussian in the limit whatever the distribution of the summands. De Moivre (1733) found this for coin tosses and Laplace extended it; Lyapunov (1901) and Lindeberg (1922) proved it in modern generality. Mathlib proves it through characteristic functions and Lévy's continuity theorem, and the Cramér–Wold device reduces the multivariate case to the one-dimensional one.

**Key results.** [The central limit theorem](#thm:clt).

Normalised sums of :refterm[independent]{#independent} identically distributed variables converge in distribution to a Gaussian.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows *Probability: Theory and Examples* \cite[chap. 3]{durrett-pte}.

It follows one thread, [convergence in distribution and the central limit theorem](#sec:03-central-limit-theorems-clt). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 2 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

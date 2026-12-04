A :refterm[martingale]{#martingale} is the mathematical form of a fair game: given everything known at time $n$, the expected value at time $n+1$ is the value at time $n$. Lévy introduced the idea and Doob (1953) made it the central tool of probability, with three theorems: martingales bounded in $L^1$ converge, no stopping rule turns a fair game into a favourable one, and the running maximum is controlled by the final value. Mathlib develops martingales, submartingales and supermartingales in discrete time with respect to a filtration, together with stopping times and upcrossing counts.

**Key results.** [The optional stopping theorem](#thm:optional-stopping); [Doob's martingale convergence theorem](#thm:martingale-convergence).

A martingale is a process whose conditional expectation of the next value is the current one. Doob's convergence and optional stopping theorems hold.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows *Probability: Theory and Examples* \cite[chap. 4]{durrett-pte}.

It follows one thread, [martingales, stopping and convergence](#sec:05-martingales-martingales). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 7 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

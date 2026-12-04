Completing $\mathbb{Q}$ with respect to the usual absolute value gives the [real numbers](../mathlib-data/index.html#term-real), and completing it with respect to the $p$-adic absolute value $|x|_p = p^{-v_p(x)}$ gives the [field](../mathlib-algebra/index.html#term-field) $\mathbb{Q}_p$ of $p$-adic numbers. Ostrowski's theorem says that these are all the completions. In $\mathbb{Q}_p$ the triangle inequality strengthens to the ultrametric inequality, the closed unit ball $\mathbb{Z}_p$ is a complete discrete [valuation](../mathlib-ring-theory/index.html#term-valuation) [ring](../mathlib-algebra/index.html#term-ring), and Hensel's lemma lifts simple roots modulo $p$ to roots in $\mathbb{Z}_p$. The $p$-adic numbers make congruences modulo all powers of $p$ into a single object, and they are the local pieces from which the adeles of a :refterm[number field]{#number-field} are built.

**Key results.** [Ostrowski’s theorem](#thm:ostrowski); [Ideals of the $p$-adic integers](#thm:padic-ideals); [Hensel’s lemma](#thm:hensel); [The rationals are dense in $\mathbb{Q}_p$](#thm:padic-dense).

The $p$-adic numbers are the completion of $\mathbb Q$ for the $p$-adic absolute value. Hensel's lemma lifts roots modulo $p$.

This chapter is part of *Number theory*. Its order of subjects follows *Algebraic Number Theory* \cite[chap. 7]{milne-ant}.

It follows 2 threads in turn: [p-adic valuations, numbers and integers](#sec:06-p-adic-numbers-construction) and [p-adic analysis](#sec:06-p-adic-numbers-analysis). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 19 modules of `Mathlib.NumberTheory`, listed with links to their Lean documentation at the end of the chapter.

Once formulas are defined, the basic relation of model theory is satisfaction: a :refterm[structure]{#structure} $M$ is a model of a sentence $\varphi$ when $\varphi$ is true in $M$, and a model of a theory when it satisfies all its sentences. Two questions follow. Which theories have models at all, and how large can those models be? The compactness theorem answers the first by reducing satisfiability to finite pieces, and the Löwenheim–Skolem theorems answer the second by showing that a first-order theory cannot control the infinite size of its models. Together they give the Łoś–Vaught test for completeness. Mathlib also defines definable sets, the sets cut out by formulas, and the space of complete types.

**Key results.** [The compactness theorem](#thm:compactness); [The downward Löwenheim–Skolem theorem](#thm:downward-ls); [The Löwenheim–Skolem theorem](#thm:lowenheim-skolem); [The Łoś–Vaught test](#thm:los-vaught).

This chapter is part of *Model theory*. Its order of subjects follows *Model Theory: An Introduction* \cite[chap. 1–2]{marker-model-theory}.

It follows 3 threads in turn: [satisfaction and equivalence](#sec:02-semantics-and-satisfiability-semantics), [compactness and löwenheim–skolem](#sec:02-semantics-and-satisfiability-satisfiability) and [definable sets and types](#sec:02-semantics-and-satisfiability-definability). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 7 modules of `Mathlib.ModelTheory`, listed with links to their Lean documentation at the end of the chapter.

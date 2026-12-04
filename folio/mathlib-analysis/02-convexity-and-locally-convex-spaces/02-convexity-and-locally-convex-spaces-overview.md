Convexity links geometry with inequalities. Jensen's inequality (1906) turns convexity of a function into inequalities between averages, and the geometric form of Hahn–Banach says disjoint convex sets can be separated by a hyperplane, the [basis](../mathlib-linear-algebra/index.html#term-basis) of duality in optimisation.

**Key results.** [Jensen's inequality](#thm:jensen); [Separation of convex sets](#thm:separation).

Convex sets and convex functions are defined in vector spaces over ordered [fields](../mathlib-algebra/index.html#term-field). Locally convex spaces have a topology given by seminorms, and Hahn–Banach extends linear forms.

This chapter is part of *:refterm[Normed spaces]{#normed-space} (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows *Espaces vectoriels topologiques* \cite[chap. II]{bourbaki-evt,bourbaki-tvs-en}.

It follows 4 threads in turn: [convex sets, hulls and combinations](#sec:02-convexity-and-locally-convex-spaces-sets), [convex functions and jensen's inequality](#sec:02-convexity-and-locally-convex-spaces-functions), [convexity meets topology and the norm](#sec:02-convexity-and-locally-convex-spaces-topology) and [locally convex spaces and separation](#sec:02-convexity-and-locally-convex-spaces-lcs). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 86 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

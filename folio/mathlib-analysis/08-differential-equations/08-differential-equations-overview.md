Picard (1890) and Lindelöf (1894) proved that an ordinary differential equation $y' = v(t, y)$ with $v$ Lipschitz in $y$ has a unique local solution, by iterating the integral equation $y(t) = y_0 + \int_{t_0}^t v(s, y(s))\,ds$. Uniqueness follows from Grönwall's inequality.

**Key results.** [The Picard–Lindelöf theorem](#thm:picard-lindelof); [Uniqueness of solutions](#thm:ode-unique).

The Picard–Lindelöf theorem gives local existence and uniqueness of solutions to $\dot x=v(t,x)$ for Lipschitz $v$.

This chapter is part of *Functions of a [real](../mathlib-data/index.html#term-real) variable (Bourbaki, FVR)*. Its order of subjects follows *Fonctions d'une variable réelle* \cite[chap. IV]{bourbaki-fvr,bourbaki-frv-en}.

It follows one thread, [existence, uniqueness and gronwall](#sec:08-differential-equations-ode). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 6 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

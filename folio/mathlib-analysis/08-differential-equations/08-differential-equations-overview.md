Picard (1890) and Lindelöf (1894) proved that an ordinary differential equation $y' = v(t, y)$ with $v$ Lipschitz in $y$ has a unique local solution, by iterating the integral equation $y(t) = y_0 + \int_{t_0}^t v(s, y(s))\,ds$. Uniqueness follows from Grönwall's inequality.

**Key results.** [The Picard–Lindelöf theorem](#thm:picard-lindelof); [Uniqueness of solutions](#thm:ode-unique).

The Picard–Lindelöf theorem gives local existence and uniqueness of solutions to $\dot x=v(t,x)$ for Lipschitz $v$.

This chapter is part of *Functions of a real variable (Bourbaki, FVR)*. Its order of subjects follows Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007), chap. IV.

Its principal modules describe themselves as follows.

- **Existence and uniqueness of solutions to ODEs** (`Mathlib.Analysis.ODE.ExistUnique`): This file collects the public-facing existence and uniqueness theorems for solutions to ODEs in normed spaces.
- **Grönwall's inequality** (`Mathlib.Analysis.ODE.Gronwall`): The main technical result of this file is the Grönwall-like inequality `norm_le_gronwallBound_of_norm_deriv_right_le`.
- **Picard-Lindelöf (Cauchy-Lipschitz) Theorem** (`Mathlib.Analysis.ODE.PicardLindelof`): We prove the (local) existence of integral curves and flows to time-dependent vector fields.
- **Translation and scaling of integral curves** (`Mathlib.Analysis.ODE.Transform`): New integral curves may be constructed by translating or scaling the domain of an existing integral curve.

The chapter gathers 6 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

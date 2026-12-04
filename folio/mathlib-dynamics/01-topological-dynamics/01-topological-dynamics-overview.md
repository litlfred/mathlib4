A dynamical system is a space together with a rule of motion: a self-map $f$ iterated in discrete time, or a flow in continuous time. Poincaré (1890) turned the study of such systems from solving equations of motion into describing the long-run behaviour of orbits qualitatively: which points return, which are fixed or periodic, and where orbits accumulate. Mathlib develops this for self-maps of arbitrary types and for flows and monoid actions on topological spaces. It covers fixed and periodic points, minimal periods, $\omega$-limit sets, minimal and topologically transitive actions, the translation number of circle maps, symbolic dynamics and topological entropy.

**Key results.** [Limits of orbits are fixed points](#thm:fixed-limit); [Periods are multiples of the minimal period](#thm:minimal-period-dvd); [$\omega$-limit sets in compact spaces are nonempty](#thm:omega-nonempty); [The translation number](#thm:translation-number); [Newton's method lifts roots along nilpotents](#thm:newton-nilpotent).

This chapter is part of *Dynamics*. Its order of subjects follows P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents, chap. 5–7.

It follows 4 threads in turn: [fixed points, periodic points and newton's method](#sec:01-topological-dynamics-fixed-periodic), [orbits, flows and limit sets](#sec:01-topological-dynamics-orbits), [circle maps and symbolic dynamics](#sec:01-topological-dynamics-circle) and [topological entropy](#sec:01-topological-dynamics-entropy). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 19 modules of `Mathlib.Dynamics`, listed with links to their Lean documentation at the end of the chapter.

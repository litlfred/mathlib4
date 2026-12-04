:refterm[Ordinals]{#ordinal} measure the length of well-ordered processes. Cantor introduced them to iterate the derived set of a set of [reals](../mathlib-data/index.html#term-real) transfinitely, and they are now the indices of every transfinite construction and induction: ranks of sets, Borel hierarchies, proof-theoretic strength. An ordinal is a well-ordered set up to order isomorphism; any two are comparable, and the ordinals are themselves well ordered. Mathlib defines ordinals as well-ordered types up to isomorphism, develops their addition, multiplication and exponentiation, which are not commutative, the Cantor normal form, normal functions and their fixed points, the Veblen hierarchy, and a computable notation system for the ordinals below $\varepsilon_0$.

**Key results.** [The Burali-Forti paradox](#thm:burali-forti); [Division with remainder for ordinals](#thm:ordinal-division); [The Cantor normal form](#thm:cantor-normal-form); [Normal functions have fixed points](#thm:normal-fixed-point).

This chapter is part of *:refterm[Cardinals]{#cardinal} and ordinals*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §2 (well-ordered sets), exercises]{bourbaki-ens,bourbaki-sets-en}.

It follows 3 threads in turn: [ordinals and their arithmetic](#sec:02-ordinal-numbers-ordinals), [normal forms and ordinal notations](#sec:02-ordinal-numbers-normal-forms) and [normal functions, fixed points and the veblen hierarchy](#sec:02-ordinal-numbers-fixed-points). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 16 modules of `Mathlib.SetTheory`, listed with links to their Lean documentation at the end of the chapter.

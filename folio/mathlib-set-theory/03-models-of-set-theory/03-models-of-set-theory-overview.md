Zermelo–Fraenkel set theory with choice is the standard foundation of mathematics, in which every object is a set and membership is the only primitive. Lean's foundation is dependent type theory instead, and the two are close: type theory can build a model of ZFC. Mathlib constructs pre-sets as well-founded trees indexed by types, identifies extensionally equal ones to obtain the type `ZFSet` of ZFC sets, proves the ZFC axioms for it, and adds classes, von Neumann :refterm[ordinals]{#ordinal}, ranks and the cumulative hierarchy.

**Key results.** [The axiom of regularity](#thm:regularity); [The universe is not a set](#thm:universe-not-set); [The Burali-Forti paradox in ZFC](#thm:burali-forti-zfc).

This chapter is part of *:refterm[Cardinals]{#cardinal} and ordinals*. Its order of subjects follows *Sets, Logic, Computation* \cite[Part "Sets"]{openlogic-slc}.

It follows one thread, [a model of zfc](#sec:03-models-of-set-theory-zfc). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 8 modules of `Mathlib.SetTheory`, listed with links to their Lean documentation at the end of the chapter.

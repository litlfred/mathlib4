Cantor (1874, 1891) discovered that infinite sets come in different sizes: the [real numbers](../mathlib-data/index.html#term-real) cannot be listed in a sequence, and no set can be mapped onto its own power set. A :refterm[cardinal number]{#cardinal} is the size of a set, two sets having the same size when they are in bijection, and cardinal arithmetic extends addition, multiplication and exponentiation from finite numbers to infinite ones. Mathlib defines cardinals as types up to bijection, proves the Schröder–Bernstein theorem that makes them totally ordered, computes infinite sums and products, defines the alephs, the continuum and cofinality, and proves König's theorem and the regularity of successor cardinals.

**Key results.** [The Schröder–Bernstein theorem](#thm:schroeder-bernstein); [Cantor's theorem](#thm:cantor); [Infinite cardinals are idempotent](#thm:mul-eq-self); [The cardinality of the real numbers](#thm:continuum); [König's theorem](#thm:konig); [Successor cardinals are regular](#thm:regular-succ).

This chapter is part of *Cardinals and :refterm[ordinals]{#ordinal}*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §3–§6]{bourbaki-ens,bourbaki-sets-en}.

It follows 3 threads in turn: [cardinals and their order](#sec:01-cardinal-numbers-cardinals), [infinite arithmetic and the alephs](#sec:01-cardinal-numbers-arithmetic) and [cofinality, regularity and könig's theorem](#sec:01-cardinal-numbers-cofinality). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 32 modules of `Mathlib.SetTheory`, listed with links to their Lean documentation at the end of the chapter.

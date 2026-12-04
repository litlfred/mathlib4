C*-algebras abstract the algebras of bounded operators on Hilbert space. Gelfand and Naimark (1943) showed that the single identity $\|x^*x\| = \|x\|^2$ characterises them, and that a commutative one is the algebra of continuous functions on a compact space.

**Key results.** [The C*-identity](#thm:cstar-identity); [Gelfand duality (isometry)](#thm:gelfand).

A C*-algebra is a Banach algebra with an involution satisfying $\|x^*x\|=\|x\|^2$. Continuous functional calculus applies to its normal elements.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019), chap. I.

It follows 3 threads in turn: [c*-algebras](#sec:04-c-algebras-and-operator-algebras-cstar), [gelfand duality and states](#sec:04-c-algebras-and-operator-algebras-gelfand) and [the continuous functional calculus](#sec:04-c-algebras-and-operator-algebras-cfc). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 48 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

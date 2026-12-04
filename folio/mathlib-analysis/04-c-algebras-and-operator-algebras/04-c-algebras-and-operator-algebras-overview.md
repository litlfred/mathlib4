C*-algebras abstract the algebras of bounded operators on Hilbert space. Gelfand and Naimark (1943) showed that the single identity $\|x^*x\| = \|x\|^2$ characterises them, and that a commutative one is the algebra of continuous functions on a compact space.

**Key results.** [The C*-identity](#thm:cstar-identity); [Gelfand duality (isometry)](#thm:gelfand).

A C*-algebra is a Banach algebra with an involution satisfying $\|x^*x\|=\|x\|^2$. Continuous functional calculus applies to its normal elements.

This chapter is part of *Normed spaces (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019), chap. I.

Its principal modules describe themselves as follows.

- **Matrices with entries in a C⋆-algebra** (`Mathlib.Analysis.CStarAlgebra.CStarMatrix`): This file creates a type copy of `Matrix m n A` called `CStarMatrix m n A` meant for matrices with entries in a C⋆-algebra `A`.
- **Continuity of the continuous functional calculus in each variable** (`Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Continuity`): The continuous functional calculus is a map which takes a pair `a : A` (`A` is a C⋆-algebra) and a function `f : C(spectrum R a, R)` where `a` satisfies some predicate `p`, depending on `R` and returns another element of the algebra `A`.
- **The continuous functional calculus for non-unital algebras** (`Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.NonUnital`): This file defines a generic API for the *continuous functional calculus* in *non-unital* algebras which is suitable in a wide range of settings.
- **The continuous functional calculus** (`Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unital`): This file defines a generic API for the *continuous functional calculus* which is suitable in a wide range of settings.

The chapter gathers 48 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

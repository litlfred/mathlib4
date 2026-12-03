Conditional expectation is the orthogonal projection onto the square-integrable functions measurable for a sub-$\sigma$-algebra. Markov kernels describe conditional distributions.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 4.1.

Its principal modules describe themselves as follows.

- **Map of a kernel by a measurable function** (`Mathlib.Probability.Kernel.Composition.MapComap`): We define the map and comap of a kernel along a measurable function, as well as some often useful particular cases.
- **Kernel density** (`Mathlib.Probability.Kernel.Disintegration.Density`): Let `κ : Kernel α (γ × β)` and `ν : Kernel α γ` be two finite kernels with `Kernel.fst κ ≤ ν`, where `γ` has a countably generated σ-algebra (true in particular for standard Borel spaces).
- **Ionescu-Tulcea theorem** (`Mathlib.Probability.Kernel.IonescuTulcea.Traj`): This file proves the *Ionescu-Tulcea theorem*.
- **Radon-Nikodym derivative and Lebesgue decomposition for kernels** (`Mathlib.Probability.Kernel.RadonNikodym`): Let `α` and `γ` be two measurable spaces, where either `α` is countable or `γ` is countably generated.

The chapter gathers 53 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

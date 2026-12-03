The separation axioms $T_0$ to $T_4$ say how well points and closed sets can be separated by open sets. Hausdorff spaces are those in which limits are unique.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §8; chap. IX, §4.

Its principal modules describe themselves as follows.

- **Continuous partition of unity** (`Mathlib.Topology.PartitionOfUnity`): In this file we define `PartitionOfUnity (ι X : Type*) [TopologicalSpace X] (s : Set X := univ)` to be a continuous partition of unity on `s` indexed by `ι`.
- **Separation properties of topological spaces** (`Mathlib.Topology.Separation.Basic`): This file defines some of the weaker separation axioms (under the Kolmogorov classification), notably T₀, R₀, T₁ and R₁ spaces.
- **T₂ and T₂.₅ spaces.** (`Mathlib.Topology.Separation.Hausdorff`): This file defines the T₂ (Hausdorff) condition, which is the most commonly-used among the various separation axioms, and the related T₂.₅ condition.
- **Regular, normal, T₃, T₄ and T₅ spaces** (`Mathlib.Topology.Separation.Regular`): This file continues the study of separation properties of topological spaces, focusing on conditions strictly stronger than T₂.

The chapter gathers 21 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

A probability space is a measure space of total mass one. Random variables are measurable functions, and their distributions are the image measures.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 1.

Its principal modules describe themselves as follows.

- **Fernique's theorem for rotation-invariant measures** (`Mathlib.Probability.Distributions.Fernique`): Let `μ` be a finite measure on a second-countable normed space `E` such that the product measure `μ.prod μ` on `E × E` is invariant by rotation of angle `-π/4`.
- **Independence of Gaussian random variables** (`Mathlib.Probability.Distributions.Gaussian.HasGaussianLaw.Independence`): In this file we prove some results linking Gaussian random variables and independence.
- **Gaussian distributions over ℝ** (`Mathlib.Probability.Distributions.Gaussian.Real`): We define a Gaussian measure over the reals.
- **Infinite product of probability measures** (`Mathlib.Probability.ProductMeasure`): This file provides a definition for the product measure of an arbitrary family of probability measures.

The chapter gathers 40 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

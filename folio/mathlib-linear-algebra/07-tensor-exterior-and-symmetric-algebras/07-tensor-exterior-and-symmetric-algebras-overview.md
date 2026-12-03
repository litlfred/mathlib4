The tensor algebra of a module is the free associative algebra on it. The exterior and symmetric algebras are its quotients by the alternating and commuting relations.

This chapter is part of *Multilinear algebra (Bourbaki, Algèbre III)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §5–§7.

Its principal modules describe themselves as follows.

- **Alternating Maps** (`Mathlib.LinearAlgebra.Alternating.Basic`): We construct the bundled function `AlternatingMap`, which extends `MultilinearMap` with all the arguments of the same type.
- **Exterior Algebras** (`Mathlib.LinearAlgebra.ExteriorAlgebra.Basic`): We construct the exterior algebra of a module `M` over a commutative semiring `R`.
- **Exterior powers** (`Mathlib.LinearAlgebra.ExteriorPower.Basic`): We study the exterior powers of a module `M` over a commutative ring `R`.
- **Tensor Algebras** (`Mathlib.LinearAlgebra.TensorAlgebra.Basic`): Given a commutative semiring `R`, and an `R`-module `M`, we construct the tensor algebra of `M`.

The chapter gathers 26 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

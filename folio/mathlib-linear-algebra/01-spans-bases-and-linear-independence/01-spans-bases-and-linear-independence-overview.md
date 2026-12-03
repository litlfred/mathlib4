The span of a family is the set of its finite linear combinations. A basis is a linearly independent family that spans; over a field every vector space has one, and its cardinality is the dimension.

This chapter is part of *Linear algebra (Bourbaki, Algèbre II)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §1 and §7.

Its principal modules describe themselves as follows.

- **Linear independence** (`Mathlib.LinearAlgebra.LinearIndependent.Lemmas`): This file collects consequences of linear (in)dependence and includes specialized tests for specific families of vectors, requiring more theory to state.
- **Partially defined linear maps** (`Mathlib.LinearAlgebra.LinearPMap`): A `LinearPMap σ E F` or `E →ₛₗ.[σ] F` is a semilinear map from a submodule of `E` to `F` with a ring homomorphism `σ` between the scalars.
- **Products of modules** (`Mathlib.LinearAlgebra.Prod`): This file defines constructors for linear maps whose domains or codomains are products.
- **The span of a set of vectors, as a submodule** (`Mathlib.LinearAlgebra.Span.Basic`): * `Submodule.span s` is defined to be the smallest submodule containing the set `s`.

The chapter gathers 89 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

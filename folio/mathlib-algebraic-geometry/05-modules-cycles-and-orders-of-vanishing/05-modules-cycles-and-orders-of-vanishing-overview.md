Geometry over a scheme is linear algebra over its structure sheaf: vector bundles, ideal sheaves and coherent sheaves are sheaves of $\mathcal O_X$-modules. On an affine scheme $\operatorname{Spec} R$ the fundamental construction attaches to an $R$-module $M$ the sheaf $\tilde M$ whose sections over $D(f)$ are $M_f$. This chapter proves that this construction is left adjoint to global sections and fully faithful, so that $R$-modules sit inside sheaves of modules on $\operatorname{Spec} R$. It then turns to divisors: on a locally Noetherian integral scheme, each nonzero rational function has an order of vanishing along every point of codimension one, which is additive in the product and satisfies the ultrametric inequality for sums. These orders assemble into principal divisors, a kind of algebraic cycle.

**Key results.** [The tilde construction is left adjoint to global sections](#thm:tilde-adjunction); [The tilde construction is fully faithful](#thm:tilde-fully-faithful); [The order of vanishing is a valuation](#thm:ord-mul).

This chapter is part of *Schemes*. Its order of subjects follows *The Rising Sea* \cite[chap. 13–14]{vakil-rising-sea}. The classical treatment is \cite[chap. II, §5–§6]{hartshorne-ag} and \cite[chap. I, 1.3]{ega1}.

It follows 2 threads in turn: [sheaves of modules](#sec:05-modules-cycles-and-orders-of-vanishing-modules) and [cycles and orders of vanishing](#sec:05-modules-cycles-and-orders-of-vanishing-divisors). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 6 modules of `Mathlib.AlgebraicGeometry`, listed with links to their Lean documentation at the end of the chapter.

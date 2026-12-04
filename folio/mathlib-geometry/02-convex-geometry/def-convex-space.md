A :defterm[convex space]{#convex-space} over an ordered semiring $R$ is a type $X$ with an operation assigning to every finitely supported probability distribution on $X$ with weights in $R$, an element of the standard simplex $\mathrm{StdSimplex}\,R\,X$, a point of $X$, its convex combination. The operation sends a point mass to its point and is associative: combining combinations is the combination of the flattened distribution, which makes $X$ an algebra for the [monad](../mathlib-category-theory/index.html#term-monad) $\mathrm{StdSimplex}\,R$.

*Lean:* `Convexity.ConvexSpace`.

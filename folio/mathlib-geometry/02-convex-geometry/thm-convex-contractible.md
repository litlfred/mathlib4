For a :refterm[convex space]{#convex-space} $Y$, let $\mathrm{toSSet}\,R\,Y$ be the [simplicial set](../mathlib-algebraic-topology/index.html#term-simplicial-set) whose $n$-simplices are affine maps from the standard $n$-simplex to $Y$. For a point $y$, the cone operator $h$ that sends a simplex to its cone with apex $y$ satisfies $d h + h d = \mathrm{id}$ on the chains in positive degrees, so the chain complex is acyclic in positive degrees.

*Lean:* `Convexity.ConvexSpace.toSSet.d_comp_cone_add_cone_comp_d`.

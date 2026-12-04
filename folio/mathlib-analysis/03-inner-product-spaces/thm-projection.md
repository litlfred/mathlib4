If $K$ is a [nonempty](../mathlib-basic/index.html#term-nonempty) complete convex subset of a [real](../mathlib-data/index.html#term-real) :refterm[inner product space]{#inner-product-space}, every point $u$ has a point $v \in K$ at minimal distance: $\|u - v\| = \inf_{w \in K} \|u - w\|$.

*Lean:* `exists_norm_eq_iInf_of_complete_convex`.

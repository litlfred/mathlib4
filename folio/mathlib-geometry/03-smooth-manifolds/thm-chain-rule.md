Let $f : M \to M'$ and $g : M' \to M''$ be maps between manifolds, differentiable at $x$ and at $f(x)$ respectively. Then $g \circ f$ is differentiable at $x$ and its derivative is the composite of the derivatives: $$T_x(g \circ f) = T_{f(x)} g \circ T_x f.$$

*Lean:* `mfderiv_comp`.

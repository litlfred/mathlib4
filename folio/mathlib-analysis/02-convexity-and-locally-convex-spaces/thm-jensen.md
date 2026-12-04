If $f$ is convex on $s$, $x_i \in s$, $w_i \geq 0$ and $\sum_i w_i = 1$, then
$$f\Big(\sum_i w_i x_i\Big) \leq \sum_i w_i f(x_i).$$

*Lean:* `ConvexOn.map_sum_le`.

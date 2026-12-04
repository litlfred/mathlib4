Let $a, b, c, d$ be :refterm[cospherical]{#cospherical} points, in this order around the circle, so that the diagonals $ac$ and $bd$ meet at a point $p$ with $\angle a p c = \angle b p d = \pi$. Then $$d(a, b)\, d(c, d) + d(b, c)\, d(d, a) = d(a, c)\, d(b, d).$$

*Lean:* `EuclideanGeometry.mul_dist_add_mul_dist_eq_mul_dist_of_cospherical`.

For all $x, y, z$:

1. $d_H(x, x) = 0$, and $d_H(x, y) = 0$ only if $x = y$;
2. $d_H(x, y) = d_H(y, x)$;
3. $d_H(x, z) \le d_H(x, y) + d_H(y, z)$.

Moreover $d_H(x, y) \le |\iota|$.

*Lean:* `hammingDist_self`, `eq_of_hammingDist_eq_zero`, `hammingDist_comm`, `hammingDist_triangle`, `hammingDist_le_card_fintype`. The library also proves the left and right forms of the triangle inequality and the usual reformulations (`hammingDist_eq_zero`, `hammingDist_pos`, `hammingDist_lt_one`). Each one corresponds to a general metric-space lemma.

For a finite [group](../mathlib-algebra/index.html#term-group) $G$ acting on a set $X$, $\sum_{g \in G} |X^g| = |X/G| \cdot |G|$, where $X^g$ is the set of points fixed by $g$ and $X/G$ the set of orbits. So the number of orbits is the average number of fixed points.

*Lean:* `MulAction.sum_card_fixedBy_eq_card_orbits_mul_card_group`.

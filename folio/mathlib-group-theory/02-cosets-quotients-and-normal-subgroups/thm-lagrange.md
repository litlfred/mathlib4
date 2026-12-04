For every :refterm[subgroup]{#subgroup} $H$ of a [group](../mathlib-algebra/index.html#term-group) $G$, $|H|$ divides $|G|$. More precisely $|G| = [G : H] \cdot |H|$, where $[G : H]$ is the number of left cosets of $H$ (`Subgroup.card_eq_card_quotient_mul_card_subgroup`).

*Lean:* `Subgroup.card_subgroup_dvd_card`.

If $N$ is a :refterm[normal subgroup]{#normal-subgroup} of a finite [group](../mathlib-algebra/index.html#term-group) $G$ whose order is coprime to its index, then $N$ has a complement: a :refterm[subgroup]{#subgroup} $H$ with $N \cap H = 1$ and $NH = G$, so that $G \cong N \rtimes H$.

*Lean:* `Subgroup.exists_right_complement'_of_coprime`.

Every :refterm[diffeological space]{#diffeological-space} carries the D-topology, the finest topology making all plots [continuous](../mathlib-topology/index.html#term-continuous): a set $u$ is open exactly when $p^{-1}(u)$ is open in $\mathbb{R}^n$ for every plot $p : \mathbb{R}^n \to X$.

*Lean:* `Diffeology.isOpen_iff_preimages_plots`.

Let $r$ be a well-founded relation on $\alpha$. Consider multisets of elements of $\alpha$, the heads of a hydra, and the move that cuts one head $a$ and adds any finite multiset of heads $a'$ with $r(a', a)$. Then this move relation is well founded: every game ends after finitely many moves.

*Lean:* `WellFounded.cutExpand`.

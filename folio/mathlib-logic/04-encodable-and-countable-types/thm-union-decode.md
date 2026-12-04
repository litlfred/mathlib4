For an encodable type $\beta$ and sets $f(b)$, the union $\bigcup_{n \in \mathbb{N}} \bigcup_{b \in \mathrm{decode}_2(n)} f(b)$ equals $\bigcup_{b} f(b)$, and the reindexed family is pairwise disjoint when the original one is.

*Lean:* `Encodable.iUnion_decode₂`.

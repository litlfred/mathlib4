For [finite sets](../mathlib-data/index.html#term-finset) $S_i$ indexed by a finite set $s$, $$\Big|\bigcup_{i \in s} S_i\Big| = \sum_{\emptyset \ne J \subseteq s} (-1)^{|J| + 1} \Big|\bigcap_{j \in J} S_j\Big|.$$

*Lean:* `Finset.inclusion_exclusion_card_biUnion`.

Let $(t_i)_{i \in \iota}$ be finite subsets of $\alpha$. There is an [injective](../mathlib-logic/index.html#term-injective) $f : \iota \to \alpha$ with $f(i) \in t_i$ for all $i$ if and only if every finite $s \subseteq \iota$ satisfies $|s| \le |\bigcup_{i \in s} t_i|$.

*Lean:* `Finset.all_card_le_biUnion_card_iff_exists_injective`.

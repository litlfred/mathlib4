Let $G$ be a [group](../mathlib-algebra/index.html#term-group) with a generating family $P$. The word length $|g|$ of $g \in G$, the length of a shortest word in the generators and their inverses representing $g$, is subadditive: $|gh| \le |g| + |h|$. Consequently $d(g, h) = |g^{-1}h|$ is a left-invariant metric on $G$.

*Lean:* `Group.Generators.wordLength_mul_le`.

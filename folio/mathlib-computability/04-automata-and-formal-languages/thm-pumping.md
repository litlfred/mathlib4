Let $M$ be a deterministic automaton with $|\sigma|$ states and $x$ an accepted word of length at least $|\sigma|$. Then $x = abc$ with $|a| + |b| \le |\sigma|$ and $b$ [nonempty](../mathlib-basic/index.html#term-nonempty), such that every word $a b^k c$ is accepted.

*Lean:* `DFA.pumping_lemma`.

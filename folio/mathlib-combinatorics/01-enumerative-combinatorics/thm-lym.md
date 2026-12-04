If $\mathcal{A}$ is an antichain of subsets of an $n$-element set, meaning no member contains another, then $$\sum_{A \in \mathcal{A}} \binom{n}{|A|}^{-1} \le 1.$$ Consequently $|\mathcal{A}| \le \binom{n}{\lfloor n/2 \rfloor}$, which is Sperner's theorem.

*Lean:* `Finset.lubell_yamamoto_meshalkin_inequality_sum_inv_choose`.

A :defterm[partial equivalence]{#pequiv} between $\alpha$ and $\beta$ is a pair of partial functions $f \colon \alpha \to \operatorname{Option} \beta$ and $g \colon \beta \to \operatorname{Option} \alpha$ such that $f(a) = b$ exactly when $g(b) = a$. It is a bijection between a subset of $\alpha$ and a subset of $\beta$.

*Lean:* `PEquiv`.

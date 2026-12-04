Let $R$ be an integral domain and $P$ a polynomial in finitely many variables $x_i$ over $R$, and let $S_i \subseteq R$ be finite sets with $\deg_{x_i} P < |S_i|$ for all $i$. If $P$ vanishes on the grid $\prod_i S_i$, then $P = 0$.

*Lean:* `MvPolynomial.eq_zero_of_eval_zero_at_prod_finset`.

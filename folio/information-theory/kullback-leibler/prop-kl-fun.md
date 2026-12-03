On $[0, \infty)$ the function $\phi$ is continuous and strictly convex, with $\phi(0) = 1$, $\phi(1) = 0$ and $\phi' = \log$ away from $0$. Hence $\phi \ge 0$ on $[0, \infty)$, and $\phi(x) = 0$ exactly when $x = 1$.

*Lean:* `strictConvexOn_klFun`, `continuous_klFun`, `klFun_zero`, `klFun_one`, `deriv_klFun`, `klFun_nonneg`, `klFun_eq_zero_iff`.

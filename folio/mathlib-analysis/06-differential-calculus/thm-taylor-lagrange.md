If $f$ is $n+1$ times differentiable near $[x_0, x]$, then $f(x) - P_n(x) = \frac{f^{(n+1)}(\xi)}{(n+1)!}(x - x_0)^{n+1}$ for some $\xi$ between $x_0$ and $x$, where $P_n$ is the Taylor [polynomial](../mathlib-algebra/index.html#term-polynomial) of degree $n$ at $x_0$.

*Lean:* `taylor_mean_remainder_lagrange`.

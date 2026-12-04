If $f$ has derivative $f'$ at every point of $[a, b]$ and $f'$ is integrable on $[a, b]$, then $\int_a^b f'(x) \, dx = f(b) - f(a)$.

*Lean:* `intervalIntegral.integral_eq_sub_of_hasDerivAt`.

If $p(a, n)$ is a partial computable Boolean predicate, then the function returning the least $n$ with $p(a, n) = \mathrm{true}$, provided $p(a, k)$ is defined and false for all $k < n$, is partial computable.

*Lean:* `Partrec.rfind`.

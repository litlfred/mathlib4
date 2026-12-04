Let $g$ be primitive recursive and suppose $f(a, n)$ is computed by $g$ from $a$ and the list $[f(a,0), \dots, f(a,n-1)]$ of all earlier values. Then $f$ is primitive recursive.

*Lean:* `Primrec.nat_strong_rec`.

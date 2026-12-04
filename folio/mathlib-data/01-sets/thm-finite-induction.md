Let $P$ be a property of finite sets. If $P(\varnothing)$ holds, and $P(s)$ implies $P(s \cup \{a\})$ whenever $s$ is finite and $a \notin s$, then $P(s)$ holds for every finite set $s$.

*Lean:* `Set.Finite.induction_on`.

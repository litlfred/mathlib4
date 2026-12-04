Let $P$ be a property of :refterm[finite sets]{#finset}. If $P(\varnothing)$ holds, and $P(s)$ implies $P(s \cup \{a\})$ whenever $s$ is :refterm[finite]{#set-finite} and $a \notin s$, then $P(s)$ holds for every finite set $s$.

*Lean:* `Set.Finite.induction_on`.

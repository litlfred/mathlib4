If $f$ is a computable function from codes to codes, there is a code $c$ with $\mathrm{eval}(f\, c) = \mathrm{eval}\, c$. A two-argument form (`fixed_point₂`) gives, for every partial computable $g(c, n)$, a code $c$ with $\mathrm{eval}\, c\, n = g(c, n)$: programs can use their own code.

*Lean:* `Nat.Partrec.Code.fixed_point`.

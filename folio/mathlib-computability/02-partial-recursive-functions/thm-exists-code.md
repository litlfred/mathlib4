A partial function $f : \mathbb{N} \to \mathbb{N}$ is partial recursive if and only if $f = \mathrm{eval}\, c$ for some code $c$ in the inductive type `Nat.Partrec.Code`, whose constructors are zero, successor, the two projections, pairing, composition, primitive recursion and unbounded search.

*Lean:* `Nat.Partrec.Code.exists_code`.

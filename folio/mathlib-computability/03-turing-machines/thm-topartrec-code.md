Every function $f : \mathbb{N}^n \to \mathbb{N}$ in `Nat.Partrec'` is computed by a code in the intermediate language `Turing.ToPartrec.Code`, whose programs act on lists of natural numbers by consing, taking heads and tails, composing and fixed-point iteration: $c.\mathrm{eval}\, v = \mathrm{pure} \langle\$\rangle\, f(v)$ for some $c$.

*Lean:* `Turing.ToPartrec.Code.exists_code`.

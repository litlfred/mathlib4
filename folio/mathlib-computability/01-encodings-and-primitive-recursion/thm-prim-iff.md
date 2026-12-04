Mathlib defines primitive recursion twice: `Nat.Primrec'` for functions $\mathbb{N}^n \to \mathbb{N}$ on vectors, built from projections, and `Primrec` for functions between encodable types, built from pairing and unpairing of codes. For $f : \mathbb{N}^n \to \mathbb{N}$ the two notions coincide.

*Lean:* `Nat.Primrec'.prim_iff`.

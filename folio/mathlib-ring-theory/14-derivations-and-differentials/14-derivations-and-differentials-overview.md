A derivation satisfies the Leibniz rule $D(xy)=xD(y)+yD(x)$. The module of Kähler differentials represents derivations.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 00RM (differentials).

Its principal modules describe themselves as follows.

- **Derivations** (`Mathlib.RingTheory.Derivation.Basic`): This file defines derivation.
- **The module of Kähler differentials** (`Mathlib.RingTheory.Kaehler.Basic`): - `KaehlerDifferential`: The module of Kähler differentials.
- **The Jacobi-Zariski exact sequence** (`Mathlib.RingTheory.Kaehler.JacobiZariski`): Given algebras $R \to S \to T$, the Jacobi-Zariski exact sequence is a long exact sequence relating the first homology of the naive cotangent complexes and the Kähler differentials of the respective algebras.
- **Kähler differential module under base change** (`Mathlib.RingTheory.Kaehler.TensorProduct`): - `KaehlerDifferential.tensorKaehlerEquivBase`: `(S ⊗[R] Ω[A⁄R]) ≃ₗ[S] Ω[B⁄S]` for `B = S ⊗[R] A`.

The chapter gathers 9 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

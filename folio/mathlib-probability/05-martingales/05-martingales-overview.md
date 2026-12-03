This chapter is part of *Probability (Durrett)*. Its order of subjects follows R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 4.

Its principal modules describe themselves as follows.

- **Martingales** (`Mathlib.Probability.Martingale.Basic`): A family of functions `f : ι → Ω → E` is a martingale with respect to a filtration `ℱ` if every `f i` is integrable, `f` is strongly adapted with respect to `ℱ` and for all `i ≤ j`, `μ[f j | ℱ i] =ᵐ[μ] f i`.
- **Generalized Borel-Cantelli lemma** (`Mathlib.Probability.Martingale.BorelCantelli`): This file proves Lévy's generalized Borel-Cantelli lemma which is a generalization of the Borel-Cantelli lemmas.
- **Martingale convergence theorems** (`Mathlib.Probability.Martingale.Convergence`): The martingale convergence theorems are a collection of theorems characterizing the convergence of a martingale provided it satisfies some boundedness conditions.
- **Doob's upcrossing estimate** (`Mathlib.Probability.Martingale.Upcrossing`): Given a discrete real-valued submartingale $(f_n)_{n \in \mathbb{N}}$, denoting by $U_N(a, b)$ the number of times $f_n$ crossed from below $a$ to above $b$ before time $N$, Doob's upcrossing estimate (also known as Doob's inequality) states that $$(b - a) \mathbb{E}[U_N(a, b)] \le \mathbb{E}[(f_N -

The chapter gathers 7 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

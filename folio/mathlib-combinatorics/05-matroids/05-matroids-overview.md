This chapter is part of *Combinatorics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

Its principal modules describe themselves as follows.

- **Matroids** (`Mathlib.Combinatorics.Matroid.Basic`): A `Matroid` is a structure that combinatorially abstracts the notion of linear independence and dependence; matroids have connections with graph theory, discrete optimization, additive combinatorics and algebraic geometry.
- **Matroid IsCircuits** (`Mathlib.Combinatorics.Matroid.Circuit`): A 'Circuit' of a matroid `M` is a minimal set `C` that is dependent in `M`.
- **Matroid Closure** (`Mathlib.Combinatorics.Matroid.Closure`): A flat (`IsFlat`) of a matroid `M` is a combinatorial analogue of a subspace of a vector space, and is defined to be a subset `F` of the ground set of `M` such that for each basis `I` for `F`, every set having `I` as a basis is contained in `F`.
- **Matroid loops and coloops** (`Mathlib.Combinatorics.Matroid.Loop`): A 'loop' of a matroid `M` is an element `e` satisfying one of the following equivalent conditions: * `e ∈ M.closure ∅`; * `{e}` is dependent in `M`; * `{e}` is a circuit of `M`; * no base of `M` contains `e`.

The chapter gathers 17 modules of `Mathlib.Combinatorics`, listed with links to their Lean documentation at the end of the chapter.

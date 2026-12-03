This chapter is part of *Computability*. Its order of subjects follows The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Computability", Recursive functions.

Its principal modules describe themselves as follows.

- **The partial recursive functions** (`Mathlib.Computability.Partrec`): The partial recursive functions are defined similarly to the primitive recursive functions, but now all functions are partial, implemented using the `Part` monad, and there is an additional operation, called μ-recursion, which performs unbounded minimization: `μ f` returns the least natural number `
- **Gödel Numbering for Partial Recursive Functions.** (`Mathlib.Computability.PartrecCode`): This file defines `Nat.Partrec.Code`, an inductive datatype describing code for partial recursive functions on ℕ.
- **Oracle computability** (`Mathlib.Computability.RecursiveIn`): This file defines oracle computability using partial recursive functions.
- **Strong reducibility and degrees.** (`Mathlib.Computability.Reduce`): This file defines the notions of computable many-one reduction and one-one reduction between sets, and shows that the corresponding degrees form a semilattice.

The chapter gathers 8 modules of `Mathlib.Computability`, listed with links to their Lean documentation at the end of the chapter.

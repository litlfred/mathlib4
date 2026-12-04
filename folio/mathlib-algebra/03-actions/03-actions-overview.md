Groups are met in practice as groups of transformations: symmetries of a polygon, invertible matrices acting on vectors, permutations acting on positions. An *action* records this: each $g$ moves each point $x$ to $g \cdot x$, compatibly with the group law. The compatibility law below is what makes a group a group of transformations.

**Key results.** [Compatibility of an action](#lem:smul-smul).

A monoid acts on a set when each of its elements moves the points of the set, compatibly with the law of composition. Scalar multiplication on a module and the action of a group on its own subsets are both actions in this sense.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. I, §5.

Its principal modules describe themselves as follows.

- **Definitions of group actions** (`Mathlib.Algebra.Group.Action.Defs`).
- **Pointwise operations of finsets** (`Mathlib.Algebra.Group.Pointwise.Finset.Basic`): This file defines pointwise algebraic operations on finsets.
- **Pointwise operations of finsets** (`Mathlib.Algebra.Group.Pointwise.Finset.Scalar`): This file defines pointwise algebraic operations on finsets.
- **Pointwise operations of sets** (`Mathlib.Algebra.Group.Pointwise.Set.Basic`): This file defines pointwise algebraic operations on sets.

The chapter gathers 36 modules of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

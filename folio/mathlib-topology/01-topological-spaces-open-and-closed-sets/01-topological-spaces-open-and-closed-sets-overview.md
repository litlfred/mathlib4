A topology on a set specifies its open sets. Closure, interior, neighbourhoods and convergence of filters are defined from them.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §1.

Its principal modules describe themselves as follows.

- **Bases of topologies. Countability axioms.** (`Mathlib.Topology.Bases`): A topological basis on a topological space `t` is a collection of sets, such that all open sets can be generated as unions of these sets, without the need to take finite intersections of them.
- **Lower and Upper Semicontinuity** (`Mathlib.Topology.Semicontinuity.Basic`): This file develops key properties of upper and lower semicontinuous functions.
- **Semicontinuous maps** (`Mathlib.Topology.Semicontinuity.Defs`): A function `f` from a topological space `α` to an ordered space `β` is *lower semicontinuous* at a point `x` if, for any `y < f x`, for any `x'` close enough to `x`, one has `f x' > y`.
- **Vietoris topology** (`Mathlib.Topology.Sets.VietorisTopology`): This file defines the Vietoris topology on the types of compact subsets and nonempty compact subsets of a topological space.

The chapter gathers 109 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

A path is a continuous map from $[0,1]$. Homotopy of paths gives the fundamental groupoid.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016), chap. 1–4.

Its principal modules describe themselves as follows.

- **Homotopy between functions** (`Mathlib.Topology.Homotopy.Basic`): In this file, we define a homotopy between two functions `f₀` and `f₁`.
- **`n`th homotopy group** (`Mathlib.Topology.Homotopy.HomotopyGroup`): We define the `n`th homotopy group at `x : X`, `π_n X x`, as the equivalence classes of functions from the `n`-dimensional cube to the topological space `X` that send the boundary to the base point `x`, up to homotopic equivalence.
- **The homotopy lifting property for covering maps** (`Mathlib.Topology.Homotopy.Lifting`): - `IsCoveringMap.exists_path_lifts`, `IsCoveringMap.liftPath`: any path in the base of a covering   map lifts uniquely to the covering space (given a lift of the starting point).
- **Paths in topological spaces** (`Mathlib.Topology.Path`): This file introduces continuous paths and provides API for them.

The chapter gathers 21 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

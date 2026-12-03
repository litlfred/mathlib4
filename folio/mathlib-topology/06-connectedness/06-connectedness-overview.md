A space is connected when it cannot be split into two disjoint nonempty open sets. Path-connected spaces are connected.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §11.

Its principal modules describe themselves as follows.

- **Connected subsets of topological spaces** (`Mathlib.Topology.Connected.Basic`): In this file we define connected subsets of a topological spaces and various other properties and classes related to connectivity.
- **Connected subsets and their relation to clopen sets** (`Mathlib.Topology.Connected.Clopen`): In this file we show how connected subsets of a topological space are intimately connected to clopen sets.
- **Locally path-connected spaces** (`Mathlib.Topology.Connected.LocallyPathConnected`): This file defines `LocallyPathConnectedSpace X`, a predicate class asserting that `X` is locally path-connected, in that each point has a basis of path-connected neighborhoods.
- **Path connectedness** (`Mathlib.Topology.Connected.PathConnected`): Continuing from `Mathlib/Topology/Path.lean`, this file defines path components and path-connected spaces.

The chapter gathers 11 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

A fibre bundle is locally a product of a base with a fixed fibre. Vector bundles are those whose fibres are vector spaces.

This chapter is part of *Homotopy and bundles*. Its order of subjects follows Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71), §6–§7.

Its principal modules describe themselves as follows.

- **Fiber bundles** (`Mathlib.Topology.FiberBundle.Basic`): Mathematically, a (topological) fiber bundle with fiber `F` over a base `B` is a space projecting on `B` for which the fibers are all homeomorphic to `F`, such that the local situation around each point is a direct product.
- **Trivializations** (`Mathlib.Topology.FiberBundle.Trivialization`): * `Bundle.Trivialization F p` : structure extending open partial homeomorphisms, defining a local   trivialization of a topological space `Z` with projection `p` and fiber `F`.
- **Vector bundles** (`Mathlib.Topology.VectorBundle.Basic`): In this file we define (topological) vector bundles.
- **The vector bundle of continuous (semi)linear maps** (`Mathlib.Topology.VectorBundle.Hom`): We define the (topological) vector bundle of continuous (semi)linear maps between two vector bundles over the same base.

The chapter gathers 10 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

A space is compact when every open cover has a finite subcover. Compactness is preserved by continuous images and by products.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §9.

Its principal modules describe themselves as follows.

- **The one-point compactification** (`Mathlib.Topology.Compactification.OnePoint.Basic`): We construct the one-point compactification of an arbitrary topological space `X` and prove some properties inherited from `X`.
- **Compact sets and compact spaces** (`Mathlib.Topology.Compactness.Compact`): * `isCompact_univ_pi`: **Tychonov's theorem** - an arbitrary product of compact sets   is compact.
- **Lindelöf sets and Lindelöf spaces** (`Mathlib.Topology.Compactness.Lindelof`): We define the following properties for sets in a topological space: * `IsLindelof s`: Two definitions are possible here.
- **Sigma-compactness in topological spaces** (`Mathlib.Topology.Compactness.SigmaCompact`): * `IsSigmaCompact`: a set that is the union of countably many compact sets.

The chapter gathers 22 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

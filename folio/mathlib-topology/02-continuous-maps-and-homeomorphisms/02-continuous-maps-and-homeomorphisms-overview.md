A map is continuous when preimages of open sets are open. Homeomorphisms are the continuous bijections with continuous inverses.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §2.

Its principal modules describe themselves as follows.

- **Neighborhoods and continuity relative to a subset** (`Mathlib.Topology.ContinuousOn`): This file develops API on the relative versions * `ContinuousOn`        of `Continuous` * `ContinuousWithinAt`  of `ContinuousAt` related to continuity, which are defined in previous definition files.
- **Homeomorphisms** (`Mathlib.Topology.Homeomorph.Defs`): This file defines homeomorphisms between two topological spaces.
- **Further properties of homeomorphisms** (`Mathlib.Topology.Homeomorph.Lemmas`): This file proves further properties of homeomorphisms between topological spaces.
- **Specific classes of maps between topological spaces** (`Mathlib.Topology.Maps.Basic`): This file introduces the following properties of a map `f : X → Y` between topological spaces: * `IsOpenMap f` means the image of an open set under `f` is open.

The chapter gathers 32 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

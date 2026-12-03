A metric space measures distances between points. Every metric space is uniform, and the completeness of the reals is a property of this structure.

This chapter is part of *Uniform and metric structures (Bourbaki, TG II and IX)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. IX, §2.

Its principal modules describe themselves as follows.

- **Functions of bounded variation** (`Mathlib.Topology.EMetricSpace.BoundedVariation`): We study functions of bounded variation.
- **Gromov-Hausdorff distance** (`Mathlib.Topology.MetricSpace.GromovHausdorff`): This file defines the Gromov-Hausdorff distance on the space of nonempty compact metric spaces up to isometry.
- **Topological study of spaces `Π (n : ℕ), E n`** (`Mathlib.Topology.MetricSpace.PiNat`): When `E n` are topological spaces, the space `Π (n : ℕ), E n` is naturally a topological space (with the product topology).
- **Pseudo-metric spaces** (`Mathlib.Topology.MetricSpace.Pseudo.Defs`): This file defines pseudo-metric spaces: these differ from metric spaces by not imposing the condition `dist x y = 0 → x = y`.

The chapter gathers 80 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

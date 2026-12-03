Every locally compact group has a left-invariant measure, unique up to scalar. Lebesgue measure on $\mathbb R^n$ is the Haar measure of the additive group.

This chapter is part of *Measure and integration (Bourbaki, Intégration)*. Its order of subjects follows Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. VII.

Its principal modules describe themselves as follows.

- **Typeclasses for measurability of operations** (`Mathlib.MeasureTheory.Group.Arithmetic`): In this file we define classes `MeasurableMul` etc.
- **Fundamental domain of a group action** (`Mathlib.MeasureTheory.Group.FundamentalDomain`): A set `s` is said to be a *fundamental domain* of an action of a group `G` on a measurable space `α` with respect to a measure `μ` if * `s` is a measurable set; * the sets `g • s` over all `g : G` cover almost all points of the whole space; * the sets `g • s`, are pairwise a.e.
- **Measures on Groups** (`Mathlib.MeasureTheory.Group.Measure`): We develop some properties of measures on (topological) groups * We define properties on measures: measures that are left or right invariant w.r.t.
- **Measure theory in the product of groups** (`Mathlib.MeasureTheory.Group.Prod`): In this file we show properties about measure theory in products of measurable groups and properties of iterated integrals in measurable groups.

The chapter gathers 18 modules of `Mathlib.MeasureTheory`, listed with links to their Lean documentation at the end of the chapter.

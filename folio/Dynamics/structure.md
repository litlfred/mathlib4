# Dynamics — volume structure

> Mathlib library `Mathlib.Dynamics` at revision `22d79a1`. 37 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **WALTERS**: P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Dynamics

## 1. Topological dynamics

*Source:* P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents, chap. 5–7 · 19 modules

- `Mathlib.Dynamics.Circle.RotationNumber.TranslationNumber` — Translation number of a monotone real map that commutes with `x ↦ x + 1`
- `Mathlib.Dynamics.FixedPoints.Basic` — Fixed points of a self-map
- `Mathlib.Dynamics.FixedPoints.Defs` — Fixed points of a self-map
- `Mathlib.Dynamics.FixedPoints.Prufer` — Results about pointwise operations on sets with iteration.
- `Mathlib.Dynamics.FixedPoints.Support` — Support of a self-map
- `Mathlib.Dynamics.FixedPoints.Topology` — Topological properties of fixed points
- `Mathlib.Dynamics.Flow` — Flows and invariant sets
- `Mathlib.Dynamics.Minimal` — Minimal action of a group
- `Mathlib.Dynamics.Newton` — Newton-Raphson method
- `Mathlib.Dynamics.OmegaLimit` — ω-limits
- `Mathlib.Dynamics.PeriodicPts.Defs` — Periodic points
- `Mathlib.Dynamics.PeriodicPts.Lemmas` — Extra lemmas about periodic points
- `Mathlib.Dynamics.SymbolicDynamics.Basic` — Symbolic dynamics on cancellative monoids
- `Mathlib.Dynamics.TopologicalEntropy.CoverEntropy` — Topological entropy via covers
- `Mathlib.Dynamics.TopologicalEntropy.DynamicalEntourage` — Dynamical entourages
- `Mathlib.Dynamics.TopologicalEntropy.NetEntropy` — Topological entropy via nets
- `Mathlib.Dynamics.TopologicalEntropy.Semiconj` — Topological entropy of the image of a set under a semiconjugacy
- `Mathlib.Dynamics.TopologicalEntropy.Subset` — Topological entropy of subsets: monotonicity, closure, union
- `Mathlib.Dynamics.Transitive` — Topologically transitive monoid actions

## 2. Ergodic theory

*Source:* P. Walters, *An Introduction to Ergodic Theory* (Springer 1982), table of contents, chap. 1–4 · 18 modules

- `Mathlib.Dynamics.BirkhoffSum.Average` — Birkhoff average
- `Mathlib.Dynamics.BirkhoffSum.Basic` — Birkhoff sums
- `Mathlib.Dynamics.BirkhoffSum.Integrable` — Measurability and integrability of Birkhoff sums
- `Mathlib.Dynamics.BirkhoffSum.Maximal` — Maximal ergodic theorem.
- `Mathlib.Dynamics.BirkhoffSum.NormedSpace` — Birkhoff average in a normed space
- `Mathlib.Dynamics.BirkhoffSum.QuasiMeasurePreserving` — Birkhoff sum and average for quasi-measure-preserving maps
- `Mathlib.Dynamics.Ergodic.Action.Basic` — Ergodic group actions
- `Mathlib.Dynamics.Ergodic.Action.OfMinimal` — Ergodicity from minimality
- `Mathlib.Dynamics.Ergodic.Action.Regular` — Regular action of a group on itself is ergodic
- `Mathlib.Dynamics.Ergodic.AddCircle` — Ergodic maps of the additive circle
- `Mathlib.Dynamics.Ergodic.AddCircleAdd` — Ergodicity of an irrational rotation
- `Mathlib.Dynamics.Ergodic.Conservative` — Conservative systems
- `Mathlib.Dynamics.Ergodic.EmpiricalMeasure` — Empirical measures and the Krylov–Bogolyubov theorem
- `Mathlib.Dynamics.Ergodic.Ergodic` — Ergodic maps and measures
- `Mathlib.Dynamics.Ergodic.Extreme` — Ergodic measures as extreme points
- `Mathlib.Dynamics.Ergodic.Function` — Functions invariant under a (quasi)ergodic map
- `Mathlib.Dynamics.Ergodic.MeasurePreserving` — Measure-preserving maps
- `Mathlib.Dynamics.Ergodic.RadonNikodym` — Radon-Nikodym derivative of invariant measures

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


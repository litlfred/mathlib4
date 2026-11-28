# Dynamics — narrative outline

> Linearised from the import graph of `Mathlib/Dynamics` at revision `c3e54ab` by `lean-library-ingest`. 37 modules, 853 declarations (204 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Flows and invariant sets

### 1.1 Flows and invariant sets

*Source:* `Mathlib.Dynamics.Flow` (347 lines; 18 definitions/instances, 40 results; Jean Lo)

- 1.1.1 Invariant sets
- 1.1.2 Flows

## 2. Symbolic dynamics on cancellative monoids

### 2.1 Symbolic dynamics on cancellative monoids

*Source:* `Mathlib.Dynamics.SymbolicDynamics.Basic` (658 lines; 13 definitions/instances, 19 results; Silvère Gangloff)

- 2.1.1 Why cancellativity?
- 2.1.2 Design choice: ambient vs. inner (subshift-relative) viewpoint
- 2.1.3 Namespacing policy
- 2.1.4 Full shift and shift action
- 2.1.5 Cylinders
- 2.1.6 Patterns and occurrences
- 2.1.7 Forbidden sets and subshifts

## 3. Fixed Points

### 3.1 Fixed points of a self-map

*Source:* `Mathlib.Dynamics.FixedPoints.Defs` (58 lines; 2 definitions/instances, 5 results; Yury Kudryashov)

### 3.2 Fixed points of a self-map

*Source:* `Mathlib.Dynamics.FixedPoints.Basic` (149 lines; 0 definitions/instances, 22 results; Yury Kudryashov)

### 3.3 Results about pointwise operations on sets with iteration.

*Source:* `Mathlib.Dynamics.FixedPoints.Prufer` (48 lines; 0 definitions/instances, 1 results; Oliver Nash)

### 3.4 Support of a self-map

*Source:* `Mathlib.Dynamics.FixedPoints.Support` (73 lines; 2 definitions/instances, 6 results; Thomas Browning)

### 3.5 Topological properties of fixed points

*Source:* `Mathlib.Dynamics.FixedPoints.Topology` (44 lines; 0 definitions/instances, 2 results; Yury Kudryashov, Johannes Hölzl)

## 4. ω-limits

### 4.1 ω-limits

*Source:* `Mathlib.Dynamics.OmegaLimit` (357 lines; 2 definitions/instances, 31 results; Jean Lo)

- 4.1.1 Definition and notation
- 4.1.2 Elementary properties
- 4.1.3 Equivalent definitions of the omega limit
- 4.1.4 Set operations and omega limits
- 4.1.5 ω-limits and compactness
- 4.1.6 ω-limits of flows by a monoid
- 4.1.7 ω-limits of flows by a group

## 5. Minimal action of a group

### 5.1 Minimal action of a group

*Source:* `Mathlib.Dynamics.Minimal` (108 lines; 3 definitions/instances, 9 results; Yury Kudryashov)

## 6. Topologically transitive monoid actions

### 6.1 Topologically transitive monoid actions

*Source:* `Mathlib.Dynamics.Transitive` (124 lines; 3 definitions/instances, 7 results; Daniel Figueroa)

## 7. Periodic Pts

### 7.1 Periodic points

*Source:* `Mathlib.Dynamics.PeriodicPts.Defs` (654 lines; 7 definitions/instances, 98 results; Yury Kudryashov)

- 7.1.1 Multiples of `MulAction.period`

### 7.2 Extra lemmas about periodic points

*Source:* `Mathlib.Dynamics.PeriodicPts.Lemmas` (192 lines; 0 definitions/instances, 23 results; Yury Kudryashov)

## 8. Translation number of a monotone real map that commutes with `x ↦ x + 1`

### 8.1 Translation number of a monotone real map that commutes with `x ↦ x + 1`

*Source:* `Mathlib.Dynamics.Circle.RotationNumber.TranslationNumber` (893 lines; 11 definitions/instances, 123 results; Yury Kudryashov)

- 8.1.1 Definition and monoid structure
- 8.1.2 Translate by a constant
- 8.1.3 Commutativity with integer translations
- 8.1.4 Pointwise order on circle maps
- 8.1.5 Estimates on `(f * g) 0`
- 8.1.6 Limits at infinities and continuity
- 8.1.7 Estimates on `(f^n) x`
- 8.1.8 Definition of translation number

## 9. Newton-Raphson method

### 9.1 Newton-Raphson method

*Source:* `Mathlib.Dynamics.Newton` (128 lines; 1 definitions/instances, 8 results; Antoine Chambert-Loir, Oliver Nash)

- 9.1.1 Main definitions / results:

## 10. Topological Entropy

### 10.1 Dynamical entourages

*Source:* `Mathlib.Dynamics.TopologicalEntropy.DynamicalEntourage` (150 lines; 3 definitions/instances, 15 results; Damien Thomine, Pietro Monticone)

### 10.2 Topological entropy via covers

*Source:* `Mathlib.Dynamics.TopologicalEntropy.CoverEntropy` (514 lines; 6 definitions/instances, 50 results; Damien Thomine, Pietro Monticone)

- 10.2.1 Dynamical covers
- 10.2.2 Minimal cardinality of dynamical covers
- 10.2.3 Cover entropy of entourages
- 10.2.4 Cover entropy

### 10.3 Topological entropy via nets

*Source:* `Mathlib.Dynamics.TopologicalEntropy.NetEntropy` (394 lines; 4 definitions/instances, 36 results; Damien Thomine, Pietro Monticone)

- 10.3.1 Dynamical nets
- 10.3.2 Maximal cardinality of dynamical nets
- 10.3.3 Net entropy of entourages
- 10.3.4 Relationship with entropy via covers

### 10.4 Topological entropy of the image of a set under a semiconjugacy

*Source:* `Mathlib.Dynamics.TopologicalEntropy.Semiconj` (237 lines; 0 definitions/instances, 17 results; Damien Thomine, Pietro Monticone)

### 10.5 Topological entropy of subsets: monotonicity, closure, union

*Source:* `Mathlib.Dynamics.TopologicalEntropy.Subset` (223 lines; 1 definitions/instances, 26 results; Damien Thomine)

- 10.5.1 Monotonicity of entropy as a function of the subset
- 10.5.2 Closure
- 10.5.3 Finite unions

## 11. Birkhoff Sum

### 11.1 Birkhoff sums

*Source:* `Mathlib.Dynamics.BirkhoffSum.Basic` (166 lines; 1 definitions/instances, 26 results; Yury Kudryashov)

### 11.2 Birkhoff average

*Source:* `Mathlib.Dynamics.BirkhoffSum.Average` (170 lines; 1 definitions/instances, 22 results; Yury Kudryashov, Lua Viana Reis, Oliver Butterley)

### 11.3 Birkhoff sum and average for quasi-measure-preserving maps

*Source:* `Mathlib.Dynamics.BirkhoffSum.QuasiMeasurePreserving` (55 lines; 0 definitions/instances, 2 results; Oliver Butterley, Lua Viana Reis)

### 11.4 Measurability and integrability of Birkhoff sums

*Source:* `Mathlib.Dynamics.BirkhoffSum.Integrable` (72 lines; 0 definitions/instances, 6 results; Lua Viana Reis)

### 11.5 Birkhoff average in a normed space

*Source:* `Mathlib.Dynamics.BirkhoffSum.NormedSpace` (163 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 11.6 Maximal ergodic theorem.

*Source:* `Mathlib.Dynamics.BirkhoffSum.Maximal` (273 lines; 3 definitions/instances, 19 results; Lua Viana Reis)

- 11.6.1 Implementation

## 12. Ergodic

### 12.1 Measure-preserving maps

*Source:* `Mathlib.Dynamics.Ergodic.MeasurePreserving` (257 lines; 1 definitions/instances, 35 results; Yury Kudryashov)

### 12.2 Ergodic maps and measures

*Source:* `Mathlib.Dynamics.Ergodic.Ergodic` (282 lines; 3 definitions/instances, 34 results; Oliver Nash)

### 12.3 Conservative systems

*Source:* `Mathlib.Dynamics.Ergodic.Conservative` (232 lines; 1 definitions/instances, 17 results; Yury Kudryashov)

### 12.4 Ergodic group actions

*Source:* `Mathlib.Dynamics.Ergodic.Action.Basic` (97 lines; 2 definitions/instances, 5 results; Yury Kudryashov)

### 12.5 Functions invariant under a (quasi)ergodic map

*Source:* `Mathlib.Dynamics.Ergodic.Function` (116 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 12.6 Regular action of a group on itself is ergodic

*Source:* `Mathlib.Dynamics.Ergodic.Action.Regular` (58 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

### 12.7 Radon-Nikodym derivative of invariant measures

*Source:* `Mathlib.Dynamics.Ergodic.RadonNikodym` (110 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 12.8 Ergodic measures as extreme points

*Source:* `Mathlib.Dynamics.Ergodic.Extreme` (119 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 12.9 Ergodicity from minimality

*Source:* `Mathlib.Dynamics.Ergodic.Action.OfMinimal` (266 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 12.10 Ergodic maps of the additive circle

*Source:* `Mathlib.Dynamics.Ergodic.AddCircle` (186 lines; 0 definitions/instances, 6 results; Oliver Nash)

### 12.11 Ergodicity of an irrational rotation

*Source:* `Mathlib.Dynamics.Ergodic.AddCircleAdd` (39 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 12.12 Empirical measures and the Krylov–Bogolyubov theorem

*Source:* `Mathlib.Dynamics.Ergodic.EmpiricalMeasure` (174 lines; 2 definitions/instances, 5 results; Jeremy Parker, Lua Viana Reis)


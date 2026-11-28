# Analysis — narrative outline

> Linearised from the import graph of `Mathlib/Analysis` at revision `76aee2b` by `lean-library-ingest`. 819 modules, 27656 declarations (7535 with docstrings), in 28 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Oscillation, and 8 further short topics

## 1. Oscillation

### 1.1 Oscillation

*Source:* `Mathlib.Analysis.Oscillation` (169 lines; 2 definitions/instances, 8 results; James Sundstrom)

## 2. Delone sets

### 2.1 Delone sets

*Source:* `Mathlib.Analysis.AperiodicOrder.Delone.Basic` (209 lines; 7 definitions/instances, 13 results; Newell Jensen)

- 2.1.1 Basic properties

## 3. Convolution of functions using the Lebesgue integral

### 3.1 Convolution of functions using the Lebesgue integral

*Source:* `Mathlib.Analysis.LConvolution` (156 lines; 1 definitions/instances, 8 results; David Ledvinka)

- 3.1.1 Design Decisions

## 4. Convolution of functions

### 4.1 Convolution of functions

*Source:* `Mathlib.Analysis.Convolution` (1045 lines; 4 definitions/instances, 71 results; Floris van Doorn)

- 4.1.1 Design Decisions
- 4.1.2 To do

## 5. Comparing sums and integrals

### 5.1 Comparing sums and integrals

*Source:* `Mathlib.Analysis.SumIntegralComparisons` (342 lines; 0 definitions/instances, 29 results; Kevin H. Wilson, Alastair Irving)

- 5.1.1 Summary
- 5.1.2 Comparison of infinite sums and integrals

## 6. Rational approximations to square roots of naturals

### 6.1 Rational approximations to square roots of naturals

*Source:* `Mathlib.Analysis.Rat.NatSqrt.Real` (62 lines; 0 definitions/instances, 4 results; Kim Morrison)

## 7. Constant speed

### 7.1 Constant speed

*Source:* `Mathlib.Analysis.ConstantSpeed` (266 lines; 3 definitions/instances, 14 results; Rémi Bottinelli)

## 8. Sums over residue classes

### 8.1 Sums over residue classes

*Source:* `Mathlib.Analysis.SumOverResidueClass` (114 lines; 0 definitions/instances, 7 results; Michael Stoll)

## 9. Hofer's lemma

### 9.1 Hofer's lemma

*Source:* `Mathlib.Analysis.Hofer` (99 lines; 0 definitions/instances, 1 results; Patrick Massot)

# Part II. Specific Limits

## 10. A collection of specific limit computations

### 10.1 A collection of specific limit computations

*Source:* `Mathlib.Analysis.SpecificLimits.Basic` (761 lines; 1 definitions/instances, 87 results; Sébastien Gouëzel, Johannes Hölzl, Yury Kudryashov, Patrick Massot)

- 10.1.1 Powers
- 10.1.2 Geometric series
- 10.1.3 Sequences with geometrically decaying distance in metric spaces
- 10.1.4 Summability tests based on comparison with geometric series
- 10.1.5 Positive sequences with small sums on countable types
- 10.1.6 Factorial
- 10.1.7 Ceil and floor

## 11. Arithmetic-geometric sequences

### 11.1 Arithmetic-geometric sequences

*Source:* `Mathlib.Analysis.SpecificLimits.ArithmeticGeometric` (141 lines; 1 definitions/instances, 15 results; Rémy Degenne)

## 12. A collection of specific limit computations

### 12.1 A collection of specific limit computations

*Source:* `Mathlib.Analysis.SpecificLimits.Normed` (1188 lines; 5 definitions/instances, 112 results; Anatole Dedecker, Sébastien Gouëzel, Yury Kudryashov, Dylan MacKenzie, Patrick Massot)

- 12.1.1 Powers
- 12.1.2 Geometric series
- 12.1.3 Summability tests based on comparison with geometric series
- 12.1.4 Dirichlet and alternating series tests
- 12.1.5 Partial sum bounds on alternating convergent series
- 12.1.6 Factorial

## 13. A collection of specific limit computations for `RCLike`

### 13.1 A collection of specific limit computations for `RCLike`

*Source:* `Mathlib.Analysis.SpecificLimits.RCLike` (41 lines; 0 definitions/instances, 3 results; Xavier Généreux, Patrick Massot)

## 14. Results on discretized exponentials

### 14.1 Results on discretized exponentials

*Source:* `Mathlib.Analysis.SpecificLimits.FloorPow` (187 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

## 15. The ratio of consecutive Fibonacci numbers

### 15.1 The ratio of consecutive Fibonacci numbers

*Source:* `Mathlib.Analysis.SpecificLimits.Fibonacci` (45 lines; 0 definitions/instances, 2 results; Snir Broshi)

# Part III. Convergence of subadditive sequences; Mean value inequalities; Mean value inequalities

## 16. Convergence of subadditive sequences

### 16.1 Convergence of subadditive sequences

*Source:* `Mathlib.Analysis.Subadditive` (171 lines; 3 definitions/instances, 9 results; Sébastien Gouëzel)

## 17. Mean value inequalities

### 17.1 Mean value inequalities

*Source:* `Mathlib.Analysis.MeanInequalities` (1272 lines; 0 definitions/instances, 88 results; Yury Kudryashov, Sébastien Gouëzel, Rémy Degenne, Jireh Loreaux)

- 17.1.1 AM-GM inequality:
- 17.1.2 HM-GM inequality:
- 17.1.3 Young's inequality
- 17.1.4 Hölder's inequality
- 17.1.5 Minkowski's inequality
- 17.1.6 AM-GM inequality
- 17.1.7 HM-GM inequality
- 17.1.8 Young's inequality
- 17.1.9 Hölder's and Minkowski's inequalities

## 18. Mean value inequalities

### 18.1 Mean value inequalities

*Source:* `Mathlib.Analysis.MeanInequalitiesPow` (458 lines; 1 definitions/instances, 41 results; Yury Kudryashov, Sébastien Gouëzel, Rémy Degenne)

- 18.1.1 Main theorems: generalized mean inequality

# Part IV. Asymptotics

## 19. Asymptotics

### 19.1 Asymptotics

*Source:* `Mathlib.Analysis.Asymptotics.Defs` (213 lines; 4 definitions/instances, 19 results; Jeremy Avigad, Yury Kudryashov)

## 20. Basic properties of asymptotic relations

### 20.1 Basic properties of asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Basic` (564 lines; 8 definitions/instances, 97 results; Jeremy Avigad, Yury Kudryashov)

- 20.1.1 NNNorm
- 20.1.2 Conversions
- 20.1.3 Subsingleton
- 20.1.4 Congruence
- 20.1.5 Filter operations and transitivity
- 20.1.6 Simplification: norm

## 21. Asymptotic relations and product types

### 21.1 Asymptotic relations and product types

*Source:* `Mathlib.Analysis.Asymptotics.Prod` (172 lines; 0 definitions/instances, 31 results; Jeremy Avigad, Yury Kudryashov)

- 21.1.1 Product of functions (right)

## 22. Arithmetic operations on asymptotic relations

### 22.1 Arithmetic operations on asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Arith` (467 lines; 0 definitions/instances, 72 results; Jeremy Avigad, Yury Kudryashov)

- 22.1.1 Simplification: absolute value
- 22.1.2 Simplification: negate
- 22.1.3 Addition and subtraction
- 22.1.4 Lemmas about `IsBigO (f₁ - f₂) g l` / `IsLittleO (f₁ - f₂) g l` treated as a binary relation
- 22.1.5 Zero and other constants
- 22.1.6 Sum

## 23. Ring and field operations on asymptotic relations

### 23.1 Ring and field operations on asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Ring` (263 lines; 0 definitions/instances, 43 results; Jeremy Avigad, Yury Kudryashov)

- 23.1.1 Multiplication by a constant
- 23.1.2 Multiplication
- 23.1.3 Inverse
- 23.1.4 Eventually (u / v) * v = u

## 24. Asymptotics in the completion of a normed space

### 24.1 Asymptotics in the completion of a normed space

*Source:* `Mathlib.Analysis.Asymptotics.Completion` (57 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

## 25. Linear growth

### 25.1 Linear growth

*Source:* `Mathlib.Analysis.Asymptotics.LinearGrowth` (606 lines; 4 definitions/instances, 64 results; Damien Thomine)

- 25.1.1 Definition
- 25.1.2 Basic properties
- 25.1.3 Special cases
- 25.1.4 Addition and negation
- 25.1.5 Affine bounds
- 25.1.6 Infimum and supremum
- 25.1.7 Composition
- 25.1.8 Monotone sequences

## 26. Further basic lemmas about asymptotics

### 26.1 Further basic lemmas about asymptotics

*Source:* `Mathlib.Analysis.Asymptotics.Lemmas` (929 lines; 0 definitions/instances, 124 results; Jeremy Avigad, Yury Kudryashov)

- 26.1.1 Multiplication
- 26.1.2 Scalar multiplication
- 26.1.3 Relation between `f = o(g)` and `f / g → 0`
- 26.1.4 Relation between `f = o(g)` and `g / f → ∞`
- 26.1.5 Equivalent definitions of the form `∃ φ, u =ᶠ[l] φ * v` in a `NormedField`.
- 26.1.6 Miscellaneous lemmas

## 27. Super-Polynomial Function Decay

### 27.1 Super-Polynomial Function Decay

*Source:* `Mathlib.Analysis.Asymptotics.SuperpolynomialDecay` (324 lines; 1 definitions/instances, 34 results; Devon Tuma)

## 28. Asymptotic equivalence up to a constant

### 28.1 Asymptotic equivalence up to a constant

*Source:* `Mathlib.Analysis.Asymptotics.Theta` (338 lines; 7 definitions/instances, 58 results; Yury Kudryashov)

## 29. Asymptotic equivalence

### 29.1 Asymptotic equivalence

*Source:* `Mathlib.Analysis.Asymptotics.AsymptoticEquivalent` (487 lines; 10 definitions/instances, 58 results; Anatole Dedecker)

## 30. Asymptotics in a Topological Vector Space

### 30.1 Asymptotics in a Topological Vector Space

*Source:* `Mathlib.Analysis.Asymptotics.TVS` (875 lines; 12 definitions/instances, 101 results; Yury Kudryashov, Eric Wieser)

- 30.1.1 Transitivity lemmas

## 31. A collection of specific asymptotic results

### 31.1 A collection of specific asymptotic results

*Source:* `Mathlib.Analysis.Asymptotics.SpecificAsymptotics` (273 lines; 0 definitions/instances, 20 results; Anatole Dedecker)

- 31.1.1 Bounded Range versus `IsBigO` Asymptotics

## 32. Exponential growth

### 32.1 Exponential growth

*Source:* `Mathlib.Analysis.Asymptotics.ExpGrowth` (435 lines; 4 definitions/instances, 65 results; Damien Thomine)

- 32.1.1 Definition
- 32.1.2 Basic properties
- 32.1.3 Special cases
- 32.1.4 Multiplication and inversion
- 32.1.5 Comparison
- 32.1.6 Infimum and supremum
- 32.1.7 Addition
- 32.1.8 Composition
- 32.1.9 Monotone sequences

# Part V. Locally Convex

## 33. Polar set

### 33.1 Polar set

*Source:* `Mathlib.Analysis.LocallyConvex.Polar` (265 lines; 4 definitions/instances, 32 results; Moritz Doll, Kalle Kytölä) · *cites* [schaefer1966]

## 34. Local convexity

### 34.1 Local convexity

*Source:* `Mathlib.Analysis.LocallyConvex.Basic` (331 lines; 1 definitions/instances, 45 results; Jean Lo, Bhavik Mehta, Yaël Dillies) · *cites* [schaefer1966]

## 35. Balanced Core and Balanced Hull

### 35.1 Balanced Core and Balanced Hull

*Source:* `Mathlib.Analysis.LocallyConvex.BalancedCoreHull` (362 lines; 3 definitions/instances, 36 results; Moritz Doll) · *cites* [bourbaki1987]

- 35.1.1 Topological properties

## 36. Von Neumann Boundedness

### 36.1 Von Neumann Boundedness

*Source:* `Mathlib.Analysis.LocallyConvex.Bounded` (590 lines; 4 definitions/instances, 58 results; Moritz Doll) · *cites* [bourbaki1987]

## 37. Absolutely convex sets

### 37.1 Absolutely convex sets

*Source:* `Mathlib.Analysis.LocallyConvex.AbsConvex` (355 lines; 3 definitions/instances, 43 results; Moritz Doll) · *cites* [bourbaki1987]

## 38. Topology induced by a family of seminorms

### 38.1 Topology induced by a family of seminorms

*Source:* `Mathlib.Analysis.LocallyConvex.WithSeminorms` (1319 lines; 24 definitions/instances, 96 results; Moritz Doll, Anatole Dedecker)

- 38.1.1 Continuity of semilinear maps

## 39. Asymptotics for locally convex topological vector spaces

### 39.1 Asymptotics for locally convex topological vector spaces

*Source:* `Mathlib.Analysis.LocallyConvex.Asymptotics` (179 lines; 0 definitions/instances, 12 results; Anatole Dedecker, Moritz Doll)

## 40. Barrelled spaces and the Banach-Steinhaus theorem / Uniform Boundedness Principle

### 40.1 Barrelled spaces and the Banach-Steinhaus theorem / Uniform Boundedness Principle

*Source:* `Mathlib.Analysis.LocallyConvex.Barrelled` (231 lines; 3 definitions/instances, 4 results; Anatole Dedecker) · *cites* [bourbaki1987]

## 41. Continuity and Von Neumann boundedness

### 41.1 Continuity and Von Neumann boundedness

*Source:* `Mathlib.Analysis.LocallyConvex.ContinuousOfBounded` (130 lines; 1 definitions/instances, 4 results; Moritz Doll) · *cites* [bourbaki1987]

## 42. Local convexity of the strong topology

### 42.1 Local convexity of the strong topology

*Source:* `Mathlib.Analysis.LocallyConvex.StrongTopology` (74 lines; 1 definitions/instances, 1 results; Anatole Dedecker) · *cites* [bourbaki1987]

## 43. The topology of pointwise convergence is locally convex

### 43.1 The topology of pointwise convergence is locally convex

*Source:* `Mathlib.Analysis.LocallyConvex.PointwiseConvergence` (132 lines; 5 definitions/instances, 4 results; Moritz Doll)

## 44. Absolutely convex open sets

### 44.1 Absolutely convex open sets

*Source:* `Mathlib.Analysis.LocallyConvex.AbsConvexOpen` (138 lines; 5 definitions/instances, 7 results; Moritz Doll)

## 45. Weak Dual in Topological Vector Spaces

### 45.1 Weak Dual in Topological Vector Spaces

*Source:* `Mathlib.Analysis.LocallyConvex.WeakDual` (237 lines; 5 definitions/instances, 12 results; Moritz Doll) · *cites* [bourbaki1987], [rudin1991]

## 46. Separation Hahn-Banach theorem

### 46.1 Separation Hahn-Banach theorem

*Source:* `Mathlib.Analysis.LocallyConvex.Separation` (406 lines; 0 definitions/instances, 30 results; Bhavik Mehta, Yaël Dillies)

## 47. Spaces with separating dual

### 47.1 Spaces with separating dual

*Source:* `Mathlib.Analysis.LocallyConvex.SeparatingDual` (235 lines; 6 definitions/instances, 13 results; Sébastien Gouëzel, Filippo A. E. Nuccio)

## 48. The weak operator topology

### 48.1 The weak operator topology

*Source:* `Mathlib.Analysis.LocallyConvex.WeakOperatorTopology` (538 lines; 33 definitions/instances, 66 results; Frédéric Dupuis)

- 48.1.1 Basic properties common with `E →L[𝕜] F`
- 48.1.2 The topology of `E →WOT[𝕜] F`
- 48.1.3 The WOT is induced by a family of seminorms

## 49. Closures of convex sets in locally convex spaces

### 49.1 Closures of convex sets in locally convex spaces

*Source:* `Mathlib.Analysis.LocallyConvex.WeakSpace` (137 lines; 2 definitions/instances, 5 results; Jireh Loreaux)

## 50. Hahn-Banach theorem for polynormable spaces

### 50.1 Hahn-Banach theorem for polynormable spaces

*Source:* `Mathlib.Analysis.LocallyConvex.HahnBanach` (125 lines; 0 definitions/instances, 7 results; Yongxi Lin)

## 51. Montel spaces

### 51.1 Montel spaces

*Source:* `Mathlib.Analysis.LocallyConvex.Montel` (132 lines; 3 definitions/instances, 4 results; Moritz Doll) · *cites* [treves1967]

# Part VI. Equivalence of real-valued absolute values; Convergence of `p`-series; Convergence of `p`-series (complex case)

## 52. Equivalence of real-valued absolute values

### 52.1 Equivalence of real-valued absolute values

*Source:* `Mathlib.Analysis.AbsoluteValue.Equivalence` (446 lines; 2 definitions/instances, 28 results; Michael Stoll)

## 53. Convergence of `p`-series

### 53.1 Convergence of `p`-series

*Source:* `Mathlib.Analysis.PSeries` (477 lines; 1 definitions/instances, 36 results; Yury Kudryashov)

- 53.1.1 Schlömilch's generalization of the Cauchy condensation test
- 53.1.2 Convergence of the `p`-series
- 53.1.3 Translating the `p`-series by a real number

## 54. Convergence of `p`-series (complex case)

### 54.1 Convergence of `p`-series (complex case)

*Source:* `Mathlib.Analysis.PSeriesComplex` (35 lines; 0 definitions/instances, 1 results; David Loeffler)

# Part VII. RCLike

## 55. `RCLike`: a typeclass for ℝ or ℂ

### 55.1 `RCLike`: a typeclass for ℝ or ℂ

*Source:* `Mathlib.Analysis.RCLike.Basic` (1575 lines; 32 definitions/instances, 280 results; Frédéric Dupuis)

- 55.1.1 Characteristic zero
- 55.1.2 The imaginary unit, `I`
- 55.1.3 Inversion
- 55.1.4 Cast lemmas
- 55.1.5 Norm
- 55.1.6 Cauchy sequences
- 55.1.7 ℝ-dependent results

## 56. Extending an `ℝ`-linear functional to a `𝕜`-linear functional

### 56.1 Extending an `ℝ`-linear functional to a `𝕜`-linear functional

*Source:* `Mathlib.Analysis.RCLike.Extend` (137 lines; 4 definitions/instances, 7 results; Ruben Van de Velde)

## 57. Relationships between unique differentiability over `ℝ` and `ℂ`

### 57.1 Relationships between unique differentiability over `ℝ` and `ℂ`

*Source:* `Mathlib.Analysis.RCLike.TangentCone` (50 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

## 58. Results on bounded continuous functions with `RCLike` values

### 58.1 Results on bounded continuous functions with `RCLike` values

*Source:* `Mathlib.Analysis.RCLike.BoundedContinuous` (64 lines; 0 definitions/instances, 1 results; Jakob Stiefel)

## 59. Mapping `C(X, ℝ)` to `C(X, 𝕜)` and back

### 59.1 Mapping `C(X, ℝ)` to `C(X, 𝕜)` and back

*Source:* `Mathlib.Analysis.RCLike.ContinuousMap` (123 lines; 4 definitions/instances, 18 results; Monica Omar)

## 60. Square root on `RCLike`

### 60.1 Square root on `RCLike`

*Source:* `Mathlib.Analysis.RCLike.Sqrt` (156 lines; 2 definitions/instances, 24 results; Monica Omar)

## 61. Further lemmas about `RCLike`

### 61.1 Further lemmas about `RCLike`

*Source:* `Mathlib.Analysis.RCLike.Lemmas` (114 lines; 2 definitions/instances, 11 results; Frédéric Dupuis)

## 62. L2 inner product of finite sequences

### 62.1 L2 inner product of finite sequences

*Source:* `Mathlib.Analysis.RCLike.Inner` (173 lines; 2 definitions/instances, 29 results; Yaël Dilies)

# Part VIII. Quaternions as a normed algebra; Von Neumann algebras

## 63. Quaternions as a normed algebra

### 63.1 Quaternions as a normed algebra

*Source:* `Mathlib.Analysis.Quaternion` (231 lines; 12 definitions/instances, 29 results; Yury Kudryashov, Eric Wieser)

## 64. Von Neumann algebras

### 64.1 Von Neumann algebras

*Source:* `Mathlib.Analysis.VonNeumannAlgebra.Basic` (166 lines; 7 definitions/instances, 10 results; Kim Morrison)

# Part IX. Convex

## 65. Segments in vector spaces, and 52 further short topics

### 65.1 Segments in vector spaces

*Source:* `Mathlib.Analysis.Convex.Segment` (693 lines; 2 definitions/instances, 79 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies)

### 65.2 Star-convex sets

*Source:* `Mathlib.Analysis.Convex.Star` (452 lines; 1 definitions/instances, 49 results; Yaël Dillies)

### 65.3 Convex sets

*Source:* `Mathlib.Analysis.Convex.Basic` (657 lines; 2 definitions/instances, 100 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies)

- 65.3.1 Convexity of sets

### 65.4 Convex and concave functions

*Source:* `Mathlib.Analysis.Convex.Function` (1148 lines; 4 definitions/instances, 140 results; Alexander Bentkamp, François Dupuis)

### 65.5 Convex hull

*Source:* `Mathlib.Analysis.Convex.Hull` (224 lines; 1 definitions/instances, 30 results; Yury Kudryashov, Yaël Dillies)

### 65.6 Specific lemmas about convexity over `ℝ≥0`

*Source:* `Mathlib.Analysis.Convex.NNReal` (50 lines; 0 definitions/instances, 4 results; Anatole Dedecker)

### 65.7 Topological properties of the set of convex/concave functions

*Source:* `Mathlib.Analysis.Convex.FunctionTopology` (55 lines; 0 definitions/instances, 2 results; Frédéric Dupuis)

### 65.8 Convex join

*Source:* `Mathlib.Analysis.Convex.Join` (198 lines; 1 definitions/instances, 31 results; Yaël Dillies)

### 65.9 Convex and concave piecewise functions

*Source:* `Mathlib.Analysis.Convex.Piecewise` (128 lines; 0 definitions/instances, 4 results; Mitchell Horner)

### 65.10 Slopes of convex functions

*Source:* `Mathlib.Analysis.Convex.Slope` (304 lines; 0 definitions/instances, 25 results; Yury Kudryashov, Malo Jaffré)

### 65.11 Extreme sets

*Source:* `Mathlib.Analysis.Convex.Extreme` (328 lines; 3 definitions/instances, 31 results; Yaël Dillies, Bhavik Mehta) · *cites* [simon2011]

### 65.12 Minima and maxima of convex functions

*Source:* `Mathlib.Analysis.Convex.Extrema` (91 lines; 0 definitions/instances, 5 results; Frédéric Dupuis)

### 65.13 Product of convex functions

*Source:* `Mathlib.Analysis.Convex.Mul` (189 lines; 0 definitions/instances, 20 results; Yaël Dillies)

### 65.14 A convex set is contractible

*Source:* `Mathlib.Analysis.Convex.Contractible` (45 lines; 1 definitions/instances, 2 results; Yury Kudryashov)

### 65.15 Segment between 2 points as a bundled path

*Source:* `Mathlib.Analysis.Convex.PathConnected` (141 lines; 1 definitions/instances, 17 results; Patrick Massot, Yury Kudryashov)

### 65.16 Quasiconvex and quasiconcave functions

*Source:* `Mathlib.Analysis.Convex.Quasiconvex` (308 lines; 3 definitions/instances, 41 results; Yaël Dillies, Antoine Chambert-Loir, Anatole Dedecker)

### 65.17 Exposed sets

*Source:* `Mathlib.Analysis.Convex.Exposed` (240 lines; 3 definitions/instances, 21 results; Yaël Dillies, Bhavik Mehta) · *cites* [simon2011]

### 65.18 Convex combinations

*Source:* `Mathlib.Analysis.Convex.Combination` (642 lines; 2 definitions/instances, 56 results; Yury Kudryashov)

### 65.19 Carathéodory's convexity theorem

*Source:* `Mathlib.Analysis.Convex.Caratheodory` (195 lines; 1 definitions/instances, 9 results; Johan Commelin, Kim Morrison)

### 65.20 Jensen's inequality and maximum principle for convex functions

*Source:* `Mathlib.Analysis.Convex.Jensen` (424 lines; 0 definitions/instances, 38 results; Alexander Bentkamp, Yury Kudryashov)

- 65.20.1 Jensen's inequality
- 65.20.2 Strict Jensen inequality
- 65.20.3 Equality case of Jensen's inequality
- 65.20.4 Maximum principle

### 65.21 Stone's separation theorem

*Source:* `Mathlib.Analysis.Convex.StoneSeparation` (114 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 65.22 Convex independence

*Source:* `Mathlib.Analysis.Convex.Independent` (206 lines; 1 definitions/instances, 13 results; Yaël Dillies, Bhavik Mehta)

- 65.22.1 Extreme points

### 65.23 The standard simplex

*Source:* `Mathlib.Analysis.Convex.StdSimplex` (471 lines; 13 definitions/instances, 43 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies, Joël Riou)

- 65.23.1 Diameter of a Standard Simplex (sup metric)
- 65.23.2 Barycenter of a Standard Simplex

### 65.24 Simplicial complexes

*Source:* `Mathlib.Analysis.Convex.SimplicialComplex.Basic` (243 lines; 11 definitions/instances, 19 results; Yaël Dillies, Bhavik Mehta)

- 65.24.1 Vertices
- 65.24.2 Facets
- 65.24.3 The semilattice of simplicial complexes

### 65.25 Simplicial complexes from affinely independent points

*Source:* `Mathlib.Analysis.Convex.SimplicialComplex.AffineIndependentUnion` (116 lines; 4 definitions/instances, 0 results; Bolton Bailey)

### 65.26 Convex spaces with compatible metric structure

*Source:* `Mathlib.Analysis.Convex.MetricSpace` (286 lines; 4 definitions/instances, 14 results; Andrew Yang, Yaël Dillies)

### 65.27 Totally Bounded sets and Convex Hulls

*Source:* `Mathlib.Analysis.Convex.TotallyBounded` (52 lines; 0 definitions/instances, 2 results; Christopher Hoskin) · *cites* [bourbaki1987]

### 65.28 The Minkowski functional, normed field version

*Source:* `Mathlib.Analysis.Convex.EGauge` (429 lines; 1 definitions/instances, 45 results; Yury Kudryashov)

### 65.29 Convex bodies

*Source:* `Mathlib.Analysis.Convex.Body` (240 lines; 14 definitions/instances, 18 results; Paul A. Reichert)

### 65.30 Partition of unity and convex sets

*Source:* `Mathlib.Analysis.Convex.PartitionOfUnity` (76 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 65.31 Strictly convex spaces

*Source:* `Mathlib.Analysis.Convex.StrictConvexSpace` (219 lines; 2 definitions/instances, 19 results; Yaël Dillies, Yury Kudryashov)

### 65.32 Uniformly convex spaces

*Source:* `Mathlib.Analysis.Convex.Uniform` (124 lines; 2 definitions/instances, 3 results; Yaël Dillies)

### 65.33 Convex combinations in strictly convex sets and spaces.

*Source:* `Mathlib.Analysis.Convex.StrictCombination` (163 lines; 0 definitions/instances, 8 results; Joseph Myers)

### 65.34 Triangle equality for finite sums

*Source:* `Mathlib.Analysis.Convex.TriangleEquality` (106 lines; 0 definitions/instances, 5 results; Matteo Cipollina, Michail Karatarakis)

### 65.35 Strictly convex sets

*Source:* `Mathlib.Analysis.Convex.Strict` (398 lines; 1 definitions/instances, 49 results; Yaël Dillies)

### 65.36 Extreme points of (strictly convex) sets

*Source:* `Mathlib.Analysis.Convex.Strict.Extreme` (102 lines; 0 definitions/instances, 7 results; Monica Omar)

### 65.37 (Pre)images of strict convex sets under continuous linear equivalences

*Source:* `Mathlib.Analysis.Convex.ContinuousLinearEquiv` (43 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 65.38 Topological properties of convex sets

*Source:* `Mathlib.Analysis.Convex.Topology` (554 lines; 1 definitions/instances, 55 results; Alexander Bentkamp, Yury Kudryashov)

- 65.38.1 Topological vector spaces

### 65.39 (Strict) convexity and linear isometries

*Source:* `Mathlib.Analysis.Convex.LinearIsometry` (78 lines; 2 definitions/instances, 6 results; Yury Kudryashov)

### 65.40 The Minkowski functional

*Source:* `Mathlib.Analysis.Convex.Gauge` (643 lines; 2 definitions/instances, 64 results; Yaël Dillies, Bhavik Mehta) · *cites* [schaefer1966]

### 65.41 "Gauge rescale" homeomorphism between convex sets

*Source:* `Mathlib.Analysis.Convex.GaugeRescale` (200 lines; 3 definitions/instances, 16 results; Yury Kudryashov)

### 65.42 Radon's theorem on convex sets

*Source:* `Mathlib.Analysis.Convex.Radon` (284 lines; 0 definitions/instances, 10 results; Vasily Nesterov)

### 65.43 Betweenness in affine spaces

*Source:* `Mathlib.Analysis.Convex.Between` (1120 lines; 3 definitions/instances, 143 results; Joseph Myers)

### 65.44 Betweenness for lists of points.

*Source:* `Mathlib.Analysis.Convex.BetweenList` (304 lines; 2 definitions/instances, 26 results; Joseph Myers)

### 65.45 Points in sight

*Source:* `Mathlib.Analysis.Convex.Visible` (218 lines; 1 definitions/instances, 11 results; Yaël Dillies)

### 65.46 Uniformly and strongly convex functions

*Source:* `Mathlib.Analysis.Convex.Strong` (178 lines; 4 definitions/instances, 24 results; Chenyi Li, Ziyu Wang, Yaël Dillies)

### 65.47 Sides of affine subspaces

*Source:* `Mathlib.Analysis.Convex.Side` (1120 lines; 4 definitions/instances, 132 results; Joseph Myers)

### 65.48 Betweenness in affine spaces for strictly convex spaces

*Source:* `Mathlib.Analysis.Convex.StrictConvexBetween` (161 lines; 1 definitions/instances, 10 results; Joseph Myers)

### 65.49 Convexity of functions and derivatives

*Source:* `Mathlib.Analysis.Convex.Deriv` (1053 lines; 0 definitions/instances, 106 results; Sébastien Gouëzel, Yury Kudryashov, David Loeffler)

- 65.49.1 Monotonicity of `f'` implies convexity of `f`
- 65.49.2 Convexity of `f` implies monotonicity of `f'`
- 65.49.3 Left and right derivative of a convex function in the interior of the set
- 65.49.4 Convex functions, derivative at left endpoint of secant
- 65.49.5 Convex functions, derivative at right endpoint of secant
- 65.49.6 Convex functions, monotonicity of derivative
- 65.49.7 Strict convex functions, derivative at left endpoint of secant
- 65.49.8 Strict convex functions, derivative at right endpoint of secant
- 65.49.9 Strict convex functions, strict monotonicity of derivative
- 65.49.10 Concave functions, derivative at left endpoint of secant
- 65.49.11 Concave functions, derivative at right endpoint of secant
- 65.49.12 Concave functions, anti-monotonicity of derivative
- 65.49.13 Strict concave functions, derivative at left endpoint of secant
- 65.49.14 Strict concave functions, derivative at right endpoint of secant
- 65.49.15 Strict concave functions, anti-monotonicity of derivative

### 65.50 Ample subsets of real vector spaces

*Source:* `Mathlib.Analysis.Convex.AmpleSet` (145 lines; 1 definitions/instances, 10 results; Anatole Dedecker, Floris van Doorn)

- 65.50.1 Definition and invariance
- 65.50.2 Subspaces of codimension at least two have ample complement

### 65.51 Collection of convex functions

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Basic` (240 lines; 0 definitions/instances, 12 results; Yury Kudryashov, Sébastien Gouëzel, Heather Macbeth)

- 65.51.1 See also

### 65.52 Convexity properties of `rpow`

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Pow` (96 lines; 0 definitions/instances, 6 results; Frédéric Dupuis)

### 65.53 Collection of convex functions

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Deriv` (172 lines; 0 definitions/instances, 13 results; Yury Kudryashov, Sébastien Gouëzel)

### 65.54 The Krein-Milman theorem

*Source:* `Mathlib.Analysis.Convex.KreinMilman` (126 lines; 0 definitions/instances, 3 results; Yaël Dillies) · *cites* [simon2011]

- 65.54.1 The lemma
- 65.54.2 The theorem
- 65.54.3 Related theorems

### 65.55 Approximation to convex functions

*Source:* `Mathlib.Analysis.Convex.Approximation` (279 lines; 0 definitions/instances, 17 results; Yongxi Lin) · *cites* [bourbaki1987]

- 65.55.1 Main Statement

### 65.56 Intrinsic frontier and interior

*Source:* `Mathlib.Analysis.Convex.Intrinsic` (494 lines; 3 definitions/instances, 51 results; Paul Reichert, Yaël Dillies) · *cites* [simon2011], [schneider2014]

### 65.57 Convex functions are continuous

*Source:* `Mathlib.Analysis.Convex.Continuous` (347 lines; 0 definitions/instances, 34 results; Yaël Dillies, Zichen Wang)

## 66. Cone

### 66.1 Closure of cones

*Source:* `Mathlib.Analysis.Convex.Cone.Closure` (86 lines; 2 definitions/instances, 7 results; Apurva Nakade)

### 66.2 Extension theorems

*Source:* `Mathlib.Analysis.Convex.Cone.Extension` (182 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Frédéric Dupuis)

- 66.2.1 M. Riesz extension theorem

### 66.3 Proper cones

*Source:* `Mathlib.Analysis.Convex.Cone.Basic` (189 lines; 9 definitions/instances, 21 results; Apurva Nakade, Yaël Dillies)

- 66.3.1 Topological properties of convex cones

### 66.4 The topological dual of a cone and Farkas' lemma

*Source:* `Mathlib.Analysis.Convex.Cone.Dual` (149 lines; 1 definitions/instances, 16 results; Yaël Dillies, Andrew Yang)

### 66.5 Tensor Products of Pointed Cones

*Source:* `Mathlib.Analysis.Convex.Cone.TensorProduct` (139 lines; 0 definitions/instances, 3 results; Bjørn Solheim) · *cites* [aubrunEntangleabilityCones2021]

- 66.5.1 Equality of minimal and maximal tensor products

### 66.6 Inner dual cone of a set

*Source:* `Mathlib.Analysis.Convex.Cone.InnerDual` (143 lines; 1 definitions/instances, 14 results; Alexander Bentkamp, Yaël Dillies)

- 66.6.1 Farkas' lemma and double dual of a cone in a Hilbert space

## 67. Doubly stochastic matrices, and 3 further short topics

### 67.1 Doubly stochastic matrices

*Source:* `Mathlib.Analysis.Convex.DoublyStochasticMatrix` (173 lines; 1 definitions/instances, 17 results; Bhavik Mehta)

### 67.2 Convex sets are null-measurable

*Source:* `Mathlib.Analysis.Convex.Measure` (93 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 67.3 Birkhoff's theorem

*Source:* `Mathlib.Analysis.Convex.Birkhoff` (211 lines; 0 definitions/instances, 6 results; Bhavik Mehta)

### 67.4 Jensen's inequality for integrals

*Source:* `Mathlib.Analysis.Convex.Integral` (341 lines; 0 definitions/instances, 22 results; Yury Kudryashov)

- 67.4.1 Non-strict Jensen's inequality
- 67.4.2 Strict Jensen's inequality

# Part X. Box Integral

## 68. Box

### 68.1 Rectangular boxes in `ℝⁿ`

*Source:* `Mathlib.Analysis.BoxIntegral.Box.Basic` (494 lines; 17 definitions/instances, 58 results; Yury Kudryashov)

- 68.1.1 Rectangular box: definition and partial order
- 68.1.2 Supremum of two boxes
- 68.1.3 `WithBot (Box ι)`
- 68.1.4 Hyperface of a box in `ℝⁿ⁺¹ = Fin (n + 1) → ℝ`
- 68.1.5 Covering of the interior of a box by a monotone sequence of smaller boxes

### 68.2 Induction on subboxes

*Source:* `Mathlib.Analysis.BoxIntegral.Box.SubboxInduction` (168 lines; 2 definitions/instances, 8 results; Yury Kudryashov)

## 69. Partition

### 69.1 Partitions of rectangular boxes in `ℝⁿ`

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Basic` (704 lines; 19 definitions/instances, 94 results; Yury Kudryashov)

### 69.2 Split a box along one or more hyperplanes

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Split` (367 lines; 5 definitions/instances, 38 results; Yury Kudryashov)

### 69.3 Tagged partitions

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Tagged` (404 lines; 15 definitions/instances, 51 results; Yury Kudryashov)

### 69.4 Induction on subboxes

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.SubboxInduction` (241 lines; 3 definitions/instances, 15 results; Yury Kudryashov)

### 69.5 Filters used in box-based integrals

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Filter` (531 lines; 23 definitions/instances, 27 results; Yury Kudryashov)

- 69.5.1 Integration parameters
- 69.5.2 Well-known sets of parameters
- 69.5.3 Filters and predicates on `TaggedPrepartition I`

### 69.6 Box additive functions

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Additive` (256 lines; 20 definitions/instances, 8 results; Yury Kudryashov)

- 69.6.1 Coercion, extensionality, and the defining property
- 69.6.2 Additive monoid structure
- 69.6.3 Constructions and combinators
- 69.6.4 Additive group structure
- 69.6.5 Scalar multiplication on a normed space
- 69.6.6 Difference along an axis: `upper − lower` over faces

### 69.7 Box-additive functions defined by measures

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Measure` (151 lines; 2 definitions/instances, 12 results; Yury Kudryashov)

## 70. Integrals of Riemann, Henstock-Kurzweil, and McShane

### 70.1 Integrals of Riemann, Henstock-Kurzweil, and McShane

*Source:* `Mathlib.Analysis.BoxIntegral.Basic` (902 lines; 6 definitions/instances, 65 results; Yury Kudryashov)

- 70.1.1 Integral sum and its basic properties
- 70.1.2 Basic integrability theory
- 70.1.3 Henstock-Sacks inequality and integrability on subboxes
- 70.1.4 Integrability conditions

## 71. Divergence integral for Henstock-Kurzweil integral

### 71.1 Divergence integral for Henstock-Kurzweil integral

*Source:* `Mathlib.Analysis.BoxIntegral.DivergenceTheorem` (279 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

## 72. McShane integrability vs Bochner integrability

### 72.1 McShane integrability vs Bochner integrability

*Source:* `Mathlib.Analysis.BoxIntegral.Integrability` (347 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

## 73. Unit Partition

### 73.1 Unit Partition

*Source:* `Mathlib.Analysis.BoxIntegral.UnitPartition` (512 lines; 7 definitions/instances, 41 results; Xavier Roblot)

- 73.1.1 Main definitions and results

# Part XI. Almost everywhere differentiability of functions with locally bounded variation

## 74. Almost everywhere differentiability of functions with locally bounded variation

### 74.1 Almost everywhere differentiability of functions with locally bounded variation

*Source:* `Mathlib.Analysis.BoundedVariation` (292 lines; 0 definitions/instances, 24 results; Sébastien Gouëzel)

- 74.1.1 Main definitions and results

# Part XII. Matrix

## 75. Measurable space structure on Matrices

### 75.1 Measurable space structure on Matrices

*Source:* `Mathlib.Analysis.Matrix.MeasurableSpace` (82 lines; 3 definitions/instances, 9 results; Gaëtan Serré)

## 76. Matrices as a normed space

### 76.1 Matrices as a normed space

*Source:* `Mathlib.Analysis.Matrix.Normed` (776 lines; 21 definitions/instances, 72 results; Heather Macbeth, Eric Wieser)

- 76.1.1 The elementwise supremum norm
- 76.1.2 The $L_\infty$ operator norm
- 76.1.3 The Frobenius norm

## 77. Golfand radius of matrices

### 77.1 Golfand radius of matrices

*Source:* `Mathlib.Analysis.Matrix.GelfandRadius` (58 lines; 0 definitions/instances, 4 results; Thomas Browning)

## 78. Hermitian matrices over ℝ and ℂ

### 78.1 Hermitian matrices over ℝ and ℂ

*Source:* `Mathlib.Analysis.Matrix.Hermitian` (78 lines; 0 definitions/instances, 6 results; Alexander Bentkamp)

## 79. Spectral theory of Hermitian matrices

### 79.1 Spectral theory of Hermitian matrices

*Source:* `Mathlib.Analysis.Matrix.Spectrum` (247 lines; 5 definitions/instances, 29 results; Alexander Bentkamp)

## 80. Spectrum of positive (semi)definite matrices

### 80.1 Spectrum of positive (semi)definite matrices

*Source:* `Mathlib.Analysis.Matrix.PosDef` (129 lines; 4 definitions/instances, 10 results; Alexander Bentkamp, Mohanad Ahmed)

- 80.1.1 Positive semidefinite matrices
- 80.1.2 Positive definite matrices

## 81. LDL decomposition

### 81.1 LDL decomposition

*Source:* `Mathlib.Analysis.Matrix.LDL` (123 lines; 5 definitions/instances, 6 results; Alexander Bentkamp)

## 82. Continuous Functional Calculus for Hermitian Matrices

### 82.1 Continuous Functional Calculus for Hermitian Matrices

*Source:* `Mathlib.Analysis.Matrix.HermitianFunctionalCalculus` (160 lines; 4 definitions/instances, 5 results; Jon Bannon, Jireh Loreaux)

## 83. The partial order on matrices

### 83.1 The partial order on matrices

*Source:* `Mathlib.Analysis.Matrix.Order` (331 lines; 8 definitions/instances, 19 results; Monica Omar) · *cites* [schur1911]

# Part XIII. ODE

## 84. Discrete Grönwall inequality

### 84.1 Discrete Grönwall inequality

*Source:* `Mathlib.Analysis.ODE.DiscreteGronwall` (104 lines; 0 definitions/instances, 3 results; Dennj Osele) · *cites* [Gronwall_1919]

- 84.1.1 See also
- 84.1.2 Generalized product form
- 84.1.3 Real-valued exponential form

## 85. Integral curves of vector fields on a normed vector space

### 85.1 Integral curves of vector fields on a normed vector space

*Source:* `Mathlib.Analysis.ODE.Basic` (133 lines; 3 definitions/instances, 15 results; Winston Yin)

## 86. Translation and scaling of integral curves

### 86.1 Translation and scaling of integral curves

*Source:* `Mathlib.Analysis.ODE.Transform` (175 lines; 0 definitions/instances, 19 results; Winston Yin)

- 86.1.1 Translation lemmas
- 86.1.2 Scaling lemmas

## 87. Grönwall's inequality

### 87.1 Grönwall's inequality

*Source:* `Mathlib.Analysis.ODE.Gronwall` (239 lines; 1 definitions/instances, 16 results; Yury Kudryashov)

- 87.1.1 Technical lemmas about `gronwallBound`
- 87.1.2 Inequality and corollaries

## 88. Picard-Lindelöf (Cauchy-Lipschitz) Theorem

### 88.1 Picard-Lindelöf (Cauchy-Lipschitz) Theorem

*Source:* `Mathlib.Analysis.ODE.PicardLindelof` (731 lines; 10 definitions/instances, 43 results; Yury Kudryashov, Winston Yin)

- 88.1.1 Main definitions and results
- 88.1.2 Assumptions of the Picard-Lindelöf theorem
- 88.1.3 Integral equation
- 88.1.4 Space of Lipschitz functions on a closed interval
- 88.1.5 Contracting map on the space of Lipschitz functions
- 88.1.6 Lipschitz continuity of the solution with respect to the initial condition
- 88.1.7 Properties of the integral equation
- 88.1.8 Properties of `IsPicardLindelof`
- 88.1.9 Existence of solutions to ODEs

## 89. Existence and uniqueness of solutions to ODEs

### 89.1 Existence and uniqueness of solutions to ODEs

*Source:* `Mathlib.Analysis.ODE.ExistUnique` (352 lines; 0 definitions/instances, 15 results; Winston Yin)

- 89.1.1 Existence of solutions to ODEs
- 89.1.2 $C^1$ vector field
- 89.1.3 Uniqueness of solutions to ODEs

# Part XIV. Real

## 90. Square root of a real number

### 90.1 Square root of a real number

*Source:* `Mathlib.Analysis.Real.Sqrt` (510 lines; 3 definitions/instances, 106 results; Mario Carneiro, Floris van Doorn, Yury Kudryashov)

## 91. Some lemmas on the spectrum and quasispectrum of elements and positivity

### 91.1 Some lemmas on the spectrum and quasispectrum of elements and positivity

*Source:* `Mathlib.Analysis.Real.Spectrum` (96 lines; 0 definitions/instances, 11 results; Jireh Loreaux)

## 92. The cardinality of the reals

### 92.1 The cardinality of the reals

*Source:* `Mathlib.Analysis.Real.Cardinality` (307 lines; 3 definitions/instances, 27 results; Floris van Doorn)

## 93. Representation of reals in positional system

### 93.1 Representation of reals in positional system

*Source:* `Mathlib.Analysis.Real.OfDigits` (221 lines; 3 definitions/instances, 17 results; Vasilii Nesterov)

## 94. Construction of the hyperreal numbers as an ultraproduct of real sequences

### 94.1 Construction of the hyperreal numbers as an ultraproduct of real sequences

*Source:* `Mathlib.Analysis.Real.Hyperreal` (390 lines; 11 definitions/instances, 59 results; Abhimanyu Pallavi Sudhir, Violeta Hernández Palacios)

- 94.1.1 Basic constants
- 94.1.2 Some facts about `Tendsto`

## 95. Pi

### 95.1 Pi

*Source:* `Mathlib.Analysis.Real.Pi.Bounds` (234 lines; 0 definitions/instances, 19 results; Floris van Doorn, Mario Carneiro)

### 95.2 Chudnovsky's formula for π

*Source:* `Mathlib.Analysis.Real.Pi.Chudnovsky` (61 lines; 4 definitions/instances, 0 results; Kim Morrison) · *cites* [Milla_2018], [Chen_Glebov_2018]

### 95.3 The Wallis formula for Pi

*Source:* `Mathlib.Analysis.Real.Pi.Wallis` (118 lines; 1 definitions/instances, 8 results; Hanting Zhang)

### 95.4 Leibniz's series for `π`

*Source:* `Mathlib.Analysis.Real.Pi.Leibniz` (66 lines; 0 definitions/instances, 1 results; Benjamin Davidson, Jeremy Tan)

### 95.5 `Real.pi` is irrational

*Source:* `Mathlib.Analysis.Real.Pi.Irrational` (312 lines; 3 definitions/instances, 13 results; Bhavik Mehta)

# Part XV. The Mellin transform; Bounds for sums and integrals of `x ^ k * exp (-c * x)`

## 96. The Mellin transform

### 96.1 The Mellin transform

*Source:* `Mathlib.Analysis.MellinTransform` (460 lines; 5 definitions/instances, 28 results; David Loeffler)

- 96.1.1 Convergence of Mellin transform integrals
- 96.1.2 Mellin transforms of functions on `Ioc 0 1`

## 97. Bounds for sums and integrals of `x ^ k * exp (-c * x)`

### 97.1 Bounds for sums and integrals of `x ^ k * exp (-c * x)`

*Source:* `Mathlib.Analysis.SumIntegralExpDecay` (85 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Pietro Monticone)

# Part XVI. Analytic

## 98. Radius of convergence of a power series

### 98.1 Radius of convergence of a power series

*Source:* `Mathlib.Analysis.Analytic.ConvergenceRadius` (489 lines; 3 definitions/instances, 50 results; Sébastien Gouëzel, Yury Kudryashov)

- 98.1.1 The radius of a formal multilinear series

## 99. Analytic functions

### 99.1 Analytic functions

*Source:* `Mathlib.Analysis.Analytic.Basic` (1135 lines; 8 definitions/instances, 123 results; Sébastien Gouëzel, Yury Kudryashov)

- 99.1.1 Expanding a function as a power series
- 99.1.2 `HasFPowerSeriesOnBall` and `HasFPowerSeriesWithinOnBall`
- 99.1.3 Composition with linear maps
- 99.1.4 Relation between analytic function and the partial sums of its power series

## 100. Scalar series

### 100.1 Scalar series

*Source:* `Mathlib.Analysis.Analytic.OfScalars` (332 lines; 3 definitions/instances, 32 results; Edward Watine)

- 100.1.1 Main definitions / results

## 101. Changing origin in a power series

### 101.1 Changing origin in a power series

*Source:* `Mathlib.Analysis.Analytic.ChangeOrigin` (413 lines; 5 definitions/instances, 29 results; Sébastien Gouëzel, Yury Kudryashov)

## 102. Continuously polynomial functions

### 102.1 Continuously polynomial functions

*Source:* `Mathlib.Analysis.Analytic.CPolynomialDef` (499 lines; 4 definitions/instances, 58 results; Sophie Morel)

## 103. Linear functions are analytic

### 103.1 Linear functions are analytic

*Source:* `Mathlib.Analysis.Analytic.Linear` (235 lines; 2 definitions/instances, 42 results; Yury Kudryashov)

## 104. Composition of analytic functions

### 104.1 Composition of analytic functions

*Source:* `Mathlib.Analysis.Analytic.Composition` (1291 lines; 12 definitions/instances, 59 results; Sébastien Gouëzel, Johan Commelin)

- 104.1.1 Composing formal multilinear series
- 104.1.2 The identity formal power series
- 104.1.3 Summability properties of the composition of formal power series
- 104.1.4 Composing analytic functions
- 104.1.5 Associativity of the composition of formal multilinear series

## 105. Inverse of analytic functions

### 105.1 Inverse of analytic functions

*Source:* `Mathlib.Analysis.Analytic.Inverse` (694 lines; 2 definitions/instances, 19 results; Sébastien Gouëzel)

- 105.1.1 The left inverse of a formal multilinear series
- 105.1.2 The right inverse of a formal multilinear series
- 105.1.3 Coincidence of the left and the right inverse
- 105.1.4 Convergence of the inverse of a power series
- 105.1.5 The inverse of an analytic open partial homeomorphism is analytic

## 106. Various ways to combine analytic functions

### 106.1 Various ways to combine analytic functions

*Source:* `Mathlib.Analysis.Analytic.Constructions` (1301 lines; 2 definitions/instances, 173 results; David Loeffler, Geoffrey Irving, Stefan Kebekus)

- 106.1.1 Constants are analytic
- 106.1.2 Addition, negation, subtraction, scalar multiplication
- 106.1.3 Cartesian products are analytic
- 106.1.4 Analyticity in Pi spaces
- 106.1.5 Arithmetic on analytic functions
- 106.1.6 Composition with a linear map
- 106.1.7 Restriction of scalars
- 106.1.8 Inversion is analytic
- 106.1.9 Finite sums and products of analytic functions
- 106.1.10 Unshifting

## 107. Properties of analyticity restricted to a set

### 107.1 Properties of analyticity restricted to a set

*Source:* `Mathlib.Analysis.Analytic.Within` (217 lines; 0 definitions/instances, 9 results; Geoffrey Irving)

- 107.1.1 Basic properties
- 107.1.2 Equivalence to analyticity of a local extension

## 108. Uniqueness principle for analytic functions

### 108.1 Uniqueness principle for analytic functions

*Source:* `Mathlib.Analysis.Analytic.Uniqueness` (241 lines; 0 definitions/instances, 12 results; Sébastien Gouëzel)

- 108.1.1 Uniqueness of power series

## 109. Properties of continuously polynomial functions

### 109.1 Properties of continuously polynomial functions

*Source:* `Mathlib.Analysis.Analytic.CPolynomial` (494 lines; 1 definitions/instances, 72 results; Sophie Morel)

- 109.1.1 Continuous multilinear maps
- 109.1.2 Continuous linear maps into continuous multilinear maps

## 110. Principle of isolated zeros

### 110.1 Principle of isolated zeros

*Source:* `Mathlib.Analysis.Analytic.IsolatedZeros` (363 lines; 0 definitions/instances, 27 results; Vincent Beffara, Stefan Kebekus)

- 110.1.1 Applications
- 110.1.2 Vanishing of products of analytic functions
- 110.1.3 Preimages of codiscrete sets

## 111. The iterated derivative of an analytic function

### 111.1 The iterated derivative of an analytic function

*Source:* `Mathlib.Analysis.Analytic.IteratedFDeriv` (295 lines; 1 definitions/instances, 17 results; Sébastien Gouëzel)

- 111.1.1 Implementation

## 112. Vanishing Order of Analytic Functions

### 112.1 Vanishing Order of Analytic Functions

*Source:* `Mathlib.Analysis.Analytic.Order` (788 lines; 2 definitions/instances, 68 results; Vincent Beffara, Stefan Kebekus)

- 112.1.1 Vanishing Order at a Point: Definition and Characterization
- 112.1.2 Vanishing Order at a Point: Elementary Computations
- 112.1.3 Vanishing Order at a Point: Composition
- 112.1.4 Level Sets of the Order Function

## 113. Representation of `FormalMultilinearSeries.radius` as a `liminf`

### 113.1 Representation of `FormalMultilinearSeries.radius` as a `liminf`

*Source:* `Mathlib.Analysis.Analytic.RadiusLiminf` (71 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 114. Analyticity on `WithLp`

### 114.1 Analyticity on `WithLp`

*Source:* `Mathlib.Analysis.Analytic.WithLp` (49 lines; 0 definitions/instances, 4 results; Etienne Marion)

## 115. Polynomials are analytic

### 115.1 Polynomials are analytic

*Source:* `Mathlib.Analysis.Analytic.Polynomial` (96 lines; 0 definitions/instances, 13 results; Junyan Xu)

## 116. Binomial Series

### 116.1 Binomial Series

*Source:* `Mathlib.Analysis.Analytic.Binomial` (310 lines; 1 definitions/instances, 26 results; Vasilii Nesterov, Andrew Yang)

# Part XVII. Calculus

## 117. Tangent Cone

### 117.1 Tangent cone

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Defs` (160 lines; 4 definitions/instances, 4 results; Sébastien Gouëzel)

### 117.2 Basic properties of tangent cones and sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Basic` (298 lines; 0 definitions/instances, 37 results; Sébastien Gouëzel)

- 117.2.1 Properties of `UniqueDiffWithinAt` and `UniqueDiffOn`

### 117.3 Product of sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Prod` (70 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Yury Kudryashov)

### 117.4 Indexed product of sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Pi` (89 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 117.5 Unique differentiability property of a set in the base field

*Source:* `Mathlib.Analysis.Calculus.TangentCone.DimOne` (51 lines; 0 definitions/instances, 2 results; Sébastien Gouëzel, Yury Kudryashov)

### 117.6 Unique differentiability property in real normed spaces

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Real` (140 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel)

### 117.7 Tangent cone in a proper space

*Source:* `Mathlib.Analysis.Calculus.TangentCone.ProperSpace` (68 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

### 117.8 Tangent cone points as limits of sequences

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Seq` (133 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Yury Kudryashov)

## 118. Formal multilinear series, and 14 further short topics

### 118.1 Formal multilinear series

*Source:* `Mathlib.Analysis.Calculus.FormalMultilinearSeries` (459 lines; 19 definitions/instances, 42 results; Sébastien Gouëzel)

### 118.2 The Logarithmic derivative of an infinite product

*Source:* `Mathlib.Analysis.Calculus.LogDerivUniformlyOn` (35 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 118.3 Lagrange multipliers

*Source:* `Mathlib.Analysis.Calculus.LagrangeMultipliers` (141 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 118.4 Functions differentiable on a domain and continuous on its closure

*Source:* `Mathlib.Analysis.Calculus.DiffContOnCl` (133 lines; 1 definitions/instances, 24 results; Yury Kudryashov)

### 118.5 Darboux's theorem

*Source:* `Mathlib.Analysis.Calculus.Darboux` (147 lines; 0 definitions/instances, 11 results; Yury Kudryashov)

### 118.6 Slope of a differentiable function

*Source:* `Mathlib.Analysis.Calculus.DSlope` (237 lines; 1 definitions/instances, 31 results; Yury Kudryashov)

### 118.7 Absolutely monotone functions

*Source:* `Mathlib.Analysis.Calculus.AbsolutelyMonotone` (123 lines; 1 definitions/instances, 6 results; Michael R. Douglas) · *cites* [widder1941]

- 118.7.1 Implementation
- 118.7.2 Closure properties

### 118.8 Conformal Maps

*Source:* `Mathlib.Analysis.Calculus.Conformal.NormedSpace` (136 lines; 2 definitions/instances, 14 results; Yourong Zang)

- 118.8.1 Warning

### 118.9 Conformal maps between inner product spaces

*Source:* `Mathlib.Analysis.Calculus.Conformal.InnerProduct` (60 lines; 1 definitions/instances, 5 results; Yourong Zang)

### 118.10 The mean value inequality and equalities

*Source:* `Mathlib.Analysis.Calculus.MeanValue` (864 lines; 1 definitions/instances, 59 results; Sébastien Gouëzel, Yury Kudryashov)

- 118.10.1 One-dimensional fencing inequalities
- 118.10.2 Vector-valued functions `f : ℝ → E`
- 118.10.3 Vector-valued functions `f : E → G`
- 118.10.4 Vector-valued functions `f : E → F`. Strict differentiability.

### 118.11 Swapping limits and derivatives via uniform convergence

*Source:* `Mathlib.Analysis.Calculus.UniformLimitsDeriv` (525 lines; 0 definitions/instances, 17 results; Kevin H. Wilson)

- 118.11.1 `deriv` versions of above theorems

### 118.12 L'Hôpital's rule for 0/0 indeterminate forms

*Source:* `Mathlib.Analysis.Calculus.LHopital` (466 lines; 0 definitions/instances, 26 results; Anatole Dedecker)

- 118.12.1 Interval-based versions
- 118.12.2 Generic versions

### 118.13 The First- and Second-Derivative Tests

*Source:* `Mathlib.Analysis.Calculus.DerivativeTest` (415 lines; 0 definitions/instances, 39 results; Bjørn Kjos-Hanssen, Patrick Massot, Floris van Doorn, Jireh Loreaux, Eric Wieser,)

### 118.14 Logarithmic Derivatives

*Source:* `Mathlib.Analysis.Calculus.LogDeriv` (196 lines; 1 definitions/instances, 24 results; Chris Birkbeck)

### 118.15 Smoothness of series

*Source:* `Mathlib.Analysis.Calculus.SmoothSeries` (286 lines; 0 definitions/instances, 18 results; Sébastien Gouëzel)

- 118.15.1 Differentiability
- 118.15.2 Higher smoothness

### 118.16 Vector fields in vector spaces

*Source:* `Mathlib.Analysis.Calculus.VectorField` (714 lines; 4 definitions/instances, 73 results; Sébastien Gouëzel)

- 118.16.1 The Lie bracket of vector fields in a vector space
- 118.16.2 The pullback of vector fields in a vector space

## 119. Local Extr

### 119.1 Local extrema of differentiable functions

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Basic` (265 lines; 0 definitions/instances, 27 results; Yury Kudryashov)

- 119.1.1 Positive tangent cone
- 119.1.2 Fermat's Theorem (vector space)
- 119.1.3 Fermat's Theorem

### 119.2 Rolle's Theorem

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Rolle` (87 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Anatole Dedecker)

### 119.3 Local extremum and line derivatives

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.LineDeriv` (120 lines; 0 definitions/instances, 20 results; Yury Kudryashov)

### 119.4 Rolle's Theorem for polynomials

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Polynomial` (103 lines; 0 definitions/instances, 4 results; Benjamin Davidson, Yury Kudryashov)

## 120. Differential Form; Continuously `k` times differentiable functions with pointwise Hölder continuous derivatives

### 120.1 Exterior derivative of a differential form on a normed space

*Source:* `Mathlib.Analysis.Calculus.DifferentialForm.Basic` (267 lines; 2 definitions/instances, 29 results; Yury G. Kudryashov, Sam Lindauer)

### 120.2 Evaluation of the derivative of differential forms on vector fields

*Source:* `Mathlib.Analysis.Calculus.DifferentialForm.VectorField` (198 lines; 0 definitions/instances, 4 results; Yury G. Kudryashov)

### 120.3 Continuously `k` times differentiable functions with pointwise Hölder continuous derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiffHolder.Pointwise` (273 lines; 1 definitions/instances, 27 results; Yury Kudryashov) · *cites* [Moreira2001]

## 121. Iterated Deriv

### 121.1 One-dimensional iterated derivatives

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Defs` (392 lines; 2 definitions/instances, 48 results; Sébastien Gouëzel)

- 121.1.1 Main definitions and results
- 121.1.2 Properties of the iterated derivative within a set
- 121.1.3 Properties of the iterated derivative on the whole space

### 121.2 Iterated derivatives of compositions

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.FaaDiBruno` (250 lines; 0 definitions/instances, 18 results; Yury Kudryashov)

### 121.3 Iterated derivatives of analytic functions with power factors

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Analytic` (60 lines; 0 definitions/instances, 1 results; Michail Karatarakis)

### 121.4 One-dimensional iterated derivatives

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Lemmas` (516 lines; 0 definitions/instances, 64 results; Chris Birkbeck, Ruben Van de Velde)

- 121.4.1 Invariance of iterated derivatives under translation
- 121.4.2 Iterated derivatives of sums

### 121.5 Derivatives of `x ^ m`, `m : ℤ` within an open set

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.WithinZpow` (44 lines; 0 definitions/instances, 2 results; Chris Birkbeck)

### 121.6 Taylor series converges to function on whole ball

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.ConvergenceOnBall` (66 lines; 0 definitions/instances, 2 results; Vasilii Nesterov)

## 122. Implicit function theorem

### 122.1 Implicit function theorem

*Source:* `Mathlib.Analysis.Calculus.Implicit` (540 lines; 9 definitions/instances, 46 results; Yury Kudryashov)

- 122.1.1 General version
- 122.1.2 Case of a complemented kernel
- 122.1.3 Finite-dimensional case

## 123. Inverse Function Theorem

### 123.1 Non-linear maps close to affine maps

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.ApproximatesLinearOn` (444 lines; 4 definitions/instances, 22 results; Yury Kudryashov, Sébastien Gouëzel)

### 123.2 Inverse function theorem

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.FDeriv` (208 lines; 2 definitions/instances, 17 results; Yury Kudryashov, Sébastien Gouëzel)

### 123.3 Inverse function theorem, 1D case

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.Deriv` (65 lines; 1 definitions/instances, 6 results; Yury Kudryashov)

### 123.4 Analyticity of local inverses

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.Analytic` (51 lines; 0 definitions/instances, 2 results; David Loeffler)

### 123.5 Inverse function theorem, `C^r` case

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.ContDiff` (79 lines; 2 definitions/instances, 5 results; Heather Macbeth)

### 123.6 A lemma about `ApproximatesLinearOn` that needs `FiniteDimensional`

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.FiniteDimensional` (57 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

## 124. Implicit Function, and 3 further short topics

### 124.1 Implicit function theorem — domain a product space

*Source:* `Mathlib.Analysis.Calculus.ImplicitFunction.ProdDomain` (140 lines; 2 definitions/instances, 8 results; A Tucker)

### 124.2 Implicit function theorem — curried bivariate

*Source:* `Mathlib.Analysis.Calculus.ImplicitFunction.Bivariate` (85 lines; 1 definitions/instances, 5 results; A Tucker)

### 124.3 Implicit function theorem

*Source:* `Mathlib.Analysis.Calculus.ImplicitContDiff` (104 lines; 1 definitions/instances, 7 results; Winston Yin)

### 124.4 Smooth affine maps

*Source:* `Mathlib.Analysis.Calculus.AddTorsor.AffineMap` (89 lines; 0 definitions/instances, 7 results; Oliver Nash)

### 124.5 Barycentric coordinates are smooth

*Source:* `Mathlib.Analysis.Calculus.AddTorsor.Coord` (27 lines; 0 definitions/instances, 1 results; Oliver Nash)

### 124.6 Gradient

*Source:* `Mathlib.Analysis.Calculus.Gradient.Basic` (402 lines; 5 definitions/instances, 65 results; Ziyu Wang, Chenyi Li, Sébastien Gouëzel, Penghao Yu, Zhipeng Cao)

- 124.6.1 Congruence properties of the Gradient
- 124.6.2 The Gradient of constant functions
- 124.6.3 Continuity of a function admitting a gradient

## 125. Deriv

### 125.1 One-dimensional derivatives

*Source:* `Mathlib.Analysis.Calculus.Deriv.Basic` (986 lines; 6 definitions/instances, 172 results; Gabriel Ebner, Sébastien Gouëzel)

- 125.1.1 Congruence properties of derivatives
- 125.1.2 Derivative of the identity
- 125.1.3 Derivative of constant functions
- 125.1.4 Continuity of a function admitting a derivative

### 125.2 Support of the derivative of a function

*Source:* `Mathlib.Analysis.Calculus.Deriv.Support` (65 lines; 0 definitions/instances, 7 results; Floris van Doorn)

- 125.2.1 Support of derivatives

### 125.3 One-dimensional derivatives of compositions of functions

*Source:* `Mathlib.Analysis.Calculus.Deriv.Comp` (417 lines; 0 definitions/instances, 60 results; Gabriel Ebner, Sébastien Gouëzel, Yury Kudryashov, Yuyang Zhao)

- 125.3.1 Derivative of the composition of a vector function and a scalar function
- 125.3.2 Derivative of the composition of a scalar and vector functions
- 125.3.3 Derivative of the composition of two scalar functions
- 125.3.4 Derivative of the composition of a function between vector spaces and a function on `𝕜`

### 125.4 Derivatives of continuous linear maps from the base field

*Source:* `Mathlib.Analysis.Calculus.Deriv.Linear` (95 lines; 0 definitions/instances, 12 results; Gabriel Ebner, Yury Kudryashov)

- 125.4.1 Derivative of continuous linear maps
- 125.4.2 Derivative of bundled linear maps

### 125.5 One-dimensional derivatives of sums etc

*Source:* `Mathlib.Analysis.Calculus.Deriv.Add` (477 lines; 0 definitions/instances, 88 results; Gabriel Ebner, Sébastien Gouëzel, Yury Kudryashov, Anatole Dedecker)

- 125.5.1 Derivative of the sum of two functions
- 125.5.2 Derivative of a finite sum of functions
- 125.5.3 Derivative of the negative of a function
- 125.5.4 Derivative of the negation function (i.e `Neg.neg`)
- 125.5.5 Derivative of the difference of two functions

### 125.6 Derivatives of functions taking values in product types

*Source:* `Mathlib.Analysis.Calculus.Deriv.Prod` (188 lines; 0 definitions/instances, 22 results; Gabriel Ebner, Yury Kudryashov, Eric Wieser)

- 125.6.1 Derivative of the Cartesian product of two functions
- 125.6.2 Derivatives of functions `f : 𝕜 → Π i, E i`
- 125.6.3 Derivatives of tuples `f : 𝕜 → Π i : Fin n.succ, F' i`

### 125.7 Derivatives of affine maps

*Source:* `Mathlib.Analysis.Calculus.Deriv.AffineMap` (76 lines; 0 definitions/instances, 13 results; Yury Kudryashov)

- 125.7.1 Line map

### 125.8 One-dimensional derivatives on pi-types.

*Source:* `Mathlib.Analysis.Calculus.Deriv.Pi` (46 lines; 0 definitions/instances, 4 results; Floris van Doorn, Heather Macbeth)

### 125.9 Inverse function theorem - the easy half

*Source:* `Mathlib.Analysis.Calculus.Deriv.Inverse` (178 lines; 0 definitions/instances, 19 results; Yury Kudryashov)

### 125.10 Derivative as the limit of the slope

*Source:* `Mathlib.Analysis.Calculus.Deriv.Slope` (304 lines; 0 definitions/instances, 28 results; Yury Kudryashov)

- 125.10.1 Upper estimates on liminf and limsup

### 125.11 Star operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.Deriv.Star` (143 lines; 0 definitions/instances, 17 results; Eric Wieser)

- 125.11.1 Derivative of `x ↦ star x`

### 125.12 Derivative of `f x * g x`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Mul` (597 lines; 0 definitions/instances, 93 results; Gabriel Ebner, Anatole Dedecker, Yury Kudryashov)

- 125.12.1 Derivative of bilinear maps
- 125.12.2 Derivative of the multiplication of a scalar function and a vector function
- 125.12.3 Derivative of the multiplication of two functions
- 125.12.4 Derivative of the pointwise composition/application of continuous linear maps

### 125.13 Derivative of `(f x) ^ n`, `n : ℕ`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Pow` (152 lines; 0 definitions/instances, 22 results; Sébastien Gouëzel)

### 125.14 Derivative of `x ↦ f (cx)`

*Source:* `Mathlib.Analysis.Calculus.Deriv.CompMul` (47 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 125.15 Derivatives of `x ↦ x⁻¹` and `f x / g x`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Inv` (235 lines; 0 definitions/instances, 35 results; Sébastien Gouëzel, Yury Kudryashov)

- 125.15.1 Derivative of `x ↦ x⁻¹`
- 125.15.2 Derivative of `x ↦ c x / d x`

### 125.16 Invariance of the derivative under translation

*Source:* `Mathlib.Analysis.Calculus.Deriv.Shift` (92 lines; 0 definitions/instances, 14 results; Michael Stoll, Yaël Dillies)

### 125.17 Derivatives of `x ^ m`, `m : ℤ`

*Source:* `Mathlib.Analysis.Calculus.Deriv.ZPow` (190 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Yury Kudryashov)

- 125.17.1 Derivative of `x ↦ x^m` for `m : ℤ`

### 125.18 Derivatives of polynomials

*Source:* `Mathlib.Analysis.Calculus.Deriv.Polynomial` (161 lines; 0 definitions/instances, 26 results; Sébastien Gouëzel, Eric Wieser)

- 125.18.1 Derivative of a polynomial

### 125.19 Mean value theorem

*Source:* `Mathlib.Analysis.Calculus.Deriv.MeanValue` (537 lines; 0 definitions/instances, 36 results; Yury Kudryashov, Sébastien Gouëzel)

- 125.19.1 Functions `[a, b] → ℝ`.
- 125.19.2 Functions `f : E → ℝ`

### 125.20 Derivative of the absolute value

*Source:* `Mathlib.Analysis.Calculus.Deriv.Abs` (209 lines; 0 definitions/instances, 45 results; Etienne Marion)

## 126. Differentiability of monotone functions

### 126.1 Differentiability of monotone functions

*Source:* `Mathlib.Analysis.Calculus.Monotone` (247 lines; 0 definitions/instances, 6 results; Sébastien Gouëzel)

## 127. FDeriv

### 127.1 The Fréchet derivative: definition

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Defs` (250 lines; 10 definitions/instances, 9 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.1.1 Definitions valid in an arbitrary topological vector space
- 127.1.2 Reformulations for seminormed spaces

### 127.2 The Fréchet derivative: basic properties

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Basic` (985 lines; 0 definitions/instances, 140 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.2.1 Uniqueness of the derivative
- 127.2.2 Basic properties of the derivative
- 127.2.3 Being differentiable on a union of open sets can be tested on each set
- 127.2.4 Asymptotics, both spaces are TVS
- 127.2.5 Deducing continuity from differentiability
- 127.2.6 Derivative of the identity
- 127.2.7 Estimates on the norm of the derivative vs Lipschitz-like estimates on `f`
- 127.2.8 Results involving semilinear maps

### 127.3 The derivative of a composition (chain rule)

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Comp` (289 lines; 0 definitions/instances, 32 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.3.1 Derivative of the composition of two functions

### 127.4 The Fréchet derivative: congruence properties

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Congr` (308 lines; 0 definitions/instances, 54 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.4.1 congr properties of the derivative

### 127.5 Inverse function theorem, the "easy half"

*Source:* `Mathlib.Analysis.Calculus.FDeriv.OfCompLeft` (219 lines; 0 definitions/instances, 14 results; Yury G. Kudryashov)

- 127.5.1 Left inverse
- 127.5.2 Embedding
- 127.5.3 Local left inverse (equivalence)

### 127.6 The derivative of the scalar restriction of a linear map

*Source:* `Mathlib.Analysis.Calculus.FDeriv.RestrictScalars` (117 lines; 0 definitions/instances, 14 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.6.1 Restricting from `ℂ` to `ℝ`, or generally from `𝕜'` to `𝕜`

### 127.7 Fréchet derivative of constant functions

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Const` (395 lines; 0 definitions/instances, 85 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.7.1 Support of derivatives

### 127.8 The derivative of continuous affine maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Affine` (80 lines; 0 definitions/instances, 10 results; Sébastien Gouëzel)

- 127.8.1 Continuous affine maps

### 127.9 The derivative of bounded linear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Linear` (280 lines; 0 definitions/instances, 40 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.9.1 Bundled continuous linear maps
- 127.9.2 Chain rule for a composition with a continuous linear map
- 127.9.3 Unbundled continuous linear maps

### 127.10 Additive operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Add` (898 lines; 0 definitions/instances, 150 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.10.1 Derivative of a function multiplied by a constant
- 127.10.2 Derivative of the sum of two functions
- 127.10.3 Derivative of a finite sum of functions
- 127.10.4 Derivative of the negative of a function
- 127.10.5 Derivative of the difference of two functions
- 127.10.6 Derivative of the composition with a translation

### 127.11 The derivative of a linear equivalence

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Equiv` (516 lines; 0 definitions/instances, 78 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.11.1 Differentiability of linear equivs, and invariance of differentiability
- 127.11.2 Differentiability of linear isometry equivs, and invariance of differentiability

### 127.12 Derivative of the Cartesian product of functions

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Prod` (662 lines; 0 definitions/instances, 107 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov, Eric Wieser)

- 127.12.1 Derivative of the Cartesian product of two functions
- 127.12.2 Derivatives of functions `f : E → Π i, F' i`
- 127.12.3 Derivatives of tuples `f : E → Π i : Fin n.succ, F' i`

### 127.13 The derivative of bounded bilinear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Bilinear` (150 lines; 0 definitions/instances, 14 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.13.1 Derivative of a bounded bilinear map

### 127.14 Derivatives on pi-types.

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Pi` (45 lines; 0 definitions/instances, 4 results; Floris van Doorn, Heather Macbeth)

### 127.15 Star operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Star` (133 lines; 0 definitions/instances, 16 results; Eric Wieser)

- 127.15.1 Composing on the left and right with `star`

### 127.16 Multiplicative operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.CompCLM` (325 lines; 0 definitions/instances, 40 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.16.1 Derivative of the pointwise composition/application of continuous linear maps
- 127.16.2 Derivative of the application of continuous multilinear maps to a constant
- 127.16.3 Derivative of the application of continuous alternating maps to a constant

### 127.17 Fréchet derivatives of analytic functions.

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Analytic` (937 lines; 0 definitions/instances, 85 results; Yury Kudryashov)

- 127.17.1 Main definitions and results
- 127.17.2 Comments on completeness
- 127.17.3 Derivative of a linear map into multilinear maps

### 127.18 Derivatives of operations on continuous multilinear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.ContinuousMultilinearMap` (145 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 127.19 Multiplicative operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Mul` (769 lines; 0 definitions/instances, 108 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 127.19.1 Derivative of the product of a scalar-valued function and a vector-valued function
- 127.19.2 Derivative of the product of two functions
- 127.19.3 Derivative of a finite product of functions
- 127.19.4 Derivative of the inverse in a division ring

### 127.20 Derivatives of operations on continuous alternating maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.ContinuousAlternatingMap` (267 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

- 127.20.1 Derivative of the pullback
- 127.20.2 Differentiability of the pullback
- 127.20.3 Derivative of a continuous alternating map applied to a tuple of vectors

### 127.21 Fréchet Derivative of `f x ^ n`, `n : ℕ`

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Pow` (223 lines; 0 definitions/instances, 31 results; Eric Wieser)

### 127.22 Extending differentiability to the boundary

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Extend` (218 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 127.23 Partial derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Partial` (106 lines; 0 definitions/instances, 2 results; A Tucker)

### 127.24 Symmetry of the second derivative

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Symmetric` (617 lines; 3 definitions/instances, 31 results; Sébastien Gouëzel)

### 127.25 Derivatives on `WithLp`

*Source:* `Mathlib.Analysis.Calculus.FDeriv.WithLp` (104 lines; 0 definitions/instances, 12 results; Anatole Dedecker, Eric Wieser)

### 127.26 Derivative is measurable

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Measurable` (960 lines; 6 definitions/instances, 49 results; Sébastien Gouëzel, Yury Kudryashov)

- 127.26.1 Implementation

### 127.27 Differentiability of the norm in a real normed vector space

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Norm` (202 lines; 0 definitions/instances, 17 results; Etienne Marion)

## 128. Line Deriv

### 128.1 Line derivatives

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.Basic` (590 lines; 6 definitions/instances, 80 results; Sébastien Gouëzel)

- 128.1.1 Main definition and results

### 128.2 Quadratic forms are line (Gateaux) differentiable

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.QuadraticMap` (46 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 128.3 Measurability of the line derivative

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.Measurable` (113 lines; 0 definitions/instances, 10 results; Sébastien Gouëzel)

### 128.4 Integration by parts for line derivatives

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.IntegrationByParts` (236 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

## 129. Rademacher's theorem: a Lipschitz function is differentiable almost everywhere; Derivatives of integrals depending on parameters

### 129.1 Rademacher's theorem: a Lipschitz function is differentiable almost everywhere

*Source:* `Mathlib.Analysis.Calculus.Rademacher` (405 lines; 0 definitions/instances, 17 results; Sébastien Gouëzel) · *cites* [Federer1996]

- 129.1.1 Implementation
- 129.1.2 Step 1: A Lipschitz function is ae differentiable in any given direction
- 129.1.3 Step 2: the ae line derivative is linear
- 129.1.4 Step 3: construct the derivative using the line derivatives along a basis

### 129.2 Derivatives of integrals depending on parameters

*Source:* `Mathlib.Analysis.Calculus.ParametricIntegral` (592 lines; 0 definitions/instances, 14 results; Patrick Massot)

## 130. Cont Diff

### 130.1 Iterated derivatives of a function

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FTaylorSeries` (1010 lines; 7 definitions/instances, 105 results; Sébastien Gouëzel)

- 130.1.1 Main definitions and results
- 130.1.2 Side of the composition, and universe issues
- 130.1.3 Variables management
- 130.1.4 Functions with a Taylor series on a domain
- 130.1.5 Iterated derivative within a set
- 130.1.6 Functions with a Taylor series on the whole space
- 130.1.7 Iterated derivative

### 130.2 Higher differentiability

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Defs` (1284 lines; 4 definitions/instances, 150 results; Sébastien Gouëzel)

- 130.2.1 Main definitions and results
- 130.2.2 Definition of `C^n` functions in domains
- 130.2.3 Smooth functions within a set around a point
- 130.2.4 Smooth functions within a set
- 130.2.5 Iterated derivative within a set
- 130.2.6 Smooth functions at a point
- 130.2.7 Smooth functions
- 130.2.8 Iterated derivative

### 130.3 Faa di Bruno formula

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FaaDiBruno` (1112 lines; 23 definitions/instances, 37 results; Sébastien Gouëzel)

- 130.3.1 Implementation
- 130.3.2 Basic API for ordered finpartitions
- 130.3.3 Extending and shrinking ordered finpartitions
- 130.3.4 Applying ordered finpartitions to multilinear maps
- 130.3.5 The Faa di Bruno formula

### 130.4 Higher smoothness of continuously polynomial functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.CPolynomial` (65 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 130.5 Restricting Scalars in Iterated Fréchet Derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiff.RestrictScalars` (100 lines; 0 definitions/instances, 4 results; Stefan Kebekus)

### 130.6 Basic properties of continuously-differentiable functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Basic` (664 lines; 0 definitions/instances, 79 results; Sébastien Gouëzel, Floris van Doorn)

- 130.6.1 Constants
- 130.6.2 Smoothness of linear functions
- 130.6.3 The Cartesian product of two C^n functions is C^n.
- 130.6.4 Being `C^k` on a union of open sets can be tested on each set

### 130.7 Higher differentiability of composition

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Comp` (862 lines; 0 definitions/instances, 106 results; Sébastien Gouëzel, Floris van Doorn)

- 130.7.1 Composition of `C^n` functions
- 130.7.2 Smoothness of projections
- 130.7.3 Bundled derivatives are smooth

### 130.8 Higher differentiability in one dimension

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Deriv` (145 lines; 0 definitions/instances, 20 results; Sébastien Gouëzel, Floris van Doorn)

### 130.9 Higher differentiability of usual operations

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Operations` (1060 lines; 1 definitions/instances, 123 results; Sébastien Gouëzel, Floris van Doorn)

- 130.9.1 Smoothness of functions `f : E → Π i, F' i`
- 130.9.2 Sum of two functions
- 130.9.3 Negative
- 130.9.4 Subtraction
- 130.9.5 Sum of finitely many functions
- 130.9.6 Product of two functions
- 130.9.7 Scalar multiplication
- 130.9.8 Constant scalar multiplication
- 130.9.9 Cartesian product of two functions
- 130.9.10 Inversion in a complete normed algebra (or more generally with summable geometric series)
- 130.9.11 Inversion of continuous linear maps between Banach spaces
- 130.9.12 Restricting from `ℂ` to `ℝ`, or generally from `𝕜'` to `𝕜`

### 130.10 Bounds on higher derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Bounds` (575 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Floris van Doorn)

- 130.10.1 Quantitative bounds

### 130.11 Higher smoothness of polynomials

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Polynomial` (32 lines; 0 definitions/instances, 1 results; Geoffrey Irving)

### 130.12 Higher differentiability over `ℝ` or `ℂ`

*Source:* `Mathlib.Analysis.Calculus.ContDiff.RCLike` (179 lines; 0 definitions/instances, 16 results; Sébastien Gouëzel, Floris van Doorn)

- 130.12.1 Results over `ℝ` or `ℂ`

### 130.13 Derivatives on `WithLp`

*Source:* `Mathlib.Analysis.Calculus.ContDiff.WithLp` (112 lines; 0 definitions/instances, 16 results; Anatole Dedecker, Eric Wieser)

### 130.14 Higher differentiability in finite dimensions.

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FiniteDimension` (85 lines; 0 definitions/instances, 6 results; Sébastien Gouëzel, Floris van Doorn)

- 130.14.1 Finite-dimensional results

### 130.15 Differentiability of a convolution of functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Convolution` (439 lines; 0 definitions/instances, 12 results; Floris van Doorn)

## 131. Derivatives of interval integrals depending on parameters, and 3 further short topics

### 131.1 Derivatives of interval integrals depending on parameters

*Source:* `Mathlib.Analysis.Calculus.ParametricIntervalIntegral` (184 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 131.2 Taylor's formula with an integral remainder in higher dimensions

*Source:* `Mathlib.Analysis.Calculus.TaylorIntegral` (139 lines; 0 definitions/instances, 3 results; Moritz Doll)

### 131.3 Derivatives of parametric circle integrals

*Source:* `Mathlib.Analysis.Calculus.ParametricCircleIntegral` (165 lines; 0 definitions/instances, 7 results; Jireh Loreaux)

### 131.4 Taylor's theorem

*Source:* `Mathlib.Analysis.Calculus.Taylor` (566 lines; 3 definitions/instances, 25 results; Moritz Doll)

- 131.4.1 Taylor's theorem with mean value type remainder estimate

## 132. Bump Function

### 132.1 Infinitely smooth "bump" functions

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Basic` (216 lines; 7 definitions/instances, 23 results; Sébastien Gouëzel, Yury Kudryashov)

### 132.2 Smooth bump functions in inner product spaces

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.InnerProduct` (62 lines; 2 definitions/instances, 0 results; Sébastien Gouëzel, Yury Kudryashov)

### 132.3 Normed bump function

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Normed` (156 lines; 1 definitions/instances, 20 results; Floris van Doorn)

### 132.4 Bump functions in finite-dimensional vector spaces

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.FiniteDimension` (565 lines; 5 definitions/instances, 26 results; Sébastien Gouëzel)

### 132.5 Convolution with a bump function

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Convolution` (133 lines; 0 definitions/instances, 6 results; Floris van Doorn)

### 132.6 Density of smooth functions in the space of continuous functions

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.SmoothApprox` (77 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

# Part XVIII. Mellin inversion formula

## 133. Mellin inversion formula

### 133.1 Mellin inversion formula

*Source:* `Mathlib.Analysis.MellinInversion` (126 lines; 0 definitions/instances, 7 results; Lawrence Wu)

# Part XIX. Meromorphic

## 134. Meromorphic functions

### 134.1 Meromorphic functions

*Source:* `Mathlib.Analysis.Meromorphic.Basic` (932 lines; 3 definitions/instances, 118 results; David Loeffler, Stefan Kebekus)

- 134.1.1 Composition with an analytic function

## 135. Orders of Meromorphic Functions

### 135.1 Orders of Meromorphic Functions

*Source:* `Mathlib.Analysis.Meromorphic.Order` (1080 lines; 1 definitions/instances, 71 results; David Loeffler, Stefan Kebekus)

- 135.1.1 Order at a Point: Definition and Characterization
- 135.1.2 Order at a Point: Behaviour under Ring Operations
- 135.1.3 Level Sets of the Order Function
- 135.1.4 Order at a Point: Behaviour under Composition
- 135.1.5 Order at a Point of the Derivative

## 136. Principles of Isolated Zeros and Identity Principles for Meromorphic Functions

### 136.1 Principles of Isolated Zeros and Identity Principles for Meromorphic Functions

*Source:* `Mathlib.Analysis.Meromorphic.IsolatedZeros` (154 lines; 0 definitions/instances, 8 results; Stefan Kebekus)

- 136.1.1 Principles of Isolated Zeros
- 136.1.2 Identity Principles

## 137. Meromorphic API for the Logarithmic Derivative

### 137.1 Meromorphic API for the Logarithmic Derivative

*Source:* `Mathlib.Analysis.Meromorphic.LogDeriv` (184 lines; 0 definitions/instances, 10 results; Stefan Kebekus)

- 137.1.1 Arithmetic on Codiscrete Sets

## 138. Meromorphic Functions over the Real and Complex Numbers

### 138.1 Meromorphic Functions over the Real and Complex Numbers

*Source:* `Mathlib.Analysis.Meromorphic.RCLike` (59 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

## 139. The Trailing Coefficient of a Meromorphic Function

### 139.1 The Trailing Coefficient of a Meromorphic Function

*Source:* `Mathlib.Analysis.Meromorphic.TrailingCoefficient` (557 lines; 1 definitions/instances, 35 results; Stefan Kebekus)

- 139.1.1 Characterization of the Trailing Coefficient
- 139.1.2 Elementary Properties
- 139.1.3 Congruence Lemma
- 139.1.4 Behavior under Arithmetic Operations
- 139.1.5 Behavior under Composition

## 140. The Divisor of a meromorphic function

### 140.1 The Divisor of a meromorphic function

*Source:* `Mathlib.Analysis.Meromorphic.Divisor` (530 lines; 1 definitions/instances, 41 results; Stefan Kebekus)

- 140.1.1 Definition of the Divisor
- 140.1.2 Support Properties
- 140.1.3 Congruence Lemmas
- 140.1.4 Divisors of Analytic Functions
- 140.1.5 Behavior under Standard Operations

## 141. Normal form of meromorphic functions and continuous extension

### 141.1 Normal form of meromorphic functions and continuous extension

*Source:* `Mathlib.Analysis.Meromorphic.NormalForm` (924 lines; 4 definitions/instances, 66 results; Stefan Kebekus)

- 141.1.1 Normal form of meromorphic functions at a given point
- 141.1.2 Definition and characterizations
- 141.1.3 Relation to other properties of functions
- 141.1.4 Vanishing and order
- 141.1.5 Local nature of the definition and local identity theorem
- 141.1.6 Criteria to guarantee normal form
- 141.1.7 Continuous extension and conversion to normal form
- 141.1.8 Normal form of meromorphic functions on a given set
- 141.1.9 Definition
- 141.1.10 Relation to other properties of functions
- 141.1.11 Divisors and zeros of meromorphic functions in normal form.
- 141.1.12 Criteria to guarantee normal form
- 141.1.13 Continuous extension and conversion to normal form

## 142. Factorized Rational Functions

### 142.1 Factorized Rational Functions

*Source:* `Mathlib.Analysis.Meromorphic.FactorizedRational` (491 lines; 1 definitions/instances, 27 results; Stefan Kebekus)

- 142.1.1 Elementary Properties of Factorized Rational Functions
- 142.1.2 Orders and Divisors of Factorized Rational Functions
- 142.1.3 Logarithm of the Norm of Factorized Rational Functions
- 142.1.4 Elimination of Zeros and Poles

## 143. The Gamma function is meromorphic

### 143.1 The Gamma function is meromorphic

*Source:* `Mathlib.Analysis.Meromorphic.Complex` (35 lines; 0 definitions/instances, 3 results; Miyahara Kō)

# Part XX. Normed

## 144. Lemmas for `IsBoundedSMul` over normed additive groups

### 144.1 Lemmas for `IsBoundedSMul` over normed additive groups

*Source:* `Mathlib.Analysis.Normed.MulAction` (250 lines; 13 definitions/instances, 21 results; Eric Wieser)

## 145. Order

### 145.1 Constructing (semi)normed groups from (semi)normed homs

*Source:* `Mathlib.Analysis.Normed.Order.Hom.Basic` (84 lines; 4 definitions/instances, 4 results; Yakov Pechersky)

### 145.2 Constructing nonarchimedean (ultrametric) normed groups from nonarchimedean normed homs

*Source:* `Mathlib.Analysis.Normed.Order.Hom.Ultra` (43 lines; 0 definitions/instances, 1 results; Yakov Pechersky)

### 145.3 Normed lattice ordered groups

*Source:* `Mathlib.Analysis.Normed.Order.Lattice` (200 lines; 10 definitions/instances, 18 results; Christopher Hoskin) · *cites* [MeyerNieberg1991]

### 145.4 Upper/lower/order-connected sets in normed groups

*Source:* `Mathlib.Analysis.Normed.Order.UpperLower` (247 lines; 0 definitions/instances, 22 results; Yaël Dillies)

- 145.4.1 `ℝⁿ`

## 146. Group

### 146.1 Group seminorms

*Source:* `Mathlib.Analysis.Normed.Group.Seminorm` (865 lines; 58 definitions/instances, 59 results; María Inés de Frutos-Fernández, Yaël Dillies) · *cites* [schaefer1966]

- 146.1.1 Seminorms
- 146.1.2 Norms

### 146.2 (Semi)normed groups: definitions

*Source:* `Mathlib.Analysis.Normed.Group.Defs` (493 lines; 39 definitions/instances, 8 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 146.2.1 Notes

### 146.3 (Semi)normed groups: basic theory

*Source:* `Mathlib.Analysis.Normed.Group.Basic` (1314 lines; 7 definitions/instances, 190 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 146.3.1 `positivity` extensions

### 146.4 Indicator function and (e)norm

*Source:* `Mathlib.Analysis.Normed.Group.Indicator` (91 lines; 0 definitions/instances, 9 results; Zhouhang Zhou, Yury Kudryashov)

### 146.5 Norms on `ℝ` and `ℝ≥0`

*Source:* `Mathlib.Analysis.Normed.Group.Real` (190 lines; 5 definitions/instances, 31 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.6 Subgroups of normed (semi)groups

*Source:* `Mathlib.Analysis.Normed.Group.Subgroup` (115 lines; 8 definitions/instances, 3 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 146.6.1 Subgroups of normed groups
- 146.6.2 Subgroup classes of normed groups

### 146.7 Product of normed groups and other constructions

*Source:* `Mathlib.Analysis.Normed.Group.Constructions` (585 lines; 38 definitions/instances, 58 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 146.7.1 `PUnit`
- 146.7.2 `ULift`
- 146.7.3 `Additive`, `Multiplicative`
- 146.7.4 Order dual
- 146.7.5 Binary product of normed groups
- 146.7.6 Finite product of normed groups
- 146.7.7 Multiplicative opposite

### 146.8 Cocompact maps in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.CocompactMap` (65 lines; 0 definitions/instances, 3 results; Moritz Doll)

### 146.9 ℤ as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Int` (68 lines; 1 definitions/instances, 7 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.10 ℚ as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Rat` (36 lines; 1 definitions/instances, 2 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.11 Continuity of the norm on (semi)normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Continuity` (467 lines; 4 definitions/instances, 50 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.12 Boundedness in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Bounded` (175 lines; 0 definitions/instances, 20 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.13 Submodules of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Submodule` (80 lines; 4 definitions/instances, 4 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 146.14 Torsors of additive normed group actions.

*Source:* `Mathlib.Analysis.Normed.Group.AddTorsor` (278 lines; 13 definitions/instances, 26 results; Joseph Myers, Yury Kudryashov)

### 146.15 Normed groups are uniform groups

*Source:* `Mathlib.Analysis.Normed.Group.Uniform` (541 lines; 7 definitions/instances, 73 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 146.15.1 SeparationQuotient

### 146.16 Negation on spheres and balls

*Source:* `Mathlib.Analysis.Normed.Group.BallSphere` (57 lines; 6 definitions/instances, 3 results; Yury Kudryashov, Heather Macbeth)

### 146.17 Radial functions

*Source:* `Mathlib.Analysis.Normed.Group.RadialFunction` (81 lines; 2 definitions/instances, 8 results; Sidharth Hariharan)

### 146.18 Normed groups homomorphisms

*Source:* `Mathlib.Analysis.Normed.Group.Hom` (876 lines; 42 definitions/instances, 96 results; Johan Commelin)

- 146.18.1 The operator norm
- 146.18.2 Addition of normed group homs
- 146.18.3 The zero normed group hom
- 146.18.4 The identity normed group hom
- 146.18.5 The negation of a normed group hom
- 146.18.6 Subtraction of normed group homs
- 146.18.7 Scalar actions on normed group homs
- 146.18.8 Normed group structure on normed group homs
- 146.18.9 Module structure on normed group homs
- 146.18.10 Composition of normed group homs
- 146.18.11 Kernel
- 146.18.12 Range

### 146.19 Infinite sums in (semi)normed groups

*Source:* `Mathlib.Analysis.Normed.Group.InfiniteSum` (227 lines; 0 definitions/instances, 25 results; Sébastien Gouëzel, Heather Macbeth, Johannes Hölzl, Yury Kudryashov)

### 146.20 Lifts of maps to separation quotients of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.SeparationQuotient` (147 lines; 3 definitions/instances, 8 results; Yoh Tanimoto)

### 146.21 Continuity of series of functions

*Source:* `Mathlib.Analysis.Normed.Group.FunctionSeries` (130 lines; 0 definitions/instances, 9 results; Sébastien Gouëzel)

### 146.22 Completion of a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Completion` (65 lines; 2 definitions/instances, 3 results; Johan Commelin)

### 146.23 Ultrametric norms

*Source:* `Mathlib.Analysis.Normed.Group.Ultra` (416 lines; 3 definitions/instances, 35 results; Yakov Pechersky, David Loeffler)

### 146.24 Completion of normed group homs

*Source:* `Mathlib.Analysis.Normed.Group.HomCompletion` (215 lines; 4 definitions/instances, 20 results; Patrick Massot)

- 146.24.1 Main definitions and results:

### 146.25 The null subgroup in a seminormed commutative group

*Source:* `Mathlib.Analysis.Normed.Group.NullSubmodule` (73 lines; 2 definitions/instances, 4 results; Yoh Tanimoto)

### 146.26 Tannery's theorem

*Source:* `Mathlib.Analysis.Normed.Group.Tannery` (92 lines; 0 definitions/instances, 2 results; David Loeffler)

### 146.27 Completeness of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Completeness` (94 lines; 0 definitions/instances, 4 results; Frédéric Dupuis) · *cites* [bergh_lofstrom_1976]

### 146.28 Further lemmas about normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Lemmas` (69 lines; 0 definitions/instances, 3 results; Patrick Massot)

### 146.29 Properties of pointwise addition of sets in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Pointwise` (315 lines; 0 definitions/instances, 58 results; Sébastien Gouëzel, Yaël Dillies)

### 146.30 The category of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp` (412 lines; 36 definitions/instances, 44 results; Johan Commelin, Riccardo Brasca)

### 146.31 Extending a backward bound on a normed group homomorphism from a dense set

*Source:* `Mathlib.Analysis.Normed.Group.ControlledClosure` (128 lines; 0 definitions/instances, 2 results; Patrick Massot)

### 146.32 Quotients of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.Quotient` (524 lines; 21 definitions/instances, 33 results; Patrick Massot, Riccardo Brasca)

- 146.32.1 Submodules and ideals

### 146.33 Completions of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp.Completion` (111 lines; 7 definitions/instances, 5 results; Riccardo Brasca, Johan Commelin)

- 146.33.1 Projects

### 146.34 The additive circle as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.AddCircle` (228 lines; 1 definitions/instances, 16 results; Oliver Nash)

### 146.35 Kernels and cokernels in SemiNormedGrp₁ and SemiNormedGrp

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp.Kernels` (336 lines; 18 definitions/instances, 19 results; Riccardo Brasca, Johan Commelin, Kim Morrison)

### 146.36 ZeroAtInftyContinuousMapClass in normed additive groups

*Source:* `Mathlib.Analysis.Normed.Group.ZeroAtInfty` (58 lines; 0 definitions/instances, 2 results; Moritz Doll)

## 147. Ring

### 147.1 Normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.Basic` (1176 lines; 94 definitions/instances, 72 results; Patrick Massot, Johannes Hölzl)

- 147.1.1 Induced normed structures

### 147.2 Transfer normed algebraic structures across `Equiv`s

*Source:* `Mathlib.Analysis.Normed.Ring.TransferInstance` (41 lines; 2 definitions/instances, 0 results; Salvatore Mercuri)

### 147.3 `WithAbs` type synonym

*Source:* `Mathlib.Analysis.Normed.Ring.WithAbs` (341 lines; 29 definitions/instances, 51 results; Salvatore Mercuri)

### 147.4 Finite order elements in normed rings.

*Source:* `Mathlib.Analysis.Normed.Ring.Finite` (43 lines; 0 definitions/instances, 2 results; Patrick Massot, Johannes Hölzl)

### 147.5 Normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.Lemmas` (278 lines; 20 definitions/instances, 10 results; Patrick Massot, Johannes Hölzl)

### 147.6 The integers as normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.Int` (61 lines; 0 definitions/instances, 6 results; Johan Commelin)

### 147.7 Ultrametric norms on rings where the norm of one is one

*Source:* `Mathlib.Analysis.Normed.Ring.Ultra` (94 lines; 0 definitions/instances, 6 results; Yakov Pechersky)

### 147.8 Multiplying two infinite sums in a normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.InfiniteSum` (181 lines; 0 definitions/instances, 17 results; Anatole Dedecker)

- 147.8.1 Arbitrary index types
- 147.8.2 `ℕ`-indexed families (Cauchy product)

### 147.9 The group of units of a complete normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.Units` (236 lines; 3 definitions/instances, 20 results; Heather Macbeth)

### 147.10 Infinite products in normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.InfiniteProd` (59 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

## 148. Affine

### 148.1 Simplices in torsors over normed spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.Simplex` (185 lines; 3 definitions/instances, 9 results; Joseph Myers)

### 148.2 Affine isometries

*Source:* `Mathlib.Analysis.Normed.Affine.Isometry` (904 lines; 39 definitions/instances, 143 results; Heather Macbeth)

### 148.3 Mazur-Ulam Theorem

*Source:* `Mathlib.Analysis.Normed.Affine.MazurUlam` (156 lines; 3 definitions/instances, 8 results; Yury Kudryashov) · *cites* [Vaisala_2003]

### 148.4 Torsors of normed space actions.

*Source:* `Mathlib.Analysis.Normed.Affine.AddTorsor` (354 lines; 2 definitions/instances, 48 results; Joseph Myers, Yury Kudryashov)

### 148.5 Ceva's theorem.

*Source:* `Mathlib.Analysis.Normed.Affine.Ceva` (60 lines; 0 definitions/instances, 2 results; Joseph Myers)

### 148.6 Norm on the continuous affine maps between normed vector spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.ContinuousAffineMap` (150 lines; 8 definitions/instances, 9 results; Oliver Nash)

### 148.7 Bases in normed affine spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.AddTorsorBases` (147 lines; 0 definitions/instances, 10 results; Oliver Nash)

### 148.8 Asymptotic cones in normed spaces

*Source:* `Mathlib.Analysis.Normed.Affine.AsymptoticCone` (86 lines; 0 definitions/instances, 5 results; Attila Gáspár)

### 148.9 Simplices in normed affine spaces

*Source:* `Mathlib.Analysis.Normed.Affine.Convex` (119 lines; 0 definitions/instances, 4 results; Alexander Bentkamp, Yury Kudryashov)

## 149. Unbundled

### 149.1 Seminorms and norms on rings

*Source:* `Mathlib.Analysis.Normed.Unbundled.RingSeminorm` (490 lines; 33 definitions/instances, 23 results; María Inés de Frutos-Fernández, Yaël Dillies)

### 149.2 seminormFromBounded

*Source:* `Mathlib.Analysis.Normed.Unbundled.SeminormFromBounded` (392 lines; 3 definitions/instances, 22 results; María Inés de Frutos-Fernández)

### 149.3 smoothingSeminorm

*Source:* `Mathlib.Analysis.Normed.Unbundled.SmoothingSeminorm` (642 lines; 4 definitions/instances, 29 results; María Inés de Frutos-Fernández)

### 149.4 Algebra norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.AlgebraNorm` (241 lines; 17 definitions/instances, 13 results; María Inés de Frutos-Fernández)

### 149.5 SeminormFromConst

*Source:* `Mathlib.Analysis.Normed.Unbundled.SeminormFromConst` (250 lines; 5 definitions/instances, 24 results; María Inés de Frutos-Fernández)

### 149.6 Equivalent power-multiplicative norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulFaithful` (103 lines; 0 definitions/instances, 4 results; María Inés de Frutos-Fernández)

### 149.7 Basis.norm

*Source:* `Mathlib.Analysis.Normed.Unbundled.FiniteExtension` (244 lines; 1 definitions/instances, 9 results; María Inés de Frutos-Fernández)

### 149.8 Triviality of power-multiplicative algebra norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulTrivial` (74 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 149.9 algNormOfAlgEquiv and invariantExtension

*Source:* `Mathlib.Analysis.Normed.Unbundled.InvariantExtension` (152 lines; 2 definitions/instances, 8 results; María Inés de Frutos-Fernández)

### 149.10 Uniqueness of power-multiplicative norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulUnique` (97 lines; 3 definitions/instances, 4 results; Thomas Browning)

### 149.11 The spectral norm and the norm extension theorem

*Source:* `Mathlib.Analysis.Normed.Unbundled.SpectralNorm` (911 lines; 18 definitions/instances, 47 results; María Inés de Frutos-Fernández)

- 149.11.1 Details

### 149.12 The Gelfand radius as an algebra norm

*Source:* `Mathlib.Analysis.Normed.Unbundled.GelfandRadiusNorm` (351 lines; 3 definitions/instances, 31 results; Thomas Browning)

## 150. Field

### 150.1 Normed division rings and fields

*Source:* `Mathlib.Analysis.Normed.Field.Basic` (407 lines; 19 definitions/instances, 32 results; Patrick Massot, Johannes Hölzl)

- 150.1.1 Induced normed structures

### 150.2 Transfer normed algebraic structures across `Equiv`s

*Source:* `Mathlib.Analysis.Normed.Field.TransferInstance` (36 lines; 1 definitions/instances, 0 results; Salvatore Mercuri)

### 150.3 Conditions to have an ultrametric norm on a division ring

*Source:* `Mathlib.Analysis.Normed.Field.Ultra` (144 lines; 0 definitions/instances, 6 results; Yakov Pechersky)

### 150.4 A normed field is a completable topological field

*Source:* `Mathlib.Analysis.Normed.Field.Instances` (39 lines; 1 definitions/instances, 0 results; Michael Stoll, Patrick Massot, Anatole Dedecker)

### 150.5 Normed fields

*Source:* `Mathlib.Analysis.Normed.Field.Lemmas` (310 lines; 6 definitions/instances, 26 results; Patrick Massot, Johannes Hölzl)

### 150.6 Algebraic structures on unit balls and spheres

*Source:* `Mathlib.Analysis.Normed.Field.UnitBall` (279 lines; 33 definitions/instances, 19 results; Yury Kudryashov, Heather Macbeth)

- 150.6.1 Algebraic structures on `Metric.ball 0 1`
- 150.6.2 Algebraic instances for `Metric.closedBall 0 1`
- 150.6.3 Algebraic instances on the unit sphere

### 150.7 Proper nontrivially normed fields

*Source:* `Mathlib.Analysis.Normed.Field.ProperSpace` (54 lines; 0 definitions/instances, 1 results; Yakov Pechersky)

### 150.8 Approximate roots and polynomials in a normed field

*Source:* `Mathlib.Analysis.Normed.Field.Approximation` (171 lines; 0 definitions/instances, 3 results; Jiedong Jiang)

### 150.9 WithAbs for fields

*Source:* `Mathlib.Analysis.Normed.Field.WithAbs` (447 lines; 25 definitions/instances, 50 results; Salvatore Mercuri)

- 150.9.1 The completion of a field at an absolute value.

### 150.10 Krasner's Lemma

*Source:* `Mathlib.Analysis.Normed.Field.Krasner` (147 lines; 2 definitions/instances, 2 results; Jiedong Jiang)

### 150.11 Transfer algebraic properties from dense subfields

*Source:* `Mathlib.Analysis.Normed.Field.Dense` (131 lines; 0 definitions/instances, 1 results; Jiedong Jiang)

## 151. Operator

### 151.1 (Semi-)linear isometries

*Source:* `Mathlib.Analysis.Normed.Operator.LinearIsometry` (1158 lines; 50 definitions/instances, 184 results; Yury Kudryashov, Frédéric Dupuis, Heather Macbeth)

### 151.2 Constructions of continuous linear maps between (semi-)normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.ContinuousLinearMap` (195 lines; 6 definitions/instances, 12 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

- 151.2.1 General constructions
- 151.2.2 Homotheties

### 151.3 Conformal Linear Maps

*Source:* `Mathlib.Analysis.Normed.Operator.Conformal` (96 lines; 1 definitions/instances, 8 results; Yourong Zang)

- 151.3.1 Warning

### 151.4 Compact operators

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.Basic` (466 lines; 3 definitions/instances, 40 results; Anatole Dedecker) · *cites* [bourbaki2023]

### 151.5 Operator norm on the space of continuous linear maps

*Source:* `Mathlib.Analysis.Normed.Operator.Basic` (520 lines; 13 definitions/instances, 56 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.6 Operator norm as an `NNNorm`

*Source:* `Mathlib.Analysis.Normed.Operator.NNNorm` (275 lines; 0 definitions/instances, 34 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.7 Operator norm: bilinear maps

*Source:* `Mathlib.Analysis.Normed.Operator.Bilinear` (536 lines; 17 definitions/instances, 52 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.8 Asymptotic statements about the operator norm

*Source:* `Mathlib.Analysis.Normed.Operator.Asymptotics` (87 lines; 0 definitions/instances, 10 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.9 Operators on complete normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Completeness` (168 lines; 2 definitions/instances, 8 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.10 Operator norm for maps on normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.NormedSpace` (470 lines; 7 definitions/instances, 40 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

- 151.10.1 Composition with isometries

### 151.11 Operator norm: Cartesian products

*Source:* `Mathlib.Analysis.Normed.Operator.Prod` (178 lines; 2 definitions/instances, 11 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.12 Results about operator norms in normed algebras

*Source:* `Mathlib.Analysis.Normed.Operator.Mul` (311 lines; 8 definitions/instances, 34 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 151.13 The Banach-Steinhaus theorem: Uniform Boundedness Principle

*Source:* `Mathlib.Analysis.Normed.Operator.BanachSteinhaus` (58 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 151.14 Extension of continuous linear maps on Banach spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Extend` (424 lines; 7 definitions/instances, 28 results; Moritz Doll, Zhouhang Zhou)

### 151.15 Banach open mapping theorem

*Source:* `Mathlib.Analysis.Normed.Operator.Banach` (646 lines; 13 definitions/instances, 40 results; Sébastien Gouëzel)

- 151.15.1 Proof of the Banach open mapping theorem
- 151.15.2 Applications of the Banach open mapping theorem

### 151.16 Bounded linear maps

*Source:* `Mathlib.Analysis.Normed.Operator.BoundedLinearMaps` (572 lines; 7 definitions/instances, 62 results; Patrick Massot, Johannes Hölzl)

- 151.16.1 The set of continuous linear equivalences between two Banach spaces is open

### 151.17 Spectral theory of compact operators

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.FredholmAlternative` (231 lines; 0 definitions/instances, 4 results; Bhavik Mehta)

### 151.18 Strict linear maps with closed range are closed under finite-rank perturbation

*Source:* `Mathlib.Analysis.Normed.Operator.Perturbation.StrictByFinite` (356 lines; 0 definitions/instances, 9 results; Anatole Dedecker) · *cites* [bourbaki2023]

- 151.18.1 Proof of `ContinuousLinearMap.isStrictMap_isClosed_range_iff_restrict`
- 151.18.2 Step 1
- 151.18.3 Step 2
- 151.18.4 Step 3
- 151.18.5 Step 4
- 151.18.6 Step 5
- 151.18.7 Consequences

### 151.19 Compact operators and finite dimensional spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.FiniteDimension` (40 lines; 0 definitions/instances, 2 results; Anatole Dedecker, Bhavik Mehta, Thomas Browning)

### 151.20 Fredholm operators between topological vector spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Fredholm.Basic` (628 lines; 6 definitions/instances, 48 results; Jon Bannon, Anatole Dedecker, Yongxi Lin, Patrick Massot, Oliver Nash, Filippo A. E. Nuccio) · *cites* [bourbaki2023]

- 151.20.1 Equivalent criteria
- 151.20.2 Definition and equivalent conditions
- 151.20.3 Constructions of Fredholm operators
- 151.20.4 Specific index computations for Fredholm operators

### 151.21 The set of Fredholm operators is open, and the index is locally constant

*Source:* `Mathlib.Analysis.Normed.Operator.Fredholm.Open` (109 lines; 0 definitions/instances, 7 results; Anatole Dedecker)

### 151.22 Completeness of spaces of linear and multilinear maps

*Source:* `Mathlib.Analysis.Normed.Operator.CompleteCodomain` (82 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 151.23 Continuous (star-)algebra equivalences between continuous endomorphisms are (isometrically) inner

*Source:* `Mathlib.Analysis.Normed.Operator.ContinuousAlgEquiv` (240 lines; 3 definitions/instances, 6 results; Monica Omar)

## 152. Module

### 152.1 M-structure

*Source:* `Mathlib.Analysis.Normed.Module.MStructure` (304 lines; 13 definitions/instances, 17 results; Christopher Hoskin) · *cites* [alfseneffros1972], [behrends1979], [harmandwernerwerner1993]

- 152.1.1 TODO (Motivational background)

### 152.2 Normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.Basic` (829 lines; 66 definitions/instances, 29 results; Patrick Massot, Johannes Hölzl)

- 152.2.1 Structures for constructing new normed spaces

### 152.3 Basic facts about real (semi)normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Real` (162 lines; 1 definitions/instances, 18 results; Yury Kudryashov, Patrick Massot, Eric Wieser, Yaël Dillies)

### 152.4 Homeomorphism between a normed space and sphere times `(0, +∞)`

*Source:* `Mathlib.Analysis.Normed.Module.Ball.RadialEquiv` (105 lines; 2 definitions/instances, 1 results; Yury Kudryashov)

### 152.5 Transfer normed algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Analysis.Normed.Module.TransferInstance` (56 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 152.6 Multiplicative actions of/on balls and spheres

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Action` (195 lines; 32 definitions/instances, 2 results; Yury Kudryashov, Heather Macbeth)

### 152.7 Transfer normed algebraic structures from `α` to `Shrink α`

*Source:* `Mathlib.Analysis.Normed.Module.Shrink` (37 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 152.8 Rays in a real normed vector space

*Source:* `Mathlib.Analysis.Normed.Module.Ray` (110 lines; 0 definitions/instances, 12 results; Yury Kudryashov, Yaël Dillies)

### 152.9 (Local) maximums in a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Extr` (91 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 152.10 Normalized vector

*Source:* `Mathlib.Analysis.Normed.Module.Normalize` (94 lines; 1 definitions/instances, 13 results; Ilmārs Cīrulis, Alex Meiburg)

### 152.11 The span of a single vector

*Source:* `Mathlib.Analysis.Normed.Module.Span` (120 lines; 3 definitions/instances, 7 results; Moritz Doll)

### 152.12 Seminorms

*Source:* `Mathlib.Analysis.Normed.Module.Seminorm.Basic` (1315 lines; 34 definitions/instances, 143 results; Jean Lo, Yaël Dillies, Moritz Doll) · *cites* [schaefer1966]

- 152.12.1 Seminorm ball
- 152.12.2 Continuity criteria for seminorms

### 152.13 The norm as a seminorm

*Source:* `Mathlib.Analysis.Normed.Module.Seminorm.Norm` (106 lines; 1 definitions/instances, 11 results; Yaël Dillies, Anatole Dedecker)

### 152.14 Properties of pointwise scalar multiplication of sets in normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Pointwise` (393 lines; 0 definitions/instances, 49 results; Sébastien Gouëzel, Yaël Dillies)

### 152.15 (Local) homeomorphism between a normed space and a ball

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Homeomorph` (160 lines; 4 definitions/instances, 10 results; Yury Kudryashov, Oliver Nash)

### 152.16 Metric properties of convex sets in normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.Convex` (233 lines; 1 definitions/instances, 24 results; Alexander Bentkamp, Yury Kudryashov)

### 152.17 Operator norm on the space of continuous multilinear maps

*Source:* `Mathlib.Analysis.Normed.Module.Multilinear.Basic` (1308 lines; 33 definitions/instances, 92 results; Sébastien Gouëzel, Sophie Morel, Yury Kudryashov)

- 152.17.1 Type variables
- 152.17.2 Continuity properties of multilinear maps
- 152.17.3 Continuous multilinear maps

### 152.18 Normed space structure on the completion of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Completion` (132 lines; 9 definitions/instances, 3 results; Yury Kudryashov)

- 152.18.1 Real scalars on a complete normed `ℚ`-algebra

### 152.19 Currying and uncurrying continuous multilinear maps

*Source:* `Mathlib.Analysis.Normed.Module.Multilinear.Curry` (679 lines; 18 definitions/instances, 47 results; Sébastien Gouëzel)

- 152.19.1 Type variables
- 152.19.2 Currying a variable in the middle

### 152.20 Projective seminorm on the tensor of a finite family of normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.PiTensorProduct.ProjectiveSeminorm` (336 lines; 12 definitions/instances, 28 results; Sophie Morel, David Gross, Davood Haji Taghi Tehrani)

### 152.21 Injective seminorm on the tensor of a finite family of normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.PiTensorProduct.InjectiveSeminorm` (195 lines; 1 definitions/instances, 6 results; Sophie Morel)

### 152.22 Operator norm on the space of continuous alternating maps

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Basic` (679 lines; 16 definitions/instances, 61 results; Sébastien Gouëzel, Yury Kudryashov, Heather Macbeth, Patrick Massot)

- 152.22.1 Type variables
- 152.22.2 Continuity properties of alternating maps
- 152.22.3 Continuous alternating maps

### 152.23 Currying continuous alternating forms

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Curry` (103 lines; 2 definitions/instances, 10 results; Yury Kudryashov, Eric Wieser)

### 152.24 Normed spaces over R or C

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Basic` (120 lines; 0 definitions/instances, 9 results; Kalle Kytölä)

### 152.25 Applications of the Hausdorff distance in normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.RieszLemma` (139 lines; 0 definitions/instances, 4 results; Jean Lo, Yury Kudryashov)

### 152.26 Norm properties of the extension of continuous `ℝ`-linear functionals to `𝕜`-linear functionals

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Extend` (109 lines; 2 definitions/instances, 7 results; Ruben Van de Velde)

### 152.27 Complemented subspaces of Banach spaces

*Source:* `Mathlib.Analysis.Normed.Module.Complemented` (149 lines; 3 definitions/instances, 12 results; Yury Kudryashov, Sharvil Kesarwani)

### 152.28 Uncurrying continuous alternating maps

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Uncurry.Fin` (245 lines; 3 definitions/instances, 17 results; Yury Kudryashov)

### 152.29 Connectedness of subsets of vector spaces

*Source:* `Mathlib.Analysis.Normed.Module.Connected` (273 lines; 1 definitions/instances, 25 results; Sébastien Gouëzel)

### 152.30 Schauder Bases and Generalized Bases

*Source:* `Mathlib.Analysis.Normed.Module.Bases` (559 lines; 14 definitions/instances, 32 results; Michał Świętek) · *cites* [Albiac_Kalton_2016], [Singer_1970], [MartiJurg1969]

- 152.30.1 Overview
- 152.30.2 Unconditional Schauder bases
- 152.30.3 ℕ-indexed Schauder bases with conditional convergence
- 152.30.4 Construction of Schauder basis

### 152.31 Continuous linear maps with a continuous left/right inverse

*Source:* `Mathlib.Analysis.Normed.Module.ContinuousInverse` (366 lines; 5 definitions/instances, 33 results; Michael Rothgang)

- 152.31.1 Main definitions and results

### 152.32 Hahn-Banach extension theorem

*Source:* `Mathlib.Analysis.Normed.Module.HahnBanach` (105 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Heather Macbeth)

### 152.33 Finite-dimensional normed spaces over complete fields

*Source:* `Mathlib.Analysis.Normed.Module.FiniteDimension` (731 lines; 9 definitions/instances, 56 results; Sébastien Gouëzel)

### 152.34 Polar sets in the strong dual of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Dual` (160 lines; 0 definitions/instances, 10 results; Heather Macbeth, Michał Świętek) · *cites* [conway1990]

### 152.35 Weak dual of normed space

*Source:* `Mathlib.Analysis.Normed.Module.WeakDual` (458 lines; 5 definitions/instances, 33 results; Kalle Kytölä, Yury Kudryashov, Michał Świętek)

- 152.35.1 Topology comparison
- 152.35.2 Bornology and pointwise bounds
- 152.35.3 Metrizability of compact sets
- 152.35.4 Compactness and Banach-Alaoglu
- 152.35.5 Weak star topology on duals of normed spaces
- 152.35.6 Bornology and pointwise bounds
- 152.35.7 Compactness of bounded closed sets
- 152.35.8 Closed balls
- 152.35.9 Polar sets in the weak dual space
- 152.35.10 Sequential compactness

### 152.36 The double dual of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.DoubleDual` (159 lines; 3 definitions/instances, 8 results; Heather Macbeth, Michał Świętek) · *cites* [conway1990]

### 152.37 Uniform convergence of products of functions

*Source:* `Mathlib.Analysis.Normed.Module.MultipliableUniformlyOn` (158 lines; 0 definitions/instances, 13 results; Chris Birkbeck)

## 153. Lp

### 153.1 The `WithLp` type synonym

*Source:* `Mathlib.Analysis.Normed.Lp.WithLp` (313 lines; 19 definitions/instances, 46 results; Eric Wieser)

### 153.2 `L^p` distance on products of two metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.ProdLp` (1288 lines; 47 definitions/instances, 112 results; Moritz Doll, Sébastien Gouëzel, Jireh Loreaux)

- 153.2.1 Definition of `edist`, `dist` and `norm` on `WithLp p (α × β)`
- 153.2.2 The uniformity on finite `L^p` products is the product uniformity
- 153.2.3 Instances on `L^p` products
- 153.2.4 `L^p` distance on a product space

### 153.3 Direct sum of metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.Finsupp` (106 lines; 4 definitions/instances, 3 results; Yaël Dillies)

### 153.4 ℓp space

*Source:* `Mathlib.Analysis.Normed.Lp.lpSpace` (1421 lines; 54 definitions/instances, 117 results; Heather Macbeth, Jireh Loreaux)

- 153.4.1 Implementation
- 153.4.2 `Memℓp` predicate
- 153.4.3 lp space

### 153.5 `L^p` distance on finite products of metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.PiLp` (1360 lines; 41 definitions/instances, 115 results; Sébastien Gouëzel, Jireh Loreaux)

- 153.5.1 Definition of `edist`, `dist` and `norm` on `PiLp`
- 153.5.2 The uniformity on finite `L^p` products is the product uniformity
- 153.5.3 Instances on finite `L^p` products
- 153.5.4 `L^p` distance on a product space

### 153.6 Hölder's inequality for `lp` spaces

*Source:* `Mathlib.Analysis.Normed.Lp.lpHolder` (288 lines; 5 definitions/instances, 13 results; Jireh Loreaux)

### 153.7 Measurable space structure on `WithLp`

*Source:* `Mathlib.Analysis.Normed.Lp.MeasurableSpace` (82 lines; 4 definitions/instances, 6 results; Etienne Marion)

### 153.8 Equivalences among $L^p$ spaces

*Source:* `Mathlib.Analysis.Normed.Lp.LpEquiv` (195 lines; 8 definitions/instances, 16 results; Jireh Loreaux)

### 153.9 Matrices are isomorphic with linear maps between Lp spaces

*Source:* `Mathlib.Analysis.Normed.Lp.Matrix` (99 lines; 2 definitions/instances, 12 results; Eric Wieser)

### 153.10 Density of smooth compactly supported functions in `Lp`

*Source:* `Mathlib.Analysis.Normed.Lp.SmoothApprox` (121 lines; 0 definitions/instances, 3 results; Moritz Doll)

## 154. Algebra

### 154.1 Normed algebra preserves ultrametricity

*Source:* `Mathlib.Analysis.Normed.Algebra.Ultra` (54 lines; 0 definitions/instances, 3 results; Jiedong Jiang)

### 154.2 Unitization norms

*Source:* `Mathlib.Analysis.Normed.Algebra.Unitization` (341 lines; 13 definitions/instances, 31 results; Jireh Loreaux)

### 154.3 The logarithm in a topological algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Logarithm` (199 lines; 2 definitions/instances, 18 results; Kevin Buzzard)

### 154.4 The Gelfand radius in a normed ring

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandRadius` (235 lines; 1 definitions/instances, 26 results; Thomas Browning)

### 154.5 Exponential in a Banach algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Exponential` (696 lines; 4 definitions/instances, 88 results; Anatole Dedecker, Eric Wieser, Yuyang Zhao)

- 154.5.1 General case
- 154.5.2 `𝕂 = ℝ` or `𝕂 = ℂ`

### 154.6 Unitization equipped with the $L^1$ norm

*Source:* `Mathlib.Analysis.Normed.Algebra.UnitizationL1` (162 lines; 11 definitions/instances, 9 results; Jireh Loreaux)

### 154.7 Results on `TrivSqZeroExt R M` related to the norm

*Source:* `Mathlib.Analysis.Normed.Algebra.TrivSqZeroExt` (337 lines; 10 definitions/instances, 18 results; Eric Wieser)

- 154.7.1 The $ℓ^1$ norm on the trivial square zero extension

### 154.8 Results on `DualNumber R` related to the norm

*Source:* `Mathlib.Analysis.Normed.Algebra.DualNumber` (45 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 154.9 Lemmas about the matrix exponential

*Source:* `Mathlib.Analysis.Normed.Algebra.MatrixExponential` (198 lines; 0 definitions/instances, 18 results; Eric Wieser)

### 154.10 Lemmas about `NormedSpace.exp` on `Quaternion`s

*Source:* `Mathlib.Analysis.Normed.Algebra.QuaternionExponential` (140 lines; 0 definitions/instances, 10 results; Eric Wieser)

### 154.11 The spectrum of elements in a complete normed algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Spectrum` (1008 lines; 9 definitions/instances, 74 results; Jireh Loreaux)

- 154.11.1 Elementary properties of the spectral radius in Banach algebras
- 154.11.2 Properties of the resolvent in Banach algebras
- 154.11.3 The boundary of the spectrum and closed subalgebras
- 154.11.4 Upper hemicontinuity of the (quasi)spectrum
- 154.11.5 Characters in Banach algebras
- 154.11.6 Restriction
- 154.11.7 Exponential

### 154.12 Normed algebras

*Source:* `Mathlib.Analysis.Normed.Algebra.Basic` (75 lines; 2 definitions/instances, 1 results; Frédéric Dupuis)

### 154.13 A (new?) proof of the Gelfand-Mazur Theorem

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandMazur` (417 lines; 2 definitions/instances, 14 results; Michael Stoll) · *cites* [ostrowski1916]

- 154.13.1 The complex case
- 154.13.2 The real case
- 154.13.3 Auxiliary results used in both cases
- 154.13.4 The complex case
- 154.13.5 The real case

### 154.14 Gelfand's formula and other results on the spectrum in complex Banach algebras

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandFormula` (237 lines; 1 definitions/instances, 14 results; Jireh Loreaux)

# Part XXI. Complex

## 155. Norm on the complex numbers, and 43 further short topics

### 155.1 Norm on the complex numbers

*Source:* `Mathlib.Analysis.Complex.Norm` (424 lines; 9 definitions/instances, 86 results; Sébastien Gouëzel)

- 155.1.1 Cauchy sequences

### 155.2 The partial order on the complex numbers

*Source:* `Mathlib.Analysis.Complex.Order` (165 lines; 1 definitions/instances, 21 results; Kim Morrison)

### 155.3 Exponential Function

*Source:* `Mathlib.Analysis.Complex.Exponential` (768 lines; 6 definitions/instances, 96 results; Chris Hughes, Abhimanyu Pallavi Sudhir)

### 155.4 Trigonometric and hyperbolic trigonometric functions

*Source:* `Mathlib.Analysis.Complex.Trigonometric` (1054 lines; 16 definitions/instances, 233 results; Chris Hughes, Abhimanyu Pallavi Sudhir)

### 155.5 Integral elements of ℂ

*Source:* `Mathlib.Analysis.Complex.IsIntegral` (37 lines; 0 definitions/instances, 1 results; Yuyang Zhao, Snir Broshi)

### 155.6 The cardinality of the complex numbers

*Source:* `Mathlib.Analysis.Complex.Cardinality` (38 lines; 0 definitions/instances, 3 results; Violeta Hernández Palacios)

### 155.7 Normed space structure on `ℂ`.

*Source:* `Mathlib.Analysis.Complex.Basic` (726 lines; 22 definitions/instances, 119 results; Sébastien Gouëzel)

- 155.7.1 Define the "slit plane" `ℂ ∖ ℝ≤0` and provide some API

### 155.8 Closure, interior, and frontier of preimages under `re` and `im`

*Source:* `Mathlib.Analysis.Complex.ReImTopology` (260 lines; 0 definitions/instances, 40 results; Yury Kudryashov)

### 155.9 Some lemmas on the spectrum and quasispectrum of elements and positivity on `ℂ`

*Source:* `Mathlib.Analysis.Complex.Spectrum` (39 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 155.10 Half-planes in ℂ are open

*Source:* `Mathlib.Analysis.Complex.HalfPlane` (64 lines; 0 definitions/instances, 8 results; Michael Stoll)

### 155.11 Lemmas about asymptotics and the natural embedding `ℝ → ℂ`

*Source:* `Mathlib.Analysis.Complex.Asymptotics` (79 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 155.12 Abel's limit theorem

*Source:* `Mathlib.Analysis.Complex.AbelLimit` (279 lines; 2 definitions/instances, 10 results; Jeremy Tan)

### 155.13 Theorems about convexity on the complex plane

*Source:* `Mathlib.Analysis.Complex.Convex` (117 lines; 1 definitions/instances, 16 results; Yury Kudryashov, Yaël Dillies)

### 155.14 The circle

*Source:* `Mathlib.Analysis.Complex.Circle` (270 lines; 24 definitions/instances, 43 results; Heather Macbeth)

### 155.15 Poincaré disc

*Source:* `Mathlib.Analysis.Complex.UnitDisc.Basic` (486 lines; 51 definitions/instances, 81 results; Yury Kudryashov)

### 155.16 Rays in the complex numbers

*Source:* `Mathlib.Analysis.Complex.Arg` (72 lines; 0 definitions/instances, 8 results; Eric Rodriguez)

### 155.17 Real differentiability of complex-differentiable functions

*Source:* `Mathlib.Analysis.Complex.RealDeriv` (146 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Yourong Zang)

- 155.17.1 Differentiability of the restriction to `ℝ` of complex functions

### 155.18 Bounds on specific values of the exponential

*Source:* `Mathlib.Analysis.Complex.ExponentialBounds` (133 lines; 0 definitions/instances, 23 results; Mario Carneiro, Joseph Myers)

### 155.19 Isometries of the Complex Plane

*Source:* `Mathlib.Analysis.Complex.Isometry` (163 lines; 2 definitions/instances, 15 results; François Sunatori)

### 155.20 Derivatives of `Complex.sqrt`

*Source:* `Mathlib.Analysis.Complex.SqrtDeriv` (73 lines; 0 definitions/instances, 10 results; Chris Birkbeck)

### 155.21 The basic continuous linear maps associated to `ℂ`

*Source:* `Mathlib.Analysis.Complex.OperatorNorm` (105 lines; 0 definitions/instances, 14 results; Sébastien Gouëzel)

### 155.22 Canonical Decomposition

*Source:* `Mathlib.Analysis.Complex.CanonicalDecomposition` (701 lines; 3 definitions/instances, 24 results; Stefan Kebekus) · *cites* [MR886677]

- 155.22.1 Canonical Factors
- 155.22.2 Regularity properties
- 155.22.3 Values of Canonical Factors
- 155.22.4 Orders and Divisors
- 155.22.5 Extended Canonical Decomposition

### 155.23 Covering maps involving the complex plane

*Source:* `Mathlib.Analysis.Complex.CoveringMap` (139 lines; 0 definitions/instances, 11 results; Junyan Xu)

### 155.24 Angle between complex numbers

*Source:* `Mathlib.Analysis.Complex.Angle` (123 lines; 0 definitions/instances, 13 results; Yaël Dillies)

- 155.24.1 Arc-length and chord-length are equivalent

### 155.25 Finite-dimensional topological vector spaces over `ℝ` satisfy the Tietze extension property

*Source:* `Mathlib.Analysis.Complex.Tietze` (132 lines; 6 definitions/instances, 4 results; Jireh Loreaux)

### 155.26 Conformal maps between complex vector spaces

*Source:* `Mathlib.Analysis.Complex.Conformal` (331 lines; 2 definitions/instances, 20 results; Yourong Zang, Stefan Kebekus)

- 155.26.1 Warning
- 155.26.2 Conformality of real-differentiable complex maps
- 155.26.3 The Cauchy-Riemann Equation for Complex-Differentiable Functions

### 155.27 Branches of logarithm and `n`th root on simply connected domains

*Source:* `Mathlib.Analysis.Complex.BranchLogRoot` (108 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 155.28 Riemann mapping theorem

*Source:* `Mathlib.Analysis.Complex.RiemannMapping` (147 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 155.29 Cauchy integral formula

*Source:* `Mathlib.Analysis.Complex.CauchyIntegral` (1066 lines; 0 definitions/instances, 54 results; Yury Kudryashov)

- 155.29.1 Rectangle integrals
- 155.29.2 Unbounded rectangle integrals
- 155.29.3 Annuli and circles
- 155.29.4 Analyticity
- 155.29.5 Higher derivatives
- 155.29.6 Functions on rectangles
- 155.29.7 Functions on annuli
- 155.29.8 Circle integrals
- 155.29.9 Applications to analyticity
- 155.29.10 Integrals over unbounded rectangular contours
- 155.29.11 Circle integrals for higher derivatives

### 155.30 Convergence of Taylor series of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.TaylorSeries` (145 lines; 0 definitions/instances, 9 results; Michael Stoll)

### 155.31 Primitives of Holomorphic Functions

*Source:* `Mathlib.Analysis.Complex.HasPrimitives` (316 lines; 3 definitions/instances, 21 results; Ian Jauslin, Alex Kontorovich, Oliver Nash)

### 155.32 Nonnegativity of values of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.Positivity` (89 lines; 0 definitions/instances, 4 results; Michael Stoll)

### 155.33 Removable singularity theorem

*Source:* `Mathlib.Analysis.Complex.RemovableSingularity` (158 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 155.34 The Mean Value Property of Complex Differentiable Functions

*Source:* `Mathlib.Analysis.Complex.MeanValue` (116 lines; 0 definitions/instances, 4 results; Stefan Kebekus)

- 155.34.1 Generalized Mean Value Properties
- 155.34.2 Classic Mean Value Properties

### 155.35 Liouville's theorem

*Source:* `Mathlib.Analysis.Complex.Liouville` (209 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 155.36 Locally uniform limits of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.LocallyUniformLimit` (213 lines; 1 definitions/instances, 13 results; Vincent Beffara)

### 155.37 Periodic holomorphic functions

*Source:* `Mathlib.Analysis.Complex.Periodic` (300 lines; 3 definitions/instances, 29 results; David Loeffler)

### 155.38 Poisson Integral Formula

*Source:* `Mathlib.Analysis.Complex.Poisson` (393 lines; 2 definitions/instances, 24 results; Mihai Iancu, Stefan Kebekus, Sebastian Schleissinger)

- 155.38.1 Kernels of Integration
- 155.38.2 Integral Formulas
- 155.38.3 Derivative of the Herglotz–Riesz Kernel Integral

### 155.39 Maximum modulus principle

*Source:* `Mathlib.Analysis.Complex.AbsMax` (441 lines; 0 definitions/instances, 21 results; Yury Kudryashov)

- 155.39.1 Theorems for any codomain
- 155.39.2 Theorems for a strictly convex codomain
- 155.39.3 Values on the frontier
- 155.39.4 Auxiliary lemmas
- 155.39.5 Maximum modulus principle for any codomain
- 155.39.6 The case of a strictly convex codomain
- 155.39.7 Maximum on a set vs maximum on its frontier

### 155.40 Differentiability of uniformly convergent series sums of functions

*Source:* `Mathlib.Analysis.Complex.SummableUniformlyOn` (34 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 155.41 Phragmen-Lindelöf principle

*Source:* `Mathlib.Analysis.Complex.PhragmenLindelof` (830 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

- 155.41.1 Auxiliary lemmas
- 155.41.2 Phragmen-Lindelöf principle in a horizontal strip
- 155.41.3 Phragmen-Lindelöf principle in a vertical strip
- 155.41.4 Phragmen-Lindelöf principle in coordinate quadrants
- 155.41.5 Phragmen-Lindelöf principle in the right half-plane

### 155.42 Hadamard three-lines Theorem

*Source:* `Mathlib.Analysis.Complex.Hadamard` (625 lines; 8 definitions/instances, 32 results; Xavier Généreux)

- 155.42.1 Note

### 155.43 Schwarz lemma

*Source:* `Mathlib.Analysis.Complex.Schwarz` (347 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 155.44 Borel-Carathéodory theorem

*Source:* `Mathlib.Analysis.Complex.BorelCaratheodory` (126 lines; 0 definitions/instances, 6 results; Maksym Radziwill)

## 156. Harmonic

### 156.1 Analyticity of Harmonic Functions

*Source:* `Mathlib.Analysis.Complex.Harmonic.Analytic` (145 lines; 0 definitions/instances, 5 results; Stefan Kebekus)

### 156.2 The Mean Value Property of Vector-Valued Harmonic Functions

*Source:* `Mathlib.Analysis.Complex.Harmonic.MeanValue` (123 lines; 0 definitions/instances, 3 results; Stefan Kebekus, Yi Yuan)

- 156.2.1 Compatibility of `HarmonicContOnCl` with Linear Maps
- 156.2.2 The Mean Value Property

### 156.3 Poisson Integral Formula

*Source:* `Mathlib.Analysis.Complex.Harmonic.Poisson` (111 lines; 0 definitions/instances, 5 results; Mihai Iancu, Stefan Kebekus, Sebastian Schleissinger)

### 156.4 Liouville's Theorem for Harmonic Functions on the Complex Plane

*Source:* `Mathlib.Analysis.Complex.Harmonic.Liouville` (62 lines; 0 definitions/instances, 2 results; Stefan Kebekus)

## 157. Jensen's Formula of Complex Analysis

### 157.1 Jensen's Formula of Complex Analysis

*Source:* `Mathlib.Analysis.Complex.JensenFormula` (600 lines; 1 definitions/instances, 19 results; Stefan Kebekus)

- 157.1.1 Preparatory Material
- 157.1.2 The Poisson-Jensen Formula
- 157.1.3 Jensen's Formula

## 158. Value Distribution

### 158.1 The Second Main Theorem of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.SecondMainTheorem` (148 lines; 0 definitions/instances, 2 results; Stefan Kebekus) · *cites* [MR886677]

- 158.1.1 The Separation Lemma

### 158.2 The Proximity Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Proximity.Basic` (305 lines; 1 definitions/instances, 22 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 158.2.1 Elementary Properties of the Proximity Function
- 158.2.2 Behaviour under Arithmetic Operations

### 158.3 Integral Presentation of the Proximity Function

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Proximity.IntegralPresentation` (205 lines; 1 definitions/instances, 9 results; Matteo Cipollina, Stefan Kebekus) · *cites* [MR886677]

- 158.3.1 Integrability of the Cartan Kernel

### 158.4 The Logarithmic Counting Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Basic` (689 lines; 3 definitions/instances, 44 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 158.4.1 Supporting Notation
- 158.4.2 The Logarithmic Counting Function of a Function with Locally Finite Support
- 158.4.3 Elementary Properties of Logarithmic Counting Functions
- 158.4.4 The Logarithmic Counting Function of a Meromorphic Function
- 158.4.5 Elementary Properties of the Logarithmic Counting Function
- 158.4.6 Behaviour under Arithmetic Operations
- 158.4.7 Representation by Integrals

### 158.5 Asymptotic Behavior of the Logarithmic Counting Function

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Asymptotic` (202 lines; 0 definitions/instances, 8 results; Stefan Kebekus) · *cites* [MR886677]

- 158.5.1 Logarithmic Counting Functions for Functions with Locally Finite Support
- 158.5.2 Logarithmic Counting Functions for the Poles of a Meromorphic Function

### 158.6 Truncated Divisors and Truncated Counting Functions

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Truncated` (139 lines; 1 definitions/instances, 11 results; Stefan Kebekus using Claude Code)

- 158.6.1 The Truncated Counting Function of a Function with Locally Finite Support
- 158.6.2 The Truncated Logarithmic Counting Function of a Meromorphic Function

### 158.7 The Characteristic Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.CharacteristicFunction` (247 lines; 1 definitions/instances, 18 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 158.7.1 Elementary Properties
- 158.7.2 Behaviour under Arithmetic Operations

### 158.8 The First Main Theorem of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.FirstMainTheorem` (272 lines; 0 definitions/instances, 10 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 158.8.1 First Part of the First Main Theorem
- 158.8.2 Second Part of the First Main Theorem
- 158.8.3 Postcomposition with an Automorphism of the Projective Line

### 158.9 Cartan's Formula

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Cartan` (225 lines; 0 definitions/instances, 12 results; Matteo Cipollina, Stefan Kebekus) · *cites* [MR886677]

- 158.9.1 Terms in Cartan's formula
- 158.9.2 Cartan's formula
- 158.9.3 Application: Monotonicity of the Characteristic Function

## 159. Polynomial; The open mapping theorem for holomorphic functions

### 159.1 The fundamental theorem of algebra

*Source:* `Mathlib.Analysis.Complex.Polynomial.Basic` (212 lines; 1 definitions/instances, 10 results; Chris Hughes, Junyan Xu, Yury Kudryashov)

### 159.2 Gauss-Lucas Theorem

*Source:* `Mathlib.Analysis.Complex.Polynomial.GaussLucas` (108 lines; 1 definitions/instances, 4 results; Yury Kudryashov)

### 159.3 Irreducibility of unit trinomials

*Source:* `Mathlib.Analysis.Complex.Polynomial.UnitTrinomial` (51 lines; 0 definitions/instances, 1 results; Thomas Browning)

### 159.4 The open mapping theorem for holomorphic functions

*Source:* `Mathlib.Analysis.Complex.OpenMapping` (279 lines; 0 definitions/instances, 14 results; Vincent Beffara)

- 159.4.1 Holomorphic Functions with Constant Real or Imaginary Part
- 159.4.2 Holomorphic Functions as Open Quotient Maps

## 160. Upper Half Plane

### 160.1 The upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Basic` (266 lines; 13 definitions/instances, 40 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu)

### 160.2 Group action on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.MoebiusAction` (423 lines; 14 definitions/instances, 60 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu)

### 160.3 Fixed points of isometries of the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.FixedPoints` (213 lines; 2 definitions/instances, 12 results; Yury G. Kudryashov)

### 160.4 Topology on the upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Topology` (252 lines; 11 definitions/instances, 27 results; Yury Kudryashov)

### 160.5 Bounded at infinity

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.FunctionsBoundedAtInfty` (115 lines; 6 definitions/instances, 11 results; Chris Birkbeck, David Loeffler)

### 160.6 Metric on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Metric` (351 lines; 6 definitions/instances, 40 results; Yury Kudryashov)

### 160.7 Transitivity and properness of actions

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.ProperAction` (137 lines; 4 definitions/instances, 7 results; David Loeffler)

### 160.8 Exp on the upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Exp` (48 lines; 0 definitions/instances, 4 results; Chris Birkbeck)

### 160.9 Manifold structure on the upper half plane.

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Manifold` (264 lines; 3 definitions/instances, 30 results; Chris Birkbeck, David Loeffler)

- 160.9.1 Explicit calculations of the derivative of `τ ↦ g • τ`

### 160.10 Invariant measure on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Measure` (118 lines; 12 definitions/instances, 4 results; David Loeffler)

## 161. Integer Complement

### 161.1 Integer Complement

*Source:* `Mathlib.Analysis.Complex.IntegerCompl` (71 lines; 1 definitions/instances, 10 results; Chris Birkbeck)

# Part XXII. CStar Algebra

## 162. Normed star rings and algebras

### 162.1 Normed star rings and algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Basic` (348 lines; 17 definitions/instances, 33 results; Frédéric Dupuis)

## 163. Classes of C⋆-algebras

### 163.1 Classes of C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Classes` (190 lines; 29 definitions/instances, 0 results; Jireh Loreaux)

## 164. The minimal unitization of a C⋆-algebra

### 164.1 The minimal unitization of a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitization` (189 lines; 4 definitions/instances, 4 results; Jireh Loreaux)

## 165. C⋆-algebras of continuous functions

### 165.1 C⋆-algebras of continuous functions

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousMap` (61 lines; 10 definitions/instances, 0 results; Jireh Loreaux)

## 166. The exponential map from selfadjoint to unitary

### 166.1 The exponential map from selfadjoint to unitary

*Source:* `Mathlib.Analysis.CStarAlgebra.Exponential` (66 lines; 1 definitions/instances, 4 results; Jireh Loreaux)

## 167. `lp ∞ A` as a C⋆-algebra

### 167.1 `lp ∞ A` as a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.lpSpace` (38 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

## 168. Multiplier Algebra of a C⋆-algebra

### 168.1 Multiplier Algebra of a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Multiplier` (652 lines; 34 definitions/instances, 52 results; Jireh Loreaux, Jon Bannon)

- 168.1.1 Algebraic structure
- 168.1.2 Star structure
- 168.1.3 Coercion from an algebra into its multiplier algebra
- 168.1.4 Norm structures

## 169. `E →L[ℂ] E` as a C⋆-algebra

### 169.1 `E →L[ℂ] E` as a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousLinearMap` (22 lines; 1 definitions/instances, 0 results; Jireh Loreaux)

## 170. Analytic properties of the `star` operation on matrices

### 170.1 Analytic properties of the `star` operation on matrices

*Source:* `Mathlib.Analysis.CStarAlgebra.Matrix` (315 lines; 9 definitions/instances, 23 results; Hans Parshall)

## 171. The Fuglede–Putnam–Rosenblum theorem

### 171.1 The Fuglede–Putnam–Rosenblum theorem

*Source:* `Mathlib.Analysis.CStarAlgebra.Fuglede` (235 lines; 1 definitions/instances, 14 results; Jireh Loreaux) · *cites* [fuglede1950], [putnam1951], [rosenblum1958], [cater1961]

## 172. Spectral properties in C⋆-algebras

### 172.1 Spectral properties in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Spectrum` (357 lines; 2 definitions/instances, 27 results; Jireh Loreaux)

## 173. Gelfand Duality

### 173.1 Gelfand Duality

*Source:* `Mathlib.Analysis.CStarAlgebra.GelfandDuality` (476 lines; 4 definitions/instances, 32 results; Jireh Loreaux)

## 174. Continuous Functional Calculus

### 174.1 Documentation concerning the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Note` (182 lines; 2 definitions/instances, 0 results; Jireh Loreaux)

### 174.2 The continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unital` (1141 lines; 9 definitions/instances, 127 results; Jireh Loreaux)

- 174.2.1 Example
- 174.2.2 `cfcHom` on a superset of the spectrum

### 174.3 The continuous functional calculus for non-unital algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.NonUnital` (909 lines; 12 definitions/instances, 79 results; Jireh Loreaux)

- 174.3.1 `cfcₙHom` on a superset of the quasispectrum
- 174.3.2 Obtain a non-unital continuous functional calculus from a unital one

### 174.4 Restriction of the continuous functional calculus to a scalar subring

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Restrict` (371 lines; 4 definitions/instances, 17 results; Jireh Loreaux)

### 174.5 Transfer instances of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Transfer` (192 lines; 2 definitions/instances, 12 results; Jireh Loreaux)

### 174.6 Conditions on unitary elements imposed by the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unitary` (59 lines; 0 definitions/instances, 4 results; Jireh Loreaux)

### 174.7 Uniqueness of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unique` (499 lines; 10 definitions/instances, 25 results; Jireh Loreaux)

### 174.8 The continuous functional calculus on product types

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Pi` (135 lines; 0 definitions/instances, 4 results; Frédéric Dupuis)

### 174.9 Continuous functional calculus and projections

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Projection` (42 lines; 0 definitions/instances, 3 results; Monica Omar)

### 174.10 Instances of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Instances` (580 lines; 9 definitions/instances, 41 results; Jireh Loreaux)

- 174.10.1 Pull back a non-unital instance from a unital one on the unitization
- 174.10.2 Continuous functional calculus for selfadjoint elements
- 174.10.3 Continuous functional calculus for nonnegative elements
- 174.10.4 The restriction of a continuous functional calculus is equal to the original one

### 174.11 Commuting with applications of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Commute` (209 lines; 0 definitions/instances, 12 results; Jireh Loreaux)

### 174.12 Isometric continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Isometric` (724 lines; 8 definitions/instances, 61 results; Jireh Loreaux)

- 174.12.1 Isometric continuous functional calculus for unital algebras
- 174.12.2 Isometric continuous functional calculus for non-unital algebras
- 174.12.3 Instances of isometric continuous functional calculi
- 174.12.4 Properties specific to `ℝ≥0`
- 174.12.5 Non-unital instance for unital algebras

### 174.13 Range of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Range` (298 lines; 1 definitions/instances, 22 results; Jireh Loreaux)

### 174.14 Interactions of the continuous functional calculus with the real and imaginary part

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.RealImaginaryPart` (181 lines; 0 definitions/instances, 20 results; Jireh Loreaux)

### 174.15 Continuity of the continuous functional calculus in each variable

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Continuity` (1148 lines; 0 definitions/instances, 64 results; Jireh Loreaux)

### 174.16 Integrals and the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Integral` (364 lines; 0 definitions/instances, 22 results; Frédéric Dupuis, Anatole Dedecker)

### 174.17 Continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Basic` (450 lines; 9 definitions/instances, 18 results; Jireh Loreaux)

- 174.17.1 Continuous functional calculus for normal elements
- 174.17.2 The spectrum of a nonnegative element is nonnegative

### 174.18 Facts about star-ordered rings that depend on the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Order` (660 lines; 2 definitions/instances, 70 results; Frédéric Dupuis)

## 175. C⋆-algebraic facts about `a⁺` and `a⁻`.

### 175.1 C⋆-algebraic facts about `a⁺` and `a⁻`.

*Source:* `Mathlib.Analysis.CStarAlgebra.SpecialFunctions.PosPart` (85 lines; 0 definitions/instances, 5 results; Jireh Loreaux)

## 176. Properties of C⋆-algebra homomorphisms

### 176.1 Properties of C⋆-algebra homomorphisms

*Source:* `Mathlib.Analysis.CStarAlgebra.Hom` (133 lines; 1 definitions/instances, 7 results; Jireh Loreaux)

## 177. Extreme points of the closed unit ball in C⋆-algebras

### 177.1 Extreme points of the closed unit ball in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Extreme` (88 lines; 0 definitions/instances, 1 results; Monica Omar, Jireh Loreaux, Jon Bannon) · *cites* [sakai1971]

## 178. Projections in C⋆-algebras

### 178.1 Projections in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Projection` (78 lines; 0 definitions/instances, 6 results; Monica Omar, Jireh Loreaux)

## 179. Nonnegative contractions in a C⋆-algebra form an approximate unit

### 179.1 Nonnegative contractions in a C⋆-algebra form an approximate unit

*Source:* `Mathlib.Analysis.CStarAlgebra.ApproximateUnit` (344 lines; 3 definitions/instances, 19 results; Jireh Loreaux)

## 180. monotonicity of `a ↦ a⁺` on commuting elements in a C⋆-algebra

### 180.1 monotonicity of `a ↦ a⁺` on commuting elements in a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Commutative.PosPart` (118 lines; 0 definitions/instances, 7 results; Jireh Loreaux)

## 181. Module

### 181.1 Type synonym for types with a `CStarModule` structure

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Synonym` (359 lines; 30 definitions/instances, 33 results; Jireh Loreaux)

- 181.1.1 `C⋆ᵐᵒᵈ(A, E)` inherits various module-adjacent structures from `E`.
- 181.1.2 `C⋆ᵐᵒᵈ(A, E)` inherits the uniformity and bornology from `E`.
- 181.1.3 Prod
- 181.1.4 Pi

### 181.2 Hilbert C⋆-modules

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Defs` (320 lines; 5 definitions/instances, 27 results; Frédéric Dupuis)

### 181.3 Constructions of Hilbert C⋆-modules

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Constructions` (376 lines; 13 definitions/instances, 24 results; Jireh Loreaux)

- 181.3.1 A C⋆-algebra as a C⋆-module over itself
- 181.3.2 Products of C⋆-modules
- 181.3.3 Pi-types of C⋆-modules
- 181.3.4 Inner product spaces as C⋆-modules

## 182. Positive linear maps in C⋆-algebras

### 182.1 Positive linear maps in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.PositiveLinearMap` (177 lines; 3 definitions/instances, 14 results; Frédéric Dupuis)

## 183. Matrices with entries in a C⋆-algebra

### 183.1 Matrices with entries in a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.CStarMatrix` (851 lines; 83 definitions/instances, 65 results; Frédéric Dupuis)

## 184. The GNS (Gelfand-Naimark-Segal) construction

### 184.1 The GNS (Gelfand-Naimark-Segal) construction

*Source:* `Mathlib.Analysis.CStarAlgebra.GelfandNaimarkSegal` (255 lines; 12 definitions/instances, 15 results; Gregory Wickham)

## 185. Completely positive maps

### 185.1 Completely positive maps

*Source:* `Mathlib.Analysis.CStarAlgebra.CompletelyPositiveMap` (160 lines; 8 definitions/instances, 3 results; Frédéric Dupuis)

## 186. Characterization of positive continuous linear functionals on C⋆-algebras

### 186.1 Characterization of positive continuous linear functionals on C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.PositiveLinearFunctional` (143 lines; 0 definitions/instances, 9 results; Monica Omar)

## 187. Unitary

### 187.1 Unitary maps in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Maps` (93 lines; 2 definitions/instances, 14 results; Jon Bannon, Monica Omar)

### 187.2 Unitary elements span C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Span` (113 lines; 1 definitions/instances, 6 results; Jireh Loreaux)

### 187.3 The unitary group in a unital C⋆-algebra is locally path connected

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Connected` (354 lines; 5 definitions/instances, 19 results; Jireh Loreaux)

# Part XXIII. Inner Product Space

## 188. Inner product spaces, and 12 further short topics

### 188.1 Inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Defs` (622 lines; 22 definitions/instances, 41 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 188.1.1 Constructing a normed space structure from an inner product

### 188.2 Properties of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Basic` (1050 lines; 10 definitions/instances, 150 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 188.3 Normed affine spaces over an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Affine` (96 lines; 0 definitions/instances, 9 results; Eric Wieser)

### 188.4 Convexity properties of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Convex` (46 lines; 1 definitions/instances, 0 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 188.5 Inner product space derived from a norm

*Source:* `Mathlib.Analysis.InnerProductSpace.OfNorm` (237 lines; 6 definitions/instances, 10 results; Heather Macbeth) · *cites* [Jordan1935]

### 188.6 Continuity of inner product

*Source:* `Mathlib.Analysis.InnerProductSpace.Continuous` (133 lines; 0 definitions/instances, 15 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 188.6.1 Continuity of the inner product

### 188.7 Linear maps on inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.LinearMap` (422 lines; 7 definitions/instances, 45 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 188.8 Conformal maps between inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.ConformalLinearMap` (49 lines; 0 definitions/instances, 1 results; Yourong Zang)

### 188.9 Completion of an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Completion` (112 lines; 4 definitions/instances, 5 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 188.10 Orthonormal sets

*Source:* `Mathlib.Analysis.InnerProductSpace.Orthonormal` (478 lines; 5 definitions/instances, 48 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 188.11 Subspaces of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Subspace` (288 lines; 3 definitions/instances, 16 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 188.11.1 Inner product space structure on subspaces
- 188.11.2 Families of mutually-orthogonal subspaces of an inner product space

### 188.12 Orthogonal complements of submodules

*Source:* `Mathlib.Analysis.InnerProductSpace.Orthogonal` (555 lines; 5 definitions/instances, 86 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 188.12.1 Orthogonality of submodules

### 188.13 Symmetric linear maps in an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Symmetric` (377 lines; 2 definitions/instances, 39 results; Moritz Doll, Frédéric Dupuis, Heather Macbeth)

- 188.13.1 Symmetric operators

## 189. Projection

### 189.1 Existence of minimizers (Hilbert projection theorem)

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Minimal` (310 lines; 0 definitions/instances, 5 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 189.2 The orthogonal projection

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Basic` (730 lines; 12 definitions/instances, 81 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 189.3 Reflection

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Reflection` (189 lines; 2 definitions/instances, 20 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 189.4 Subspaces associated with orthogonal projections

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Submodule` (249 lines; 0 definitions/instances, 25 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 189.5 Orthogonal projections in finite-dimensional spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.FiniteDimensional` (416 lines; 1 definitions/instances, 18 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

- 189.5.1 Results that do not use finite dimensionality:

## 190. `L²` inner product space structure on finite products of inner product spaces, and 34 further short topics

### 190.1 `L²` inner product space structure on finite products of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.PiL2` (1308 lines; 40 definitions/instances, 116 results; Joseph Myers, Sébastien Gouëzel, Heather Macbeth)

- 190.1.1 Matrix representation of an orthonormal basis with respect to another
- 190.1.2 Existence of orthonormal basis, etc.

### 190.2 Canonical tensors in real inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.CanonicalTensor` (66 lines; 2 definitions/instances, 1 results; Stefan Kebekus)

### 190.3 Gram-Schmidt Orthogonalization and Orthonormalization

*Source:* `Mathlib.Analysis.InnerProductSpace.GramSchmidtOrtho` (381 lines; 4 definitions/instances, 34 results; Jiale Miao, Kevin Buzzard, Alexander Bentkamp)

### 190.4 `L²` inner product space structure on products of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.ProdL2` (199 lines; 5 definitions/instances, 18 results; Moritz Doll)

### 190.5 Inner product space on `Hᵐᵒᵖ`

*Source:* `Mathlib.Analysis.InnerProductSpace.MulOpposite` (63 lines; 3 definitions/instances, 4 results; Monica Omar)

### 190.6 The Fréchet-Riesz representation theorem

*Source:* `Mathlib.Analysis.InnerProductSpace.Dual` (242 lines; 4 definitions/instances, 17 results; Frédéric Dupuis) · *cites* [EinsiedlerWard2017]

### 190.7 Orientations of real inner product spaces.

*Source:* `Mathlib.Analysis.InnerProductSpace.Orientation` (324 lines; 3 definitions/instances, 23 results; Joseph Myers, Heather Macbeth)

### 190.8 The Lax-Milgram Theorem

*Source:* `Mathlib.Analysis.InnerProductSpace.LaxMilgram` (118 lines; 1 definitions/instances, 7 results; Daniel Roca González)

### 190.9 Adjoint of operators on Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Adjoint` (1080 lines; 18 definitions/instances, 136 results; Frédéric Dupuis, Heather Macbeth) · *cites* [axler2024]

- 190.9.1 Adjoint operator
- 190.9.2 Self-adjoint operators

### 190.10 Oriented two-dimensional real inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.TwoDim` (569 lines; 7 definitions/instances, 61 results; Heather Macbeth)

### 190.11 Hilbert sum of a family of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.l2Space` (698 lines; 14 definitions/instances, 56 results; Heather Macbeth)

- 190.11.1 Inner product space structure on `lp G 2`
- 190.11.2 Identification of a general Hilbert space `E` with a Hilbert sum
- 190.11.3 Hilbert bases

### 190.12 Partially defined linear operators on Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.LinearPMap` (344 lines; 8 definitions/instances, 20 results; Moritz Doll)

- 190.12.1 The graph of the adjoint
- 190.12.2 Closedness

### 190.13 The weak operator topology in Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.WeakOperatorTopology` (96 lines; 3 definitions/instances, 8 results; Frédéric Dupuis)

### 190.14 Semisimple operators on inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Semisimple` (48 lines; 0 definitions/instances, 2 results; Oliver Nash)

### 190.15 The Laplacian

*Source:* `Mathlib.Analysis.InnerProductSpace.Laplacian` (411 lines; 6 definitions/instances, 36 results; Stefan Kebekus)

- 190.15.1 Supporting API
- 190.15.2 Definition of the Laplacian
- 190.15.3 Computation of Δ in Terms of Orthonormal Bases
- 190.15.4 Congruence Lemmata for Δ
- 190.15.5 𝕜-Linearity of Δ on Continuously Differentiable Functions
- 190.15.6 Commutativity of Δ with Linear Operators

### 190.16 Calculus in inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Calculus` (399 lines; 2 definitions/instances, 69 results; Yury Kudryashov)

- 190.16.1 Convenience aliases of `PiLp` lemmas for `EuclideanSpace`

### 190.17 Euclidean distance on a finite-dimensional space

*Source:* `Mathlib.Analysis.InnerProductSpace.EuclideanDist` (125 lines; 4 definitions/instances, 15 results; Yury Kudryashov)

### 190.18 Properties about the powers of the norm

*Source:* `Mathlib.Analysis.InnerProductSpace.NormPow` (142 lines; 0 definitions/instances, 13 results; Floris van Doorn, Heather Macbeth)

### 190.19 Von Neumann Mean Ergodic Theorem in a Hilbert Space

*Source:* `Mathlib.Analysis.InnerProductSpace.MeanErgodic` (109 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 190.20 The Rayleigh quotient

*Source:* `Mathlib.Analysis.InnerProductSpace.Rayleigh` (373 lines; 1 definitions/instances, 26 results; Heather Macbeth, Frédéric Dupuis)

### 190.21 Spectral theory of self-adjoint operators

*Source:* `Mathlib.Analysis.InnerProductSpace.Spectrum` (463 lines; 6 definitions/instances, 36 results; Heather Macbeth)

- 190.21.1 Finite-dimensional theory

### 190.22 Traces in inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Trace` (58 lines; 0 definitions/instances, 4 results; Iván Renison)

### 190.23 Joint eigenspaces of commuting symmetric operators

*Source:* `Mathlib.Analysis.InnerProductSpace.JointEigenspace` (153 lines; 0 definitions/instances, 7 results; Jon Bannon, Jack Cheverton, Samyak Dhar Tuladhar)

### 190.24 Positive operators

*Source:* `Mathlib.Analysis.InnerProductSpace.Positive` (602 lines; 9 definitions/instances, 80 results; Anatole Dedecker) · *cites* [bourbaki1987]

### 190.25 Singular values for finite-dimensional linear maps

*Source:* `Mathlib.Analysis.InnerProductSpace.SingularValues` (224 lines; 1 definitions/instances, 18 results; Niels Voss, Arnav Mehta) · *cites* [axler2024]

### 190.26 Reproducing Kernel Hilbert Spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Reproducing` (649 lines; 20 definitions/instances, 59 results; Hampus Nyberg, Yaël Dillies) · *cites* [MR3526117]

- 190.26.1 Construction of RKHS from kernel

### 190.27 Operations on RKHS

*Source:* `Mathlib.Analysis.InnerProductSpace.Reproducing.Operations` (174 lines; 6 definitions/instances, 12 results; Tjeerd Jan Heeringa)

### 190.28 Gram Matrices

*Source:* `Mathlib.Analysis.InnerProductSpace.GramMatrix` (150 lines; 1 definitions/instances, 16 results; Peter Pfaffelhuber)

### 190.29 Inner product space structure on tensor product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.TensorProduct` (884 lines; 20 definitions/instances, 168 results; Monica Omar)

### 190.30 Finite-dimensional inner product space with a (co)algebra structure

*Source:* `Mathlib.Analysis.InnerProductSpace.Coalgebra` (178 lines; 6 definitions/instances, 3 results; Monica Omar)

### 190.31 Inner product space structure on exterior powers

*Source:* `Mathlib.Analysis.InnerProductSpace.ExteriorPower` (157 lines; 5 definitions/instances, 10 results; Justus Springer)

### 190.32 Harmonic Functions

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.Basic` (217 lines; 2 definitions/instances, 20 results; Stefan Kebekus)

- 190.32.1 Definition
- 190.32.2 Elementary Properties
- 190.32.3 Vector Space Structure
- 190.32.4 Compatibility with Linear Maps

### 190.33 Functions Harmonic on a Domain and Continuous on Its Closure

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.HarmonicContOnCl` (109 lines; 1 definitions/instances, 16 results; Stefan Kebekus, based on code by Yury Kudryashov)

### 190.34 Construction of Harmonic Functions

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.Constructions` (126 lines; 0 definitions/instances, 7 results; Stefan Kebekus)

- 190.34.1 Harmonicity of Analytic Functions on the Complex Plane
- 190.34.2 Harmonicity of `log ‖analytic‖`

### 190.35 Norm determinant of a linear map

*Source:* `Mathlib.Analysis.InnerProductSpace.NormDet` (442 lines; 2 definitions/instances, 26 results; Weiyi Wang) · *cites* [lawrenceronald2025], [haruoyoshiohidetoki2006]

### 190.36 Standard subspaces of a Hilbert space

*Source:* `Mathlib.Analysis.InnerProductSpace.StandardSubspace` (226 lines; 7 definitions/instances, 19 results; Yoh Tanimoto)

- 190.36.1 Main definitions and results

### 190.37 Continuous linear maps on a Hilbert space are a `StarOrderedRing`

*Source:* `Mathlib.Analysis.InnerProductSpace.StarOrder` (86 lines; 2 definitions/instances, 2 results; Jireh Loreaux)

### 190.38 Absolute value

*Source:* `Mathlib.Analysis.InnerProductSpace.Abs` (177 lines; 1 definitions/instances, 30 results; Tjeerd Jan Heeringa)

# Part XXIV. Functional Spaces

## 191. Functional Spaces

### 191.1 Gagliardo-Nirenberg-Sobolev inequality

*Source:* `Mathlib.Analysis.FunctionalSpaces.SobolevInequality` (725 lines; 7 definitions/instances, 13 results; Floris van Doorn, Heather Macbeth)

- 191.1.1 The grid-lines lemma
- 191.1.2 The Gagliardo-Nirenberg-Sobolev inequality

### 191.2 Bessel potential spaces

*Source:* `Mathlib.Analysis.FunctionalSpaces.BesselPotentialSpace` (314 lines; 19 definitions/instances, 28 results; Moritz Doll)

# Part XXV. Distribution

## 192. Type classes for derivatives and the Laplacian

### 192.1 Type classes for derivatives and the Laplacian

*Source:* `Mathlib.Analysis.Distribution.DerivNotation` (362 lines; 12 definitions/instances, 22 results; Moritz Doll)

- 192.1.1 Line derivative
- 192.1.2 Laplacian
- 192.1.3 Laplacian of `LineDeriv`

## 193. Continuously differentiable functions supported in a given compact set

### 193.1 Continuously differentiable functions supported in a given compact set

*Source:* `Mathlib.Analysis.Distribution.ContDiffMapSupportedIn` (1108 lines; 48 definitions/instances, 82 results; Anatole Dedecker, Luigi Massacci)

## 194. Continuously differentiable functions with compact support

### 194.1 Continuously differentiable functions with compact support

*Source:* `Mathlib.Analysis.Distribution.TestFunction` (792 lines; 47 definitions/instances, 48 results; Luigi Massacci, Anatole Dedecker)

## 195. Functions and measures of temperate growth

### 195.1 Functions and measures of temperate growth

*Source:* `Mathlib.Analysis.Distribution.TemperateGrowth` (601 lines; 5 definitions/instances, 40 results; Moritz Doll, Anatole Dedecker, Sébastien Gouëzel)

## 196. Functions which vanish as distributions vanish as functions

### 196.1 Functions which vanish as distributions vanish as functions

*Source:* `Mathlib.Analysis.Distribution.AEEqOfIntegralContDiff` (218 lines; 1 definitions/instances, 7 results; Sébastien Gouëzel)

## 197. Distributions

### 197.1 Distributions

*Source:* `Mathlib.Analysis.Distribution.Distribution` (391 lines; 10 definitions/instances, 19 results; Anatole Dedecker, Luigi Massacci) · *cites* [schwartz1957], [schwartz1950], [hormander2003]

- 197.1.1 `abbrev` or `def`
- 197.1.2 Vector-valued distributions
- 197.1.3 Choice of scalar field
- 197.1.4 Order of distributions
- 197.1.5 Choice of topology

## 198. Schwartz Space

### 198.1 Schwartz space

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Basic` (1442 lines; 58 definitions/instances, 93 results; Moritz Doll)

- 198.1.1 Algebraic properties
- 198.1.2 Seminorms on Schwartz space
- 198.1.3 The topology on the Schwartz space
- 198.1.4 Construction of continuous linear maps between Schwartz spaces
- 198.1.5 Integration
- 198.1.6 Inclusion into the space of bounded continuous functions
- 198.1.7 Inclusion into L^p space

### 198.2 Compactly supported functions are dense in Schwartz space

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.CompactSupport` (120 lines; 0 definitions/instances, 3 results; Terence Tao)

### 198.3 Derivatives of Schwartz functions

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Deriv` (373 lines; 8 definitions/instances, 29 results; Moritz Doll)

- 198.3.1 Laplacian on `𝓢(E, F)`
- 198.3.2 Integration by parts

### 198.4 Fourier transform on Schwartz functions

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Fourier` (326 lines; 11 definitions/instances, 26 results; Sébastien Gouëzel, Moritz Doll)

## 199. TemperedDistribution

### 199.1 TemperedDistribution

*Source:* `Mathlib.Analysis.Distribution.TemperedDistribution` (611 lines; 28 definitions/instances, 38 results; Moritz Doll)

- 199.1.1 Embeddings into tempered distributions
- 199.1.2 Scalar multiplication with temperate growth functions
- 199.1.3 Derivatives
- 199.1.4 Laplacian
- 199.1.5 Fourier transform

## 200. Fourier multiplier on Schwartz functions and tempered distributions

### 200.1 Fourier multiplier on Schwartz functions and tempered distributions

*Source:* `Mathlib.Analysis.Distribution.FourierMultiplier` (229 lines; 2 definitions/instances, 19 results; Moritz Doll)

- 200.1.1 Schwartz functions
- 200.1.2 Tempered distributions

## 201. Sobolev tempered distributions

### 201.1 Sobolev tempered distributions

*Source:* `Mathlib.Analysis.Distribution.Sobolev` (366 lines; 2 definitions/instances, 22 results; Moritz Doll) · *cites* [mclean2000]

## 202. Support of distributions

### 202.1 Support of distributions

*Source:* `Mathlib.Analysis.Distribution.Support` (336 lines; 2 definitions/instances, 30 results; Moritz Doll, Anatole Dedecker)

- 202.1.1 Vanishing of distributions
- 202.1.2 Support
- 202.1.3 Tempered distributions
- 202.1.4 Classical distributions

# Part XXVI. Polynomial

## 203. Cauchy's bound on polynomial roots.

### 203.1 Cauchy's bound on polynomial roots.

*Source:* `Mathlib.Analysis.Polynomial.CauchyBound` (135 lines; 1 definitions/instances, 9 results; Daniel Weber)

## 204. The sign of a polynomial immediately to the right of a point

### 204.1 The sign of a polynomial immediately to the right of a point

*Source:* `Mathlib.Analysis.Polynomial.SignRight` (178 lines; 1 definitions/instances, 20 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira)

## 205. Sup Norm of Polynomials

### 205.1 Sup Norm of Polynomials

*Source:* `Mathlib.Analysis.Polynomial.Norm` (109 lines; 1 definitions/instances, 12 results; Kevin H. Wilson)

- 205.1.1 A Note on Naming

## 206. Asymptotics of polynomial and rational functions

### 206.1 Asymptotics of polynomial and rational functions

*Source:* `Mathlib.Analysis.Polynomial.Basic` (172 lines; 0 definitions/instances, 14 results; Anatole Dedecker, Devon Tuma)

## 207. Eventual sign of polynomials

### 207.1 Eventual sign of polynomials

*Source:* `Mathlib.Analysis.Polynomial.Order` (150 lines; 0 definitions/instances, 9 results; Yuval Filmus)

## 208. The Cauchy index of a rational function

### 208.1 The Cauchy index of a rational function

*Source:* `Mathlib.Analysis.Polynomial.CauchyIndex` (267 lines; 2 definitions/instances, 20 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira) · *cites* [li2014], [basu2006]

- 208.1.1 The jump of a rational function at a point
- 208.1.2 The Cauchy index

## 209. Factorization of monic polynomials of given degree

### 209.1 Factorization of monic polynomials of given degree

*Source:* `Mathlib.Analysis.Polynomial.Factorization` (77 lines; 0 definitions/instances, 3 results; Michael Stoll)

## 210. Fourier Coefficients of Polynomials

### 210.1 Fourier Coefficients of Polynomials

*Source:* `Mathlib.Analysis.Polynomial.Fourier` (119 lines; 1 definitions/instances, 9 results; Kevin H. Wilson)

## 211. Mahler measure of complex polynomials

### 211.1 Mahler measure of complex polynomials

*Source:* `Mathlib.Analysis.Polynomial.MahlerMeasure` (526 lines; 3 definitions/instances, 50 results; Fabrizio Barroero, Kevin H. Wilson)

- 211.1.1 Estimates for the Mahler measure
- 211.1.2 The Mignotte bound
- 211.1.3 Mahler Measure on Other Rings

# Part XXVII. Special Functions

## 212. The arithmetic-geometric mean, and 22 further short topics

### 212.1 The arithmetic-geometric mean

*Source:* `Mathlib.Analysis.SpecialFunctions.ArithmeticGeometricMean` (303 lines; 2 definitions/instances, 37 results; Jeremy Tan)

### 212.2 Binomial coefficients and factorial variants

*Source:* `Mathlib.Analysis.SpecialFunctions.Choose` (62 lines; 0 definitions/instances, 3 results; Mitchell Horner)

### 212.3 Complex and real exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Exp` (543 lines; 1 definitions/instances, 80 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 212.4 Limits of `P(x) / e ^ x` for a polynomial `P`

*Source:* `Mathlib.Analysis.SpecialFunctions.PolynomialExp` (40 lines; 0 definitions/instances, 1 results; Yury Kudryashov)

### 212.5 Ordinary hypergeometric function in a Banach algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.OrdinaryHypergeometric` (220 lines; 3 definitions/instances, 14 results; Edward Watine)

- 212.5.1 `[RCLike 𝕂]`

### 212.6 Growth estimates on `x ^ y` for complex `x`, `y`

*Source:* `Mathlib.Analysis.SpecialFunctions.CompareExp` (204 lines; 1 definitions/instances, 17 results; Yury Kudryashov)

- 212.6.1 Alternative constructors
- 212.6.2 Preliminary lemmas

### 212.7 Smoothness of `Real.sqrt`

*Source:* `Mathlib.Analysis.SpecialFunctions.Sqrt` (171 lines; 1 definitions/instances, 22 results; Yury Kudryashov)

### 212.8 Bernstein approximations and Weierstrass' theorem

*Source:* `Mathlib.Analysis.SpecialFunctions.Bernstein` (272 lines; 3 definitions/instances, 10 results; Kim Morrison) · *cites* [beals2004]

### 212.9 Pochhammer polynomials

*Source:* `Mathlib.Analysis.SpecialFunctions.Pochhammer` (123 lines; 0 definitions/instances, 9 results; Mitchell Horner)

### 212.10 Calculus results on exponential in a Banach algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.Exponential` (416 lines; 0 definitions/instances, 37 results; Anatole Dedecker, Eric Wieser)

- 212.10.1 General case
- 212.10.2 `𝕂 = ℝ` or `𝕂 = ℂ`
- 212.10.3 Compatibility with `Real.exp` and `Complex.exp`
- 212.10.4 Derivative of $\exp (ux)$ by $u$

### 212.11 Complex and real exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.ExpDeriv` (394 lines; 0 definitions/instances, 69 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

- 212.11.1 `Complex.exp`
- 212.11.2 `Real.exp`

### 212.12 Infinitely smooth transition function

*Source:* `Mathlib.Analysis.SpecialFunctions.SmoothTransition` (237 lines; 2 definitions/instances, 30 results; Sébastien Gouëzel, Yury Kudryashov)

- 212.12.1 Smoothness of `expNegInvGlue`

### 212.13 Stirling's formula

*Source:* `Mathlib.Analysis.SpecialFunctions.Stirling` (283 lines; 1 definitions/instances, 20 results; Moritz Firsching, Fabian Kruse, Nikolas Kuhn)

- 212.13.1 Proof outline
- 212.13.2 Part 1
- 212.13.3 Part 2
- 212.13.4 Global bounds

### 212.14 Weierstrass `℘` functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Elliptic.Weierstrass` (1083 lines; 22 definitions/instances, 101 results; Andrew Yang)

- 212.14.1 Main definitions and results

### 212.15 Inverse of the tanh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Artanh` (179 lines; 2 definitions/instances, 26 results; Yuval Filmus)

### 212.16 Definition of `mulExpNegMulSq` and properties

*Source:* `Mathlib.Analysis.SpecialFunctions.MulExpNegMulSq` (168 lines; 1 definitions/instances, 20 results; Jakob Stiefel)

- 212.16.1 Main Properties
- 212.16.2 Definition and properties of `fun x => x * Real.exp (- (ε * x * x))`

### 212.17 Inverse of the cosh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Arcosh` (209 lines; 3 definitions/instances, 30 results; Yuval Filmus)

### 212.18 Inverse of the sinh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Arsinh` (297 lines; 4 definitions/instances, 49 results; James Arthur, Chris Hughes, Shing Tak Lam)

### 212.19 Properties of Shannon q-ary entropy and binary entropy functions

*Source:* `Mathlib.Analysis.SpecialFunctions.BinaryEntropy` (453 lines; 2 definitions/instances, 45 results; Adomas Baliuka)

- 212.19.1 Binary entropy
- 212.19.2 `q`-ary entropy
- 212.19.3 Strict monotonicity of entropy
- 212.19.4 Strict concavity of entropy

### 212.20 Sigmoid function

*Source:* `Mathlib.Analysis.SpecialFunctions.Sigmoid` (299 lines; 3 definitions/instances, 56 results; Gaëtan Serré, Rémy Degenne)

- 212.20.1 Main definitions and results
- 212.20.2 Sigmoid as a function from `ℝ` to `ℝ`
- 212.20.3 Sigmoid as a function from `ℝ` to `I`
- 212.20.4 Sigmoid as an `OrderEmbedding` from `ℝ` to `I`

### 212.21 Non-integrable functions

*Source:* `Mathlib.Analysis.SpecialFunctions.NonIntegrable` (222 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 212.22 Polar coordinates

*Source:* `Mathlib.Analysis.SpecialFunctions.PolarCoord` (311 lines; 5 definitions/instances, 24 results; Sébastien Gouëzel)

### 212.23 Japanese Bracket

*Source:* `Mathlib.Analysis.SpecialFunctions.JapaneseBracket` (152 lines; 0 definitions/instances, 9 results; Moritz Doll)

## 213. Pow

### 213.1 Lemmas about `Nat.nthRoot`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.NthRootLemmas` (177 lines; 1 definitions/instances, 17 results; Yury Kudryashov)

### 213.2 Power function on `ℂ`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Complex` (346 lines; 2 definitions/instances, 57 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

### 213.3 Power function on `ℝ`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Real` (1156 lines; 2 definitions/instances, 211 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 213.3.1 Comparing real and complex powers
- 213.3.2 Positivity extension
- 213.3.3 Further algebraic properties of `rpow`
- 213.3.4 Order and monotonicity
- 213.3.5 Square roots of reals
- 213.3.6 Tactic extensions for real powers

### 213.4 Power function on `ℝ≥0` and `ℝ≥0∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.NNReal` (1327 lines; 7 definitions/instances, 212 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 213.4.1 Positivity extension
- 213.4.2 NormNum extension for NNReal powers

### 213.5 Limits and asymptotics of power functions at `+∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics` (416 lines; 0 definitions/instances, 45 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 213.5.1 Limits at `+∞`
- 213.5.2 Asymptotic results: `IsBigO`, `IsLittleO` and `IsTheta`

### 213.6 Continuity of power functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Continuity` (490 lines; 0 definitions/instances, 59 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 213.6.1 Continuity for complex powers
- 213.6.2 Continuity for real powers
- 213.6.3 Continuity results for `cpow`, part II
- 213.6.4 Limits and continuity for `ℝ≥0` powers
- 213.6.5 Continuity for `ℝ≥0∞` powers

### 213.7 Derivatives of power function on `ℂ`, `ℝ`, `ℝ≥0`, and `ℝ≥0∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Deriv` (783 lines; 0 definitions/instances, 112 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

### 213.8 The integral of the real power of a nonnegative function

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Integral` (146 lines; 0 definitions/instances, 4 results; Kalle Kytölä)

## 214. Integrability; Frullani's integral; Evaluation of specific improper integrals

### 214.1 Integrability of Special Functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.Basic` (269 lines; 0 definitions/instances, 19 results; Benjamin Davidson)

### 214.2 Integrability of Functions Prominently Involving the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.Log` (194 lines; 0 definitions/instances, 9 results; Stefan Kebekus)

- 214.2.1 Integrability for Logarithms of Meromorphic Functions
- 214.2.2 Interval Integrability for Logarithms of Real Meromorphic Functions
- 214.2.3 Circle Integrability for Logarithms of Complex Meromorphic Functions

### 214.3 Integrability of Functions Prominently Involving `log⁺`

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.PosLog` (80 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

- 214.3.1 Integrability for `log⁺` of Meromorphic Functions
- 214.3.2 Interval Integrability for `log⁺` of Real Meromorphic Functions
- 214.3.3 Circle Integrability for `log⁺` of Complex Meromorphic Functions

### 214.4 Frullani's integral

*Source:* `Mathlib.Analysis.SpecialFunctions.FrullaniIntegral` (240 lines; 0 definitions/instances, 9 results; Louis (Yiyang) Liu)

### 214.5 Evaluation of specific improper integrals

*Source:* `Mathlib.Analysis.SpecialFunctions.ImproperIntegrals` (352 lines; 0 definitions/instances, 42 results; David Loeffler)

- 214.5.1 See also

## 215. Log

### 215.1 Extended Nonnegative Real Exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ERealExp` (125 lines; 1 definitions/instances, 18 results; Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

- 215.1.1 Definition
- 215.1.2 Monotonicity
- 215.1.3 Algebraic properties

### 215.2 Real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Basic` (721 lines; 2 definitions/instances, 110 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 215.3 The Positive Part of the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.PosLog` (283 lines; 1 definitions/instances, 31 results; Stefan Kebekus)

- 215.3.1 Definition, Notation and Reformulations
- 215.3.2 Elementary Properties
- 215.3.3 Trivial Estimates
- 215.3.4 Estimates for Products
- 215.3.5 Estimates for Sums

### 215.4 The logarithm as a limit of powers

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.RpowTendsto` (96 lines; 0 definitions/instances, 3 results; Frédéric Dupuis)

### 215.5 Real logarithm base `b`

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Base` (636 lines; 1 definitions/instances, 118 results; Bolton Bailey, Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 215.6 Extended Nonnegative Real Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ENNRealLog` (187 lines; 1 definitions/instances, 31 results; Damien Thomine, Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

- 215.6.1 Definition
- 215.6.2 Monotonicity
- 215.6.3 Algebraic properties

### 215.7 Properties of the extended logarithm and exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ENNRealLogExp` (195 lines; 5 definitions/instances, 26 results; Damien Thomine, Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

### 215.8 Derivative and series expansion of real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Deriv` (438 lines; 0 definitions/instances, 40 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 215.9 Multiplicative inverse and iteration of real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.InvLog` (136 lines; 0 definitions/instances, 20 results; Alastair Irving, Michael Stoll, Terence Tao)

### 215.10 The functions `x ↦ x * log x` and `x ↦ - x * log x`

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.NegMulLog` (241 lines; 1 definitions/instances, 38 results; Rémy Degenne)

### 215.11 Logarithm Tonality

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Monotone` (83 lines; 0 definitions/instances, 5 results; Bolton Bailey)

### 215.12 Summability of logarithms

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Summable` (225 lines; 0 definitions/instances, 21 results; Chris Birkbeck)

### 215.13 Bounds on the partial sums of the logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Sum` (105 lines; 0 definitions/instances, 7 results; Terence Tao)

## 216. Continuous Functional Calculus

### 216.1 The positive (and negative) parts of a selfadjoint element in a C⋆-algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.PosPart.Basic` (393 lines; 4 definitions/instances, 36 results; Jireh Loreaux)

### 216.2 Facts about `CFC.posPart` and `CFC.negPart` involving norms

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.PosPart.Isometric` (57 lines; 0 definitions/instances, 3 results; Jireh Loreaux)

### 216.3 Real powers defined via the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Basic` (857 lines; 9 definitions/instances, 113 results; Frédéric Dupuis)

### 216.4 Conjugating by the square root of a positive element in a C⋆-algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.ConjSqrt` (101 lines; 1 definitions/instances, 11 results; Frédéric Dupuis)

### 216.5 Properties of `rpow` and `sqrt` over an algebra with an isometric CFC

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Isometric` (125 lines; 0 definitions/instances, 13 results; Frédéric Dupuis)

### 216.6 Absolute value defined via the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Abs` (321 lines; 1 definitions/instances, 43 results; Jon Bannon, Jireh Loreaux)

### 216.7 The exponential and logarithm based on the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.ExpLog.Basic` (186 lines; 1 definitions/instances, 16 results; Frédéric Dupuis)

### 216.8 Measurability of `sqrt` over an algebra with an isometric CFC

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Measurable` (42 lines; 0 definitions/instances, 1 results; Gaëtan Serré)

### 216.9 Order properties of `Ring.inverse` in C⋆-algebras

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.RingInverseOrder` (113 lines; 0 definitions/instances, 2 results; Frédéric Dupuis)

### 216.10 Integral representations of `rpow`

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.IntegralRepresentation` (727 lines; 3 definitions/instances, 49 results; Frédéric Dupuis) · *cites* [carlen2010]

### 216.11 Order properties of `CFC.rpow`

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Order` (164 lines; 0 definitions/instances, 11 results; Frédéric Dupuis) · *cites* [carlen2010]

### 216.12 Order properties of the operator logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.ExpLog.Order` (127 lines; 0 definitions/instances, 6 results; Frédéric Dupuis)

## 217. Properties of the integral of `mulExpNegMulSq`; Generalized hypergeometric function; Bessel function

### 217.1 Properties of the integral of `mulExpNegMulSq`

*Source:* `Mathlib.Analysis.SpecialFunctions.MulExpNegMulSqIntegral` (251 lines; 0 definitions/instances, 8 results; Jakob Stiefel)

- 217.1.1 Lemmas

### 217.2 Generalized hypergeometric function

*Source:* `Mathlib.Analysis.SpecialFunctions.RegularizedHypergeometric` (526 lines; 5 definitions/instances, 44 results; Moritz Doll)

### 217.3 Bessel function

*Source:* `Mathlib.Analysis.SpecialFunctions.Bessel` (191 lines; 1 definitions/instances, 18 results; Weiyi Wang)

- 217.3.1 `Complex.besselJ a x`: Bessel function of the first kind $J_a(x)$

## 218. Gamma

### 218.1 The Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Basic` (526 lines; 5 definitions/instances, 37 results; David Loeffler)

- 218.1.1 Gamma function: main statements (complex case)
- 218.1.2 Gamma function: main statements (real case)

### 218.2 Derivative of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Deriv` (229 lines; 0 definitions/instances, 20 results; David Loeffler)

### 218.3 Convexity properties of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.BohrMollerup` (457 lines; 2 definitions/instances, 25 results; David Loeffler)

- 218.3.1 The Gamma doubling formula

### 218.4 The Beta function, and further properties of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Beta` (624 lines; 3 definitions/instances, 29 results; David Loeffler)

- 218.4.1 Results on the Beta function
- 218.4.2 Results on the Gamma function
- 218.4.3 The Beta function
- 218.4.4 The Euler limit formula
- 218.4.5 The reflection formula
- 218.4.6 The reciprocal Gamma function
- 218.4.7 The doubling formula for Gamma

### 218.5 Deligne's archimedean Gamma-factors

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Deligne` (242 lines; 2 definitions/instances, 19 results; David Loeffler)

### 218.6 The digamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Digamma` (157 lines; 1 definitions/instances, 11 results; Thomas Browning)

## 219. Gaussian; Integrals

### 219.1 Gaussian integral

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.GaussianIntegral` (346 lines; 0 definitions/instances, 26 results; Sébastien Gouëzel)

### 219.2 Fourier transform of the Gaussian

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.FourierTransform` (360 lines; 1 definitions/instances, 24 results; Sébastien Gouëzel)

- 219.2.1 Fourier integral of Gaussian functions

### 219.3 Poisson summation applied to the Gaussian

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.PoissonSummation` (131 lines; 0 definitions/instances, 8 results; David Loeffler)

### 219.4 Integration of specific interval integrals

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.Basic` (673 lines; 0 definitions/instances, 68 results; Benjamin Davidson)

- 219.4.1 Integrals of the form `c * ∫ x in a..b, f (c * x + d)`
- 219.4.2 Integrals of simple functions
- 219.4.3 Integral of `sin x ^ n`
- 219.4.4 Integral of `cos x ^ n`
- 219.4.5 Integral of `sin x ^ m * cos x ^ n`
- 219.4.6 Integral of miscellaneous functions

### 219.5 Integrals of Functions Prominently Involving the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.Log` (92 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

- 219.5.1 Integral of `log ∘ sin`

### 219.6 Representation of `log⁺` as a Circle Average

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.PosLog` (214 lines; 0 definitions/instances, 8 results; Stefan Kebekus)

- 219.6.1 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `‖a‖ < 1`.
- 219.6.2 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `‖a‖ = 1`.
- 219.6.3 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `1 < ‖a‖`.
- 219.6.4 Presentation of `log⁺` in Terms of Circle Averages

## 220. Trigonometric

### 220.1 Multiple angle formulas in terms of Chebyshev polynomials

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Basic` (195 lines; 0 definitions/instances, 20 results; Johan Commelin)

- 220.1.1 Complex versions
- 220.1.2 Real versions

### 220.2 Trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic` (1327 lines; 4 definitions/instances, 292 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 220.3 Inverse trigonometric functions.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse` (543 lines; 6 definitions/instances, 103 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 220.3.1 Convenience dot notation lemmas

### 220.4 The type of angles

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Angle` (969 lines; 10 definitions/instances, 176 results; Calle Sönne)

### 220.5 Complex trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Complex` (396 lines; 0 definitions/instances, 56 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 220.6 The `arctan` function.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Arctan` (454 lines; 3 definitions/instances, 72 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 220.7 Trigonometric functions as sums of infinite series

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Series` (164 lines; 0 definitions/instances, 21 results; Eric Wieser, Yaël Dillies)

- 220.7.1 `cos` and `sin` for `ℝ` and `ℂ`
- 220.7.2 `cosh` and `sinh` for `ℝ` and `ℂ`

### 220.8 Differentiability of trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv` (782 lines; 0 definitions/instances, 148 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 220.8.1 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : ℂ → ℂ`
- 220.8.2 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : E → ℂ`
- 220.8.3 Simp lemmas for iterated derivatives of `sin` and `cos`.
- 220.8.4 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : ℝ → ℝ`
- 220.8.5 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : E → ℝ`

### 220.9 derivatives of the inverse trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.InverseDeriv` (172 lines; 0 definitions/instances, 25 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 220.10 Differentiability of hyperbolic trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp` (825 lines; 0 definitions/instances, 158 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 220.10.1 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : ℂ → ℂ`
- 220.10.2 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : E → ℂ`
- 220.10.3 Simp lemmas for iterated derivatives of `sinh` and `cosh`.
- 220.10.4 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : ℝ → ℝ`
- 220.10.5 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : E → ℝ`

### 220.11 Chebyshev polynomials over the reals: some extremal properties

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Extremal` (306 lines; 4 definitions/instances, 23 results; Yuval Filmus)

- 220.11.1 Implementation

### 220.12 Complex trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.ComplexDeriv` (79 lines; 0 definitions/instances, 9 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 220.13 Derivatives of the `tan` and `arctan` functions.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.ArctanDeriv` (202 lines; 0 definitions/instances, 36 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 220.13.1 Lemmas for derivatives of the composition of `Real.arctan` with a differentiable function

### 220.14 Meromorphicity of `Complex.tan` and `Complex.tanh`

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Meromorphic` (55 lines; 0 definitions/instances, 6 results; Xuanji Li)

### 220.15 Polynomial bounds for trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Bounds` (307 lines; 0 definitions/instances, 40 results; David Loeffler, Yaël Dillies, Bhavik Mehta)

### 220.16 Sinc function

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Sinc` (121 lines; 1 definitions/instances, 13 results; Rémy Degenne)

### 220.17 Chebyshev polynomials over the reals: roots and extrema

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.RootsExtrema` (360 lines; 0 definitions/instances, 29 results; Yuval Filmus)

### 220.18 Chebyshev polynomials over the reals: orthogonality

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Orthogonality` (150 lines; 1 definitions/instances, 10 results; Yuval Filmus)

### 220.19 Chebyshev polynomials over the reals: Chebyshev–Gauss

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.ChebyshevGauss` (133 lines; 1 definitions/instances, 7 results; Yuval Filmus)

- 220.19.1 Implementation

### 220.20 Euler's infinite product for the sine function

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.EulerSineProd` (313 lines; 0 definitions/instances, 12 results; David Loeffler) · *cites* [salwinski2018]

- 220.20.1 Recursion formula for the integral of `cos (2 * z * x) * cos x ^ n`
- 220.20.2 Conclusion of the proof

### 220.21 Cotangent

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Cotangent` (414 lines; 3 definitions/instances, 37 results; Chris Birkbeck)

## 221. Complex

### 221.1 The argument of a complex number.

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Arg` (734 lines; 1 definitions/instances, 110 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 221.2 The complex `log` function

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Log` (340 lines; 2 definitions/instances, 49 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 221.3 circleMap

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.CircleMap` (216 lines; 1 definitions/instances, 34 results; Yury Kudryashov, Fabrizio Barroero, Christopher Hoskin)

### 221.4 Maps on the unit circle

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Circle` (516 lines; 10 definitions/instances, 77 results; Yury Kudryashov)

- 221.4.1 Map from `AddCircle` to `Circle`

### 221.5 Differentiability of the complex `log` function

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.LogDeriv` (136 lines; 0 definitions/instances, 21 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 221.6 Estimates for the complex logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.LogBounds` (451 lines; 1 definitions/instances, 35 results; Michael Stoll)

- 221.6.1 Integral representation of the complex log
- 221.6.2 The Taylor polynomials of the logarithm
- 221.6.3 Bounds for the difference between log and its Taylor polynomials

### 221.7 Complex arctangent

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Arctan` (147 lines; 1 definitions/instances, 8 results; Jeremy Tan)

### 221.8 Various complex special functions are analytic

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Analytic` (208 lines; 0 definitions/instances, 29 results; Geoffrey Irving)

### 221.9 Additive characters valued in the unit circle

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.CircleAddChar` (155 lines; 7 definitions/instances, 14 results; David Loeffler)

- 221.9.1 Additive characters valued in the complex circle

# Part XXVIII. Fourier

## 222. Type classes for the Fourier transform

### 222.1 Type classes for the Fourier transform

*Source:* `Mathlib.Analysis.Fourier.Notation` (269 lines; 16 definitions/instances, 17 results; Moritz Doll)

## 223. Definition of BoundedContinuousFunction.char

### 223.1 Definition of BoundedContinuousFunction.char

*Source:* `Mathlib.Analysis.Fourier.BoundedContinuousFunctionChar` (167 lines; 4 definitions/instances, 11 results; Jakob Stiefel)

## 224. The Fourier transform

### 224.1 The Fourier transform

*Source:* `Mathlib.Analysis.Fourier.FourierTransform` (611 lines; 8 definitions/instances, 47 results; David Loeffler)

- 224.1.1 Design choices
- 224.1.2 Fourier theory for functions on general vector spaces
- 224.1.3 Fourier theory for functions on `𝕜`

## 225. The Riemann-Lebesgue Lemma

### 225.1 The Riemann-Lebesgue Lemma

*Source:* `Mathlib.Analysis.Fourier.RiemannLebesgueLemma` (299 lines; 0 definitions/instances, 11 results; David Loeffler)

## 226. Finite Abelian

### 226.1 Orthogonality of characters of a finite abelian group

*Source:* `Mathlib.Analysis.Fourier.FiniteAbelian.Orthogonality` (92 lines; 1 definitions/instances, 9 results; Yaël Dillies, Bhavik Mehta)

### 226.2 Pontryagin duality for finite abelian groups

*Source:* `Mathlib.Analysis.Fourier.FiniteAbelian.PontryaginDuality` (218 lines; 7 definitions/instances, 26 results; Yaël Dillies, Bhavik Mehta)

## 227. Fourier inversion formula

### 227.1 Fourier inversion formula

*Source:* `Mathlib.Analysis.Fourier.Inversion` (198 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

## 228. Fourier analysis on the additive circle

### 228.1 Fourier analysis on the additive circle

*Source:* `Mathlib.Analysis.Fourier.AddCircle` (760 lines; 8 definitions/instances, 60 results; Heather Macbeth, David Loeffler)

- 228.1.1 Measure on `AddCircle T`

## 229. Multivariate Fourier series

### 229.1 Multivariate Fourier series

*Source:* `Mathlib.Analysis.Fourier.AddCircleMulti` (345 lines; 6 definitions/instances, 28 results; David Loeffler)

## 230. Derivatives of the Fourier transform

### 230.1 Derivatives of the Fourier transform

*Source:* `Mathlib.Analysis.Fourier.FourierTransformDeriv` (866 lines; 2 definitions/instances, 49 results; Alex Kontorovich, David Loeffler, Heather Macbeth, Sébastien Gouëzel)

- 230.1.1 Main definitions and results

## 231. The Fourier transform of the convolution

### 231.1 The Fourier transform of the convolution

*Source:* `Mathlib.Analysis.Fourier.Convolution` (197 lines; 1 definitions/instances, 10 results; Moritz Doll)

## 232. Poisson's summation formula

### 232.1 Poisson's summation formula

*Source:* `Mathlib.Analysis.Fourier.PoissonSummation` (226 lines; 0 definitions/instances, 8 results; David Loeffler)

## 233. The Fourier transform on $L^p$

### 233.1 The Fourier transform on $L^p$

*Source:* `Mathlib.Analysis.Fourier.LpSpace` (142 lines; 11 definitions/instances, 6 results; Moritz Doll)

## 234. Fourier theory on `ZMod N`

### 234.1 Fourier theory on `ZMod N`

*Source:* `Mathlib.Analysis.Fourier.ZMod` (225 lines; 2 definitions/instances, 22 results; David Loeffler)

- 234.1.1 Main definitions and results
- 234.1.2 Compatibility with scalar multiplication

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.Analysis.Seminorm`.

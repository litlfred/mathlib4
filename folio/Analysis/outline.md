# Analysis — narrative outline

> Linearised from the import graph of `Mathlib/Analysis` at revision `c3e54ab` by `lean-library-ingest`. 820 modules, 27656 declarations (7535 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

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

## 10. Seminorm

### 10.1 Seminorm

*Source:* `Mathlib.Analysis.Seminorm` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

## 11. Specific Limits

### 11.1 A collection of specific limit computations

*Source:* `Mathlib.Analysis.SpecificLimits.Basic` (761 lines; 1 definitions/instances, 87 results; Sébastien Gouëzel, Johannes Hölzl, Yury Kudryashov, Patrick Massot)

- 11.1.1 Powers
- 11.1.2 Geometric series
- 11.1.3 Sequences with geometrically decaying distance in metric spaces
- 11.1.4 Summability tests based on comparison with geometric series
- 11.1.5 Positive sequences with small sums on countable types
- 11.1.6 Factorial
- 11.1.7 Ceil and floor

### 11.2 Arithmetic-geometric sequences

*Source:* `Mathlib.Analysis.SpecificLimits.ArithmeticGeometric` (141 lines; 1 definitions/instances, 15 results; Rémy Degenne)

### 11.3 A collection of specific limit computations

*Source:* `Mathlib.Analysis.SpecificLimits.Normed` (1188 lines; 5 definitions/instances, 112 results; Anatole Dedecker, Sébastien Gouëzel, Yury Kudryashov, Dylan MacKenzie, Patrick Massot)

- 11.3.1 Powers
- 11.3.2 Geometric series
- 11.3.3 Summability tests based on comparison with geometric series
- 11.3.4 Dirichlet and alternating series tests
- 11.3.5 Partial sum bounds on alternating convergent series
- 11.3.6 Factorial

### 11.4 A collection of specific limit computations for `RCLike`

*Source:* `Mathlib.Analysis.SpecificLimits.RCLike` (41 lines; 0 definitions/instances, 3 results; Xavier Généreux, Patrick Massot)

### 11.5 Results on discretized exponentials

*Source:* `Mathlib.Analysis.SpecificLimits.FloorPow` (187 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 11.6 The ratio of consecutive Fibonacci numbers

*Source:* `Mathlib.Analysis.SpecificLimits.Fibonacci` (45 lines; 0 definitions/instances, 2 results; Snir Broshi)

## 12. Convergence of subadditive sequences

### 12.1 Convergence of subadditive sequences

*Source:* `Mathlib.Analysis.Subadditive` (171 lines; 3 definitions/instances, 9 results; Sébastien Gouëzel)

## 13. Mean value inequalities

### 13.1 Mean value inequalities

*Source:* `Mathlib.Analysis.MeanInequalities` (1272 lines; 0 definitions/instances, 88 results; Yury Kudryashov, Sébastien Gouëzel, Rémy Degenne, Jireh Loreaux)

- 13.1.1 AM-GM inequality:
- 13.1.2 HM-GM inequality:
- 13.1.3 Young's inequality
- 13.1.4 Hölder's inequality
- 13.1.5 Minkowski's inequality
- 13.1.6 AM-GM inequality
- 13.1.7 HM-GM inequality
- 13.1.8 Young's inequality
- 13.1.9 Hölder's and Minkowski's inequalities

## 14. Mean value inequalities

### 14.1 Mean value inequalities

*Source:* `Mathlib.Analysis.MeanInequalitiesPow` (458 lines; 1 definitions/instances, 41 results; Yury Kudryashov, Sébastien Gouëzel, Rémy Degenne)

- 14.1.1 Main theorems: generalized mean inequality

## 15. Asymptotics

### 15.1 Asymptotics

*Source:* `Mathlib.Analysis.Asymptotics.Defs` (213 lines; 4 definitions/instances, 19 results; Jeremy Avigad, Yury Kudryashov)

### 15.2 Basic properties of asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Basic` (564 lines; 8 definitions/instances, 97 results; Jeremy Avigad, Yury Kudryashov)

- 15.2.1 NNNorm
- 15.2.2 Conversions
- 15.2.3 Subsingleton
- 15.2.4 Congruence
- 15.2.5 Filter operations and transitivity
- 15.2.6 Simplification: norm

### 15.3 Asymptotic relations and product types

*Source:* `Mathlib.Analysis.Asymptotics.Prod` (172 lines; 0 definitions/instances, 31 results; Jeremy Avigad, Yury Kudryashov)

- 15.3.1 Product of functions (right)

### 15.4 Arithmetic operations on asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Arith` (467 lines; 0 definitions/instances, 72 results; Jeremy Avigad, Yury Kudryashov)

- 15.4.1 Simplification: absolute value
- 15.4.2 Simplification: negate
- 15.4.3 Addition and subtraction
- 15.4.4 Lemmas about `IsBigO (f₁ - f₂) g l` / `IsLittleO (f₁ - f₂) g l` treated as a binary relation
- 15.4.5 Zero and other constants
- 15.4.6 Sum

### 15.5 Ring and field operations on asymptotic relations

*Source:* `Mathlib.Analysis.Asymptotics.Ring` (263 lines; 0 definitions/instances, 43 results; Jeremy Avigad, Yury Kudryashov)

- 15.5.1 Multiplication by a constant
- 15.5.2 Multiplication
- 15.5.3 Inverse
- 15.5.4 Eventually (u / v) * v = u

### 15.6 Asymptotics in the completion of a normed space

*Source:* `Mathlib.Analysis.Asymptotics.Completion` (57 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 15.7 Linear growth

*Source:* `Mathlib.Analysis.Asymptotics.LinearGrowth` (606 lines; 4 definitions/instances, 64 results; Damien Thomine)

- 15.7.1 Definition
- 15.7.2 Basic properties
- 15.7.3 Special cases
- 15.7.4 Addition and negation
- 15.7.5 Affine bounds
- 15.7.6 Infimum and supremum
- 15.7.7 Composition
- 15.7.8 Monotone sequences

### 15.8 Further basic lemmas about asymptotics

*Source:* `Mathlib.Analysis.Asymptotics.Lemmas` (929 lines; 0 definitions/instances, 124 results; Jeremy Avigad, Yury Kudryashov)

- 15.8.1 Multiplication
- 15.8.2 Scalar multiplication
- 15.8.3 Relation between `f = o(g)` and `f / g → 0`
- 15.8.4 Relation between `f = o(g)` and `g / f → ∞`
- 15.8.5 Equivalent definitions of the form `∃ φ, u =ᶠ[l] φ * v` in a `NormedField`.
- 15.8.6 Miscellaneous lemmas

### 15.9 Super-Polynomial Function Decay

*Source:* `Mathlib.Analysis.Asymptotics.SuperpolynomialDecay` (324 lines; 1 definitions/instances, 34 results; Devon Tuma)

### 15.10 Asymptotic equivalence up to a constant

*Source:* `Mathlib.Analysis.Asymptotics.Theta` (338 lines; 7 definitions/instances, 58 results; Yury Kudryashov)

### 15.11 Asymptotic equivalence

*Source:* `Mathlib.Analysis.Asymptotics.AsymptoticEquivalent` (487 lines; 10 definitions/instances, 58 results; Anatole Dedecker)

### 15.12 Asymptotics in a Topological Vector Space

*Source:* `Mathlib.Analysis.Asymptotics.TVS` (875 lines; 12 definitions/instances, 101 results; Yury Kudryashov, Eric Wieser)

- 15.12.1 Transitivity lemmas

### 15.13 A collection of specific asymptotic results

*Source:* `Mathlib.Analysis.Asymptotics.SpecificAsymptotics` (273 lines; 0 definitions/instances, 20 results; Anatole Dedecker)

- 15.13.1 Bounded Range versus `IsBigO` Asymptotics

### 15.14 Exponential growth

*Source:* `Mathlib.Analysis.Asymptotics.ExpGrowth` (435 lines; 4 definitions/instances, 65 results; Damien Thomine)

- 15.14.1 Definition
- 15.14.2 Basic properties
- 15.14.3 Special cases
- 15.14.4 Multiplication and inversion
- 15.14.5 Comparison
- 15.14.6 Infimum and supremum
- 15.14.7 Addition
- 15.14.8 Composition
- 15.14.9 Monotone sequences

## 16. Locally Convex

### 16.1 Polar set

*Source:* `Mathlib.Analysis.LocallyConvex.Polar` (265 lines; 4 definitions/instances, 32 results; Moritz Doll, Kalle Kytölä) · *cites* [schaefer1966]

### 16.2 Local convexity

*Source:* `Mathlib.Analysis.LocallyConvex.Basic` (331 lines; 1 definitions/instances, 45 results; Jean Lo, Bhavik Mehta, Yaël Dillies) · *cites* [schaefer1966]

### 16.3 Balanced Core and Balanced Hull

*Source:* `Mathlib.Analysis.LocallyConvex.BalancedCoreHull` (362 lines; 3 definitions/instances, 36 results; Moritz Doll) · *cites* [bourbaki1987]

- 16.3.1 Topological properties

### 16.4 Von Neumann Boundedness

*Source:* `Mathlib.Analysis.LocallyConvex.Bounded` (590 lines; 4 definitions/instances, 58 results; Moritz Doll) · *cites* [bourbaki1987]

### 16.5 Absolutely convex sets

*Source:* `Mathlib.Analysis.LocallyConvex.AbsConvex` (355 lines; 3 definitions/instances, 43 results; Moritz Doll) · *cites* [bourbaki1987]

### 16.6 Topology induced by a family of seminorms

*Source:* `Mathlib.Analysis.LocallyConvex.WithSeminorms` (1319 lines; 24 definitions/instances, 96 results; Moritz Doll, Anatole Dedecker)

- 16.6.1 Continuity of semilinear maps

### 16.7 Asymptotics for locally convex topological vector spaces

*Source:* `Mathlib.Analysis.LocallyConvex.Asymptotics` (179 lines; 0 definitions/instances, 12 results; Anatole Dedecker, Moritz Doll)

### 16.8 Barrelled spaces and the Banach-Steinhaus theorem / Uniform Boundedness Principle

*Source:* `Mathlib.Analysis.LocallyConvex.Barrelled` (231 lines; 3 definitions/instances, 4 results; Anatole Dedecker) · *cites* [bourbaki1987]

### 16.9 Continuity and Von Neumann boundedness

*Source:* `Mathlib.Analysis.LocallyConvex.ContinuousOfBounded` (130 lines; 1 definitions/instances, 4 results; Moritz Doll) · *cites* [bourbaki1987]

### 16.10 Local convexity of the strong topology

*Source:* `Mathlib.Analysis.LocallyConvex.StrongTopology` (74 lines; 1 definitions/instances, 1 results; Anatole Dedecker) · *cites* [bourbaki1987]

### 16.11 The topology of pointwise convergence is locally convex

*Source:* `Mathlib.Analysis.LocallyConvex.PointwiseConvergence` (132 lines; 5 definitions/instances, 4 results; Moritz Doll)

### 16.12 Absolutely convex open sets

*Source:* `Mathlib.Analysis.LocallyConvex.AbsConvexOpen` (138 lines; 5 definitions/instances, 7 results; Moritz Doll)

### 16.13 Weak Dual in Topological Vector Spaces

*Source:* `Mathlib.Analysis.LocallyConvex.WeakDual` (237 lines; 5 definitions/instances, 12 results; Moritz Doll) · *cites* [bourbaki1987], [rudin1991]

### 16.14 Separation Hahn-Banach theorem

*Source:* `Mathlib.Analysis.LocallyConvex.Separation` (406 lines; 0 definitions/instances, 30 results; Bhavik Mehta, Yaël Dillies)

### 16.15 Spaces with separating dual

*Source:* `Mathlib.Analysis.LocallyConvex.SeparatingDual` (235 lines; 6 definitions/instances, 13 results; Sébastien Gouëzel, Filippo A. E. Nuccio)

### 16.16 The weak operator topology

*Source:* `Mathlib.Analysis.LocallyConvex.WeakOperatorTopology` (538 lines; 33 definitions/instances, 66 results; Frédéric Dupuis)

- 16.16.1 Basic properties common with `E →L[𝕜] F`
- 16.16.2 The topology of `E →WOT[𝕜] F`
- 16.16.3 The WOT is induced by a family of seminorms

### 16.17 Closures of convex sets in locally convex spaces

*Source:* `Mathlib.Analysis.LocallyConvex.WeakSpace` (137 lines; 2 definitions/instances, 5 results; Jireh Loreaux)

### 16.18 Hahn-Banach theorem for polynormable spaces

*Source:* `Mathlib.Analysis.LocallyConvex.HahnBanach` (125 lines; 0 definitions/instances, 7 results; Yongxi Lin)

### 16.19 Montel spaces

*Source:* `Mathlib.Analysis.LocallyConvex.Montel` (132 lines; 3 definitions/instances, 4 results; Moritz Doll) · *cites* [treves1967]

## 17. Equivalence of real-valued absolute values

### 17.1 Equivalence of real-valued absolute values

*Source:* `Mathlib.Analysis.AbsoluteValue.Equivalence` (446 lines; 2 definitions/instances, 28 results; Michael Stoll)

## 18. Convergence of `p`-series

### 18.1 Convergence of `p`-series

*Source:* `Mathlib.Analysis.PSeries` (477 lines; 1 definitions/instances, 36 results; Yury Kudryashov)

- 18.1.1 Schlömilch's generalization of the Cauchy condensation test
- 18.1.2 Convergence of the `p`-series
- 18.1.3 Translating the `p`-series by a real number

## 19. Convergence of `p`-series (complex case)

### 19.1 Convergence of `p`-series (complex case)

*Source:* `Mathlib.Analysis.PSeriesComplex` (35 lines; 0 definitions/instances, 1 results; David Loeffler)

## 20. RCLike

### 20.1 `RCLike`: a typeclass for ℝ or ℂ

*Source:* `Mathlib.Analysis.RCLike.Basic` (1575 lines; 32 definitions/instances, 280 results; Frédéric Dupuis)

- 20.1.1 Characteristic zero
- 20.1.2 The imaginary unit, `I`
- 20.1.3 Inversion
- 20.1.4 Cast lemmas
- 20.1.5 Norm
- 20.1.6 Cauchy sequences
- 20.1.7 ℝ-dependent results

### 20.2 Extending an `ℝ`-linear functional to a `𝕜`-linear functional

*Source:* `Mathlib.Analysis.RCLike.Extend` (137 lines; 4 definitions/instances, 7 results; Ruben Van de Velde)

### 20.3 Relationships between unique differentiability over `ℝ` and `ℂ`

*Source:* `Mathlib.Analysis.RCLike.TangentCone` (50 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 20.4 Results on bounded continuous functions with `RCLike` values

*Source:* `Mathlib.Analysis.RCLike.BoundedContinuous` (64 lines; 0 definitions/instances, 1 results; Jakob Stiefel)

### 20.5 Mapping `C(X, ℝ)` to `C(X, 𝕜)` and back

*Source:* `Mathlib.Analysis.RCLike.ContinuousMap` (123 lines; 4 definitions/instances, 18 results; Monica Omar)

### 20.6 Square root on `RCLike`

*Source:* `Mathlib.Analysis.RCLike.Sqrt` (156 lines; 2 definitions/instances, 24 results; Monica Omar)

### 20.7 Further lemmas about `RCLike`

*Source:* `Mathlib.Analysis.RCLike.Lemmas` (114 lines; 2 definitions/instances, 11 results; Frédéric Dupuis)

### 20.8 L2 inner product of finite sequences

*Source:* `Mathlib.Analysis.RCLike.Inner` (173 lines; 2 definitions/instances, 29 results; Yaël Dilies)

## 21. Quaternions as a normed algebra

### 21.1 Quaternions as a normed algebra

*Source:* `Mathlib.Analysis.Quaternion` (231 lines; 12 definitions/instances, 29 results; Yury Kudryashov, Eric Wieser)

## 22. Von Neumann algebras

### 22.1 Von Neumann algebras

*Source:* `Mathlib.Analysis.VonNeumannAlgebra.Basic` (166 lines; 7 definitions/instances, 10 results; Kim Morrison)

## 23. Convex

### 23.1 Segments in vector spaces

*Source:* `Mathlib.Analysis.Convex.Segment` (693 lines; 2 definitions/instances, 79 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies)

### 23.2 Star-convex sets

*Source:* `Mathlib.Analysis.Convex.Star` (452 lines; 1 definitions/instances, 49 results; Yaël Dillies)

### 23.3 Convex sets

*Source:* `Mathlib.Analysis.Convex.Basic` (657 lines; 2 definitions/instances, 100 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies)

- 23.3.1 Convexity of sets

### 23.4 Convex and concave functions

*Source:* `Mathlib.Analysis.Convex.Function` (1148 lines; 4 definitions/instances, 140 results; Alexander Bentkamp, François Dupuis)

### 23.5 Convex hull

*Source:* `Mathlib.Analysis.Convex.Hull` (224 lines; 1 definitions/instances, 30 results; Yury Kudryashov, Yaël Dillies)

### 23.6 Specific lemmas about convexity over `ℝ≥0`

*Source:* `Mathlib.Analysis.Convex.NNReal` (50 lines; 0 definitions/instances, 4 results; Anatole Dedecker)

### 23.7 Strictly convex sets

*Source:* `Mathlib.Analysis.Convex.Strict` (398 lines; 1 definitions/instances, 49 results; Yaël Dillies)

### 23.8 Topological properties of the set of convex/concave functions

*Source:* `Mathlib.Analysis.Convex.FunctionTopology` (55 lines; 0 definitions/instances, 2 results; Frédéric Dupuis)

### 23.9 Convex join

*Source:* `Mathlib.Analysis.Convex.Join` (198 lines; 1 definitions/instances, 31 results; Yaël Dillies)

### 23.10 Convex and concave piecewise functions

*Source:* `Mathlib.Analysis.Convex.Piecewise` (128 lines; 0 definitions/instances, 4 results; Mitchell Horner)

### 23.11 Slopes of convex functions

*Source:* `Mathlib.Analysis.Convex.Slope` (304 lines; 0 definitions/instances, 25 results; Yury Kudryashov, Malo Jaffré)

### 23.12 Extreme sets

*Source:* `Mathlib.Analysis.Convex.Extreme` (328 lines; 3 definitions/instances, 31 results; Yaël Dillies, Bhavik Mehta) · *cites* [simon2011]

### 23.13 Minima and maxima of convex functions

*Source:* `Mathlib.Analysis.Convex.Extrema` (91 lines; 0 definitions/instances, 5 results; Frédéric Dupuis)

### 23.14 Product of convex functions

*Source:* `Mathlib.Analysis.Convex.Mul` (189 lines; 0 definitions/instances, 20 results; Yaël Dillies)

### 23.15 Closure of cones

*Source:* `Mathlib.Analysis.Convex.Cone.Closure` (86 lines; 2 definitions/instances, 7 results; Apurva Nakade)

### 23.16 Extension theorems

*Source:* `Mathlib.Analysis.Convex.Cone.Extension` (182 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Frédéric Dupuis)

- 23.16.1 M. Riesz extension theorem

### 23.17 A convex set is contractible

*Source:* `Mathlib.Analysis.Convex.Contractible` (45 lines; 1 definitions/instances, 2 results; Yury Kudryashov)

### 23.18 Segment between 2 points as a bundled path

*Source:* `Mathlib.Analysis.Convex.PathConnected` (141 lines; 1 definitions/instances, 17 results; Patrick Massot, Yury Kudryashov)

### 23.19 Quasiconvex and quasiconcave functions

*Source:* `Mathlib.Analysis.Convex.Quasiconvex` (308 lines; 3 definitions/instances, 41 results; Yaël Dillies, Antoine Chambert-Loir, Anatole Dedecker)

### 23.20 (Pre)images of strict convex sets under continuous linear equivalences

*Source:* `Mathlib.Analysis.Convex.ContinuousLinearEquiv` (43 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 23.21 Exposed sets

*Source:* `Mathlib.Analysis.Convex.Exposed` (240 lines; 3 definitions/instances, 21 results; Yaël Dillies, Bhavik Mehta) · *cites* [simon2011]

### 23.22 Simplicial complexes

*Source:* `Mathlib.Analysis.Convex.SimplicialComplex.Basic` (243 lines; 11 definitions/instances, 19 results; Yaël Dillies, Bhavik Mehta)

- 23.22.1 Vertices
- 23.22.2 Facets
- 23.22.3 The semilattice of simplicial complexes

### 23.23 Convex combinations

*Source:* `Mathlib.Analysis.Convex.Combination` (642 lines; 2 definitions/instances, 56 results; Yury Kudryashov)

### 23.24 Carathéodory's convexity theorem

*Source:* `Mathlib.Analysis.Convex.Caratheodory` (195 lines; 1 definitions/instances, 9 results; Johan Commelin, Kim Morrison)

### 23.25 Jensen's inequality and maximum principle for convex functions

*Source:* `Mathlib.Analysis.Convex.Jensen` (424 lines; 0 definitions/instances, 38 results; Alexander Bentkamp, Yury Kudryashov)

- 23.25.1 Jensen's inequality
- 23.25.2 Strict Jensen inequality
- 23.25.3 Equality case of Jensen's inequality
- 23.25.4 Maximum principle

### 23.26 Stone's separation theorem

*Source:* `Mathlib.Analysis.Convex.StoneSeparation` (114 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 23.27 Proper cones

*Source:* `Mathlib.Analysis.Convex.Cone.Basic` (189 lines; 9 definitions/instances, 21 results; Apurva Nakade, Yaël Dillies)

- 23.27.1 Topological properties of convex cones

### 23.28 Convex independence

*Source:* `Mathlib.Analysis.Convex.Independent` (206 lines; 1 definitions/instances, 13 results; Yaël Dillies, Bhavik Mehta)

- 23.28.1 Extreme points

### 23.29 The standard simplex

*Source:* `Mathlib.Analysis.Convex.StdSimplex` (471 lines; 13 definitions/instances, 43 results; Alexander Bentkamp, Yury Kudryashov, Yaël Dillies, Joël Riou)

- 23.29.1 Diameter of a Standard Simplex (sup metric)
- 23.29.2 Barycenter of a Standard Simplex

### 23.30 Topological properties of convex sets

*Source:* `Mathlib.Analysis.Convex.Topology` (554 lines; 1 definitions/instances, 55 results; Alexander Bentkamp, Yury Kudryashov)

- 23.30.1 Topological vector spaces

### 23.31 Simplicial complexes from affinely independent points

*Source:* `Mathlib.Analysis.Convex.SimplicialComplex.AffineIndependentUnion` (116 lines; 4 definitions/instances, 0 results; Bolton Bailey)

### 23.32 Convex spaces with compatible metric structure

*Source:* `Mathlib.Analysis.Convex.MetricSpace` (286 lines; 4 definitions/instances, 14 results; Andrew Yang, Yaël Dillies)

### 23.33 Totally Bounded sets and Convex Hulls

*Source:* `Mathlib.Analysis.Convex.TotallyBounded` (52 lines; 0 definitions/instances, 2 results; Christopher Hoskin) · *cites* [bourbaki1987]

### 23.34 The Minkowski functional, normed field version

*Source:* `Mathlib.Analysis.Convex.EGauge` (429 lines; 1 definitions/instances, 45 results; Yury Kudryashov)

### 23.35 Convex bodies

*Source:* `Mathlib.Analysis.Convex.Body` (240 lines; 14 definitions/instances, 18 results; Paul A. Reichert)

### 23.36 Partition of unity and convex sets

*Source:* `Mathlib.Analysis.Convex.PartitionOfUnity` (76 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 23.37 Strictly convex spaces

*Source:* `Mathlib.Analysis.Convex.StrictConvexSpace` (219 lines; 2 definitions/instances, 19 results; Yaël Dillies, Yury Kudryashov)

### 23.38 Uniformly convex spaces

*Source:* `Mathlib.Analysis.Convex.Uniform` (124 lines; 2 definitions/instances, 3 results; Yaël Dillies)

### 23.39 Convex combinations in strictly convex sets and spaces.

*Source:* `Mathlib.Analysis.Convex.StrictCombination` (163 lines; 0 definitions/instances, 8 results; Joseph Myers)

### 23.40 Triangle equality for finite sums

*Source:* `Mathlib.Analysis.Convex.TriangleEquality` (106 lines; 0 definitions/instances, 5 results; Matteo Cipollina, Michail Karatarakis)

### 23.41 Extreme points of (strictly convex) sets

*Source:* `Mathlib.Analysis.Convex.Strict.Extreme` (102 lines; 0 definitions/instances, 7 results; Monica Omar)

### 23.42 (Strict) convexity and linear isometries

*Source:* `Mathlib.Analysis.Convex.LinearIsometry` (78 lines; 2 definitions/instances, 6 results; Yury Kudryashov)

### 23.43 The Minkowski functional

*Source:* `Mathlib.Analysis.Convex.Gauge` (643 lines; 2 definitions/instances, 64 results; Yaël Dillies, Bhavik Mehta) · *cites* [schaefer1966]

### 23.44 "Gauge rescale" homeomorphism between convex sets

*Source:* `Mathlib.Analysis.Convex.GaugeRescale` (200 lines; 3 definitions/instances, 16 results; Yury Kudryashov)

### 23.45 Radon's theorem on convex sets

*Source:* `Mathlib.Analysis.Convex.Radon` (284 lines; 0 definitions/instances, 10 results; Vasily Nesterov)

### 23.46 Betweenness in affine spaces

*Source:* `Mathlib.Analysis.Convex.Between` (1120 lines; 3 definitions/instances, 143 results; Joseph Myers)

### 23.47 Betweenness for lists of points.

*Source:* `Mathlib.Analysis.Convex.BetweenList` (304 lines; 2 definitions/instances, 26 results; Joseph Myers)

### 23.48 Points in sight

*Source:* `Mathlib.Analysis.Convex.Visible` (218 lines; 1 definitions/instances, 11 results; Yaël Dillies)

### 23.49 Uniformly and strongly convex functions

*Source:* `Mathlib.Analysis.Convex.Strong` (178 lines; 4 definitions/instances, 24 results; Chenyi Li, Ziyu Wang, Yaël Dillies)

### 23.50 Collection of convex functions

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Basic` (240 lines; 0 definitions/instances, 12 results; Yury Kudryashov, Sébastien Gouëzel, Heather Macbeth)

- 23.50.1 See also

### 23.51 Convexity properties of `rpow`

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Pow` (96 lines; 0 definitions/instances, 6 results; Frédéric Dupuis)

### 23.52 Sides of affine subspaces

*Source:* `Mathlib.Analysis.Convex.Side` (1120 lines; 4 definitions/instances, 132 results; Joseph Myers)

### 23.53 Betweenness in affine spaces for strictly convex spaces

*Source:* `Mathlib.Analysis.Convex.StrictConvexBetween` (161 lines; 1 definitions/instances, 10 results; Joseph Myers)

### 23.54 Convexity of functions and derivatives

*Source:* `Mathlib.Analysis.Convex.Deriv` (1053 lines; 0 definitions/instances, 106 results; Sébastien Gouëzel, Yury Kudryashov, David Loeffler)

- 23.54.1 Monotonicity of `f'` implies convexity of `f`
- 23.54.2 Convexity of `f` implies monotonicity of `f'`
- 23.54.3 Left and right derivative of a convex function in the interior of the set
- 23.54.4 Convex functions, derivative at left endpoint of secant
- 23.54.5 Convex functions, derivative at right endpoint of secant
- 23.54.6 Convex functions, monotonicity of derivative
- 23.54.7 Strict convex functions, derivative at left endpoint of secant
- 23.54.8 Strict convex functions, derivative at right endpoint of secant
- 23.54.9 Strict convex functions, strict monotonicity of derivative
- 23.54.10 Concave functions, derivative at left endpoint of secant
- 23.54.11 Concave functions, derivative at right endpoint of secant
- 23.54.12 Concave functions, anti-monotonicity of derivative
- 23.54.13 Strict concave functions, derivative at left endpoint of secant
- 23.54.14 Strict concave functions, derivative at right endpoint of secant
- 23.54.15 Strict concave functions, anti-monotonicity of derivative

### 23.55 Ample subsets of real vector spaces

*Source:* `Mathlib.Analysis.Convex.AmpleSet` (145 lines; 1 definitions/instances, 10 results; Anatole Dedecker, Floris van Doorn)

- 23.55.1 Definition and invariance
- 23.55.2 Subspaces of codimension at least two have ample complement

### 23.56 Collection of convex functions

*Source:* `Mathlib.Analysis.Convex.SpecificFunctions.Deriv` (172 lines; 0 definitions/instances, 13 results; Yury Kudryashov, Sébastien Gouëzel)

### 23.57 The Krein-Milman theorem

*Source:* `Mathlib.Analysis.Convex.KreinMilman` (126 lines; 0 definitions/instances, 3 results; Yaël Dillies) · *cites* [simon2011]

- 23.57.1 The lemma
- 23.57.2 The theorem
- 23.57.3 Related theorems

### 23.58 The topological dual of a cone and Farkas' lemma

*Source:* `Mathlib.Analysis.Convex.Cone.Dual` (149 lines; 1 definitions/instances, 16 results; Yaël Dillies, Andrew Yang)

### 23.59 Approximation to convex functions

*Source:* `Mathlib.Analysis.Convex.Approximation` (279 lines; 0 definitions/instances, 17 results; Yongxi Lin) · *cites* [bourbaki1987]

- 23.59.1 Main Statement

### 23.60 Tensor Products of Pointed Cones

*Source:* `Mathlib.Analysis.Convex.Cone.TensorProduct` (139 lines; 0 definitions/instances, 3 results; Bjørn Solheim) · *cites* [aubrunEntangleabilityCones2021]

- 23.60.1 Equality of minimal and maximal tensor products

### 23.61 Intrinsic frontier and interior

*Source:* `Mathlib.Analysis.Convex.Intrinsic` (494 lines; 3 definitions/instances, 51 results; Paul Reichert, Yaël Dillies) · *cites* [simon2011], [schneider2014]

### 23.62 Convex functions are continuous

*Source:* `Mathlib.Analysis.Convex.Continuous` (347 lines; 0 definitions/instances, 34 results; Yaël Dillies, Zichen Wang)

### 23.63 Inner dual cone of a set

*Source:* `Mathlib.Analysis.Convex.Cone.InnerDual` (143 lines; 1 definitions/instances, 14 results; Alexander Bentkamp, Yaël Dillies)

- 23.63.1 Farkas' lemma and double dual of a cone in a Hilbert space

### 23.64 Doubly stochastic matrices

*Source:* `Mathlib.Analysis.Convex.DoublyStochasticMatrix` (173 lines; 1 definitions/instances, 17 results; Bhavik Mehta)

### 23.65 Convex sets are null-measurable

*Source:* `Mathlib.Analysis.Convex.Measure` (93 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 23.66 Birkhoff's theorem

*Source:* `Mathlib.Analysis.Convex.Birkhoff` (211 lines; 0 definitions/instances, 6 results; Bhavik Mehta)

### 23.67 Jensen's inequality for integrals

*Source:* `Mathlib.Analysis.Convex.Integral` (341 lines; 0 definitions/instances, 22 results; Yury Kudryashov)

- 23.67.1 Non-strict Jensen's inequality
- 23.67.2 Strict Jensen's inequality

## 24. Box Integral

### 24.1 Rectangular boxes in `ℝⁿ`

*Source:* `Mathlib.Analysis.BoxIntegral.Box.Basic` (494 lines; 17 definitions/instances, 58 results; Yury Kudryashov)

- 24.1.1 Rectangular box: definition and partial order
- 24.1.2 Supremum of two boxes
- 24.1.3 `WithBot (Box ι)`
- 24.1.4 Hyperface of a box in `ℝⁿ⁺¹ = Fin (n + 1) → ℝ`
- 24.1.5 Covering of the interior of a box by a monotone sequence of smaller boxes

### 24.2 Partitions of rectangular boxes in `ℝⁿ`

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Basic` (704 lines; 19 definitions/instances, 94 results; Yury Kudryashov)

### 24.3 Split a box along one or more hyperplanes

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Split` (367 lines; 5 definitions/instances, 38 results; Yury Kudryashov)

### 24.4 Tagged partitions

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Tagged` (404 lines; 15 definitions/instances, 51 results; Yury Kudryashov)

### 24.5 Induction on subboxes

*Source:* `Mathlib.Analysis.BoxIntegral.Box.SubboxInduction` (168 lines; 2 definitions/instances, 8 results; Yury Kudryashov)

### 24.6 Induction on subboxes

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.SubboxInduction` (241 lines; 3 definitions/instances, 15 results; Yury Kudryashov)

### 24.7 Filters used in box-based integrals

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Filter` (531 lines; 23 definitions/instances, 27 results; Yury Kudryashov)

- 24.7.1 Integration parameters
- 24.7.2 Well-known sets of parameters
- 24.7.3 Filters and predicates on `TaggedPrepartition I`

### 24.8 Box additive functions

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Additive` (256 lines; 20 definitions/instances, 8 results; Yury Kudryashov)

- 24.8.1 Coercion, extensionality, and the defining property
- 24.8.2 Additive monoid structure
- 24.8.3 Constructions and combinators
- 24.8.4 Additive group structure
- 24.8.5 Scalar multiplication on a normed space
- 24.8.6 Difference along an axis: `upper − lower` over faces

### 24.9 Box-additive functions defined by measures

*Source:* `Mathlib.Analysis.BoxIntegral.Partition.Measure` (151 lines; 2 definitions/instances, 12 results; Yury Kudryashov)

### 24.10 Integrals of Riemann, Henstock-Kurzweil, and McShane

*Source:* `Mathlib.Analysis.BoxIntegral.Basic` (902 lines; 6 definitions/instances, 65 results; Yury Kudryashov)

- 24.10.1 Integral sum and its basic properties
- 24.10.2 Basic integrability theory
- 24.10.3 Henstock-Sacks inequality and integrability on subboxes
- 24.10.4 Integrability conditions

### 24.11 Divergence integral for Henstock-Kurzweil integral

*Source:* `Mathlib.Analysis.BoxIntegral.DivergenceTheorem` (279 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 24.12 McShane integrability vs Bochner integrability

*Source:* `Mathlib.Analysis.BoxIntegral.Integrability` (347 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 24.13 Unit Partition

*Source:* `Mathlib.Analysis.BoxIntegral.UnitPartition` (512 lines; 7 definitions/instances, 41 results; Xavier Roblot)

- 24.13.1 Main definitions and results

## 25. Almost everywhere differentiability of functions with locally bounded variation

### 25.1 Almost everywhere differentiability of functions with locally bounded variation

*Source:* `Mathlib.Analysis.BoundedVariation` (292 lines; 0 definitions/instances, 24 results; Sébastien Gouëzel)

- 25.1.1 Main definitions and results

## 26. Matrix

### 26.1 Measurable space structure on Matrices

*Source:* `Mathlib.Analysis.Matrix.MeasurableSpace` (82 lines; 3 definitions/instances, 9 results; Gaëtan Serré)

### 26.2 Matrices as a normed space

*Source:* `Mathlib.Analysis.Matrix.Normed` (776 lines; 21 definitions/instances, 72 results; Heather Macbeth, Eric Wieser)

- 26.2.1 The elementwise supremum norm
- 26.2.2 The $L_\infty$ operator norm
- 26.2.3 The Frobenius norm

### 26.3 Golfand radius of matrices

*Source:* `Mathlib.Analysis.Matrix.GelfandRadius` (58 lines; 0 definitions/instances, 4 results; Thomas Browning)

### 26.4 Hermitian matrices over ℝ and ℂ

*Source:* `Mathlib.Analysis.Matrix.Hermitian` (78 lines; 0 definitions/instances, 6 results; Alexander Bentkamp)

### 26.5 Spectral theory of Hermitian matrices

*Source:* `Mathlib.Analysis.Matrix.Spectrum` (247 lines; 5 definitions/instances, 29 results; Alexander Bentkamp)

### 26.6 Spectrum of positive (semi)definite matrices

*Source:* `Mathlib.Analysis.Matrix.PosDef` (129 lines; 4 definitions/instances, 10 results; Alexander Bentkamp, Mohanad Ahmed)

- 26.6.1 Positive semidefinite matrices
- 26.6.2 Positive definite matrices

### 26.7 LDL decomposition

*Source:* `Mathlib.Analysis.Matrix.LDL` (123 lines; 5 definitions/instances, 6 results; Alexander Bentkamp)

### 26.8 Continuous Functional Calculus for Hermitian Matrices

*Source:* `Mathlib.Analysis.Matrix.HermitianFunctionalCalculus` (160 lines; 4 definitions/instances, 5 results; Jon Bannon, Jireh Loreaux)

### 26.9 The partial order on matrices

*Source:* `Mathlib.Analysis.Matrix.Order` (331 lines; 8 definitions/instances, 19 results; Monica Omar) · *cites* [schur1911]

## 27. ODE

### 27.1 Discrete Grönwall inequality

*Source:* `Mathlib.Analysis.ODE.DiscreteGronwall` (104 lines; 0 definitions/instances, 3 results; Dennj Osele) · *cites* [Gronwall_1919]

- 27.1.1 See also
- 27.1.2 Generalized product form
- 27.1.3 Real-valued exponential form

### 27.2 Integral curves of vector fields on a normed vector space

*Source:* `Mathlib.Analysis.ODE.Basic` (133 lines; 3 definitions/instances, 15 results; Winston Yin)

### 27.3 Translation and scaling of integral curves

*Source:* `Mathlib.Analysis.ODE.Transform` (175 lines; 0 definitions/instances, 19 results; Winston Yin)

- 27.3.1 Translation lemmas
- 27.3.2 Scaling lemmas

### 27.4 Grönwall's inequality

*Source:* `Mathlib.Analysis.ODE.Gronwall` (239 lines; 1 definitions/instances, 16 results; Yury Kudryashov)

- 27.4.1 Technical lemmas about `gronwallBound`
- 27.4.2 Inequality and corollaries

### 27.5 Picard-Lindelöf (Cauchy-Lipschitz) Theorem

*Source:* `Mathlib.Analysis.ODE.PicardLindelof` (731 lines; 10 definitions/instances, 43 results; Yury Kudryashov, Winston Yin)

- 27.5.1 Main definitions and results
- 27.5.2 Assumptions of the Picard-Lindelöf theorem
- 27.5.3 Integral equation
- 27.5.4 Space of Lipschitz functions on a closed interval
- 27.5.5 Contracting map on the space of Lipschitz functions
- 27.5.6 Lipschitz continuity of the solution with respect to the initial condition
- 27.5.7 Properties of the integral equation
- 27.5.8 Properties of `IsPicardLindelof`
- 27.5.9 Existence of solutions to ODEs

### 27.6 Existence and uniqueness of solutions to ODEs

*Source:* `Mathlib.Analysis.ODE.ExistUnique` (352 lines; 0 definitions/instances, 15 results; Winston Yin)

- 27.6.1 Existence of solutions to ODEs
- 27.6.2 $C^1$ vector field
- 27.6.3 Uniqueness of solutions to ODEs

## 28. Real

### 28.1 Square root of a real number

*Source:* `Mathlib.Analysis.Real.Sqrt` (510 lines; 3 definitions/instances, 106 results; Mario Carneiro, Floris van Doorn, Yury Kudryashov)

### 28.2 Some lemmas on the spectrum and quasispectrum of elements and positivity

*Source:* `Mathlib.Analysis.Real.Spectrum` (96 lines; 0 definitions/instances, 11 results; Jireh Loreaux)

### 28.3 The cardinality of the reals

*Source:* `Mathlib.Analysis.Real.Cardinality` (307 lines; 3 definitions/instances, 27 results; Floris van Doorn)

### 28.4 Representation of reals in positional system

*Source:* `Mathlib.Analysis.Real.OfDigits` (221 lines; 3 definitions/instances, 17 results; Vasilii Nesterov)

### 28.5 Construction of the hyperreal numbers as an ultraproduct of real sequences

*Source:* `Mathlib.Analysis.Real.Hyperreal` (390 lines; 11 definitions/instances, 59 results; Abhimanyu Pallavi Sudhir, Violeta Hernández Palacios)

- 28.5.1 Basic constants
- 28.5.2 Some facts about `Tendsto`

### 28.6 Pi

*Source:* `Mathlib.Analysis.Real.Pi.Bounds` (234 lines; 0 definitions/instances, 19 results; Floris van Doorn, Mario Carneiro)

### 28.7 Chudnovsky's formula for π

*Source:* `Mathlib.Analysis.Real.Pi.Chudnovsky` (61 lines; 4 definitions/instances, 0 results; Kim Morrison) · *cites* [Milla_2018], [Chen_Glebov_2018]

### 28.8 The Wallis formula for Pi

*Source:* `Mathlib.Analysis.Real.Pi.Wallis` (118 lines; 1 definitions/instances, 8 results; Hanting Zhang)

### 28.9 Leibniz's series for `π`

*Source:* `Mathlib.Analysis.Real.Pi.Leibniz` (66 lines; 0 definitions/instances, 1 results; Benjamin Davidson, Jeremy Tan)

### 28.10 `Real.pi` is irrational

*Source:* `Mathlib.Analysis.Real.Pi.Irrational` (312 lines; 3 definitions/instances, 13 results; Bhavik Mehta)

## 29. The Mellin transform

### 29.1 The Mellin transform

*Source:* `Mathlib.Analysis.MellinTransform` (460 lines; 5 definitions/instances, 28 results; David Loeffler)

- 29.1.1 Convergence of Mellin transform integrals
- 29.1.2 Mellin transforms of functions on `Ioc 0 1`

## 30. Bounds for sums and integrals of `x ^ k * exp (-c * x)`

### 30.1 Bounds for sums and integrals of `x ^ k * exp (-c * x)`

*Source:* `Mathlib.Analysis.SumIntegralExpDecay` (85 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Pietro Monticone)

## 31. Analytic

### 31.1 Radius of convergence of a power series

*Source:* `Mathlib.Analysis.Analytic.ConvergenceRadius` (489 lines; 3 definitions/instances, 50 results; Sébastien Gouëzel, Yury Kudryashov)

- 31.1.1 The radius of a formal multilinear series

### 31.2 Analytic functions

*Source:* `Mathlib.Analysis.Analytic.Basic` (1135 lines; 8 definitions/instances, 123 results; Sébastien Gouëzel, Yury Kudryashov)

- 31.2.1 Expanding a function as a power series
- 31.2.2 `HasFPowerSeriesOnBall` and `HasFPowerSeriesWithinOnBall`
- 31.2.3 Composition with linear maps
- 31.2.4 Relation between analytic function and the partial sums of its power series

### 31.3 Scalar series

*Source:* `Mathlib.Analysis.Analytic.OfScalars` (332 lines; 3 definitions/instances, 32 results; Edward Watine)

- 31.3.1 Main definitions / results

### 31.4 Changing origin in a power series

*Source:* `Mathlib.Analysis.Analytic.ChangeOrigin` (413 lines; 5 definitions/instances, 29 results; Sébastien Gouëzel, Yury Kudryashov)

### 31.5 Continuously polynomial functions

*Source:* `Mathlib.Analysis.Analytic.CPolynomialDef` (499 lines; 4 definitions/instances, 58 results; Sophie Morel)

### 31.6 Linear functions are analytic

*Source:* `Mathlib.Analysis.Analytic.Linear` (235 lines; 2 definitions/instances, 42 results; Yury Kudryashov)

### 31.7 Composition of analytic functions

*Source:* `Mathlib.Analysis.Analytic.Composition` (1291 lines; 12 definitions/instances, 59 results; Sébastien Gouëzel, Johan Commelin)

- 31.7.1 Composing formal multilinear series
- 31.7.2 The identity formal power series
- 31.7.3 Summability properties of the composition of formal power series
- 31.7.4 Composing analytic functions
- 31.7.5 Associativity of the composition of formal multilinear series

### 31.8 Inverse of analytic functions

*Source:* `Mathlib.Analysis.Analytic.Inverse` (694 lines; 2 definitions/instances, 19 results; Sébastien Gouëzel)

- 31.8.1 The left inverse of a formal multilinear series
- 31.8.2 The right inverse of a formal multilinear series
- 31.8.3 Coincidence of the left and the right inverse
- 31.8.4 Convergence of the inverse of a power series
- 31.8.5 The inverse of an analytic open partial homeomorphism is analytic

### 31.9 Various ways to combine analytic functions

*Source:* `Mathlib.Analysis.Analytic.Constructions` (1301 lines; 2 definitions/instances, 173 results; David Loeffler, Geoffrey Irving, Stefan Kebekus)

- 31.9.1 Constants are analytic
- 31.9.2 Addition, negation, subtraction, scalar multiplication
- 31.9.3 Cartesian products are analytic
- 31.9.4 Analyticity in Pi spaces
- 31.9.5 Arithmetic on analytic functions
- 31.9.6 Composition with a linear map
- 31.9.7 Restriction of scalars
- 31.9.8 Inversion is analytic
- 31.9.9 Finite sums and products of analytic functions
- 31.9.10 Unshifting

### 31.10 Properties of analyticity restricted to a set

*Source:* `Mathlib.Analysis.Analytic.Within` (217 lines; 0 definitions/instances, 9 results; Geoffrey Irving)

- 31.10.1 Basic properties
- 31.10.2 Equivalence to analyticity of a local extension

### 31.11 Uniqueness principle for analytic functions

*Source:* `Mathlib.Analysis.Analytic.Uniqueness` (241 lines; 0 definitions/instances, 12 results; Sébastien Gouëzel)

- 31.11.1 Uniqueness of power series

### 31.12 Properties of continuously polynomial functions

*Source:* `Mathlib.Analysis.Analytic.CPolynomial` (494 lines; 1 definitions/instances, 72 results; Sophie Morel)

- 31.12.1 Continuous multilinear maps
- 31.12.2 Continuous linear maps into continuous multilinear maps

### 31.13 Principle of isolated zeros

*Source:* `Mathlib.Analysis.Analytic.IsolatedZeros` (363 lines; 0 definitions/instances, 27 results; Vincent Beffara, Stefan Kebekus)

- 31.13.1 Applications
- 31.13.2 Vanishing of products of analytic functions
- 31.13.3 Preimages of codiscrete sets

### 31.14 The iterated derivative of an analytic function

*Source:* `Mathlib.Analysis.Analytic.IteratedFDeriv` (295 lines; 1 definitions/instances, 17 results; Sébastien Gouëzel)

- 31.14.1 Implementation

### 31.15 Vanishing Order of Analytic Functions

*Source:* `Mathlib.Analysis.Analytic.Order` (788 lines; 2 definitions/instances, 68 results; Vincent Beffara, Stefan Kebekus)

- 31.15.1 Vanishing Order at a Point: Definition and Characterization
- 31.15.2 Vanishing Order at a Point: Elementary Computations
- 31.15.3 Vanishing Order at a Point: Composition
- 31.15.4 Level Sets of the Order Function

### 31.16 Representation of `FormalMultilinearSeries.radius` as a `liminf`

*Source:* `Mathlib.Analysis.Analytic.RadiusLiminf` (71 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 31.17 Analyticity on `WithLp`

*Source:* `Mathlib.Analysis.Analytic.WithLp` (49 lines; 0 definitions/instances, 4 results; Etienne Marion)

### 31.18 Polynomials are analytic

*Source:* `Mathlib.Analysis.Analytic.Polynomial` (96 lines; 0 definitions/instances, 13 results; Junyan Xu)

### 31.19 Binomial Series

*Source:* `Mathlib.Analysis.Analytic.Binomial` (310 lines; 1 definitions/instances, 26 results; Vasilii Nesterov, Andrew Yang)

## 32. Calculus

### 32.1 Tangent cone

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Defs` (160 lines; 4 definitions/instances, 4 results; Sébastien Gouëzel)

### 32.2 Basic properties of tangent cones and sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Basic` (298 lines; 0 definitions/instances, 37 results; Sébastien Gouëzel)

- 32.2.1 Properties of `UniqueDiffWithinAt` and `UniqueDiffOn`

### 32.3 Product of sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Prod` (70 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Yury Kudryashov)

### 32.4 Indexed product of sets with unique differentiability property

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Pi` (89 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 32.5 Unique differentiability property of a set in the base field

*Source:* `Mathlib.Analysis.Calculus.TangentCone.DimOne` (51 lines; 0 definitions/instances, 2 results; Sébastien Gouëzel, Yury Kudryashov)

### 32.6 Unique differentiability property in real normed spaces

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Real` (140 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel)

### 32.7 Tangent cone in a proper space

*Source:* `Mathlib.Analysis.Calculus.TangentCone.ProperSpace` (68 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

### 32.8 The Fréchet derivative: definition

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Defs` (250 lines; 10 definitions/instances, 9 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.8.1 Definitions valid in an arbitrary topological vector space
- 32.8.2 Reformulations for seminormed spaces

### 32.9 Tangent cone points as limits of sequences

*Source:* `Mathlib.Analysis.Calculus.TangentCone.Seq` (133 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel, Yury Kudryashov)

### 32.10 Formal multilinear series

*Source:* `Mathlib.Analysis.Calculus.FormalMultilinearSeries` (459 lines; 19 definitions/instances, 42 results; Sébastien Gouëzel)

### 32.11 The Fréchet derivative: basic properties

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Basic` (985 lines; 0 definitions/instances, 140 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.11.1 Uniqueness of the derivative
- 32.11.2 Basic properties of the derivative
- 32.11.3 Being differentiable on a union of open sets can be tested on each set
- 32.11.4 Asymptotics, both spaces are TVS
- 32.11.5 Deducing continuity from differentiability
- 32.11.6 Derivative of the identity
- 32.11.7 Estimates on the norm of the derivative vs Lipschitz-like estimates on `f`
- 32.11.8 Results involving semilinear maps

### 32.12 The derivative of a composition (chain rule)

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Comp` (289 lines; 0 definitions/instances, 32 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.12.1 Derivative of the composition of two functions

### 32.13 The Fréchet derivative: congruence properties

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Congr` (308 lines; 0 definitions/instances, 54 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.13.1 congr properties of the derivative

### 32.14 Inverse function theorem, the "easy half"

*Source:* `Mathlib.Analysis.Calculus.FDeriv.OfCompLeft` (219 lines; 0 definitions/instances, 14 results; Yury G. Kudryashov)

- 32.14.1 Left inverse
- 32.14.2 Embedding
- 32.14.3 Local left inverse (equivalence)

### 32.15 The derivative of the scalar restriction of a linear map

*Source:* `Mathlib.Analysis.Calculus.FDeriv.RestrictScalars` (117 lines; 0 definitions/instances, 14 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.15.1 Restricting from `ℂ` to `ℝ`, or generally from `𝕜'` to `𝕜`

### 32.16 Fréchet derivative of constant functions

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Const` (395 lines; 0 definitions/instances, 85 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.16.1 Support of derivatives

### 32.17 The derivative of continuous affine maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Affine` (80 lines; 0 definitions/instances, 10 results; Sébastien Gouëzel)

- 32.17.1 Continuous affine maps

### 32.18 One-dimensional derivatives

*Source:* `Mathlib.Analysis.Calculus.Deriv.Basic` (986 lines; 6 definitions/instances, 172 results; Gabriel Ebner, Sébastien Gouëzel)

- 32.18.1 Congruence properties of derivatives
- 32.18.2 Derivative of the identity
- 32.18.3 Derivative of constant functions
- 32.18.4 Continuity of a function admitting a derivative

### 32.19 Support of the derivative of a function

*Source:* `Mathlib.Analysis.Calculus.Deriv.Support` (65 lines; 0 definitions/instances, 7 results; Floris van Doorn)

- 32.19.1 Support of derivatives

### 32.20 One-dimensional derivatives of compositions of functions

*Source:* `Mathlib.Analysis.Calculus.Deriv.Comp` (417 lines; 0 definitions/instances, 60 results; Gabriel Ebner, Sébastien Gouëzel, Yury Kudryashov, Yuyang Zhao)

- 32.20.1 Derivative of the composition of a vector function and a scalar function
- 32.20.2 Derivative of the composition of a scalar and vector functions
- 32.20.3 Derivative of the composition of two scalar functions
- 32.20.4 Derivative of the composition of a function between vector spaces and a function on `𝕜`

### 32.21 Non-linear maps close to affine maps

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.ApproximatesLinearOn` (444 lines; 4 definitions/instances, 22 results; Yury Kudryashov, Sébastien Gouëzel)

### 32.22 Inverse function theorem

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.FDeriv` (208 lines; 2 definitions/instances, 17 results; Yury Kudryashov, Sébastien Gouëzel)

### 32.23 The derivative of bounded linear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Linear` (280 lines; 0 definitions/instances, 40 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.23.1 Bundled continuous linear maps
- 32.23.2 Chain rule for a composition with a continuous linear map
- 32.23.3 Unbundled continuous linear maps

### 32.24 Additive operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Add` (898 lines; 0 definitions/instances, 150 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.24.1 Derivative of a function multiplied by a constant
- 32.24.2 Derivative of the sum of two functions
- 32.24.3 Derivative of a finite sum of functions
- 32.24.4 Derivative of the negative of a function
- 32.24.5 Derivative of the difference of two functions
- 32.24.6 Derivative of the composition with a translation

### 32.25 Derivatives of continuous linear maps from the base field

*Source:* `Mathlib.Analysis.Calculus.Deriv.Linear` (95 lines; 0 definitions/instances, 12 results; Gabriel Ebner, Yury Kudryashov)

- 32.25.1 Derivative of continuous linear maps
- 32.25.2 Derivative of bundled linear maps

### 32.26 The derivative of a linear equivalence

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Equiv` (516 lines; 0 definitions/instances, 78 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.26.1 Differentiability of linear equivs, and invariance of differentiability
- 32.26.2 Differentiability of linear isometry equivs, and invariance of differentiability

### 32.27 Derivative of the Cartesian product of functions

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Prod` (662 lines; 0 definitions/instances, 107 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov, Eric Wieser)

- 32.27.1 Derivative of the Cartesian product of two functions
- 32.27.2 Derivatives of functions `f : E → Π i, F' i`
- 32.27.3 Derivatives of tuples `f : E → Π i : Fin n.succ, F' i`

### 32.28 Conformal Maps

*Source:* `Mathlib.Analysis.Calculus.Conformal.NormedSpace` (136 lines; 2 definitions/instances, 14 results; Yourong Zang)

- 32.28.1 Warning

### 32.29 The derivative of bounded bilinear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Bilinear` (150 lines; 0 definitions/instances, 14 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.29.1 Derivative of a bounded bilinear map

### 32.30 Derivatives on pi-types.

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Pi` (45 lines; 0 definitions/instances, 4 results; Floris van Doorn, Heather Macbeth)

### 32.31 One-dimensional derivatives of sums etc

*Source:* `Mathlib.Analysis.Calculus.Deriv.Add` (477 lines; 0 definitions/instances, 88 results; Gabriel Ebner, Sébastien Gouëzel, Yury Kudryashov, Anatole Dedecker)

- 32.31.1 Derivative of the sum of two functions
- 32.31.2 Derivative of a finite sum of functions
- 32.31.3 Derivative of the negative of a function
- 32.31.4 Derivative of the negation function (i.e `Neg.neg`)
- 32.31.5 Derivative of the difference of two functions

### 32.32 Derivatives of functions taking values in product types

*Source:* `Mathlib.Analysis.Calculus.Deriv.Prod` (188 lines; 0 definitions/instances, 22 results; Gabriel Ebner, Yury Kudryashov, Eric Wieser)

- 32.32.1 Derivative of the Cartesian product of two functions
- 32.32.2 Derivatives of functions `f : 𝕜 → Π i, E i`
- 32.32.3 Derivatives of tuples `f : 𝕜 → Π i : Fin n.succ, F' i`

### 32.33 Local extrema of differentiable functions

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Basic` (265 lines; 0 definitions/instances, 27 results; Yury Kudryashov)

- 32.33.1 Positive tangent cone
- 32.33.2 Fermat's Theorem (vector space)
- 32.33.3 Fermat's Theorem

### 32.34 Derivatives of affine maps

*Source:* `Mathlib.Analysis.Calculus.Deriv.AffineMap` (76 lines; 0 definitions/instances, 13 results; Yury Kudryashov)

- 32.34.1 Line map

### 32.35 One-dimensional derivatives on pi-types.

*Source:* `Mathlib.Analysis.Calculus.Deriv.Pi` (46 lines; 0 definitions/instances, 4 results; Floris van Doorn, Heather Macbeth)

### 32.36 Inverse function theorem - the easy half

*Source:* `Mathlib.Analysis.Calculus.Deriv.Inverse` (178 lines; 0 definitions/instances, 19 results; Yury Kudryashov)

### 32.37 Derivative as the limit of the slope

*Source:* `Mathlib.Analysis.Calculus.Deriv.Slope` (304 lines; 0 definitions/instances, 28 results; Yury Kudryashov)

- 32.37.1 Upper estimates on liminf and limsup

### 32.38 Rolle's Theorem

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Rolle` (87 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Anatole Dedecker)

### 32.39 Star operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Star` (133 lines; 0 definitions/instances, 16 results; Eric Wieser)

- 32.39.1 Composing on the left and right with `star`

### 32.40 Lagrange multipliers

*Source:* `Mathlib.Analysis.Calculus.LagrangeMultipliers` (141 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 32.41 Star operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.Deriv.Star` (143 lines; 0 definitions/instances, 17 results; Eric Wieser)

- 32.41.1 Derivative of `x ↦ star x`

### 32.42 Multiplicative operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.CompCLM` (325 lines; 0 definitions/instances, 40 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.42.1 Derivative of the pointwise composition/application of continuous linear maps
- 32.42.2 Derivative of the application of continuous multilinear maps to a constant
- 32.42.3 Derivative of the application of continuous alternating maps to a constant

### 32.43 Inverse function theorem, 1D case

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.Deriv` (65 lines; 1 definitions/instances, 6 results; Yury Kudryashov)

### 32.44 Iterated derivatives of a function

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FTaylorSeries` (1010 lines; 7 definitions/instances, 105 results; Sébastien Gouëzel)

- 32.44.1 Main definitions and results
- 32.44.2 Side of the composition, and universe issues
- 32.44.3 Variables management
- 32.44.4 Functions with a Taylor series on a domain
- 32.44.5 Iterated derivative within a set
- 32.44.6 Functions with a Taylor series on the whole space
- 32.44.7 Iterated derivative

### 32.45 Fréchet derivatives of analytic functions.

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Analytic` (937 lines; 0 definitions/instances, 85 results; Yury Kudryashov)

- 32.45.1 Main definitions and results
- 32.45.2 Comments on completeness
- 32.45.3 Derivative of a linear map into multilinear maps

### 32.46 Higher differentiability

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Defs` (1284 lines; 4 definitions/instances, 150 results; Sébastien Gouëzel)

- 32.46.1 Main definitions and results
- 32.46.2 Definition of `C^n` functions in domains
- 32.46.3 Smooth functions within a set around a point
- 32.46.4 Smooth functions within a set
- 32.46.5 Iterated derivative within a set
- 32.46.6 Smooth functions at a point
- 32.46.7 Smooth functions
- 32.46.8 Iterated derivative

### 32.47 Faa di Bruno formula

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FaaDiBruno` (1112 lines; 23 definitions/instances, 37 results; Sébastien Gouëzel)

- 32.47.1 Implementation
- 32.47.2 Basic API for ordered finpartitions
- 32.47.3 Extending and shrinking ordered finpartitions
- 32.47.4 Applying ordered finpartitions to multilinear maps
- 32.47.5 The Faa di Bruno formula

### 32.48 Derivatives of operations on continuous multilinear maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.ContinuousMultilinearMap` (145 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 32.49 Multiplicative operations on derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Mul` (769 lines; 0 definitions/instances, 108 results; Jeremy Avigad, Sébastien Gouëzel, Yury Kudryashov)

- 32.49.1 Derivative of the product of a scalar-valued function and a vector-valued function
- 32.49.2 Derivative of the product of two functions
- 32.49.3 Derivative of a finite product of functions
- 32.49.4 Derivative of the inverse in a division ring

### 32.50 Higher smoothness of continuously polynomial functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.CPolynomial` (65 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 32.51 Functions differentiable on a domain and continuous on its closure

*Source:* `Mathlib.Analysis.Calculus.DiffContOnCl` (133 lines; 1 definitions/instances, 24 results; Yury Kudryashov)

### 32.52 Derivatives of operations on continuous alternating maps

*Source:* `Mathlib.Analysis.Calculus.FDeriv.ContinuousAlternatingMap` (267 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

- 32.52.1 Derivative of the pullback
- 32.52.2 Differentiability of the pullback
- 32.52.3 Derivative of a continuous alternating map applied to a tuple of vectors

### 32.53 Fréchet Derivative of `f x ^ n`, `n : ℕ`

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Pow` (223 lines; 0 definitions/instances, 31 results; Eric Wieser)

### 32.54 Restricting Scalars in Iterated Fréchet Derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiff.RestrictScalars` (100 lines; 0 definitions/instances, 4 results; Stefan Kebekus)

### 32.55 Derivative of `f x * g x`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Mul` (597 lines; 0 definitions/instances, 93 results; Gabriel Ebner, Anatole Dedecker, Yury Kudryashov)

- 32.55.1 Derivative of bilinear maps
- 32.55.2 Derivative of the multiplication of a scalar function and a vector function
- 32.55.3 Derivative of the multiplication of two functions
- 32.55.4 Derivative of the pointwise composition/application of continuous linear maps

### 32.56 Derivative of `(f x) ^ n`, `n : ℕ`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Pow` (152 lines; 0 definitions/instances, 22 results; Sébastien Gouëzel)

### 32.57 Derivative of `x ↦ f (cx)`

*Source:* `Mathlib.Analysis.Calculus.Deriv.CompMul` (47 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 32.58 Basic properties of continuously-differentiable functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Basic` (664 lines; 0 definitions/instances, 79 results; Sébastien Gouëzel, Floris van Doorn)

- 32.58.1 Constants
- 32.58.2 Smoothness of linear functions
- 32.58.3 The Cartesian product of two C^n functions is C^n.
- 32.58.4 Being `C^k` on a union of open sets can be tested on each set

### 32.59 Darboux's theorem

*Source:* `Mathlib.Analysis.Calculus.Darboux` (147 lines; 0 definitions/instances, 11 results; Yury Kudryashov)

### 32.60 Derivatives of `x ↦ x⁻¹` and `f x / g x`

*Source:* `Mathlib.Analysis.Calculus.Deriv.Inv` (235 lines; 0 definitions/instances, 35 results; Sébastien Gouëzel, Yury Kudryashov)

- 32.60.1 Derivative of `x ↦ x⁻¹`
- 32.60.2 Derivative of `x ↦ c x / d x`

### 32.61 Higher differentiability of composition

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Comp` (862 lines; 0 definitions/instances, 106 results; Sébastien Gouëzel, Floris van Doorn)

- 32.61.1 Composition of `C^n` functions
- 32.61.2 Smoothness of projections
- 32.61.3 Bundled derivatives are smooth

### 32.62 Higher differentiability in one dimension

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Deriv` (145 lines; 0 definitions/instances, 20 results; Sébastien Gouëzel, Floris van Doorn)

### 32.63 Invariance of the derivative under translation

*Source:* `Mathlib.Analysis.Calculus.Deriv.Shift` (92 lines; 0 definitions/instances, 14 results; Michael Stoll, Yaël Dillies)

### 32.64 Slope of a differentiable function

*Source:* `Mathlib.Analysis.Calculus.DSlope` (237 lines; 1 definitions/instances, 31 results; Yury Kudryashov)

### 32.65 One-dimensional iterated derivatives

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Defs` (392 lines; 2 definitions/instances, 48 results; Sébastien Gouëzel)

- 32.65.1 Main definitions and results
- 32.65.2 Properties of the iterated derivative within a set
- 32.65.3 Properties of the iterated derivative on the whole space

### 32.66 Iterated derivatives of compositions

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.FaaDiBruno` (250 lines; 0 definitions/instances, 18 results; Yury Kudryashov)

### 32.67 Derivatives of `x ^ m`, `m : ℤ`

*Source:* `Mathlib.Analysis.Calculus.Deriv.ZPow` (190 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Yury Kudryashov)

- 32.67.1 Derivative of `x ↦ x^m` for `m : ℤ`

### 32.68 Higher differentiability of usual operations

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Operations` (1060 lines; 1 definitions/instances, 123 results; Sébastien Gouëzel, Floris van Doorn)

- 32.68.1 Smoothness of functions `f : E → Π i, F' i`
- 32.68.2 Sum of two functions
- 32.68.3 Negative
- 32.68.4 Subtraction
- 32.68.5 Sum of finitely many functions
- 32.68.6 Product of two functions
- 32.68.7 Scalar multiplication
- 32.68.8 Constant scalar multiplication
- 32.68.9 Cartesian product of two functions
- 32.68.10 Inversion in a complete normed algebra (or more generally with summable geometric series)
- 32.68.11 Inversion of continuous linear maps between Banach spaces
- 32.68.12 Restricting from `ℂ` to `ℝ`, or generally from `𝕜'` to `𝕜`

### 32.69 Line derivatives

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.Basic` (590 lines; 6 definitions/instances, 80 results; Sébastien Gouëzel)

- 32.69.1 Main definition and results

### 32.70 Smooth affine maps

*Source:* `Mathlib.Analysis.Calculus.AddTorsor.AffineMap` (89 lines; 0 definitions/instances, 7 results; Oliver Nash)

### 32.71 Local extremum and line derivatives

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.LineDeriv` (120 lines; 0 definitions/instances, 20 results; Yury Kudryashov)

### 32.72 Absolutely monotone functions

*Source:* `Mathlib.Analysis.Calculus.AbsolutelyMonotone` (123 lines; 1 definitions/instances, 6 results; Michael R. Douglas) · *cites* [widder1941]

- 32.72.1 Implementation
- 32.72.2 Closure properties

### 32.73 Iterated derivatives of analytic functions with power factors

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Analytic` (60 lines; 0 definitions/instances, 1 results; Michail Karatarakis)

### 32.74 Analyticity of local inverses

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.Analytic` (51 lines; 0 definitions/instances, 2 results; David Loeffler)

### 32.75 One-dimensional iterated derivatives

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.Lemmas` (516 lines; 0 definitions/instances, 64 results; Chris Birkbeck, Ruben Van de Velde)

- 32.75.1 Invariance of iterated derivatives under translation
- 32.75.2 Iterated derivatives of sums

### 32.76 Derivatives of `x ^ m`, `m : ℤ` within an open set

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.WithinZpow` (44 lines; 0 definitions/instances, 2 results; Chris Birkbeck)

### 32.77 Derivatives of polynomials

*Source:* `Mathlib.Analysis.Calculus.Deriv.Polynomial` (161 lines; 0 definitions/instances, 26 results; Sébastien Gouëzel, Eric Wieser)

- 32.77.1 Derivative of a polynomial

### 32.78 Bounds on higher derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Bounds` (575 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Floris van Doorn)

- 32.78.1 Quantitative bounds

### 32.79 Higher smoothness of polynomials

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Polynomial` (32 lines; 0 definitions/instances, 1 results; Geoffrey Irving)

### 32.80 Conformal maps between inner product spaces

*Source:* `Mathlib.Analysis.Calculus.Conformal.InnerProduct` (60 lines; 1 definitions/instances, 5 results; Yourong Zang)

### 32.81 The mean value inequality and equalities

*Source:* `Mathlib.Analysis.Calculus.MeanValue` (864 lines; 1 definitions/instances, 59 results; Sébastien Gouëzel, Yury Kudryashov)

- 32.81.1 One-dimensional fencing inequalities
- 32.81.2 Vector-valued functions `f : ℝ → E`
- 32.81.3 Vector-valued functions `f : E → G`
- 32.81.4 Vector-valued functions `f : E → F`. Strict differentiability.

### 32.82 Extending differentiability to the boundary

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Extend` (218 lines; 0 definitions/instances, 5 results; Sébastien Gouëzel)

### 32.83 Partial derivatives

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Partial` (106 lines; 0 definitions/instances, 2 results; A Tucker)

### 32.84 Higher differentiability over `ℝ` or `ℂ`

*Source:* `Mathlib.Analysis.Calculus.ContDiff.RCLike` (179 lines; 0 definitions/instances, 16 results; Sébastien Gouëzel, Floris van Doorn)

- 32.84.1 Results over `ℝ` or `ℂ`

### 32.85 Mean value theorem

*Source:* `Mathlib.Analysis.Calculus.Deriv.MeanValue` (537 lines; 0 definitions/instances, 36 results; Yury Kudryashov, Sébastien Gouëzel)

- 32.85.1 Functions `[a, b] → ℝ`.
- 32.85.2 Functions `f : E → ℝ`

### 32.86 Swapping limits and derivatives via uniform convergence

*Source:* `Mathlib.Analysis.Calculus.UniformLimitsDeriv` (525 lines; 0 definitions/instances, 17 results; Kevin H. Wilson)

- 32.86.1 `deriv` versions of above theorems

### 32.87 L'Hôpital's rule for 0/0 indeterminate forms

*Source:* `Mathlib.Analysis.Calculus.LHopital` (466 lines; 0 definitions/instances, 26 results; Anatole Dedecker)

- 32.87.1 Interval-based versions
- 32.87.2 Generic versions

### 32.88 The First- and Second-Derivative Tests

*Source:* `Mathlib.Analysis.Calculus.DerivativeTest` (415 lines; 0 definitions/instances, 39 results; Bjørn Kjos-Hanssen, Patrick Massot, Floris van Doorn, Jireh Loreaux, Eric Wieser,)

### 32.89 Logarithmic Derivatives

*Source:* `Mathlib.Analysis.Calculus.LogDeriv` (196 lines; 1 definitions/instances, 24 results; Chris Birkbeck)

### 32.90 Smoothness of series

*Source:* `Mathlib.Analysis.Calculus.SmoothSeries` (286 lines; 0 definitions/instances, 18 results; Sébastien Gouëzel)

- 32.90.1 Differentiability
- 32.90.2 Higher smoothness

### 32.91 Symmetry of the second derivative

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Symmetric` (617 lines; 3 definitions/instances, 31 results; Sébastien Gouëzel)

### 32.92 Vector fields in vector spaces

*Source:* `Mathlib.Analysis.Calculus.VectorField` (714 lines; 4 definitions/instances, 73 results; Sébastien Gouëzel)

- 32.92.1 The Lie bracket of vector fields in a vector space
- 32.92.2 The pullback of vector fields in a vector space

### 32.93 Inverse function theorem, `C^r` case

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.ContDiff` (79 lines; 2 definitions/instances, 5 results; Heather Macbeth)

### 32.94 Rolle's Theorem for polynomials

*Source:* `Mathlib.Analysis.Calculus.LocalExtr.Polynomial` (103 lines; 0 definitions/instances, 4 results; Benjamin Davidson, Yury Kudryashov)

### 32.95 Exterior derivative of a differential form on a normed space

*Source:* `Mathlib.Analysis.Calculus.DifferentialForm.Basic` (267 lines; 2 definitions/instances, 29 results; Yury G. Kudryashov, Sam Lindauer)

### 32.96 Evaluation of the derivative of differential forms on vector fields

*Source:* `Mathlib.Analysis.Calculus.DifferentialForm.VectorField` (198 lines; 0 definitions/instances, 4 results; Yury G. Kudryashov)

### 32.97 Derivatives on `WithLp`

*Source:* `Mathlib.Analysis.Calculus.FDeriv.WithLp` (104 lines; 0 definitions/instances, 12 results; Anatole Dedecker, Eric Wieser)

### 32.98 Continuously `k` times differentiable functions with pointwise Hölder continuous derivatives

*Source:* `Mathlib.Analysis.Calculus.ContDiffHolder.Pointwise` (273 lines; 1 definitions/instances, 27 results; Yury Kudryashov) · *cites* [Moreira2001]

### 32.99 Derivatives on `WithLp`

*Source:* `Mathlib.Analysis.Calculus.ContDiff.WithLp` (112 lines; 0 definitions/instances, 16 results; Anatole Dedecker, Eric Wieser)

### 32.100 Taylor series converges to function on whole ball

*Source:* `Mathlib.Analysis.Calculus.IteratedDeriv.ConvergenceOnBall` (66 lines; 0 definitions/instances, 2 results; Vasilii Nesterov)

### 32.101 Implicit function theorem

*Source:* `Mathlib.Analysis.Calculus.Implicit` (540 lines; 9 definitions/instances, 46 results; Yury Kudryashov)

- 32.101.1 General version
- 32.101.2 Case of a complemented kernel
- 32.101.3 Finite-dimensional case

### 32.102 Implicit function theorem — domain a product space

*Source:* `Mathlib.Analysis.Calculus.ImplicitFunction.ProdDomain` (140 lines; 2 definitions/instances, 8 results; A Tucker)

### 32.103 Quadratic forms are line (Gateaux) differentiable

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.QuadraticMap` (46 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 32.104 A lemma about `ApproximatesLinearOn` that needs `FiniteDimensional`

*Source:* `Mathlib.Analysis.Calculus.InverseFunctionTheorem.FiniteDimensional` (57 lines; 0 definitions/instances, 1 results; Sébastien Gouëzel)

### 32.105 Implicit function theorem — curried bivariate

*Source:* `Mathlib.Analysis.Calculus.ImplicitFunction.Bivariate` (85 lines; 1 definitions/instances, 5 results; A Tucker)

### 32.106 Implicit function theorem

*Source:* `Mathlib.Analysis.Calculus.ImplicitContDiff` (104 lines; 1 definitions/instances, 7 results; Winston Yin)

### 32.107 Infinitely smooth "bump" functions

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Basic` (216 lines; 7 definitions/instances, 23 results; Sébastien Gouëzel, Yury Kudryashov)

### 32.108 Higher differentiability in finite dimensions.

*Source:* `Mathlib.Analysis.Calculus.ContDiff.FiniteDimension` (85 lines; 0 definitions/instances, 6 results; Sébastien Gouëzel, Floris van Doorn)

- 32.108.1 Finite-dimensional results

### 32.109 Barycentric coordinates are smooth

*Source:* `Mathlib.Analysis.Calculus.AddTorsor.Coord` (27 lines; 0 definitions/instances, 1 results; Oliver Nash)

### 32.110 Gradient

*Source:* `Mathlib.Analysis.Calculus.Gradient.Basic` (402 lines; 5 definitions/instances, 65 results; Ziyu Wang, Chenyi Li, Sébastien Gouëzel, Penghao Yu, Zhipeng Cao)

- 32.110.1 Congruence properties of the Gradient
- 32.110.2 The Gradient of constant functions
- 32.110.3 Continuity of a function admitting a gradient

### 32.111 Derivative is measurable

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Measurable` (960 lines; 6 definitions/instances, 49 results; Sébastien Gouëzel, Yury Kudryashov)

- 32.111.1 Implementation

### 32.112 Measurability of the line derivative

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.Measurable` (113 lines; 0 definitions/instances, 10 results; Sébastien Gouëzel)

### 32.113 Derivative of the absolute value

*Source:* `Mathlib.Analysis.Calculus.Deriv.Abs` (209 lines; 0 definitions/instances, 45 results; Etienne Marion)

### 32.114 Differentiability of the norm in a real normed vector space

*Source:* `Mathlib.Analysis.Calculus.FDeriv.Norm` (202 lines; 0 definitions/instances, 17 results; Etienne Marion)

### 32.115 Smooth bump functions in inner product spaces

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.InnerProduct` (62 lines; 2 definitions/instances, 0 results; Sébastien Gouëzel, Yury Kudryashov)

### 32.116 Differentiability of monotone functions

*Source:* `Mathlib.Analysis.Calculus.Monotone` (247 lines; 0 definitions/instances, 6 results; Sébastien Gouëzel)

### 32.117 Normed bump function

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Normed` (156 lines; 1 definitions/instances, 20 results; Floris van Doorn)

### 32.118 Derivatives of integrals depending on parameters

*Source:* `Mathlib.Analysis.Calculus.ParametricIntegral` (592 lines; 0 definitions/instances, 14 results; Patrick Massot)

### 32.119 Derivatives of interval integrals depending on parameters

*Source:* `Mathlib.Analysis.Calculus.ParametricIntervalIntegral` (184 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 32.120 Differentiability of a convolution of functions

*Source:* `Mathlib.Analysis.Calculus.ContDiff.Convolution` (439 lines; 0 definitions/instances, 12 results; Floris van Doorn)

### 32.121 Taylor's formula with an integral remainder in higher dimensions

*Source:* `Mathlib.Analysis.Calculus.TaylorIntegral` (139 lines; 0 definitions/instances, 3 results; Moritz Doll)

### 32.122 Derivatives of parametric circle integrals

*Source:* `Mathlib.Analysis.Calculus.ParametricCircleIntegral` (165 lines; 0 definitions/instances, 7 results; Jireh Loreaux)

### 32.123 Taylor's theorem

*Source:* `Mathlib.Analysis.Calculus.Taylor` (566 lines; 3 definitions/instances, 25 results; Moritz Doll)

- 32.123.1 Taylor's theorem with mean value type remainder estimate

### 32.124 Bump functions in finite-dimensional vector spaces

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.FiniteDimension` (565 lines; 5 definitions/instances, 26 results; Sébastien Gouëzel)

### 32.125 Convolution with a bump function

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.Convolution` (133 lines; 0 definitions/instances, 6 results; Floris van Doorn)

### 32.126 Density of smooth functions in the space of continuous functions

*Source:* `Mathlib.Analysis.Calculus.BumpFunction.SmoothApprox` (77 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 32.127 Integration by parts for line derivatives

*Source:* `Mathlib.Analysis.Calculus.LineDeriv.IntegrationByParts` (236 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

### 32.128 The Logarithmic derivative of an infinite product

*Source:* `Mathlib.Analysis.Calculus.LogDerivUniformlyOn` (35 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 32.129 Rademacher's theorem: a Lipschitz function is differentiable almost everywhere

*Source:* `Mathlib.Analysis.Calculus.Rademacher` (405 lines; 0 definitions/instances, 17 results; Sébastien Gouëzel) · *cites* [Federer1996]

- 32.129.1 Implementation
- 32.129.2 Step 1: A Lipschitz function is ae differentiable in any given direction
- 32.129.3 Step 2: the ae line derivative is linear
- 32.129.4 Step 3: construct the derivative using the line derivatives along a basis

## 33. Mellin inversion formula

### 33.1 Mellin inversion formula

*Source:* `Mathlib.Analysis.MellinInversion` (126 lines; 0 definitions/instances, 7 results; Lawrence Wu)

## 34. Meromorphic

### 34.1 Meromorphic functions

*Source:* `Mathlib.Analysis.Meromorphic.Basic` (932 lines; 3 definitions/instances, 118 results; David Loeffler, Stefan Kebekus)

- 34.1.1 Composition with an analytic function

### 34.2 Orders of Meromorphic Functions

*Source:* `Mathlib.Analysis.Meromorphic.Order` (1080 lines; 1 definitions/instances, 71 results; David Loeffler, Stefan Kebekus)

- 34.2.1 Order at a Point: Definition and Characterization
- 34.2.2 Order at a Point: Behaviour under Ring Operations
- 34.2.3 Level Sets of the Order Function
- 34.2.4 Order at a Point: Behaviour under Composition
- 34.2.5 Order at a Point of the Derivative

### 34.3 Principles of Isolated Zeros and Identity Principles for Meromorphic Functions

*Source:* `Mathlib.Analysis.Meromorphic.IsolatedZeros` (154 lines; 0 definitions/instances, 8 results; Stefan Kebekus)

- 34.3.1 Principles of Isolated Zeros
- 34.3.2 Identity Principles

### 34.4 Meromorphic API for the Logarithmic Derivative

*Source:* `Mathlib.Analysis.Meromorphic.LogDeriv` (184 lines; 0 definitions/instances, 10 results; Stefan Kebekus)

- 34.4.1 Arithmetic on Codiscrete Sets

### 34.5 Meromorphic Functions over the Real and Complex Numbers

*Source:* `Mathlib.Analysis.Meromorphic.RCLike` (59 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

### 34.6 The Trailing Coefficient of a Meromorphic Function

*Source:* `Mathlib.Analysis.Meromorphic.TrailingCoefficient` (557 lines; 1 definitions/instances, 35 results; Stefan Kebekus)

- 34.6.1 Characterization of the Trailing Coefficient
- 34.6.2 Elementary Properties
- 34.6.3 Congruence Lemma
- 34.6.4 Behavior under Arithmetic Operations
- 34.6.5 Behavior under Composition

### 34.7 The Divisor of a meromorphic function

*Source:* `Mathlib.Analysis.Meromorphic.Divisor` (530 lines; 1 definitions/instances, 41 results; Stefan Kebekus)

- 34.7.1 Definition of the Divisor
- 34.7.2 Support Properties
- 34.7.3 Congruence Lemmas
- 34.7.4 Divisors of Analytic Functions
- 34.7.5 Behavior under Standard Operations

### 34.8 Normal form of meromorphic functions and continuous extension

*Source:* `Mathlib.Analysis.Meromorphic.NormalForm` (924 lines; 4 definitions/instances, 66 results; Stefan Kebekus)

- 34.8.1 Normal form of meromorphic functions at a given point
- 34.8.2 Definition and characterizations
- 34.8.3 Relation to other properties of functions
- 34.8.4 Vanishing and order
- 34.8.5 Local nature of the definition and local identity theorem
- 34.8.6 Criteria to guarantee normal form
- 34.8.7 Continuous extension and conversion to normal form
- 34.8.8 Normal form of meromorphic functions on a given set
- 34.8.9 Definition
- 34.8.10 Relation to other properties of functions
- 34.8.11 Divisors and zeros of meromorphic functions in normal form.
- 34.8.12 Criteria to guarantee normal form
- 34.8.13 Continuous extension and conversion to normal form

### 34.9 Factorized Rational Functions

*Source:* `Mathlib.Analysis.Meromorphic.FactorizedRational` (491 lines; 1 definitions/instances, 27 results; Stefan Kebekus)

- 34.9.1 Elementary Properties of Factorized Rational Functions
- 34.9.2 Orders and Divisors of Factorized Rational Functions
- 34.9.3 Logarithm of the Norm of Factorized Rational Functions
- 34.9.4 Elimination of Zeros and Poles

### 34.10 The Gamma function is meromorphic

*Source:* `Mathlib.Analysis.Meromorphic.Complex` (35 lines; 0 definitions/instances, 3 results; Miyahara Kō)

## 35. Normed

### 35.1 Group seminorms

*Source:* `Mathlib.Analysis.Normed.Group.Seminorm` (865 lines; 58 definitions/instances, 59 results; María Inés de Frutos-Fernández, Yaël Dillies) · *cites* [schaefer1966]

- 35.1.1 Seminorms
- 35.1.2 Norms

### 35.2 (Semi)normed groups: definitions

*Source:* `Mathlib.Analysis.Normed.Group.Defs` (493 lines; 39 definitions/instances, 8 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 35.2.1 Notes

### 35.3 (Semi)normed groups: basic theory

*Source:* `Mathlib.Analysis.Normed.Group.Basic` (1314 lines; 7 definitions/instances, 190 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 35.3.1 `positivity` extensions

### 35.4 Indicator function and (e)norm

*Source:* `Mathlib.Analysis.Normed.Group.Indicator` (91 lines; 0 definitions/instances, 9 results; Zhouhang Zhou, Yury Kudryashov)

### 35.5 Norms on `ℝ` and `ℝ≥0`

*Source:* `Mathlib.Analysis.Normed.Group.Real` (190 lines; 5 definitions/instances, 31 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.6 Constructing (semi)normed groups from (semi)normed homs

*Source:* `Mathlib.Analysis.Normed.Order.Hom.Basic` (84 lines; 4 definitions/instances, 4 results; Yakov Pechersky)

### 35.7 Subgroups of normed (semi)groups

*Source:* `Mathlib.Analysis.Normed.Group.Subgroup` (115 lines; 8 definitions/instances, 3 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 35.7.1 Subgroups of normed groups
- 35.7.2 Subgroup classes of normed groups

### 35.8 Product of normed groups and other constructions

*Source:* `Mathlib.Analysis.Normed.Group.Constructions` (585 lines; 38 definitions/instances, 58 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 35.8.1 `PUnit`
- 35.8.2 `ULift`
- 35.8.3 `Additive`, `Multiplicative`
- 35.8.4 Order dual
- 35.8.5 Binary product of normed groups
- 35.8.6 Finite product of normed groups
- 35.8.7 Multiplicative opposite

### 35.9 Constructing nonarchimedean (ultrametric) normed groups from nonarchimedean normed homs

*Source:* `Mathlib.Analysis.Normed.Order.Hom.Ultra` (43 lines; 0 definitions/instances, 1 results; Yakov Pechersky)

### 35.10 Cocompact maps in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.CocompactMap` (65 lines; 0 definitions/instances, 3 results; Moritz Doll)

### 35.11 ℤ as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Int` (68 lines; 1 definitions/instances, 7 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.12 ℚ as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Rat` (36 lines; 1 definitions/instances, 2 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.13 M-structure

*Source:* `Mathlib.Analysis.Normed.Module.MStructure` (304 lines; 13 definitions/instances, 17 results; Christopher Hoskin) · *cites* [alfseneffros1972], [behrends1979], [harmandwernerwerner1993]

- 35.13.1 TODO (Motivational background)

### 35.14 Continuity of the norm on (semi)normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Continuity` (467 lines; 4 definitions/instances, 50 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.15 Boundedness in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Bounded` (175 lines; 0 definitions/instances, 20 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.16 The `WithLp` type synonym

*Source:* `Mathlib.Analysis.Normed.Lp.WithLp` (313 lines; 19 definitions/instances, 46 results; Eric Wieser)

### 35.17 Submodules of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Submodule` (80 lines; 4 definitions/instances, 4 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

### 35.18 Normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.Basic` (1176 lines; 94 definitions/instances, 72 results; Patrick Massot, Johannes Hölzl)

- 35.18.1 Induced normed structures

### 35.19 Normed division rings and fields

*Source:* `Mathlib.Analysis.Normed.Field.Basic` (407 lines; 19 definitions/instances, 32 results; Patrick Massot, Johannes Hölzl)

- 35.19.1 Induced normed structures

### 35.20 Transfer normed algebraic structures across `Equiv`s

*Source:* `Mathlib.Analysis.Normed.Ring.TransferInstance` (41 lines; 2 definitions/instances, 0 results; Salvatore Mercuri)

### 35.21 Transfer normed algebraic structures across `Equiv`s

*Source:* `Mathlib.Analysis.Normed.Field.TransferInstance` (36 lines; 1 definitions/instances, 0 results; Salvatore Mercuri)

### 35.22 `WithAbs` type synonym

*Source:* `Mathlib.Analysis.Normed.Ring.WithAbs` (341 lines; 29 definitions/instances, 51 results; Salvatore Mercuri)

### 35.23 Torsors of additive normed group actions.

*Source:* `Mathlib.Analysis.Normed.Group.AddTorsor` (278 lines; 13 definitions/instances, 26 results; Joseph Myers, Yury Kudryashov)

### 35.24 Normed groups are uniform groups

*Source:* `Mathlib.Analysis.Normed.Group.Uniform` (541 lines; 7 definitions/instances, 73 results; Patrick Massot, Johannes Hölzl, Yaël Dillies)

- 35.24.1 SeparationQuotient

### 35.25 Negation on spheres and balls

*Source:* `Mathlib.Analysis.Normed.Group.BallSphere` (57 lines; 6 definitions/instances, 3 results; Yury Kudryashov, Heather Macbeth)

### 35.26 Radial functions

*Source:* `Mathlib.Analysis.Normed.Group.RadialFunction` (81 lines; 2 definitions/instances, 8 results; Sidharth Hariharan)

### 35.27 Lemmas for `IsBoundedSMul` over normed additive groups

*Source:* `Mathlib.Analysis.Normed.MulAction` (250 lines; 13 definitions/instances, 21 results; Eric Wieser)

### 35.28 Normed groups homomorphisms

*Source:* `Mathlib.Analysis.Normed.Group.Hom` (876 lines; 42 definitions/instances, 96 results; Johan Commelin)

- 35.28.1 The operator norm
- 35.28.2 Addition of normed group homs
- 35.28.3 The zero normed group hom
- 35.28.4 The identity normed group hom
- 35.28.5 The negation of a normed group hom
- 35.28.6 Subtraction of normed group homs
- 35.28.7 Scalar actions on normed group homs
- 35.28.8 Normed group structure on normed group homs
- 35.28.9 Module structure on normed group homs
- 35.28.10 Composition of normed group homs
- 35.28.11 Kernel
- 35.28.12 Range

### 35.29 Infinite sums in (semi)normed groups

*Source:* `Mathlib.Analysis.Normed.Group.InfiniteSum` (227 lines; 0 definitions/instances, 25 results; Sébastien Gouëzel, Heather Macbeth, Johannes Hölzl, Yury Kudryashov)

### 35.30 Lifts of maps to separation quotients of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.SeparationQuotient` (147 lines; 3 definitions/instances, 8 results; Yoh Tanimoto)

### 35.31 Continuity of series of functions

*Source:* `Mathlib.Analysis.Normed.Group.FunctionSeries` (130 lines; 0 definitions/instances, 9 results; Sébastien Gouëzel)

### 35.32 Completion of a normed group

*Source:* `Mathlib.Analysis.Normed.Group.Completion` (65 lines; 2 definitions/instances, 3 results; Johan Commelin)

### 35.33 Ultrametric norms

*Source:* `Mathlib.Analysis.Normed.Group.Ultra` (416 lines; 3 definitions/instances, 35 results; Yakov Pechersky, David Loeffler)

### 35.34 Normed lattice ordered groups

*Source:* `Mathlib.Analysis.Normed.Order.Lattice` (200 lines; 10 definitions/instances, 18 results; Christopher Hoskin) · *cites* [MeyerNieberg1991]

### 35.35 Completion of normed group homs

*Source:* `Mathlib.Analysis.Normed.Group.HomCompletion` (215 lines; 4 definitions/instances, 20 results; Patrick Massot)

- 35.35.1 Main definitions and results:

### 35.36 Finite order elements in normed rings.

*Source:* `Mathlib.Analysis.Normed.Ring.Finite` (43 lines; 0 definitions/instances, 2 results; Patrick Massot, Johannes Hölzl)

### 35.37 The null subgroup in a seminormed commutative group

*Source:* `Mathlib.Analysis.Normed.Group.NullSubmodule` (73 lines; 2 definitions/instances, 4 results; Yoh Tanimoto)

### 35.38 Simplices in torsors over normed spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.Simplex` (185 lines; 3 definitions/instances, 9 results; Joseph Myers)

### 35.39 Normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.Lemmas` (278 lines; 20 definitions/instances, 10 results; Patrick Massot, Johannes Hölzl)

### 35.40 The integers as normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.Int` (61 lines; 0 definitions/instances, 6 results; Johan Commelin)

### 35.41 Ultrametric norms on rings where the norm of one is one

*Source:* `Mathlib.Analysis.Normed.Ring.Ultra` (94 lines; 0 definitions/instances, 6 results; Yakov Pechersky)

### 35.42 Conditions to have an ultrametric norm on a division ring

*Source:* `Mathlib.Analysis.Normed.Field.Ultra` (144 lines; 0 definitions/instances, 6 results; Yakov Pechersky)

### 35.43 Tannery's theorem

*Source:* `Mathlib.Analysis.Normed.Group.Tannery` (92 lines; 0 definitions/instances, 2 results; David Loeffler)

### 35.44 (Semi-)linear isometries

*Source:* `Mathlib.Analysis.Normed.Operator.LinearIsometry` (1158 lines; 50 definitions/instances, 184 results; Yury Kudryashov, Frédéric Dupuis, Heather Macbeth)

### 35.45 Multiplying two infinite sums in a normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.InfiniteSum` (181 lines; 0 definitions/instances, 17 results; Anatole Dedecker)

- 35.45.1 Arbitrary index types
- 35.45.2 `ℕ`-indexed families (Cauchy product)

### 35.46 A normed field is a completable topological field

*Source:* `Mathlib.Analysis.Normed.Field.Instances` (39 lines; 1 definitions/instances, 0 results; Michael Stoll, Patrick Massot, Anatole Dedecker)

### 35.47 Normed fields

*Source:* `Mathlib.Analysis.Normed.Field.Lemmas` (310 lines; 6 definitions/instances, 26 results; Patrick Massot, Johannes Hölzl)

### 35.48 Algebraic structures on unit balls and spheres

*Source:* `Mathlib.Analysis.Normed.Field.UnitBall` (279 lines; 33 definitions/instances, 19 results; Yury Kudryashov, Heather Macbeth)

- 35.48.1 Algebraic structures on `Metric.ball 0 1`
- 35.48.2 Algebraic instances for `Metric.closedBall 0 1`
- 35.48.3 Algebraic instances on the unit sphere

### 35.49 Normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.Basic` (829 lines; 66 definitions/instances, 29 results; Patrick Massot, Johannes Hölzl)

- 35.49.1 Structures for constructing new normed spaces

### 35.50 Basic facts about real (semi)normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Real` (162 lines; 1 definitions/instances, 18 results; Yury Kudryashov, Patrick Massot, Eric Wieser, Yaël Dillies)

### 35.51 Homeomorphism between a normed space and sphere times `(0, +∞)`

*Source:* `Mathlib.Analysis.Normed.Module.Ball.RadialEquiv` (105 lines; 2 definitions/instances, 1 results; Yury Kudryashov)

### 35.52 Transfer normed algebraic structures across `Equiv`s or `AddEquiv`s

*Source:* `Mathlib.Analysis.Normed.Module.TransferInstance` (56 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 35.53 Multiplicative actions of/on balls and spheres

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Action` (195 lines; 32 definitions/instances, 2 results; Yury Kudryashov, Heather Macbeth)

### 35.54 Transfer normed algebraic structures from `α` to `Shrink α`

*Source:* `Mathlib.Analysis.Normed.Module.Shrink` (37 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 35.55 Constructions of continuous linear maps between (semi-)normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.ContinuousLinearMap` (195 lines; 6 definitions/instances, 12 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

- 35.55.1 General constructions
- 35.55.2 Homotheties

### 35.56 Normed algebra preserves ultrametricity

*Source:* `Mathlib.Analysis.Normed.Algebra.Ultra` (54 lines; 0 definitions/instances, 3 results; Jiedong Jiang)

### 35.57 Completeness of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Completeness` (94 lines; 0 definitions/instances, 4 results; Frédéric Dupuis) · *cites* [bergh_lofstrom_1976]

### 35.58 Further lemmas about normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Lemmas` (69 lines; 0 definitions/instances, 3 results; Patrick Massot)

### 35.59 Rays in a real normed vector space

*Source:* `Mathlib.Analysis.Normed.Module.Ray` (110 lines; 0 definitions/instances, 12 results; Yury Kudryashov, Yaël Dillies)

### 35.60 (Local) maximums in a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Extr` (91 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 35.61 Properties of pointwise addition of sets in normed groups

*Source:* `Mathlib.Analysis.Normed.Group.Pointwise` (315 lines; 0 definitions/instances, 58 results; Sébastien Gouëzel, Yaël Dillies)

### 35.62 Normalized vector

*Source:* `Mathlib.Analysis.Normed.Module.Normalize` (94 lines; 1 definitions/instances, 13 results; Ilmārs Cīrulis, Alex Meiburg)

### 35.63 Conformal Linear Maps

*Source:* `Mathlib.Analysis.Normed.Operator.Conformal` (96 lines; 1 definitions/instances, 8 results; Yourong Zang)

- 35.63.1 Warning

### 35.64 The span of a single vector

*Source:* `Mathlib.Analysis.Normed.Module.Span` (120 lines; 3 definitions/instances, 7 results; Moritz Doll)

### 35.65 Proper nontrivially normed fields

*Source:* `Mathlib.Analysis.Normed.Field.ProperSpace` (54 lines; 0 definitions/instances, 1 results; Yakov Pechersky)

### 35.66 Seminorms

*Source:* `Mathlib.Analysis.Normed.Module.Seminorm.Basic` (1315 lines; 34 definitions/instances, 143 results; Jean Lo, Yaël Dillies, Moritz Doll) · *cites* [schaefer1966]

- 35.66.1 Seminorm ball
- 35.66.2 Continuity criteria for seminorms

### 35.67 Affine isometries

*Source:* `Mathlib.Analysis.Normed.Affine.Isometry` (904 lines; 39 definitions/instances, 143 results; Heather Macbeth)

### 35.68 Mazur-Ulam Theorem

*Source:* `Mathlib.Analysis.Normed.Affine.MazurUlam` (156 lines; 3 definitions/instances, 8 results; Yury Kudryashov) · *cites* [Vaisala_2003]

### 35.69 Upper/lower/order-connected sets in normed groups

*Source:* `Mathlib.Analysis.Normed.Order.UpperLower` (247 lines; 0 definitions/instances, 22 results; Yaël Dillies)

- 35.69.1 `ℝⁿ`

### 35.70 The norm as a seminorm

*Source:* `Mathlib.Analysis.Normed.Module.Seminorm.Norm` (106 lines; 1 definitions/instances, 11 results; Yaël Dillies, Anatole Dedecker)

### 35.71 Properties of pointwise scalar multiplication of sets in normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Pointwise` (393 lines; 0 definitions/instances, 49 results; Sébastien Gouëzel, Yaël Dillies)

### 35.72 The category of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp` (412 lines; 36 definitions/instances, 44 results; Johan Commelin, Riccardo Brasca)

### 35.73 Torsors of normed space actions.

*Source:* `Mathlib.Analysis.Normed.Affine.AddTorsor` (354 lines; 2 definitions/instances, 48 results; Joseph Myers, Yury Kudryashov)

### 35.74 (Local) homeomorphism between a normed space and a ball

*Source:* `Mathlib.Analysis.Normed.Module.Ball.Homeomorph` (160 lines; 4 definitions/instances, 10 results; Yury Kudryashov, Oliver Nash)

### 35.75 Ceva's theorem.

*Source:* `Mathlib.Analysis.Normed.Affine.Ceva` (60 lines; 0 definitions/instances, 2 results; Joseph Myers)

### 35.76 Extending a backward bound on a normed group homomorphism from a dense set

*Source:* `Mathlib.Analysis.Normed.Group.ControlledClosure` (128 lines; 0 definitions/instances, 2 results; Patrick Massot)

### 35.77 The group of units of a complete normed ring

*Source:* `Mathlib.Analysis.Normed.Ring.Units` (236 lines; 3 definitions/instances, 20 results; Heather Macbeth)

### 35.78 Quotients of seminormed groups

*Source:* `Mathlib.Analysis.Normed.Group.Quotient` (524 lines; 21 definitions/instances, 33 results; Patrick Massot, Riccardo Brasca)

- 35.78.1 Submodules and ideals

### 35.79 Compact operators

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.Basic` (466 lines; 3 definitions/instances, 40 results; Anatole Dedecker) · *cites* [bourbaki2023]

### 35.80 Completions of normed groups

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp.Completion` (111 lines; 7 definitions/instances, 5 results; Riccardo Brasca, Johan Commelin)

- 35.80.1 Projects

### 35.81 Metric properties of convex sets in normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.Convex` (233 lines; 1 definitions/instances, 24 results; Alexander Bentkamp, Yury Kudryashov)

### 35.82 Operator norm on the space of continuous linear maps

*Source:* `Mathlib.Analysis.Normed.Operator.Basic` (520 lines; 13 definitions/instances, 56 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.83 Operator norm as an `NNNorm`

*Source:* `Mathlib.Analysis.Normed.Operator.NNNorm` (275 lines; 0 definitions/instances, 34 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.84 Operator norm: bilinear maps

*Source:* `Mathlib.Analysis.Normed.Operator.Bilinear` (536 lines; 17 definitions/instances, 52 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.85 Asymptotic statements about the operator norm

*Source:* `Mathlib.Analysis.Normed.Operator.Asymptotics` (87 lines; 0 definitions/instances, 10 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.86 Operators on complete normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Completeness` (168 lines; 2 definitions/instances, 8 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.87 Operator norm for maps on normed spaces

*Source:* `Mathlib.Analysis.Normed.Operator.NormedSpace` (470 lines; 7 definitions/instances, 40 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

- 35.87.1 Composition with isometries

### 35.88 Operator norm: Cartesian products

*Source:* `Mathlib.Analysis.Normed.Operator.Prod` (178 lines; 2 definitions/instances, 11 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.89 Results about operator norms in normed algebras

*Source:* `Mathlib.Analysis.Normed.Operator.Mul` (311 lines; 8 definitions/instances, 34 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo)

### 35.90 Norm on the continuous affine maps between normed vector spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.ContinuousAffineMap` (150 lines; 8 definitions/instances, 9 results; Oliver Nash)

### 35.91 The Banach-Steinhaus theorem: Uniform Boundedness Principle

*Source:* `Mathlib.Analysis.Normed.Operator.BanachSteinhaus` (58 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 35.92 Extension of continuous linear maps on Banach spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Extend` (424 lines; 7 definitions/instances, 28 results; Moritz Doll, Zhouhang Zhou)

### 35.93 Operator norm on the space of continuous multilinear maps

*Source:* `Mathlib.Analysis.Normed.Module.Multilinear.Basic` (1308 lines; 33 definitions/instances, 92 results; Sébastien Gouëzel, Sophie Morel, Yury Kudryashov)

- 35.93.1 Type variables
- 35.93.2 Continuity properties of multilinear maps
- 35.93.3 Continuous multilinear maps

### 35.94 Unitization norms

*Source:* `Mathlib.Analysis.Normed.Algebra.Unitization` (341 lines; 13 definitions/instances, 31 results; Jireh Loreaux)

### 35.95 The additive circle as a normed group

*Source:* `Mathlib.Analysis.Normed.Group.AddCircle` (228 lines; 1 definitions/instances, 16 results; Oliver Nash)

### 35.96 Normed space structure on the completion of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Completion` (132 lines; 9 definitions/instances, 3 results; Yury Kudryashov)

- 35.96.1 Real scalars on a complete normed `ℚ`-algebra

### 35.97 Currying and uncurrying continuous multilinear maps

*Source:* `Mathlib.Analysis.Normed.Module.Multilinear.Curry` (679 lines; 18 definitions/instances, 47 results; Sébastien Gouëzel)

- 35.97.1 Type variables
- 35.97.2 Currying a variable in the middle

### 35.98 Projective seminorm on the tensor of a finite family of normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.PiTensorProduct.ProjectiveSeminorm` (336 lines; 12 definitions/instances, 28 results; Sophie Morel, David Gross, Davood Haji Taghi Tehrani)

### 35.99 Kernels and cokernels in SemiNormedGrp₁ and SemiNormedGrp

*Source:* `Mathlib.Analysis.Normed.Group.SemiNormedGrp.Kernels` (336 lines; 18 definitions/instances, 19 results; Riccardo Brasca, Johan Commelin, Kim Morrison)

### 35.100 Injective seminorm on the tensor of a finite family of normed spaces.

*Source:* `Mathlib.Analysis.Normed.Module.PiTensorProduct.InjectiveSeminorm` (195 lines; 1 definitions/instances, 6 results; Sophie Morel)

### 35.101 Operator norm on the space of continuous alternating maps

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Basic` (679 lines; 16 definitions/instances, 61 results; Sébastien Gouëzel, Yury Kudryashov, Heather Macbeth, Patrick Massot)

- 35.101.1 Type variables
- 35.101.2 Continuity properties of alternating maps
- 35.101.3 Continuous alternating maps

### 35.102 Banach open mapping theorem

*Source:* `Mathlib.Analysis.Normed.Operator.Banach` (646 lines; 13 definitions/instances, 40 results; Sébastien Gouëzel)

- 35.102.1 Proof of the Banach open mapping theorem
- 35.102.2 Applications of the Banach open mapping theorem

### 35.103 Currying continuous alternating forms

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Curry` (103 lines; 2 definitions/instances, 10 results; Yury Kudryashov, Eric Wieser)

### 35.104 ZeroAtInftyContinuousMapClass in normed additive groups

*Source:* `Mathlib.Analysis.Normed.Group.ZeroAtInfty` (58 lines; 0 definitions/instances, 2 results; Moritz Doll)

### 35.105 Normed spaces over R or C

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Basic` (120 lines; 0 definitions/instances, 9 results; Kalle Kytölä)

### 35.106 Applications of the Hausdorff distance in normed spaces

*Source:* `Mathlib.Analysis.Normed.Module.RieszLemma` (139 lines; 0 definitions/instances, 4 results; Jean Lo, Yury Kudryashov)

### 35.107 Norm properties of the extension of continuous `ℝ`-linear functionals to `𝕜`-linear functionals

*Source:* `Mathlib.Analysis.Normed.Module.RCLike.Extend` (109 lines; 2 definitions/instances, 7 results; Ruben Van de Velde)

### 35.108 Bounded linear maps

*Source:* `Mathlib.Analysis.Normed.Operator.BoundedLinearMaps` (572 lines; 7 definitions/instances, 62 results; Patrick Massot, Johannes Hölzl)

- 35.108.1 The set of continuous linear equivalences between two Banach spaces is open

### 35.109 The logarithm in a topological algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Logarithm` (199 lines; 2 definitions/instances, 18 results; Kevin Buzzard)

### 35.110 Complemented subspaces of Banach spaces

*Source:* `Mathlib.Analysis.Normed.Module.Complemented` (149 lines; 3 definitions/instances, 12 results; Yury Kudryashov, Sharvil Kesarwani)

### 35.111 Uncurrying continuous alternating maps

*Source:* `Mathlib.Analysis.Normed.Module.Alternating.Uncurry.Fin` (245 lines; 3 definitions/instances, 17 results; Yury Kudryashov)

### 35.112 Seminorms and norms on rings

*Source:* `Mathlib.Analysis.Normed.Unbundled.RingSeminorm` (490 lines; 33 definitions/instances, 23 results; María Inés de Frutos-Fernández, Yaël Dillies)

### 35.113 seminormFromBounded

*Source:* `Mathlib.Analysis.Normed.Unbundled.SeminormFromBounded` (392 lines; 3 definitions/instances, 22 results; María Inés de Frutos-Fernández)

### 35.114 The Gelfand radius in a normed ring

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandRadius` (235 lines; 1 definitions/instances, 26 results; Thomas Browning)

### 35.115 smoothingSeminorm

*Source:* `Mathlib.Analysis.Normed.Unbundled.SmoothingSeminorm` (642 lines; 4 definitions/instances, 29 results; María Inés de Frutos-Fernández)

### 35.116 Exponential in a Banach algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Exponential` (696 lines; 4 definitions/instances, 88 results; Anatole Dedecker, Eric Wieser, Yuyang Zhao)

- 35.116.1 General case
- 35.116.2 `𝕂 = ℝ` or `𝕂 = ℂ`

### 35.117 Algebra norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.AlgebraNorm` (241 lines; 17 definitions/instances, 13 results; María Inés de Frutos-Fernández)

### 35.118 SeminormFromConst

*Source:* `Mathlib.Analysis.Normed.Unbundled.SeminormFromConst` (250 lines; 5 definitions/instances, 24 results; María Inés de Frutos-Fernández)

### 35.119 Equivalent power-multiplicative norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulFaithful` (103 lines; 0 definitions/instances, 4 results; María Inés de Frutos-Fernández)

### 35.120 `L^p` distance on products of two metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.ProdLp` (1288 lines; 47 definitions/instances, 112 results; Moritz Doll, Sébastien Gouëzel, Jireh Loreaux)

- 35.120.1 Definition of `edist`, `dist` and `norm` on `WithLp p (α × β)`
- 35.120.2 The uniformity on finite `L^p` products is the product uniformity
- 35.120.3 Instances on `L^p` products
- 35.120.4 `L^p` distance on a product space

### 35.121 Direct sum of metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.Finsupp` (106 lines; 4 definitions/instances, 3 results; Yaël Dillies)

### 35.122 Unitization equipped with the $L^1$ norm

*Source:* `Mathlib.Analysis.Normed.Algebra.UnitizationL1` (162 lines; 11 definitions/instances, 9 results; Jireh Loreaux)

### 35.123 ℓp space

*Source:* `Mathlib.Analysis.Normed.Lp.lpSpace` (1421 lines; 54 definitions/instances, 117 results; Heather Macbeth, Jireh Loreaux)

- 35.123.1 Implementation
- 35.123.2 `Memℓp` predicate
- 35.123.3 lp space

### 35.124 Connectedness of subsets of vector spaces

*Source:* `Mathlib.Analysis.Normed.Module.Connected` (273 lines; 1 definitions/instances, 25 results; Sébastien Gouëzel)

### 35.125 Approximate roots and polynomials in a normed field

*Source:* `Mathlib.Analysis.Normed.Field.Approximation` (171 lines; 0 definitions/instances, 3 results; Jiedong Jiang)

### 35.126 `L^p` distance on finite products of metric spaces

*Source:* `Mathlib.Analysis.Normed.Lp.PiLp` (1360 lines; 41 definitions/instances, 115 results; Sébastien Gouëzel, Jireh Loreaux)

- 35.126.1 Definition of `edist`, `dist` and `norm` on `PiLp`
- 35.126.2 The uniformity on finite `L^p` products is the product uniformity
- 35.126.3 Instances on finite `L^p` products
- 35.126.4 `L^p` distance on a product space

### 35.127 Basis.norm

*Source:* `Mathlib.Analysis.Normed.Unbundled.FiniteExtension` (244 lines; 1 definitions/instances, 9 results; María Inés de Frutos-Fernández)

### 35.128 Hölder's inequality for `lp` spaces

*Source:* `Mathlib.Analysis.Normed.Lp.lpHolder` (288 lines; 5 definitions/instances, 13 results; Jireh Loreaux)

### 35.129 Schauder Bases and Generalized Bases

*Source:* `Mathlib.Analysis.Normed.Module.Bases` (559 lines; 14 definitions/instances, 32 results; Michał Świętek) · *cites* [Albiac_Kalton_2016], [Singer_1970], [MartiJurg1969]

- 35.129.1 Overview
- 35.129.2 Unconditional Schauder bases
- 35.129.3 ℕ-indexed Schauder bases with conditional convergence
- 35.129.4 Construction of Schauder basis

### 35.130 Triviality of power-multiplicative algebra norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulTrivial` (74 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 35.131 Results on `TrivSqZeroExt R M` related to the norm

*Source:* `Mathlib.Analysis.Normed.Algebra.TrivSqZeroExt` (337 lines; 10 definitions/instances, 18 results; Eric Wieser)

- 35.131.1 The $ℓ^1$ norm on the trivial square zero extension

### 35.132 Results on `DualNumber R` related to the norm

*Source:* `Mathlib.Analysis.Normed.Algebra.DualNumber` (45 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 35.133 Measurable space structure on `WithLp`

*Source:* `Mathlib.Analysis.Normed.Lp.MeasurableSpace` (82 lines; 4 definitions/instances, 6 results; Etienne Marion)

### 35.134 algNormOfAlgEquiv and invariantExtension

*Source:* `Mathlib.Analysis.Normed.Unbundled.InvariantExtension` (152 lines; 2 definitions/instances, 8 results; María Inés de Frutos-Fernández)

### 35.135 Equivalences among $L^p$ spaces

*Source:* `Mathlib.Analysis.Normed.Lp.LpEquiv` (195 lines; 8 definitions/instances, 16 results; Jireh Loreaux)

### 35.136 Spectral theory of compact operators

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.FredholmAlternative` (231 lines; 0 definitions/instances, 4 results; Bhavik Mehta)

### 35.137 Strict linear maps with closed range are closed under finite-rank perturbation

*Source:* `Mathlib.Analysis.Normed.Operator.Perturbation.StrictByFinite` (356 lines; 0 definitions/instances, 9 results; Anatole Dedecker) · *cites* [bourbaki2023]

- 35.137.1 Proof of `ContinuousLinearMap.isStrictMap_isClosed_range_iff_restrict`
- 35.137.2 Step 1
- 35.137.3 Step 2
- 35.137.4 Step 3
- 35.137.5 Step 4
- 35.137.6 Step 5
- 35.137.7 Consequences

### 35.138 Compact operators and finite dimensional spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Compact.FiniteDimension` (40 lines; 0 definitions/instances, 2 results; Anatole Dedecker, Bhavik Mehta, Thomas Browning)

### 35.139 Fredholm operators between topological vector spaces

*Source:* `Mathlib.Analysis.Normed.Operator.Fredholm.Basic` (628 lines; 6 definitions/instances, 48 results; Jon Bannon, Anatole Dedecker, Yongxi Lin, Patrick Massot, Oliver Nash, Filippo A. E. Nuccio) · *cites* [bourbaki2023]

- 35.139.1 Equivalent criteria
- 35.139.2 Definition and equivalent conditions
- 35.139.3 Constructions of Fredholm operators
- 35.139.4 Specific index computations for Fredholm operators

### 35.140 WithAbs for fields

*Source:* `Mathlib.Analysis.Normed.Field.WithAbs` (447 lines; 25 definitions/instances, 50 results; Salvatore Mercuri)

- 35.140.1 The completion of a field at an absolute value.

### 35.141 Continuous linear maps with a continuous left/right inverse

*Source:* `Mathlib.Analysis.Normed.Module.ContinuousInverse` (366 lines; 5 definitions/instances, 33 results; Michael Rothgang)

- 35.141.1 Main definitions and results

### 35.142 Matrices are isomorphic with linear maps between Lp spaces

*Source:* `Mathlib.Analysis.Normed.Lp.Matrix` (99 lines; 2 definitions/instances, 12 results; Eric Wieser)

### 35.143 The set of Fredholm operators is open, and the index is locally constant

*Source:* `Mathlib.Analysis.Normed.Operator.Fredholm.Open` (109 lines; 0 definitions/instances, 7 results; Anatole Dedecker)

### 35.144 Hahn-Banach extension theorem

*Source:* `Mathlib.Analysis.Normed.Module.HahnBanach` (105 lines; 0 definitions/instances, 4 results; Yury Kudryashov, Heather Macbeth)

### 35.145 Completeness of spaces of linear and multilinear maps

*Source:* `Mathlib.Analysis.Normed.Operator.CompleteCodomain` (82 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 35.146 Finite-dimensional normed spaces over complete fields

*Source:* `Mathlib.Analysis.Normed.Module.FiniteDimension` (731 lines; 9 definitions/instances, 56 results; Sébastien Gouëzel)

### 35.147 Bases in normed affine spaces.

*Source:* `Mathlib.Analysis.Normed.Affine.AddTorsorBases` (147 lines; 0 definitions/instances, 10 results; Oliver Nash)

### 35.148 Asymptotic cones in normed spaces

*Source:* `Mathlib.Analysis.Normed.Affine.AsymptoticCone` (86 lines; 0 definitions/instances, 5 results; Attila Gáspár)

### 35.149 Simplices in normed affine spaces

*Source:* `Mathlib.Analysis.Normed.Affine.Convex` (119 lines; 0 definitions/instances, 4 results; Alexander Bentkamp, Yury Kudryashov)

### 35.150 Polar sets in the strong dual of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.Dual` (160 lines; 0 definitions/instances, 10 results; Heather Macbeth, Michał Świętek) · *cites* [conway1990]

### 35.151 Weak dual of normed space

*Source:* `Mathlib.Analysis.Normed.Module.WeakDual` (458 lines; 5 definitions/instances, 33 results; Kalle Kytölä, Yury Kudryashov, Michał Świętek)

- 35.151.1 Topology comparison
- 35.151.2 Bornology and pointwise bounds
- 35.151.3 Metrizability of compact sets
- 35.151.4 Compactness and Banach-Alaoglu
- 35.151.5 Weak star topology on duals of normed spaces
- 35.151.6 Bornology and pointwise bounds
- 35.151.7 Compactness of bounded closed sets
- 35.151.8 Closed balls
- 35.151.9 Polar sets in the weak dual space
- 35.151.10 Sequential compactness

### 35.152 The double dual of a normed space

*Source:* `Mathlib.Analysis.Normed.Module.DoubleDual` (159 lines; 3 definitions/instances, 8 results; Heather Macbeth, Michał Świętek) · *cites* [conway1990]

### 35.153 Lemmas about the matrix exponential

*Source:* `Mathlib.Analysis.Normed.Algebra.MatrixExponential` (198 lines; 0 definitions/instances, 18 results; Eric Wieser)

### 35.154 Uniqueness of power-multiplicative norms

*Source:* `Mathlib.Analysis.Normed.Unbundled.IsPowMulUnique` (97 lines; 3 definitions/instances, 4 results; Thomas Browning)

### 35.155 Lemmas about `NormedSpace.exp` on `Quaternion`s

*Source:* `Mathlib.Analysis.Normed.Algebra.QuaternionExponential` (140 lines; 0 definitions/instances, 10 results; Eric Wieser)

### 35.156 The spectrum of elements in a complete normed algebra

*Source:* `Mathlib.Analysis.Normed.Algebra.Spectrum` (1008 lines; 9 definitions/instances, 74 results; Jireh Loreaux)

- 35.156.1 Elementary properties of the spectral radius in Banach algebras
- 35.156.2 Properties of the resolvent in Banach algebras
- 35.156.3 The boundary of the spectrum and closed subalgebras
- 35.156.4 Upper hemicontinuity of the (quasi)spectrum
- 35.156.5 Characters in Banach algebras
- 35.156.6 Restriction
- 35.156.7 Exponential

### 35.157 The spectral norm and the norm extension theorem

*Source:* `Mathlib.Analysis.Normed.Unbundled.SpectralNorm` (911 lines; 18 definitions/instances, 47 results; María Inés de Frutos-Fernández)

- 35.157.1 Details

### 35.158 The Gelfand radius as an algebra norm

*Source:* `Mathlib.Analysis.Normed.Unbundled.GelfandRadiusNorm` (351 lines; 3 definitions/instances, 31 results; Thomas Browning)

### 35.159 Krasner's Lemma

*Source:* `Mathlib.Analysis.Normed.Field.Krasner` (147 lines; 2 definitions/instances, 2 results; Jiedong Jiang)

### 35.160 Transfer algebraic properties from dense subfields

*Source:* `Mathlib.Analysis.Normed.Field.Dense` (131 lines; 0 definitions/instances, 1 results; Jiedong Jiang)

### 35.161 Normed algebras

*Source:* `Mathlib.Analysis.Normed.Algebra.Basic` (75 lines; 2 definitions/instances, 1 results; Frédéric Dupuis)

### 35.162 Continuous (star-)algebra equivalences between continuous endomorphisms are (isometrically) inner

*Source:* `Mathlib.Analysis.Normed.Operator.ContinuousAlgEquiv` (240 lines; 3 definitions/instances, 6 results; Monica Omar)

### 35.163 Uniform convergence of products of functions

*Source:* `Mathlib.Analysis.Normed.Module.MultipliableUniformlyOn` (158 lines; 0 definitions/instances, 13 results; Chris Birkbeck)

### 35.164 Infinite products in normed rings

*Source:* `Mathlib.Analysis.Normed.Ring.InfiniteProd` (59 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 35.165 Density of smooth compactly supported functions in `Lp`

*Source:* `Mathlib.Analysis.Normed.Lp.SmoothApprox` (121 lines; 0 definitions/instances, 3 results; Moritz Doll)

### 35.166 A (new?) proof of the Gelfand-Mazur Theorem

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandMazur` (417 lines; 2 definitions/instances, 14 results; Michael Stoll) · *cites* [ostrowski1916]

- 35.166.1 The complex case
- 35.166.2 The real case
- 35.166.3 Auxiliary results used in both cases
- 35.166.4 The complex case
- 35.166.5 The real case

### 35.167 Gelfand's formula and other results on the spectrum in complex Banach algebras

*Source:* `Mathlib.Analysis.Normed.Algebra.GelfandFormula` (237 lines; 1 definitions/instances, 14 results; Jireh Loreaux)

## 36. Complex

### 36.1 Norm on the complex numbers

*Source:* `Mathlib.Analysis.Complex.Norm` (424 lines; 9 definitions/instances, 86 results; Sébastien Gouëzel)

- 36.1.1 Cauchy sequences

### 36.2 The partial order on the complex numbers

*Source:* `Mathlib.Analysis.Complex.Order` (165 lines; 1 definitions/instances, 21 results; Kim Morrison)

### 36.3 Exponential Function

*Source:* `Mathlib.Analysis.Complex.Exponential` (768 lines; 6 definitions/instances, 96 results; Chris Hughes, Abhimanyu Pallavi Sudhir)

### 36.4 Trigonometric and hyperbolic trigonometric functions

*Source:* `Mathlib.Analysis.Complex.Trigonometric` (1054 lines; 16 definitions/instances, 233 results; Chris Hughes, Abhimanyu Pallavi Sudhir)

### 36.5 Integral elements of ℂ

*Source:* `Mathlib.Analysis.Complex.IsIntegral` (37 lines; 0 definitions/instances, 1 results; Yuyang Zhao, Snir Broshi)

### 36.6 The cardinality of the complex numbers

*Source:* `Mathlib.Analysis.Complex.Cardinality` (38 lines; 0 definitions/instances, 3 results; Violeta Hernández Palacios)

### 36.7 Normed space structure on `ℂ`.

*Source:* `Mathlib.Analysis.Complex.Basic` (726 lines; 22 definitions/instances, 119 results; Sébastien Gouëzel)

- 36.7.1 Define the "slit plane" `ℂ ∖ ℝ≤0` and provide some API

### 36.8 The upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Basic` (266 lines; 13 definitions/instances, 40 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu)

### 36.9 Integer Complement

*Source:* `Mathlib.Analysis.Complex.IntegerCompl` (71 lines; 1 definitions/instances, 10 results; Chris Birkbeck)

### 36.10 Closure, interior, and frontier of preimages under `re` and `im`

*Source:* `Mathlib.Analysis.Complex.ReImTopology` (260 lines; 0 definitions/instances, 40 results; Yury Kudryashov)

### 36.11 Some lemmas on the spectrum and quasispectrum of elements and positivity on `ℂ`

*Source:* `Mathlib.Analysis.Complex.Spectrum` (39 lines; 0 definitions/instances, 2 results; Jireh Loreaux)

### 36.12 Half-planes in ℂ are open

*Source:* `Mathlib.Analysis.Complex.HalfPlane` (64 lines; 0 definitions/instances, 8 results; Michael Stoll)

### 36.13 Lemmas about asymptotics and the natural embedding `ℝ → ℂ`

*Source:* `Mathlib.Analysis.Complex.Asymptotics` (79 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 36.14 Abel's limit theorem

*Source:* `Mathlib.Analysis.Complex.AbelLimit` (279 lines; 2 definitions/instances, 10 results; Jeremy Tan)

### 36.15 Theorems about convexity on the complex plane

*Source:* `Mathlib.Analysis.Complex.Convex` (117 lines; 1 definitions/instances, 16 results; Yury Kudryashov, Yaël Dillies)

### 36.16 The circle

*Source:* `Mathlib.Analysis.Complex.Circle` (270 lines; 24 definitions/instances, 43 results; Heather Macbeth)

### 36.17 Poincaré disc

*Source:* `Mathlib.Analysis.Complex.UnitDisc.Basic` (486 lines; 51 definitions/instances, 81 results; Yury Kudryashov)

### 36.18 The Second Main Theorem of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.SecondMainTheorem` (148 lines; 0 definitions/instances, 2 results; Stefan Kebekus) · *cites* [MR886677]

- 36.18.1 The Separation Lemma

### 36.19 Rays in the complex numbers

*Source:* `Mathlib.Analysis.Complex.Arg` (72 lines; 0 definitions/instances, 8 results; Eric Rodriguez)

### 36.20 Real differentiability of complex-differentiable functions

*Source:* `Mathlib.Analysis.Complex.RealDeriv` (146 lines; 0 definitions/instances, 21 results; Sébastien Gouëzel, Yourong Zang)

- 36.20.1 Differentiability of the restriction to `ℝ` of complex functions

### 36.21 Bounds on specific values of the exponential

*Source:* `Mathlib.Analysis.Complex.ExponentialBounds` (133 lines; 0 definitions/instances, 23 results; Mario Carneiro, Joseph Myers)

### 36.22 Isometries of the Complex Plane

*Source:* `Mathlib.Analysis.Complex.Isometry` (163 lines; 2 definitions/instances, 15 results; François Sunatori)

### 36.23 Derivatives of `Complex.sqrt`

*Source:* `Mathlib.Analysis.Complex.SqrtDeriv` (73 lines; 0 definitions/instances, 10 results; Chris Birkbeck)

### 36.24 The basic continuous linear maps associated to `ℂ`

*Source:* `Mathlib.Analysis.Complex.OperatorNorm` (105 lines; 0 definitions/instances, 14 results; Sébastien Gouëzel)

### 36.25 Group action on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.MoebiusAction` (423 lines; 14 definitions/instances, 60 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu)

### 36.26 Fixed points of isometries of the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.FixedPoints` (213 lines; 2 definitions/instances, 12 results; Yury G. Kudryashov)

### 36.27 Canonical Decomposition

*Source:* `Mathlib.Analysis.Complex.CanonicalDecomposition` (701 lines; 3 definitions/instances, 24 results; Stefan Kebekus) · *cites* [MR886677]

- 36.27.1 Canonical Factors
- 36.27.2 Regularity properties
- 36.27.3 Values of Canonical Factors
- 36.27.4 Orders and Divisors
- 36.27.5 Extended Canonical Decomposition

### 36.28 Covering maps involving the complex plane

*Source:* `Mathlib.Analysis.Complex.CoveringMap` (139 lines; 0 definitions/instances, 11 results; Junyan Xu)

### 36.29 Angle between complex numbers

*Source:* `Mathlib.Analysis.Complex.Angle` (123 lines; 0 definitions/instances, 13 results; Yaël Dillies)

- 36.29.1 Arc-length and chord-length are equivalent

### 36.30 Finite-dimensional topological vector spaces over `ℝ` satisfy the Tietze extension property

*Source:* `Mathlib.Analysis.Complex.Tietze` (132 lines; 6 definitions/instances, 4 results; Jireh Loreaux)

### 36.31 Topology on the upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Topology` (252 lines; 11 definitions/instances, 27 results; Yury Kudryashov)

### 36.32 Bounded at infinity

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.FunctionsBoundedAtInfty` (115 lines; 6 definitions/instances, 11 results; Chris Birkbeck, David Loeffler)

### 36.33 Conformal maps between complex vector spaces

*Source:* `Mathlib.Analysis.Complex.Conformal` (331 lines; 2 definitions/instances, 20 results; Yourong Zang, Stefan Kebekus)

- 36.33.1 Warning
- 36.33.2 Conformality of real-differentiable complex maps
- 36.33.3 The Cauchy-Riemann Equation for Complex-Differentiable Functions

### 36.34 Branches of logarithm and `n`th root on simply connected domains

*Source:* `Mathlib.Analysis.Complex.BranchLogRoot` (108 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 36.35 Riemann mapping theorem

*Source:* `Mathlib.Analysis.Complex.RiemannMapping` (147 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 36.36 Metric on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Metric` (351 lines; 6 definitions/instances, 40 results; Yury Kudryashov)

### 36.37 Transitivity and properness of actions

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.ProperAction` (137 lines; 4 definitions/instances, 7 results; David Loeffler)

### 36.38 The Proximity Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Proximity.Basic` (305 lines; 1 definitions/instances, 22 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 36.38.1 Elementary Properties of the Proximity Function
- 36.38.2 Behaviour under Arithmetic Operations

### 36.39 Cauchy integral formula

*Source:* `Mathlib.Analysis.Complex.CauchyIntegral` (1066 lines; 0 definitions/instances, 54 results; Yury Kudryashov)

- 36.39.1 Rectangle integrals
- 36.39.2 Unbounded rectangle integrals
- 36.39.3 Annuli and circles
- 36.39.4 Analyticity
- 36.39.5 Higher derivatives
- 36.39.6 Functions on rectangles
- 36.39.7 Functions on annuli
- 36.39.8 Circle integrals
- 36.39.9 Applications to analyticity
- 36.39.10 Integrals over unbounded rectangular contours
- 36.39.11 Circle integrals for higher derivatives

### 36.40 Convergence of Taylor series of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.TaylorSeries` (145 lines; 0 definitions/instances, 9 results; Michael Stoll)

### 36.41 Primitives of Holomorphic Functions

*Source:* `Mathlib.Analysis.Complex.HasPrimitives` (316 lines; 3 definitions/instances, 21 results; Ian Jauslin, Alex Kontorovich, Oliver Nash)

### 36.42 Nonnegativity of values of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.Positivity` (89 lines; 0 definitions/instances, 4 results; Michael Stoll)

### 36.43 Removable singularity theorem

*Source:* `Mathlib.Analysis.Complex.RemovableSingularity` (158 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 36.44 The Mean Value Property of Complex Differentiable Functions

*Source:* `Mathlib.Analysis.Complex.MeanValue` (116 lines; 0 definitions/instances, 4 results; Stefan Kebekus)

- 36.44.1 Generalized Mean Value Properties
- 36.44.2 Classic Mean Value Properties

### 36.45 Liouville's theorem

*Source:* `Mathlib.Analysis.Complex.Liouville` (209 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 36.46 Locally uniform limits of holomorphic functions

*Source:* `Mathlib.Analysis.Complex.LocallyUniformLimit` (213 lines; 1 definitions/instances, 13 results; Vincent Beffara)

### 36.47 Periodic holomorphic functions

*Source:* `Mathlib.Analysis.Complex.Periodic` (300 lines; 3 definitions/instances, 29 results; David Loeffler)

### 36.48 Poisson Integral Formula

*Source:* `Mathlib.Analysis.Complex.Poisson` (393 lines; 2 definitions/instances, 24 results; Mihai Iancu, Stefan Kebekus, Sebastian Schleissinger)

- 36.48.1 Kernels of Integration
- 36.48.2 Integral Formulas
- 36.48.3 Derivative of the Herglotz–Riesz Kernel Integral

### 36.49 Exp on the upper half plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Exp` (48 lines; 0 definitions/instances, 4 results; Chris Birkbeck)

### 36.50 Maximum modulus principle

*Source:* `Mathlib.Analysis.Complex.AbsMax` (441 lines; 0 definitions/instances, 21 results; Yury Kudryashov)

- 36.50.1 Theorems for any codomain
- 36.50.2 Theorems for a strictly convex codomain
- 36.50.3 Values on the frontier
- 36.50.4 Auxiliary lemmas
- 36.50.5 Maximum modulus principle for any codomain
- 36.50.6 The case of a strictly convex codomain
- 36.50.7 Maximum on a set vs maximum on its frontier

### 36.51 Differentiability of uniformly convergent series sums of functions

*Source:* `Mathlib.Analysis.Complex.SummableUniformlyOn` (34 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 36.52 Phragmen-Lindelöf principle

*Source:* `Mathlib.Analysis.Complex.PhragmenLindelof` (830 lines; 0 definitions/instances, 24 results; Yury Kudryashov)

- 36.52.1 Auxiliary lemmas
- 36.52.2 Phragmen-Lindelöf principle in a horizontal strip
- 36.52.3 Phragmen-Lindelöf principle in a vertical strip
- 36.52.4 Phragmen-Lindelöf principle in coordinate quadrants
- 36.52.5 Phragmen-Lindelöf principle in the right half-plane

### 36.53 Hadamard three-lines Theorem

*Source:* `Mathlib.Analysis.Complex.Hadamard` (625 lines; 8 definitions/instances, 32 results; Xavier Généreux)

- 36.53.1 Note

### 36.54 Schwarz lemma

*Source:* `Mathlib.Analysis.Complex.Schwarz` (347 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 36.55 Borel-Carathéodory theorem

*Source:* `Mathlib.Analysis.Complex.BorelCaratheodory` (126 lines; 0 definitions/instances, 6 results; Maksym Radziwill)

### 36.56 Analyticity of Harmonic Functions

*Source:* `Mathlib.Analysis.Complex.Harmonic.Analytic` (145 lines; 0 definitions/instances, 5 results; Stefan Kebekus)

### 36.57 The Mean Value Property of Vector-Valued Harmonic Functions

*Source:* `Mathlib.Analysis.Complex.Harmonic.MeanValue` (123 lines; 0 definitions/instances, 3 results; Stefan Kebekus, Yi Yuan)

- 36.57.1 Compatibility of `HarmonicContOnCl` with Linear Maps
- 36.57.2 The Mean Value Property

### 36.58 Poisson Integral Formula

*Source:* `Mathlib.Analysis.Complex.Harmonic.Poisson` (111 lines; 0 definitions/instances, 5 results; Mihai Iancu, Stefan Kebekus, Sebastian Schleissinger)

### 36.59 Liouville's Theorem for Harmonic Functions on the Complex Plane

*Source:* `Mathlib.Analysis.Complex.Harmonic.Liouville` (62 lines; 0 definitions/instances, 2 results; Stefan Kebekus)

### 36.60 Integral Presentation of the Proximity Function

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Proximity.IntegralPresentation` (205 lines; 1 definitions/instances, 9 results; Matteo Cipollina, Stefan Kebekus) · *cites* [MR886677]

- 36.60.1 Integrability of the Cartan Kernel

### 36.61 Jensen's Formula of Complex Analysis

*Source:* `Mathlib.Analysis.Complex.JensenFormula` (600 lines; 1 definitions/instances, 19 results; Stefan Kebekus)

- 36.61.1 Preparatory Material
- 36.61.2 The Poisson-Jensen Formula
- 36.61.3 Jensen's Formula

### 36.62 The Logarithmic Counting Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Basic` (689 lines; 3 definitions/instances, 44 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 36.62.1 Supporting Notation
- 36.62.2 The Logarithmic Counting Function of a Function with Locally Finite Support
- 36.62.3 Elementary Properties of Logarithmic Counting Functions
- 36.62.4 The Logarithmic Counting Function of a Meromorphic Function
- 36.62.5 Elementary Properties of the Logarithmic Counting Function
- 36.62.6 Behaviour under Arithmetic Operations
- 36.62.7 Representation by Integrals

### 36.63 Asymptotic Behavior of the Logarithmic Counting Function

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Asymptotic` (202 lines; 0 definitions/instances, 8 results; Stefan Kebekus) · *cites* [MR886677]

- 36.63.1 Logarithmic Counting Functions for Functions with Locally Finite Support
- 36.63.2 Logarithmic Counting Functions for the Poles of a Meromorphic Function

### 36.64 Truncated Divisors and Truncated Counting Functions

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.LogCounting.Truncated` (139 lines; 1 definitions/instances, 11 results; Stefan Kebekus using Claude Code)

- 36.64.1 The Truncated Counting Function of a Function with Locally Finite Support
- 36.64.2 The Truncated Logarithmic Counting Function of a Meromorphic Function

### 36.65 The Characteristic Function of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.CharacteristicFunction` (247 lines; 1 definitions/instances, 18 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 36.65.1 Elementary Properties
- 36.65.2 Behaviour under Arithmetic Operations

### 36.66 The First Main Theorem of Value Distribution Theory

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.FirstMainTheorem` (272 lines; 0 definitions/instances, 10 results; Stefan Kebekus) · *cites* [MR886677], [MR3156076]

- 36.66.1 First Part of the First Main Theorem
- 36.66.2 Second Part of the First Main Theorem
- 36.66.3 Postcomposition with an Automorphism of the Projective Line

### 36.67 Cartan's Formula

*Source:* `Mathlib.Analysis.Complex.ValueDistribution.Cartan` (225 lines; 0 definitions/instances, 12 results; Matteo Cipollina, Stefan Kebekus) · *cites* [MR886677]

- 36.67.1 Terms in Cartan's formula
- 36.67.2 Cartan's formula
- 36.67.3 Application: Monotonicity of the Characteristic Function

### 36.68 The fundamental theorem of algebra

*Source:* `Mathlib.Analysis.Complex.Polynomial.Basic` (212 lines; 1 definitions/instances, 10 results; Chris Hughes, Junyan Xu, Yury Kudryashov)

### 36.69 Gauss-Lucas Theorem

*Source:* `Mathlib.Analysis.Complex.Polynomial.GaussLucas` (108 lines; 1 definitions/instances, 4 results; Yury Kudryashov)

### 36.70 Irreducibility of unit trinomials

*Source:* `Mathlib.Analysis.Complex.Polynomial.UnitTrinomial` (51 lines; 0 definitions/instances, 1 results; Thomas Browning)

### 36.71 The open mapping theorem for holomorphic functions

*Source:* `Mathlib.Analysis.Complex.OpenMapping` (279 lines; 0 definitions/instances, 14 results; Vincent Beffara)

- 36.71.1 Holomorphic Functions with Constant Real or Imaginary Part
- 36.71.2 Holomorphic Functions as Open Quotient Maps

### 36.72 Manifold structure on the upper half plane.

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Manifold` (264 lines; 3 definitions/instances, 30 results; Chris Birkbeck, David Loeffler)

- 36.72.1 Explicit calculations of the derivative of `τ ↦ g • τ`

### 36.73 Invariant measure on the upper half-plane

*Source:* `Mathlib.Analysis.Complex.UpperHalfPlane.Measure` (118 lines; 12 definitions/instances, 4 results; David Loeffler)

## 37. CStar Algebra

### 37.1 Documentation concerning the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Note` (182 lines; 2 definitions/instances, 0 results; Jireh Loreaux)

### 37.2 Type synonym for types with a `CStarModule` structure

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Synonym` (359 lines; 30 definitions/instances, 33 results; Jireh Loreaux)

- 37.2.1 `C⋆ᵐᵒᵈ(A, E)` inherits various module-adjacent structures from `E`.
- 37.2.2 `C⋆ᵐᵒᵈ(A, E)` inherits the uniformity and bornology from `E`.
- 37.2.3 Prod
- 37.2.4 Pi

### 37.3 Normed star rings and algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Basic` (348 lines; 17 definitions/instances, 33 results; Frédéric Dupuis)

### 37.4 Unitary maps in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Maps` (93 lines; 2 definitions/instances, 14 results; Jon Bannon, Monica Omar)

### 37.5 Classes of C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Classes` (190 lines; 29 definitions/instances, 0 results; Jireh Loreaux)

### 37.6 The minimal unitization of a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitization` (189 lines; 4 definitions/instances, 4 results; Jireh Loreaux)

### 37.7 C⋆-algebras of continuous functions

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousMap` (61 lines; 10 definitions/instances, 0 results; Jireh Loreaux)

### 37.8 The exponential map from selfadjoint to unitary

*Source:* `Mathlib.Analysis.CStarAlgebra.Exponential` (66 lines; 1 definitions/instances, 4 results; Jireh Loreaux)

### 37.9 The continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unital` (1141 lines; 9 definitions/instances, 127 results; Jireh Loreaux)

- 37.9.1 Example
- 37.9.2 `cfcHom` on a superset of the spectrum

### 37.10 The continuous functional calculus for non-unital algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.NonUnital` (909 lines; 12 definitions/instances, 79 results; Jireh Loreaux)

- 37.10.1 `cfcₙHom` on a superset of the quasispectrum
- 37.10.2 Obtain a non-unital continuous functional calculus from a unital one

### 37.11 Restriction of the continuous functional calculus to a scalar subring

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Restrict` (371 lines; 4 definitions/instances, 17 results; Jireh Loreaux)

### 37.12 Transfer instances of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Transfer` (192 lines; 2 definitions/instances, 12 results; Jireh Loreaux)

### 37.13 `lp ∞ A` as a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.lpSpace` (38 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

### 37.14 Multiplier Algebra of a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Multiplier` (652 lines; 34 definitions/instances, 52 results; Jireh Loreaux, Jon Bannon)

- 37.14.1 Algebraic structure
- 37.14.2 Star structure
- 37.14.3 Coercion from an algebra into its multiplier algebra
- 37.14.4 Norm structures

### 37.15 Conditions on unitary elements imposed by the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unitary` (59 lines; 0 definitions/instances, 4 results; Jireh Loreaux)

### 37.16 Uniqueness of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Unique` (499 lines; 10 definitions/instances, 25 results; Jireh Loreaux)

### 37.17 The continuous functional calculus on product types

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Pi` (135 lines; 0 definitions/instances, 4 results; Frédéric Dupuis)

### 37.18 Continuous functional calculus and projections

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Projection` (42 lines; 0 definitions/instances, 3 results; Monica Omar)

### 37.19 `E →L[ℂ] E` as a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousLinearMap` (22 lines; 1 definitions/instances, 0 results; Jireh Loreaux)

### 37.20 Analytic properties of the `star` operation on matrices

*Source:* `Mathlib.Analysis.CStarAlgebra.Matrix` (315 lines; 9 definitions/instances, 23 results; Hans Parshall)

### 37.21 Instances of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Instances` (580 lines; 9 definitions/instances, 41 results; Jireh Loreaux)

- 37.21.1 Pull back a non-unital instance from a unital one on the unitization
- 37.21.2 Continuous functional calculus for selfadjoint elements
- 37.21.3 Continuous functional calculus for nonnegative elements
- 37.21.4 The restriction of a continuous functional calculus is equal to the original one

### 37.22 Commuting with applications of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Commute` (209 lines; 0 definitions/instances, 12 results; Jireh Loreaux)

### 37.23 Isometric continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Isometric` (724 lines; 8 definitions/instances, 61 results; Jireh Loreaux)

- 37.23.1 Isometric continuous functional calculus for unital algebras
- 37.23.2 Isometric continuous functional calculus for non-unital algebras
- 37.23.3 Instances of isometric continuous functional calculi
- 37.23.4 Properties specific to `ℝ≥0`
- 37.23.5 Non-unital instance for unital algebras

### 37.24 Range of the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Range` (298 lines; 1 definitions/instances, 22 results; Jireh Loreaux)

### 37.25 Interactions of the continuous functional calculus with the real and imaginary part

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.RealImaginaryPart` (181 lines; 0 definitions/instances, 20 results; Jireh Loreaux)

### 37.26 Continuity of the continuous functional calculus in each variable

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Continuity` (1148 lines; 0 definitions/instances, 64 results; Jireh Loreaux)

### 37.27 Integrals and the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Integral` (364 lines; 0 definitions/instances, 22 results; Frédéric Dupuis, Anatole Dedecker)

### 37.28 The Fuglede–Putnam–Rosenblum theorem

*Source:* `Mathlib.Analysis.CStarAlgebra.Fuglede` (235 lines; 1 definitions/instances, 14 results; Jireh Loreaux) · *cites* [fuglede1950], [putnam1951], [rosenblum1958], [cater1961]

### 37.29 Spectral properties in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Spectrum` (357 lines; 2 definitions/instances, 27 results; Jireh Loreaux)

### 37.30 Gelfand Duality

*Source:* `Mathlib.Analysis.CStarAlgebra.GelfandDuality` (476 lines; 4 definitions/instances, 32 results; Jireh Loreaux)

### 37.31 Continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Basic` (450 lines; 9 definitions/instances, 18 results; Jireh Loreaux)

- 37.31.1 Continuous functional calculus for normal elements
- 37.31.2 The spectrum of a nonnegative element is nonnegative

### 37.32 C⋆-algebraic facts about `a⁺` and `a⁻`.

*Source:* `Mathlib.Analysis.CStarAlgebra.SpecialFunctions.PosPart` (85 lines; 0 definitions/instances, 5 results; Jireh Loreaux)

### 37.33 Facts about star-ordered rings that depend on the continuous functional calculus

*Source:* `Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Order` (660 lines; 2 definitions/instances, 70 results; Frédéric Dupuis)

### 37.34 Properties of C⋆-algebra homomorphisms

*Source:* `Mathlib.Analysis.CStarAlgebra.Hom` (133 lines; 1 definitions/instances, 7 results; Jireh Loreaux)

### 37.35 Hilbert C⋆-modules

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Defs` (320 lines; 5 definitions/instances, 27 results; Frédéric Dupuis)

### 37.36 Extreme points of the closed unit ball in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Extreme` (88 lines; 0 definitions/instances, 1 results; Monica Omar, Jireh Loreaux, Jon Bannon) · *cites* [sakai1971]

### 37.37 Projections in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Projection` (78 lines; 0 definitions/instances, 6 results; Monica Omar, Jireh Loreaux)

### 37.38 Nonnegative contractions in a C⋆-algebra form an approximate unit

*Source:* `Mathlib.Analysis.CStarAlgebra.ApproximateUnit` (344 lines; 3 definitions/instances, 19 results; Jireh Loreaux)

### 37.39 monotonicity of `a ↦ a⁺` on commuting elements in a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.Commutative.PosPart` (118 lines; 0 definitions/instances, 7 results; Jireh Loreaux)

### 37.40 Constructions of Hilbert C⋆-modules

*Source:* `Mathlib.Analysis.CStarAlgebra.Module.Constructions` (376 lines; 13 definitions/instances, 24 results; Jireh Loreaux)

- 37.40.1 A C⋆-algebra as a C⋆-module over itself
- 37.40.2 Products of C⋆-modules
- 37.40.3 Pi-types of C⋆-modules
- 37.40.4 Inner product spaces as C⋆-modules

### 37.41 Positive linear maps in C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.PositiveLinearMap` (177 lines; 3 definitions/instances, 14 results; Frédéric Dupuis)

### 37.42 Unitary elements span C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Span` (113 lines; 1 definitions/instances, 6 results; Jireh Loreaux)

### 37.43 Matrices with entries in a C⋆-algebra

*Source:* `Mathlib.Analysis.CStarAlgebra.CStarMatrix` (851 lines; 83 definitions/instances, 65 results; Frédéric Dupuis)

### 37.44 The GNS (Gelfand-Naimark-Segal) construction

*Source:* `Mathlib.Analysis.CStarAlgebra.GelfandNaimarkSegal` (255 lines; 12 definitions/instances, 15 results; Gregory Wickham)

### 37.45 Completely positive maps

*Source:* `Mathlib.Analysis.CStarAlgebra.CompletelyPositiveMap` (160 lines; 8 definitions/instances, 3 results; Frédéric Dupuis)

### 37.46 Characterization of positive continuous linear functionals on C⋆-algebras

*Source:* `Mathlib.Analysis.CStarAlgebra.PositiveLinearFunctional` (143 lines; 0 definitions/instances, 9 results; Monica Omar)

### 37.47 The unitary group in a unital C⋆-algebra is locally path connected

*Source:* `Mathlib.Analysis.CStarAlgebra.Unitary.Connected` (354 lines; 5 definitions/instances, 19 results; Jireh Loreaux)

## 38. Inner Product Space

### 38.1 Inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Defs` (622 lines; 22 definitions/instances, 41 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 38.1.1 Constructing a normed space structure from an inner product

### 38.2 Properties of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Basic` (1050 lines; 10 definitions/instances, 150 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 38.3 Normed affine spaces over an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Affine` (96 lines; 0 definitions/instances, 9 results; Eric Wieser)

### 38.4 Existence of minimizers (Hilbert projection theorem)

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Minimal` (310 lines; 0 definitions/instances, 5 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 38.5 Convexity properties of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Convex` (46 lines; 1 definitions/instances, 0 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 38.6 Inner product space derived from a norm

*Source:* `Mathlib.Analysis.InnerProductSpace.OfNorm` (237 lines; 6 definitions/instances, 10 results; Heather Macbeth) · *cites* [Jordan1935]

### 38.7 Continuity of inner product

*Source:* `Mathlib.Analysis.InnerProductSpace.Continuous` (133 lines; 0 definitions/instances, 15 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 38.7.1 Continuity of the inner product

### 38.8 Linear maps on inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.LinearMap` (422 lines; 7 definitions/instances, 45 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 38.9 Conformal maps between inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.ConformalLinearMap` (49 lines; 0 definitions/instances, 1 results; Yourong Zang)

### 38.10 Completion of an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Completion` (112 lines; 4 definitions/instances, 5 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 38.11 Orthonormal sets

*Source:* `Mathlib.Analysis.InnerProductSpace.Orthonormal` (478 lines; 5 definitions/instances, 48 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

### 38.12 Subspaces of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Subspace` (288 lines; 3 definitions/instances, 16 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 38.12.1 Inner product space structure on subspaces
- 38.12.2 Families of mutually-orthogonal subspaces of an inner product space

### 38.13 Orthogonal complements of submodules

*Source:* `Mathlib.Analysis.InnerProductSpace.Orthogonal` (555 lines; 5 definitions/instances, 86 results; Zhouhang Zhou, Sébastien Gouëzel, Frédéric Dupuis)

- 38.13.1 Orthogonality of submodules

### 38.14 Symmetric linear maps in an inner product space

*Source:* `Mathlib.Analysis.InnerProductSpace.Symmetric` (377 lines; 2 definitions/instances, 39 results; Moritz Doll, Frédéric Dupuis, Heather Macbeth)

- 38.14.1 Symmetric operators

### 38.15 The orthogonal projection

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Basic` (730 lines; 12 definitions/instances, 81 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 38.16 Reflection

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Reflection` (189 lines; 2 definitions/instances, 20 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 38.17 Subspaces associated with orthogonal projections

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.Submodule` (249 lines; 0 definitions/instances, 25 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

### 38.18 Orthogonal projections in finite-dimensional spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Projection.FiniteDimensional` (416 lines; 1 definitions/instances, 18 results; Zhouhang Zhou, Frédéric Dupuis, Heather Macbeth)

- 38.18.1 Results that do not use finite dimensionality:

### 38.19 `L²` inner product space structure on finite products of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.PiL2` (1308 lines; 40 definitions/instances, 116 results; Joseph Myers, Sébastien Gouëzel, Heather Macbeth)

- 38.19.1 Matrix representation of an orthonormal basis with respect to another
- 38.19.2 Existence of orthonormal basis, etc.

### 38.20 Canonical tensors in real inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.CanonicalTensor` (66 lines; 2 definitions/instances, 1 results; Stefan Kebekus)

### 38.21 Gram-Schmidt Orthogonalization and Orthonormalization

*Source:* `Mathlib.Analysis.InnerProductSpace.GramSchmidtOrtho` (381 lines; 4 definitions/instances, 34 results; Jiale Miao, Kevin Buzzard, Alexander Bentkamp)

### 38.22 `L²` inner product space structure on products of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.ProdL2` (199 lines; 5 definitions/instances, 18 results; Moritz Doll)

### 38.23 Inner product space on `Hᵐᵒᵖ`

*Source:* `Mathlib.Analysis.InnerProductSpace.MulOpposite` (63 lines; 3 definitions/instances, 4 results; Monica Omar)

### 38.24 The Fréchet-Riesz representation theorem

*Source:* `Mathlib.Analysis.InnerProductSpace.Dual` (242 lines; 4 definitions/instances, 17 results; Frédéric Dupuis) · *cites* [EinsiedlerWard2017]

### 38.25 Orientations of real inner product spaces.

*Source:* `Mathlib.Analysis.InnerProductSpace.Orientation` (324 lines; 3 definitions/instances, 23 results; Joseph Myers, Heather Macbeth)

### 38.26 The Lax-Milgram Theorem

*Source:* `Mathlib.Analysis.InnerProductSpace.LaxMilgram` (118 lines; 1 definitions/instances, 7 results; Daniel Roca González)

### 38.27 Adjoint of operators on Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Adjoint` (1080 lines; 18 definitions/instances, 136 results; Frédéric Dupuis, Heather Macbeth) · *cites* [axler2024]

- 38.27.1 Adjoint operator
- 38.27.2 Self-adjoint operators

### 38.28 Oriented two-dimensional real inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.TwoDim` (569 lines; 7 definitions/instances, 61 results; Heather Macbeth)

### 38.29 Hilbert sum of a family of inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.l2Space` (698 lines; 14 definitions/instances, 56 results; Heather Macbeth)

- 38.29.1 Inner product space structure on `lp G 2`
- 38.29.2 Identification of a general Hilbert space `E` with a Hilbert sum
- 38.29.3 Hilbert bases

### 38.30 Partially defined linear operators on Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.LinearPMap` (344 lines; 8 definitions/instances, 20 results; Moritz Doll)

- 38.30.1 The graph of the adjoint
- 38.30.2 Closedness

### 38.31 The weak operator topology in Hilbert spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.WeakOperatorTopology` (96 lines; 3 definitions/instances, 8 results; Frédéric Dupuis)

### 38.32 Semisimple operators on inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Semisimple` (48 lines; 0 definitions/instances, 2 results; Oliver Nash)

### 38.33 The Laplacian

*Source:* `Mathlib.Analysis.InnerProductSpace.Laplacian` (411 lines; 6 definitions/instances, 36 results; Stefan Kebekus)

- 38.33.1 Supporting API
- 38.33.2 Definition of the Laplacian
- 38.33.3 Computation of Δ in Terms of Orthonormal Bases
- 38.33.4 Congruence Lemmata for Δ
- 38.33.5 𝕜-Linearity of Δ on Continuously Differentiable Functions
- 38.33.6 Commutativity of Δ with Linear Operators

### 38.34 Harmonic Functions

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.Basic` (217 lines; 2 definitions/instances, 20 results; Stefan Kebekus)

- 38.34.1 Definition
- 38.34.2 Elementary Properties
- 38.34.3 Vector Space Structure
- 38.34.4 Compatibility with Linear Maps

### 38.35 Functions Harmonic on a Domain and Continuous on Its Closure

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.HarmonicContOnCl` (109 lines; 1 definitions/instances, 16 results; Stefan Kebekus, based on code by Yury Kudryashov)

### 38.36 Calculus in inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Calculus` (399 lines; 2 definitions/instances, 69 results; Yury Kudryashov)

- 38.36.1 Convenience aliases of `PiLp` lemmas for `EuclideanSpace`

### 38.37 Euclidean distance on a finite-dimensional space

*Source:* `Mathlib.Analysis.InnerProductSpace.EuclideanDist` (125 lines; 4 definitions/instances, 15 results; Yury Kudryashov)

### 38.38 Properties about the powers of the norm

*Source:* `Mathlib.Analysis.InnerProductSpace.NormPow` (142 lines; 0 definitions/instances, 13 results; Floris van Doorn, Heather Macbeth)

### 38.39 Von Neumann Mean Ergodic Theorem in a Hilbert Space

*Source:* `Mathlib.Analysis.InnerProductSpace.MeanErgodic` (109 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 38.40 The Rayleigh quotient

*Source:* `Mathlib.Analysis.InnerProductSpace.Rayleigh` (373 lines; 1 definitions/instances, 26 results; Heather Macbeth, Frédéric Dupuis)

### 38.41 Spectral theory of self-adjoint operators

*Source:* `Mathlib.Analysis.InnerProductSpace.Spectrum` (463 lines; 6 definitions/instances, 36 results; Heather Macbeth)

- 38.41.1 Finite-dimensional theory

### 38.42 Traces in inner product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Trace` (58 lines; 0 definitions/instances, 4 results; Iván Renison)

### 38.43 Joint eigenspaces of commuting symmetric operators

*Source:* `Mathlib.Analysis.InnerProductSpace.JointEigenspace` (153 lines; 0 definitions/instances, 7 results; Jon Bannon, Jack Cheverton, Samyak Dhar Tuladhar)

### 38.44 Positive operators

*Source:* `Mathlib.Analysis.InnerProductSpace.Positive` (602 lines; 9 definitions/instances, 80 results; Anatole Dedecker) · *cites* [bourbaki1987]

### 38.45 Singular values for finite-dimensional linear maps

*Source:* `Mathlib.Analysis.InnerProductSpace.SingularValues` (224 lines; 1 definitions/instances, 18 results; Niels Voss, Arnav Mehta) · *cites* [axler2024]

### 38.46 Reproducing Kernel Hilbert Spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.Reproducing` (649 lines; 20 definitions/instances, 59 results; Hampus Nyberg, Yaël Dillies) · *cites* [MR3526117]

- 38.46.1 Construction of RKHS from kernel

### 38.47 Operations on RKHS

*Source:* `Mathlib.Analysis.InnerProductSpace.Reproducing.Operations` (174 lines; 6 definitions/instances, 12 results; Tjeerd Jan Heeringa)

### 38.48 Gram Matrices

*Source:* `Mathlib.Analysis.InnerProductSpace.GramMatrix` (150 lines; 1 definitions/instances, 16 results; Peter Pfaffelhuber)

### 38.49 Inner product space structure on tensor product spaces

*Source:* `Mathlib.Analysis.InnerProductSpace.TensorProduct` (884 lines; 20 definitions/instances, 168 results; Monica Omar)

### 38.50 Finite-dimensional inner product space with a (co)algebra structure

*Source:* `Mathlib.Analysis.InnerProductSpace.Coalgebra` (178 lines; 6 definitions/instances, 3 results; Monica Omar)

### 38.51 Inner product space structure on exterior powers

*Source:* `Mathlib.Analysis.InnerProductSpace.ExteriorPower` (157 lines; 5 definitions/instances, 10 results; Justus Springer)

### 38.52 Construction of Harmonic Functions

*Source:* `Mathlib.Analysis.InnerProductSpace.Harmonic.Constructions` (126 lines; 0 definitions/instances, 7 results; Stefan Kebekus)

- 38.52.1 Harmonicity of Analytic Functions on the Complex Plane
- 38.52.2 Harmonicity of `log ‖analytic‖`

### 38.53 Norm determinant of a linear map

*Source:* `Mathlib.Analysis.InnerProductSpace.NormDet` (442 lines; 2 definitions/instances, 26 results; Weiyi Wang) · *cites* [lawrenceronald2025], [haruoyoshiohidetoki2006]

### 38.54 Standard subspaces of a Hilbert space

*Source:* `Mathlib.Analysis.InnerProductSpace.StandardSubspace` (226 lines; 7 definitions/instances, 19 results; Yoh Tanimoto)

- 38.54.1 Main definitions and results

### 38.55 Continuous linear maps on a Hilbert space are a `StarOrderedRing`

*Source:* `Mathlib.Analysis.InnerProductSpace.StarOrder` (86 lines; 2 definitions/instances, 2 results; Jireh Loreaux)

### 38.56 Absolute value

*Source:* `Mathlib.Analysis.InnerProductSpace.Abs` (177 lines; 1 definitions/instances, 30 results; Tjeerd Jan Heeringa)

## 39. Functional Spaces

### 39.1 Gagliardo-Nirenberg-Sobolev inequality

*Source:* `Mathlib.Analysis.FunctionalSpaces.SobolevInequality` (725 lines; 7 definitions/instances, 13 results; Floris van Doorn, Heather Macbeth)

- 39.1.1 The grid-lines lemma
- 39.1.2 The Gagliardo-Nirenberg-Sobolev inequality

### 39.2 Bessel potential spaces

*Source:* `Mathlib.Analysis.FunctionalSpaces.BesselPotentialSpace` (314 lines; 19 definitions/instances, 28 results; Moritz Doll)

## 40. Distribution

### 40.1 Type classes for derivatives and the Laplacian

*Source:* `Mathlib.Analysis.Distribution.DerivNotation` (362 lines; 12 definitions/instances, 22 results; Moritz Doll)

- 40.1.1 Line derivative
- 40.1.2 Laplacian
- 40.1.3 Laplacian of `LineDeriv`

### 40.2 Continuously differentiable functions supported in a given compact set

*Source:* `Mathlib.Analysis.Distribution.ContDiffMapSupportedIn` (1108 lines; 48 definitions/instances, 82 results; Anatole Dedecker, Luigi Massacci)

### 40.3 Continuously differentiable functions with compact support

*Source:* `Mathlib.Analysis.Distribution.TestFunction` (792 lines; 47 definitions/instances, 48 results; Luigi Massacci, Anatole Dedecker)

### 40.4 Functions and measures of temperate growth

*Source:* `Mathlib.Analysis.Distribution.TemperateGrowth` (601 lines; 5 definitions/instances, 40 results; Moritz Doll, Anatole Dedecker, Sébastien Gouëzel)

### 40.5 Functions which vanish as distributions vanish as functions

*Source:* `Mathlib.Analysis.Distribution.AEEqOfIntegralContDiff` (218 lines; 1 definitions/instances, 7 results; Sébastien Gouëzel)

### 40.6 Distributions

*Source:* `Mathlib.Analysis.Distribution.Distribution` (391 lines; 10 definitions/instances, 19 results; Anatole Dedecker, Luigi Massacci) · *cites* [schwartz1957], [schwartz1950], [hormander2003]

- 40.6.1 `abbrev` or `def`
- 40.6.2 Vector-valued distributions
- 40.6.3 Choice of scalar field
- 40.6.4 Order of distributions
- 40.6.5 Choice of topology

### 40.7 Schwartz space

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Basic` (1442 lines; 58 definitions/instances, 93 results; Moritz Doll)

- 40.7.1 Algebraic properties
- 40.7.2 Seminorms on Schwartz space
- 40.7.3 The topology on the Schwartz space
- 40.7.4 Construction of continuous linear maps between Schwartz spaces
- 40.7.5 Integration
- 40.7.6 Inclusion into the space of bounded continuous functions
- 40.7.7 Inclusion into L^p space

### 40.8 Compactly supported functions are dense in Schwartz space

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.CompactSupport` (120 lines; 0 definitions/instances, 3 results; Terence Tao)

### 40.9 Derivatives of Schwartz functions

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Deriv` (373 lines; 8 definitions/instances, 29 results; Moritz Doll)

- 40.9.1 Laplacian on `𝓢(E, F)`
- 40.9.2 Integration by parts

### 40.10 Fourier transform on Schwartz functions

*Source:* `Mathlib.Analysis.Distribution.SchwartzSpace.Fourier` (326 lines; 11 definitions/instances, 26 results; Sébastien Gouëzel, Moritz Doll)

### 40.11 TemperedDistribution

*Source:* `Mathlib.Analysis.Distribution.TemperedDistribution` (611 lines; 28 definitions/instances, 38 results; Moritz Doll)

- 40.11.1 Embeddings into tempered distributions
- 40.11.2 Scalar multiplication with temperate growth functions
- 40.11.3 Derivatives
- 40.11.4 Laplacian
- 40.11.5 Fourier transform

### 40.12 Fourier multiplier on Schwartz functions and tempered distributions

*Source:* `Mathlib.Analysis.Distribution.FourierMultiplier` (229 lines; 2 definitions/instances, 19 results; Moritz Doll)

- 40.12.1 Schwartz functions
- 40.12.2 Tempered distributions

### 40.13 Sobolev tempered distributions

*Source:* `Mathlib.Analysis.Distribution.Sobolev` (366 lines; 2 definitions/instances, 22 results; Moritz Doll) · *cites* [mclean2000]

### 40.14 Support of distributions

*Source:* `Mathlib.Analysis.Distribution.Support` (336 lines; 2 definitions/instances, 30 results; Moritz Doll, Anatole Dedecker)

- 40.14.1 Vanishing of distributions
- 40.14.2 Support
- 40.14.3 Tempered distributions
- 40.14.4 Classical distributions

## 41. Polynomial

### 41.1 Cauchy's bound on polynomial roots.

*Source:* `Mathlib.Analysis.Polynomial.CauchyBound` (135 lines; 1 definitions/instances, 9 results; Daniel Weber)

### 41.2 The sign of a polynomial immediately to the right of a point

*Source:* `Mathlib.Analysis.Polynomial.SignRight` (178 lines; 1 definitions/instances, 20 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira)

### 41.3 Sup Norm of Polynomials

*Source:* `Mathlib.Analysis.Polynomial.Norm` (109 lines; 1 definitions/instances, 12 results; Kevin H. Wilson)

- 41.3.1 A Note on Naming

### 41.4 Asymptotics of polynomial and rational functions

*Source:* `Mathlib.Analysis.Polynomial.Basic` (172 lines; 0 definitions/instances, 14 results; Anatole Dedecker, Devon Tuma)

### 41.5 Eventual sign of polynomials

*Source:* `Mathlib.Analysis.Polynomial.Order` (150 lines; 0 definitions/instances, 9 results; Yuval Filmus)

### 41.6 The Cauchy index of a rational function

*Source:* `Mathlib.Analysis.Polynomial.CauchyIndex` (267 lines; 2 definitions/instances, 20 results; Tomaz Mascarenhas, Pedro Saccomani, Sarah Pereira) · *cites* [li2014], [basu2006]

- 41.6.1 The jump of a rational function at a point
- 41.6.2 The Cauchy index

### 41.7 Factorization of monic polynomials of given degree

*Source:* `Mathlib.Analysis.Polynomial.Factorization` (77 lines; 0 definitions/instances, 3 results; Michael Stoll)

### 41.8 Fourier Coefficients of Polynomials

*Source:* `Mathlib.Analysis.Polynomial.Fourier` (119 lines; 1 definitions/instances, 9 results; Kevin H. Wilson)

### 41.9 Mahler measure of complex polynomials

*Source:* `Mathlib.Analysis.Polynomial.MahlerMeasure` (526 lines; 3 definitions/instances, 50 results; Fabrizio Barroero, Kevin H. Wilson)

- 41.9.1 Estimates for the Mahler measure
- 41.9.2 The Mignotte bound
- 41.9.3 Mahler Measure on Other Rings

## 42. Special Functions

### 42.1 Extended Nonnegative Real Exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ERealExp` (125 lines; 1 definitions/instances, 18 results; Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

- 42.1.1 Definition
- 42.1.2 Monotonicity
- 42.1.3 Algebraic properties

### 42.2 Lemmas about `Nat.nthRoot`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.NthRootLemmas` (177 lines; 1 definitions/instances, 17 results; Yury Kudryashov)

### 42.3 The arithmetic-geometric mean

*Source:* `Mathlib.Analysis.SpecialFunctions.ArithmeticGeometricMean` (303 lines; 2 definitions/instances, 37 results; Jeremy Tan)

### 42.4 Binomial coefficients and factorial variants

*Source:* `Mathlib.Analysis.SpecialFunctions.Choose` (62 lines; 0 definitions/instances, 3 results; Mitchell Horner)

### 42.5 Multiple angle formulas in terms of Chebyshev polynomials

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Basic` (195 lines; 0 definitions/instances, 20 results; Johan Commelin)

- 42.5.1 Complex versions
- 42.5.2 Real versions

### 42.6 Complex and real exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Exp` (543 lines; 1 definitions/instances, 80 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 42.7 Limits of `P(x) / e ^ x` for a polynomial `P`

*Source:* `Mathlib.Analysis.SpecialFunctions.PolynomialExp` (40 lines; 0 definitions/instances, 1 results; Yury Kudryashov)

### 42.8 Trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic` (1327 lines; 4 definitions/instances, 292 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.9 Real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Basic` (721 lines; 2 definitions/instances, 110 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 42.10 Inverse trigonometric functions.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Inverse` (543 lines; 6 definitions/instances, 103 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 42.10.1 Convenience dot notation lemmas

### 42.11 Inverse of the tanh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Artanh` (179 lines; 2 definitions/instances, 26 results; Yuval Filmus)

### 42.12 Ordinary hypergeometric function in a Banach algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.OrdinaryHypergeometric` (220 lines; 3 definitions/instances, 14 results; Edward Watine)

- 42.12.1 `[RCLike 𝕂]`

### 42.13 The type of angles

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Angle` (969 lines; 10 definitions/instances, 176 results; Calle Sönne)

### 42.14 The argument of a complex number.

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Arg` (734 lines; 1 definitions/instances, 110 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.15 The complex `log` function

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Log` (340 lines; 2 definitions/instances, 49 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.16 circleMap

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.CircleMap` (216 lines; 1 definitions/instances, 34 results; Yury Kudryashov, Fabrizio Barroero, Christopher Hoskin)

### 42.17 Power function on `ℂ`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Complex` (346 lines; 2 definitions/instances, 57 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

### 42.18 Complex trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Complex` (396 lines; 0 definitions/instances, 56 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.19 Power function on `ℝ`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Real` (1156 lines; 2 definitions/instances, 211 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 42.19.1 Comparing real and complex powers
- 42.19.2 Positivity extension
- 42.19.3 Further algebraic properties of `rpow`
- 42.19.4 Order and monotonicity
- 42.19.5 Square roots of reals
- 42.19.6 Tactic extensions for real powers

### 42.20 The `arctan` function.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Arctan` (454 lines; 3 definitions/instances, 72 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.21 The Positive Part of the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.PosLog` (283 lines; 1 definitions/instances, 31 results; Stefan Kebekus)

- 42.21.1 Definition, Notation and Reformulations
- 42.21.2 Elementary Properties
- 42.21.3 Trivial Estimates
- 42.21.4 Estimates for Products
- 42.21.5 Estimates for Sums

### 42.22 The logarithm as a limit of powers

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.RpowTendsto` (96 lines; 0 definitions/instances, 3 results; Frédéric Dupuis)

### 42.23 Real logarithm base `b`

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Base` (636 lines; 1 definitions/instances, 118 results; Bolton Bailey, Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 42.24 Power function on `ℝ≥0` and `ℝ≥0∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.NNReal` (1327 lines; 7 definitions/instances, 212 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 42.24.1 Positivity extension
- 42.24.2 NormNum extension for NNReal powers

### 42.25 Extended Nonnegative Real Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ENNRealLog` (187 lines; 1 definitions/instances, 31 results; Damien Thomine, Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

- 42.25.1 Definition
- 42.25.2 Monotonicity
- 42.25.3 Algebraic properties

### 42.26 Limits and asymptotics of power functions at `+∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics` (416 lines; 0 definitions/instances, 45 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 42.26.1 Limits at `+∞`
- 42.26.2 Asymptotic results: `IsBigO`, `IsLittleO` and `IsTheta`

### 42.27 Continuity of power functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Continuity` (490 lines; 0 definitions/instances, 59 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

- 42.27.1 Continuity for complex powers
- 42.27.2 Continuity for real powers
- 42.27.3 Continuity results for `cpow`, part II
- 42.27.4 Limits and continuity for `ℝ≥0` powers
- 42.27.5 Continuity for `ℝ≥0∞` powers

### 42.28 Growth estimates on `x ^ y` for complex `x`, `y`

*Source:* `Mathlib.Analysis.SpecialFunctions.CompareExp` (204 lines; 1 definitions/instances, 17 results; Yury Kudryashov)

- 42.28.1 Alternative constructors
- 42.28.2 Preliminary lemmas

### 42.29 Smoothness of `Real.sqrt`

*Source:* `Mathlib.Analysis.SpecialFunctions.Sqrt` (171 lines; 1 definitions/instances, 22 results; Yury Kudryashov)

### 42.30 Maps on the unit circle

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Circle` (516 lines; 10 definitions/instances, 77 results; Yury Kudryashov)

- 42.30.1 Map from `AddCircle` to `Circle`

### 42.31 Bernstein approximations and Weierstrass' theorem

*Source:* `Mathlib.Analysis.SpecialFunctions.Bernstein` (272 lines; 3 definitions/instances, 10 results; Kim Morrison) · *cites* [beals2004]

### 42.32 Properties of the extended logarithm and exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.ENNRealLogExp` (195 lines; 5 definitions/instances, 26 results; Damien Thomine, Pietro Monticone, Rémy Degenne, Lorenzo Luccioli)

### 42.33 Pochhammer polynomials

*Source:* `Mathlib.Analysis.SpecialFunctions.Pochhammer` (123 lines; 0 definitions/instances, 9 results; Mitchell Horner)

### 42.34 Calculus results on exponential in a Banach algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.Exponential` (416 lines; 0 definitions/instances, 37 results; Anatole Dedecker, Eric Wieser)

- 42.34.1 General case
- 42.34.2 `𝕂 = ℝ` or `𝕂 = ℂ`
- 42.34.3 Compatibility with `Real.exp` and `Complex.exp`
- 42.34.4 Derivative of $\exp (ux)$ by $u$

### 42.35 Trigonometric functions as sums of infinite series

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Series` (164 lines; 0 definitions/instances, 21 results; Eric Wieser, Yaël Dillies)

- 42.35.1 `cos` and `sin` for `ℝ` and `ℂ`
- 42.35.2 `cosh` and `sinh` for `ℝ` and `ℂ`

### 42.36 Complex and real exponential

*Source:* `Mathlib.Analysis.SpecialFunctions.ExpDeriv` (394 lines; 0 definitions/instances, 69 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

- 42.36.1 `Complex.exp`
- 42.36.2 `Real.exp`

### 42.37 Differentiability of trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Deriv` (782 lines; 0 definitions/instances, 148 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 42.37.1 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : ℂ → ℂ`
- 42.37.2 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : E → ℂ`
- 42.37.3 Simp lemmas for iterated derivatives of `sin` and `cos`.
- 42.37.4 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : ℝ → ℝ`
- 42.37.5 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : E → ℝ`

### 42.38 The positive (and negative) parts of a selfadjoint element in a C⋆-algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.PosPart.Basic` (393 lines; 4 definitions/instances, 36 results; Jireh Loreaux)

### 42.39 Definition of `mulExpNegMulSq` and properties

*Source:* `Mathlib.Analysis.SpecialFunctions.MulExpNegMulSq` (168 lines; 1 definitions/instances, 20 results; Jakob Stiefel)

- 42.39.1 Main Properties
- 42.39.2 Definition and properties of `fun x => x * Real.exp (- (ε * x * x))`

### 42.40 derivatives of the inverse trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.InverseDeriv` (172 lines; 0 definitions/instances, 25 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.41 Derivative and series expansion of real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Deriv` (438 lines; 0 definitions/instances, 40 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne)

### 42.42 Differentiability of hyperbolic trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.DerivHyp` (825 lines; 0 definitions/instances, 158 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 42.42.1 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : ℂ → ℂ`
- 42.42.2 Simp lemmas for derivatives of `fun x => Complex.cos (f x)` etc., `f : E → ℂ`
- 42.42.3 Simp lemmas for iterated derivatives of `sinh` and `cosh`.
- 42.42.4 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : ℝ → ℝ`
- 42.42.5 Simp lemmas for derivatives of `fun x => Real.cos (f x)` etc., `f : E → ℝ`

### 42.43 Infinitely smooth transition function

*Source:* `Mathlib.Analysis.SpecialFunctions.SmoothTransition` (237 lines; 2 definitions/instances, 30 results; Sébastien Gouëzel, Yury Kudryashov)

- 42.43.1 Smoothness of `expNegInvGlue`

### 42.44 Inverse of the cosh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Arcosh` (209 lines; 3 definitions/instances, 30 results; Yuval Filmus)

### 42.45 Inverse of the sinh function

*Source:* `Mathlib.Analysis.SpecialFunctions.Arsinh` (297 lines; 4 definitions/instances, 49 results; James Arthur, Chris Hughes, Shing Tak Lam)

### 42.46 Chebyshev polynomials over the reals: some extremal properties

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Extremal` (306 lines; 4 definitions/instances, 23 results; Yuval Filmus)

- 42.46.1 Implementation

### 42.47 Complex trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.ComplexDeriv` (79 lines; 0 definitions/instances, 9 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.48 Derivatives of the `tan` and `arctan` functions.

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.ArctanDeriv` (202 lines; 0 definitions/instances, 36 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

- 42.48.1 Lemmas for derivatives of the composition of `Real.arctan` with a differentiable function

### 42.49 Differentiability of the complex `log` function

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.LogDeriv` (136 lines; 0 definitions/instances, 21 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Benjamin Davidson)

### 42.50 Multiplicative inverse and iteration of real logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.InvLog` (136 lines; 0 definitions/instances, 20 results; Alastair Irving, Michael Stoll, Terence Tao)

### 42.51 Meromorphicity of `Complex.tan` and `Complex.tanh`

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Meromorphic` (55 lines; 0 definitions/instances, 6 results; Xuanji Li)

### 42.52 The functions `x ↦ x * log x` and `x ↦ - x * log x`

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.NegMulLog` (241 lines; 1 definitions/instances, 38 results; Rémy Degenne)

### 42.53 Logarithm Tonality

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Monotone` (83 lines; 0 definitions/instances, 5 results; Bolton Bailey)

### 42.54 Polynomial bounds for trigonometric functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Bounds` (307 lines; 0 definitions/instances, 40 results; David Loeffler, Yaël Dillies, Bhavik Mehta)

### 42.55 Properties of Shannon q-ary entropy and binary entropy functions

*Source:* `Mathlib.Analysis.SpecialFunctions.BinaryEntropy` (453 lines; 2 definitions/instances, 45 results; Adomas Baliuka)

- 42.55.1 Binary entropy
- 42.55.2 `q`-ary entropy
- 42.55.3 Strict monotonicity of entropy
- 42.55.4 Strict concavity of entropy

### 42.56 Sinc function

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Sinc` (121 lines; 1 definitions/instances, 13 results; Rémy Degenne)

### 42.57 Derivatives of power function on `ℂ`, `ℝ`, `ℝ≥0`, and `ℝ≥0∞`

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Deriv` (783 lines; 0 definitions/instances, 112 results; Chris Hughes, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Sébastien Gouëzel,)

### 42.58 Sigmoid function

*Source:* `Mathlib.Analysis.SpecialFunctions.Sigmoid` (299 lines; 3 definitions/instances, 56 results; Gaëtan Serré, Rémy Degenne)

- 42.58.1 Main definitions and results
- 42.58.2 Sigmoid as a function from `ℝ` to `ℝ`
- 42.58.3 Sigmoid as a function from `ℝ` to `I`
- 42.58.4 Sigmoid as an `OrderEmbedding` from `ℝ` to `I`

### 42.59 Chebyshev polynomials over the reals: roots and extrema

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.RootsExtrema` (360 lines; 0 definitions/instances, 29 results; Yuval Filmus)

### 42.60 Facts about `CFC.posPart` and `CFC.negPart` involving norms

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.PosPart.Isometric` (57 lines; 0 definitions/instances, 3 results; Jireh Loreaux)

### 42.61 Real powers defined via the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Basic` (857 lines; 9 definitions/instances, 113 results; Frédéric Dupuis)

### 42.62 Conjugating by the square root of a positive element in a C⋆-algebra

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.ConjSqrt` (101 lines; 1 definitions/instances, 11 results; Frédéric Dupuis)

### 42.63 Properties of `rpow` and `sqrt` over an algebra with an isometric CFC

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Isometric` (125 lines; 0 definitions/instances, 13 results; Frédéric Dupuis)

### 42.64 Absolute value defined via the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Abs` (321 lines; 1 definitions/instances, 43 results; Jon Bannon, Jireh Loreaux)

### 42.65 The exponential and logarithm based on the continuous functional calculus

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.ExpLog.Basic` (186 lines; 1 definitions/instances, 16 results; Frédéric Dupuis)

### 42.66 Measurability of `sqrt` over an algebra with an isometric CFC

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Measurable` (42 lines; 0 definitions/instances, 1 results; Gaëtan Serré)

### 42.67 Non-integrable functions

*Source:* `Mathlib.Analysis.SpecialFunctions.NonIntegrable` (222 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 42.68 Polar coordinates

*Source:* `Mathlib.Analysis.SpecialFunctions.PolarCoord` (311 lines; 5 definitions/instances, 24 results; Sébastien Gouëzel)

### 42.69 Integrability of Special Functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.Basic` (269 lines; 0 definitions/instances, 19 results; Benjamin Davidson)

### 42.70 Japanese Bracket

*Source:* `Mathlib.Analysis.SpecialFunctions.JapaneseBracket` (152 lines; 0 definitions/instances, 9 results; Moritz Doll)

### 42.71 Chebyshev polynomials over the reals: orthogonality

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.Orthogonality` (150 lines; 1 definitions/instances, 10 results; Yuval Filmus)

### 42.72 Chebyshev polynomials over the reals: Chebyshev–Gauss

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Chebyshev.ChebyshevGauss` (133 lines; 1 definitions/instances, 7 results; Yuval Filmus)

- 42.72.1 Implementation

### 42.73 Integration of specific interval integrals

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.Basic` (673 lines; 0 definitions/instances, 68 results; Benjamin Davidson)

- 42.73.1 Integrals of the form `c * ∫ x in a..b, f (c * x + d)`
- 42.73.2 Integrals of simple functions
- 42.73.3 Integral of `sin x ^ n`
- 42.73.4 Integral of `cos x ^ n`
- 42.73.5 Integral of `sin x ^ m * cos x ^ n`
- 42.73.6 Integral of miscellaneous functions

### 42.74 Stirling's formula

*Source:* `Mathlib.Analysis.SpecialFunctions.Stirling` (283 lines; 1 definitions/instances, 20 results; Moritz Firsching, Fabian Kruse, Nikolas Kuhn)

- 42.74.1 Proof outline
- 42.74.2 Part 1
- 42.74.3 Part 2
- 42.74.4 Global bounds

### 42.75 Estimates for the complex logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.LogBounds` (451 lines; 1 definitions/instances, 35 results; Michael Stoll)

- 42.75.1 Integral representation of the complex log
- 42.75.2 The Taylor polynomials of the logarithm
- 42.75.3 Bounds for the difference between log and its Taylor polynomials

### 42.76 Complex arctangent

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Arctan` (147 lines; 1 definitions/instances, 8 results; Jeremy Tan)

### 42.77 Summability of logarithms

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Summable` (225 lines; 0 definitions/instances, 21 results; Chris Birkbeck)

### 42.78 The integral of the real power of a nonnegative function

*Source:* `Mathlib.Analysis.SpecialFunctions.Pow.Integral` (146 lines; 0 definitions/instances, 4 results; Kalle Kytölä)

### 42.79 Integrability of Functions Prominently Involving the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.Log` (194 lines; 0 definitions/instances, 9 results; Stefan Kebekus)

- 42.79.1 Integrability for Logarithms of Meromorphic Functions
- 42.79.2 Interval Integrability for Logarithms of Real Meromorphic Functions
- 42.79.3 Circle Integrability for Logarithms of Complex Meromorphic Functions

### 42.80 Integrability of Functions Prominently Involving `log⁺`

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrability.PosLog` (80 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

- 42.80.1 Integrability for `log⁺` of Meromorphic Functions
- 42.80.2 Interval Integrability for `log⁺` of Real Meromorphic Functions
- 42.80.3 Circle Integrability for `log⁺` of Complex Meromorphic Functions

### 42.81 Integrals of Functions Prominently Involving the Logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.Log` (92 lines; 0 definitions/instances, 3 results; Stefan Kebekus)

- 42.81.1 Integral of `log ∘ sin`

### 42.82 Frullani's integral

*Source:* `Mathlib.Analysis.SpecialFunctions.FrullaniIntegral` (240 lines; 0 definitions/instances, 9 results; Louis (Yiyang) Liu)

### 42.83 Euler's infinite product for the sine function

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.EulerSineProd` (313 lines; 0 definitions/instances, 12 results; David Loeffler) · *cites* [salwinski2018]

- 42.83.1 Recursion formula for the integral of `cos (2 * z * x) * cos x ^ n`
- 42.83.2 Conclusion of the proof

### 42.84 Evaluation of specific improper integrals

*Source:* `Mathlib.Analysis.SpecialFunctions.ImproperIntegrals` (352 lines; 0 definitions/instances, 42 results; David Loeffler)

- 42.84.1 See also

### 42.85 Bounds on the partial sums of the logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.Log.Sum` (105 lines; 0 definitions/instances, 7 results; Terence Tao)

### 42.86 The Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Basic` (526 lines; 5 definitions/instances, 37 results; David Loeffler)

- 42.86.1 Gamma function: main statements (complex case)
- 42.86.2 Gamma function: main statements (real case)

### 42.87 Gaussian integral

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.GaussianIntegral` (346 lines; 0 definitions/instances, 26 results; Sébastien Gouëzel)

### 42.88 Derivative of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Deriv` (229 lines; 0 definitions/instances, 20 results; David Loeffler)

### 42.89 Convexity properties of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.BohrMollerup` (457 lines; 2 definitions/instances, 25 results; David Loeffler)

- 42.89.1 The Gamma doubling formula

### 42.90 Various complex special functions are analytic

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.Analytic` (208 lines; 0 definitions/instances, 29 results; Geoffrey Irving)

### 42.91 Properties of the integral of `mulExpNegMulSq`

*Source:* `Mathlib.Analysis.SpecialFunctions.MulExpNegMulSqIntegral` (251 lines; 0 definitions/instances, 8 results; Jakob Stiefel)

- 42.91.1 Lemmas

### 42.92 Fourier transform of the Gaussian

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.FourierTransform` (360 lines; 1 definitions/instances, 24 results; Sébastien Gouëzel)

- 42.92.1 Fourier integral of Gaussian functions

### 42.93 The Beta function, and further properties of the Gamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Beta` (624 lines; 3 definitions/instances, 29 results; David Loeffler)

- 42.93.1 Results on the Beta function
- 42.93.2 Results on the Gamma function
- 42.93.3 The Beta function
- 42.93.4 The Euler limit formula
- 42.93.5 The reflection formula
- 42.93.6 The reciprocal Gamma function
- 42.93.7 The doubling formula for Gamma

### 42.94 Deligne's archimedean Gamma-factors

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Deligne` (242 lines; 2 definitions/instances, 19 results; David Loeffler)

### 42.95 Generalized hypergeometric function

*Source:* `Mathlib.Analysis.SpecialFunctions.RegularizedHypergeometric` (526 lines; 5 definitions/instances, 44 results; Moritz Doll)

### 42.96 Bessel function

*Source:* `Mathlib.Analysis.SpecialFunctions.Bessel` (191 lines; 1 definitions/instances, 18 results; Weiyi Wang)

- 42.96.1 `Complex.besselJ a x`: Bessel function of the first kind $J_a(x)$

### 42.97 Weierstrass `℘` functions

*Source:* `Mathlib.Analysis.SpecialFunctions.Elliptic.Weierstrass` (1083 lines; 22 definitions/instances, 101 results; Andrew Yang)

- 42.97.1 Main definitions and results

### 42.98 The digamma function

*Source:* `Mathlib.Analysis.SpecialFunctions.Gamma.Digamma` (157 lines; 1 definitions/instances, 11 results; Thomas Browning)

### 42.99 Representation of `log⁺` as a Circle Average

*Source:* `Mathlib.Analysis.SpecialFunctions.Integrals.PosLog` (214 lines; 0 definitions/instances, 8 results; Stefan Kebekus)

- 42.99.1 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `‖a‖ < 1`.
- 42.99.2 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `‖a‖ = 1`.
- 42.99.3 Computing `circleAverage (log ‖· - a‖) 0 1` in case where `1 < ‖a‖`.
- 42.99.4 Presentation of `log⁺` in Terms of Circle Averages

### 42.100 Cotangent

*Source:* `Mathlib.Analysis.SpecialFunctions.Trigonometric.Cotangent` (414 lines; 3 definitions/instances, 37 results; Chris Birkbeck)

### 42.101 Order properties of `Ring.inverse` in C⋆-algebras

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.RingInverseOrder` (113 lines; 0 definitions/instances, 2 results; Frédéric Dupuis)

### 42.102 Integral representations of `rpow`

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.IntegralRepresentation` (727 lines; 3 definitions/instances, 49 results; Frédéric Dupuis) · *cites* [carlen2010]

### 42.103 Order properties of `CFC.rpow`

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.Rpow.Order` (164 lines; 0 definitions/instances, 11 results; Frédéric Dupuis) · *cites* [carlen2010]

### 42.104 Order properties of the operator logarithm

*Source:* `Mathlib.Analysis.SpecialFunctions.ContinuousFunctionalCalculus.ExpLog.Order` (127 lines; 0 definitions/instances, 6 results; Frédéric Dupuis)

### 42.105 Poisson summation applied to the Gaussian

*Source:* `Mathlib.Analysis.SpecialFunctions.Gaussian.PoissonSummation` (131 lines; 0 definitions/instances, 8 results; David Loeffler)

### 42.106 Additive characters valued in the unit circle

*Source:* `Mathlib.Analysis.SpecialFunctions.Complex.CircleAddChar` (155 lines; 7 definitions/instances, 14 results; David Loeffler)

- 42.106.1 Additive characters valued in the complex circle

## 43. Fourier

### 43.1 Type classes for the Fourier transform

*Source:* `Mathlib.Analysis.Fourier.Notation` (269 lines; 16 definitions/instances, 17 results; Moritz Doll)

### 43.2 Definition of BoundedContinuousFunction.char

*Source:* `Mathlib.Analysis.Fourier.BoundedContinuousFunctionChar` (167 lines; 4 definitions/instances, 11 results; Jakob Stiefel)

### 43.3 Orthogonality of characters of a finite abelian group

*Source:* `Mathlib.Analysis.Fourier.FiniteAbelian.Orthogonality` (92 lines; 1 definitions/instances, 9 results; Yaël Dillies, Bhavik Mehta)

### 43.4 The Fourier transform

*Source:* `Mathlib.Analysis.Fourier.FourierTransform` (611 lines; 8 definitions/instances, 47 results; David Loeffler)

- 43.4.1 Design choices
- 43.4.2 Fourier theory for functions on general vector spaces
- 43.4.3 Fourier theory for functions on `𝕜`

### 43.5 The Riemann-Lebesgue Lemma

*Source:* `Mathlib.Analysis.Fourier.RiemannLebesgueLemma` (299 lines; 0 definitions/instances, 11 results; David Loeffler)

### 43.6 Pontryagin duality for finite abelian groups

*Source:* `Mathlib.Analysis.Fourier.FiniteAbelian.PontryaginDuality` (218 lines; 7 definitions/instances, 26 results; Yaël Dillies, Bhavik Mehta)

### 43.7 Fourier inversion formula

*Source:* `Mathlib.Analysis.Fourier.Inversion` (198 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

### 43.8 Fourier analysis on the additive circle

*Source:* `Mathlib.Analysis.Fourier.AddCircle` (760 lines; 8 definitions/instances, 60 results; Heather Macbeth, David Loeffler)

- 43.8.1 Measure on `AddCircle T`

### 43.9 Multivariate Fourier series

*Source:* `Mathlib.Analysis.Fourier.AddCircleMulti` (345 lines; 6 definitions/instances, 28 results; David Loeffler)

### 43.10 Derivatives of the Fourier transform

*Source:* `Mathlib.Analysis.Fourier.FourierTransformDeriv` (866 lines; 2 definitions/instances, 49 results; Alex Kontorovich, David Loeffler, Heather Macbeth, Sébastien Gouëzel)

- 43.10.1 Main definitions and results

### 43.11 The Fourier transform of the convolution

*Source:* `Mathlib.Analysis.Fourier.Convolution` (197 lines; 1 definitions/instances, 10 results; Moritz Doll)

### 43.12 Poisson's summation formula

*Source:* `Mathlib.Analysis.Fourier.PoissonSummation` (226 lines; 0 definitions/instances, 8 results; David Loeffler)

### 43.13 The Fourier transform on $L^p$

*Source:* `Mathlib.Analysis.Fourier.LpSpace` (142 lines; 11 definitions/instances, 6 results; Moritz Doll)

### 43.14 Fourier theory on `ZMod N`

*Source:* `Mathlib.Analysis.Fourier.ZMod` (225 lines; 2 definitions/instances, 22 results; David Loeffler)

- 43.14.1 Main definitions and results
- 43.14.2 Compatibility with scalar multiplication


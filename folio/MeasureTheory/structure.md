# MeasureTheory — volume structure

> Mathlib library `Mathlib.MeasureTheory` at revision `22d79a1`. 343 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **INT**: Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007)
- **TAO_MT**: T. Tao, *An Introduction to Measure Theory* (AMS 2011; author's free edition)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Measure and integration (Bourbaki, Intégration)

## 1. Measurable spaces and set systems

*Source:* T. Tao, *An Introduction to Measure Theory* (AMS 2011; author's free edition), chap. 1 · 22 modules

- `Mathlib.MeasureTheory.Category.MeasCat` — The category of measurable spaces
- `Mathlib.MeasureTheory.MeasurableSpace.Basic` — Measurable spaces and measurable functions
- `Mathlib.MeasureTheory.MeasurableSpace.Card` — Cardinal of sigma-algebras
- `Mathlib.MeasureTheory.MeasurableSpace.Constructions` — Constructions for measurable spaces and functions
- `Mathlib.MeasureTheory.MeasurableSpace.CountablyGenerated` — Countably generated measurable spaces
- `Mathlib.MeasureTheory.MeasurableSpace.Defs` — Measurable spaces and measurable functions
- `Mathlib.MeasureTheory.MeasurableSpace.Embedding` — Measurable embeddings and equivalences
- `Mathlib.MeasureTheory.MeasurableSpace.EventuallyMeasurable` — Measurability modulo a filter
- `Mathlib.MeasureTheory.MeasurableSpace.Instances` — Measurable-space typeclass instances
- `Mathlib.MeasureTheory.MeasurableSpace.Invariants` — σ-algebra of sets invariant under a self-map
- `Mathlib.MeasureTheory.MeasurableSpace.MeasurablyGenerated` — Measurably generated filters
- `Mathlib.MeasureTheory.MeasurableSpace.NCard` — Measurability of `Set.encard` and `Set.ncard`
- `Mathlib.MeasureTheory.MeasurableSpace.Pi` — Bases of the indexed product σ-algebra
- `Mathlib.MeasureTheory.MeasurableSpace.PreorderRestrict` — Measurability of the restriction function for functions indexed by a preorder
- `Mathlib.MeasureTheory.MeasurableSpace.Prod` — The product sigma algebra
- `Mathlib.MeasureTheory.Order.Group.Lattice` — Measurability results on groups with a lattice structure.
- `Mathlib.MeasureTheory.Order.Lattice` — Typeclasses for measurability of lattice operations
- `Mathlib.MeasureTheory.Order.UpperLower` — Order-connected sets are null-measurable
- `Mathlib.MeasureTheory.PiSystem` — Induction principles for measurable sets, related to π-systems and λ-systems.
- `Mathlib.MeasureTheory.SetAlgebra` — Algebra of sets
- `Mathlib.MeasureTheory.SetSemiring` — Semirings and rings of sets
- `Mathlib.MeasureTheory.Topology` — Theorems combining measure theory and topology

## 2. Outer measures and measures

*Source:* Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV, §1 · 112 modules

- `Mathlib.MeasureTheory.Covering.Besicovitch` — Besicovitch covering theorems
- `Mathlib.MeasureTheory.Covering.BesicovitchVectorSpace` — Satellite configurations for Besicovitch covering lemma in vector spaces
- `Mathlib.MeasureTheory.Covering.DensityTheorem` — Uniformly locally doubling measures and Lebesgue's density theorem
- `Mathlib.MeasureTheory.Covering.Differentiation` — Differentiation of measures
- `Mathlib.MeasureTheory.Covering.LiminfLimsup` — Liminf, limsup, and uniformly locally doubling measures.
- `Mathlib.MeasureTheory.Covering.OneDim` — Covering theorems for Lebesgue measure in one dimension
- `Mathlib.MeasureTheory.Covering.Vitali` — Vitali covering theorems
- `Mathlib.MeasureTheory.Covering.VitaliFamily` — Vitali families
- `Mathlib.MeasureTheory.Measure.AEDisjoint` — Almost everywhere disjoint sets
- `Mathlib.MeasureTheory.Measure.AEMeasurable` — Almost everywhere measurable functions
- `Mathlib.MeasureTheory.Measure.AbsolutelyContinuous` — Absolute Continuity of Measures
- `Mathlib.MeasureTheory.Measure.AddContent` — Additive Contents
- `Mathlib.MeasureTheory.Measure.AddContent.CompactSystem` — σ-additivity of inner regular contents
- `Mathlib.MeasureTheory.Measure.Basic` — Measure spaces
- `Mathlib.MeasureTheory.Measure.CharacteristicFunction.Basic` — Characteristic Function of a Finite Measure
- `Mathlib.MeasureTheory.Measure.CharacteristicFunction.TaylorExpansion` — Taylor expansion of the characteristic function
- `Mathlib.MeasureTheory.Measure.Comap` — Pullback of a measure
- `Mathlib.MeasureTheory.Measure.CompleteLattice` — The complete lattice of measures
- `Mathlib.MeasureTheory.Measure.Complex` — Complex measure
- `Mathlib.MeasureTheory.Measure.Content` — Contents
- `Mathlib.MeasureTheory.Measure.Continuity` — Continuity of measures
- `Mathlib.MeasureTheory.Measure.ContinuousPreimage` — Continuity of the preimage of a set under a measure-preserving continuous function
- `Mathlib.MeasureTheory.Measure.Count` — Counting measure
- `Mathlib.MeasureTheory.Measure.Decomposition.Exhaustion` — Method of exhaustion
- `Mathlib.MeasureTheory.Measure.Decomposition.Hahn` — Unsigned Hahn decomposition theorem
- `Mathlib.MeasureTheory.Measure.Decomposition.IntegralRNDeriv` — Integrals of functions of Radon-Nikodym derivatives
- `Mathlib.MeasureTheory.Measure.Decomposition.Lebesgue` — Lebesgue decomposition
- `Mathlib.MeasureTheory.Measure.Decomposition.RadonNikodym` — Radon-Nikodym theorem
- `Mathlib.MeasureTheory.Measure.Dirac`
- `Mathlib.MeasureTheory.Measure.Dirac.Basic` — Basic properties of the Dirac measure
- `Mathlib.MeasureTheory.Measure.Dirac.Def` — Dirac measure
- `Mathlib.MeasureTheory.Measure.DiracProba` — Dirac deltas as probability measures and embedding of a space into probability measures on it
- `Mathlib.MeasureTheory.Measure.Doubling` — Uniformly locally doubling measures
- `Mathlib.MeasureTheory.Measure.EverywherePos` — Everywhere positive sets in measure spaces
- `Mathlib.MeasureTheory.Measure.Filter` — Filters related to measures
- `Mathlib.MeasureTheory.Measure.FiniteMeasure` — Finite measures
- `Mathlib.MeasureTheory.Measure.FiniteMeasureExt` — Extensionality of finite measures
- `Mathlib.MeasureTheory.Measure.FiniteMeasurePi` — Products of finite measures and probability measures
- `Mathlib.MeasureTheory.Measure.FiniteMeasureProd` — Products of finite measures and probability measures
- `Mathlib.MeasureTheory.Measure.GiryMonad` — The Giry monad
- `Mathlib.MeasureTheory.Measure.Haar.Basic` — Haar measure
- `Mathlib.MeasureTheory.Measure.Haar.Disintegration` — Pushing a Haar measure by a linear map
- `Mathlib.MeasureTheory.Measure.Haar.DistribChar` — The distributive character of Haar measures
- `Mathlib.MeasureTheory.Measure.Haar.Extension` — Haar measures on group extensions
- `Mathlib.MeasureTheory.Measure.Haar.InnerProductSpace` — Volume forms and measures on inner product spaces
- `Mathlib.MeasureTheory.Measure.Haar.MulEquivHaarChar` — Scaling Haar measure by a continuous isomorphism
- `Mathlib.MeasureTheory.Measure.Haar.NormedSpace` — Basic properties of Haar measures on real vector spaces
- `Mathlib.MeasureTheory.Measure.Haar.OfBasis` — Additive Haar measure constructed from a basis
- `Mathlib.MeasureTheory.Measure.Haar.Quotient` — Haar quotient measure
- `Mathlib.MeasureTheory.Measure.Haar.Unique` — Uniqueness of Haar measure in locally compact groups
- `Mathlib.MeasureTheory.Measure.HasOuterApproxClosed` — Spaces where indicators of closed sets have decreasing approximations by continuous functions
- `Mathlib.MeasureTheory.Measure.HasOuterApproxClosedProd` — Characterization of a finite measure by the integrals of products of bounded functions
- `Mathlib.MeasureTheory.Measure.Hausdorff` — Hausdorff measure and metric (outer) measures
- `Mathlib.MeasureTheory.Measure.IntegralCharFun` — Integrals of characteristic functions
- `Mathlib.MeasureTheory.Measure.Interval` — Measures of intervals
- `Mathlib.MeasureTheory.Measure.Lebesgue.Basic` — Lebesgue measure on the real line and on `ℝⁿ`
- `Mathlib.MeasureTheory.Measure.Lebesgue.Complex` — Lebesgue measure on `ℂ`
- `Mathlib.MeasureTheory.Measure.Lebesgue.EqHaar` — Relationship between the Haar and Lebesgue measures
- `Mathlib.MeasureTheory.Measure.Lebesgue.Integral` — Properties of integration with respect to the Lebesgue measure
- `Mathlib.MeasureTheory.Measure.Lebesgue.VolumeOfBalls` — Volume of balls
- `Mathlib.MeasureTheory.Measure.LevyConvergence` — Lévy's convergence theorem
- `Mathlib.MeasureTheory.Measure.LevyProkhorovMetric` — The Lévy-Prokhorov distance on spaces of finite measures and probability measures
- `Mathlib.MeasureTheory.Measure.LogLikelihoodRatio` — Log-likelihood Ratio
- `Mathlib.MeasureTheory.Measure.Map` — Pushforward of a measure
- `Mathlib.MeasureTheory.Measure.MeasureSpace`
- `Mathlib.MeasureTheory.Measure.MeasureSpaceDef` — Measure spaces
- `Mathlib.MeasureTheory.Measure.MeasuredSets` — Measured sets
- `Mathlib.MeasureTheory.Measure.Module` — The `ℝ≥0∞`-module of measures
- `Mathlib.MeasureTheory.Measure.MutuallySingular` — Mutually singular measures
- `Mathlib.MeasureTheory.Measure.NullMeasurable` — Null measurable sets and complete measures
- `Mathlib.MeasureTheory.Measure.OpenPos` — Measures positive on nonempty opens
- `Mathlib.MeasureTheory.Measure.OuterMeasure` — Constructing a measure from an outer measure
- `Mathlib.MeasureTheory.Measure.Portmanteau` — Characterizations of weak convergence of finite measures and probability measures
- `Mathlib.MeasureTheory.Measure.PreVariation` — Pre-variation of a subadditive set function
- `Mathlib.MeasureTheory.Measure.ProbabilityMeasure` — Probability measures
- `Mathlib.MeasureTheory.Measure.Prod` — The product measure
- `Mathlib.MeasureTheory.Measure.Prokhorov` — Prokhorov theorem
- `Mathlib.MeasureTheory.Measure.QuasiMeasurePreserving` — Quasi-Measure-Preserving Functions
- `Mathlib.MeasureTheory.Measure.Real` — Measures as real-valued functions
- `Mathlib.MeasureTheory.Measure.Regular` — Regular measures
- `Mathlib.MeasureTheory.Measure.RegularityCompacts` — Inner regularity of finite measures
- `Mathlib.MeasureTheory.Measure.ResolventTransform` — Resolvent Transform of a Measure
- `Mathlib.MeasureTheory.Measure.Restrict` — Restricting a measure to a subset or a subtype
- `Mathlib.MeasureTheory.Measure.SeparableMeasure` — Separable measure
- `Mathlib.MeasureTheory.Measure.Stieltjes` — Stieltjes measures on the real line
- `Mathlib.MeasureTheory.Measure.Sub` — Subtraction of measures
- `Mathlib.MeasureTheory.Measure.SubFinite` — Results about subtraction of finite measures
- `Mathlib.MeasureTheory.Measure.Sum` — Sums of measures
- `Mathlib.MeasureTheory.Measure.Support` — Support of a Measure
- `Mathlib.MeasureTheory.Measure.Tight` — Tight sets of measures
- `Mathlib.MeasureTheory.Measure.TightNormed` — Tight sets of measures in normed spaces
- `Mathlib.MeasureTheory.Measure.Tilted` — Exponentially tilted measures
- `Mathlib.MeasureTheory.Measure.TotalVariation.Basic` — Properties of the total variation distance
- `Mathlib.MeasureTheory.Measure.TotalVariation.Defs` — Total variation distance
- `Mathlib.MeasureTheory.Measure.Trim` — Restriction of a measure to a sub-σ-algebra
- `Mathlib.MeasureTheory.Measure.Typeclasses.Finite` — Classes for finite measures
- `Mathlib.MeasureTheory.Measure.Typeclasses.NoAtoms` — Measures without atoms
- `Mathlib.MeasureTheory.Measure.Typeclasses.NullSingletonClass` — Measures having value zero on singletons
- `Mathlib.MeasureTheory.Measure.Typeclasses.Probability` — Classes for probability measures
- `Mathlib.MeasureTheory.Measure.Typeclasses.SFinite` — Classes for s-finite measures
- `Mathlib.MeasureTheory.Measure.Typeclasses.ZeroOne` — Zero-one measures
- `Mathlib.MeasureTheory.Measure.WithDensity` — Measure with a given density with respect to another measure
- `Mathlib.MeasureTheory.Measure.WithDensityFinite` — s-finite measures can be written as `withDensity` of a finite measure
- `Mathlib.MeasureTheory.OuterMeasure.AE` — The “almost everywhere” filter of co-null sets.
- `Mathlib.MeasureTheory.OuterMeasure.Basic` — Outer Measures
- `Mathlib.MeasureTheory.OuterMeasure.BorelCantelli` — Borel-Cantelli lemma, part 1
- `Mathlib.MeasureTheory.OuterMeasure.Caratheodory` — The Carathéodory σ-algebra of an outer measure
- `Mathlib.MeasureTheory.OuterMeasure.Defs` — Definitions of an outer measure and the corresponding `FunLike` class
- `Mathlib.MeasureTheory.OuterMeasure.Induced` — Induced Outer Measure
- `Mathlib.MeasureTheory.OuterMeasure.OfAddContent` — Carathéodory's extension theorem
- `Mathlib.MeasureTheory.OuterMeasure.OfFunction` — Outer measures from functions
- `Mathlib.MeasureTheory.OuterMeasure.Operations` — Operations on outer measures

## 3. Measurable functions and L^p spaces

*Source:* Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV, §3–§6 · 80 modules

- `Mathlib.MeasureTheory.Function.AEEqFun` — Almost everywhere equal functions
- `Mathlib.MeasureTheory.Function.AEEqFun.DomAct` — Action of `DomMulAct` and `DomAddAct` on `α →ₘ[μ] β`
- `Mathlib.MeasureTheory.Function.AEEqOfIntegral` — From equality of integrals to equality of functions
- `Mathlib.MeasureTheory.Function.AEEqOfLIntegral` — From equality of integrals to equality of functions
- `Mathlib.MeasureTheory.Function.AEMeasurableOrder` — Measurability criterion for ennreal-valued functions
- `Mathlib.MeasureTheory.Function.AEMeasurableSequence` — Sequence of measurable functions associated to a sequence of a.e.-measurable functions
- `Mathlib.MeasureTheory.Function.AbsolutelyContinuous` — Absolutely Continuous Functions
- `Mathlib.MeasureTheory.Function.AlmostCompactRange` — The range of a strongly measurable function is almost compact
- `Mathlib.MeasureTheory.Function.BorelGrowth` — The Borel Growth Lemma
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.AEMeasurable` — Functions a.e. measurable with respect to a sub-σ-algebra
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.Basic` — Conditional expectation
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.CondJensen` — Conditional Jensen's Inequality
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.CondexpL1` — Conditional expectation in L1
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.CondexpL2` — Conditional expectation in L2
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.Indicator` — Conditional expectation of indicator functions
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.LebesgueBochner` — Results about both conditional expectations
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.PullOut` — Pull-out property of the conditional expectation
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.RadonNikodym` — Radon-Nikodym derivatives and conditional expectations
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.Real` — Conditional expectation of real-valued functions
- `Mathlib.MeasureTheory.Function.ConditionalExpectation.Unique` — Uniqueness of the conditional expectation
- `Mathlib.MeasureTheory.Function.ConditionalLExpectation` — Conditional Lebesgue expectation
- `Mathlib.MeasureTheory.Function.ContinuousMapDense` — Approximation in Lᵖ by continuous functions
- `Mathlib.MeasureTheory.Function.ConvergenceInDistribution` — Convergence in distribution
- `Mathlib.MeasureTheory.Function.ConvergenceInMeasure` — Convergence in measure
- `Mathlib.MeasureTheory.Function.Egorov` — Egorov theorem
- `Mathlib.MeasureTheory.Function.EssSup` — Essential supremum and infimum
- `Mathlib.MeasureTheory.Function.FactorsThrough` — Factorization of a map from measurability
- `Mathlib.MeasureTheory.Function.Floor` — Measurability of `⌊x⌋` etc
- `Mathlib.MeasureTheory.Function.Holder` — Continuous bilinear maps on `MeasureTheory.Lp` spaces
- `Mathlib.MeasureTheory.Function.Intersectivity` — Bergelson's intersectivity lemma
- `Mathlib.MeasureTheory.Function.Jacobian` — Change of variables in higher-dimensional integrals
- `Mathlib.MeasureTheory.Function.JacobianOneDim` — Change of variable formulas for integrals in dimension 1
- `Mathlib.MeasureTheory.Function.L1Space.AEEqFun` — `L¹` space
- `Mathlib.MeasureTheory.Function.L1Space.HasFiniteIntegral` — Function with finite integral
- `Mathlib.MeasureTheory.Function.L1Space.Integrable` — Integrable functions
- `Mathlib.MeasureTheory.Function.L2Space` — `L^2` space
- `Mathlib.MeasureTheory.Function.LocallyIntegrable` — Locally integrable functions
- `Mathlib.MeasureTheory.Function.LpOrder` — Order related properties of Lp spaces
- `Mathlib.MeasureTheory.Function.LpSeminorm.Basic` — Basic theorems about ℒp space
- `Mathlib.MeasureTheory.Function.LpSeminorm.ChebyshevMarkov` — Chebyshev-Markov inequality in terms of Lp seminorms
- `Mathlib.MeasureTheory.Function.LpSeminorm.CompareExp` — Compare Lp seminorms for different values of `p`
- `Mathlib.MeasureTheory.Function.LpSeminorm.Count` — `L^p`-seminorms on `count` and `dirac`
- `Mathlib.MeasureTheory.Function.LpSeminorm.Defs` — ℒp space
- `Mathlib.MeasureTheory.Function.LpSeminorm.Indicator` — ℒp seminorms and indicator functions
- `Mathlib.MeasureTheory.Function.LpSeminorm.LpNorm` — Real-valued Lᵖ norm
- `Mathlib.MeasureTheory.Function.LpSeminorm.Monotonicity` — Monotonicity and ℒp seminorms
- `Mathlib.MeasureTheory.Function.LpSeminorm.Prod` — ℒp spaces and products
- `Mathlib.MeasureTheory.Function.LpSeminorm.SMul` — Scalar multiplication on ℒp space
- `Mathlib.MeasureTheory.Function.LpSeminorm.TriangleInequality` — Triangle inequality for `Lp`-seminorm
- `Mathlib.MeasureTheory.Function.LpSeminorm.Trim` — Lp seminorm with respect to trimmed measure
- `Mathlib.MeasureTheory.Function.LpSpace.Basic` — Lp space
- `Mathlib.MeasureTheory.Function.LpSpace.Complete` — `Lp` is a complete space
- `Mathlib.MeasureTheory.Function.LpSpace.CompleteOfCompleteLp` — If an `Lp` space is complete, so is the target space
- `Mathlib.MeasureTheory.Function.LpSpace.ContinuousCompMeasurePreserving` — Continuity of `MeasureTheory.Lp.compMeasurePreserving`
- `Mathlib.MeasureTheory.Function.LpSpace.ContinuousFunctions` — Continuous functions in Lp space
- `Mathlib.MeasureTheory.Function.LpSpace.DomAct.Basic` — Action of `Mᵈᵐᵃ` on `Lᵖ` spaces
- `Mathlib.MeasureTheory.Function.LpSpace.DomAct.Continuous` — Continuity of the action of `Mᵈᵐᵃ` on `MeasureSpace.Lp E p μ`
- `Mathlib.MeasureTheory.Function.LpSpace.Indicator` — Indicator of a set as an element of `Lp`
- `Mathlib.MeasureTheory.Function.LpSpace.InfiniteSum` — Pointwise convergence of infinite sums in `Lᵖ`
- `Mathlib.MeasureTheory.Function.Piecewise` — Measurability of piecewise functions
- `Mathlib.MeasureTheory.Function.SimpleFunc` — Simple functions
- `Mathlib.MeasureTheory.Function.SimpleFuncDense` — Density of simple functions
- `Mathlib.MeasureTheory.Function.SimpleFuncDenseLp` — Density of simple functions
- `Mathlib.MeasureTheory.Function.SpecialFunctions.Arctan` — Measurability of arctan
- `Mathlib.MeasureTheory.Function.SpecialFunctions.Basic` — Measurability of real and complex functions
- `Mathlib.MeasureTheory.Function.SpecialFunctions.Inner` — Measurability of scalar products
- `Mathlib.MeasureTheory.Function.SpecialFunctions.RCLike` — Measurability of the basic `RCLike` functions
- `Mathlib.MeasureTheory.Function.SpecialFunctions.Sinc` — Measurability and integrability of the sinc function
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.AEStronglyMeasurable` — Strongly measurable and finitely strongly measurable functions
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.Basic` — Strongly measurable and finitely strongly measurable functions
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.ENNReal` — Finitely strongly measurable functions with value in ENNReal
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.Inner` — Inner products of strongly measurable functions are strongly measurable.
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.Lemmas` — Strongly measurable and finitely strongly measurable functions
- `Mathlib.MeasureTheory.Function.StronglyMeasurable.Lp` — Finitely strongly measurable functions in `Lp`
- `Mathlib.MeasureTheory.Function.UnifTight` — Uniform tightness
- `Mathlib.MeasureTheory.Function.UniformIntegrable` — Uniform integrability
- `Mathlib.MeasureTheory.SpecificCodomains.ContinuousMap` — Specific results about `ContinuousMap`-valued integration
- `Mathlib.MeasureTheory.SpecificCodomains.ContinuousMapZero` — Specific results about `ContinuousMapZero`-valued integration
- `Mathlib.MeasureTheory.SpecificCodomains.Pi` — Integrability in a product space
- `Mathlib.MeasureTheory.SpecificCodomains.WithLp` — Integrability in `WithLp`

## 4. Integration

*Source:* Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. IV–V · 88 modules

- `Mathlib.MeasureTheory.Constructions.AddChar` — Measurable space instance for additive characters
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Basic` — Borel (measurable) space
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Complex` — Equip `ℂ` with the Borel sigma-algebra
- `Mathlib.MeasureTheory.Constructions.BorelSpace.ContinuousLinearMap` — Measurable functions in normed spaces
- `Mathlib.MeasureTheory.Constructions.BorelSpace.ContinuousMap` — A measurable space structure on the type of continuous maps
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Metric` — Borel sigma algebras on (pseudo-)metric spaces
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Metrizable` — Measurable functions in (pseudo-)metrizable Borel spaces
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Order` — Borel sigma algebras on spaces with orders
- `Mathlib.MeasureTheory.Constructions.BorelSpace.Real` — Borel (measurable) spaces ℝ, ℝ≥0, ℝ≥0∞
- `Mathlib.MeasureTheory.Constructions.BorelSpace.WithTop` — Borel measurable space on `WithTop`
- `Mathlib.MeasureTheory.Constructions.ClosedCompactCylinders` — Cylinders with closed compact bases
- `Mathlib.MeasureTheory.Constructions.Cylinders` — π-systems of cylinders and square cylinders
- `Mathlib.MeasureTheory.Constructions.Dieudonne` — Dieudonné measure
- `Mathlib.MeasureTheory.Constructions.HaarToSphere` — Generalized polar coordinate change
- `Mathlib.MeasureTheory.Constructions.KolmogorovExtension` — Kolmogorov extension theorem
- `Mathlib.MeasureTheory.Constructions.Pi` — Indexed product measures
- `Mathlib.MeasureTheory.Constructions.Polish.Basic` — The Borel sigma-algebra on Polish spaces
- `Mathlib.MeasureTheory.Constructions.Polish.EmbeddingReal` — A Polish Borel space is measurably equivalent to a set of reals
- `Mathlib.MeasureTheory.Constructions.Polish.StronglyMeasurable` — Results about strongly measurable functions
- `Mathlib.MeasureTheory.Constructions.Projective` — Projective measure families and projective limits
- `Mathlib.MeasureTheory.Constructions.ProjectiveFamilyContent` — Additive content built from a projective family of measures
- `Mathlib.MeasureTheory.Constructions.SimpleGraph` — Sigma-algebra on simple graphs
- `Mathlib.MeasureTheory.Constructions.SubmoduleQuotient` — Measurability on the quotient of a module by a submodule
- `Mathlib.MeasureTheory.Constructions.UnitInterval` — The canonical measure on the unit interval
- `Mathlib.MeasureTheory.Integral.Asymptotics` — Bounding of integrals by asymptotics
- `Mathlib.MeasureTheory.Integral.Average` — Integral average of a function
- `Mathlib.MeasureTheory.Integral.Bochner.Basic` — Bochner integral
- `Mathlib.MeasureTheory.Integral.Bochner.ContinuousLinearMap` — Continuous linear maps composed with integration
- `Mathlib.MeasureTheory.Integral.Bochner.FundThmCalculus` — Fundamental theorem of calculus for set integrals
- `Mathlib.MeasureTheory.Integral.Bochner.L1` — Bochner integral
- `Mathlib.MeasureTheory.Integral.Bochner.Set` — Set integral
- `Mathlib.MeasureTheory.Integral.Bochner.SumMeasure` — Integral with respect to a sum of measures
- `Mathlib.MeasureTheory.Integral.Bochner.VitaliCaratheodory` — Vitali-Carathéodory theorem
- `Mathlib.MeasureTheory.Integral.BoundedContinuousFunction` — Integration of bounded continuous functions
- `Mathlib.MeasureTheory.Integral.CircleAverage` — Circle Averages
- `Mathlib.MeasureTheory.Integral.CircleIntegral` — Integral over a circle in `ℂ`
- `Mathlib.MeasureTheory.Integral.CircleTransform` — Circle integral transform
- `Mathlib.MeasureTheory.Integral.CompactlySupported` — Integrating compactly supported continuous functions
- `Mathlib.MeasureTheory.Integral.CurveIntegral.Basic` — Integral of a 1-form along a path
- `Mathlib.MeasureTheory.Integral.CurveIntegral.Poincare` — Poincaré lemma for 1-forms
- `Mathlib.MeasureTheory.Integral.DivergenceTheorem` — Divergence theorem for Bochner integral
- `Mathlib.MeasureTheory.Integral.DominatedConvergence` — The dominated convergence theorem
- `Mathlib.MeasureTheory.Integral.ExpDecay` — Integrals with exponential decay at ∞
- `Mathlib.MeasureTheory.Integral.FinMeasAdditive` — Additivity on measurable sets with finite measure
- `Mathlib.MeasureTheory.Integral.Gamma` — Integrals involving the Gamma function
- `Mathlib.MeasureTheory.Integral.Indicator` — Results about indicator functions, their integrals, and measures
- `Mathlib.MeasureTheory.Integral.IntegrableOn` — Functions integrable on a set and at a filter
- `Mathlib.MeasureTheory.Integral.IntegralEqImproper` — Links between an integral and its "improper" version
- `Mathlib.MeasureTheory.Integral.IntervalAverage` — Integral average over an interval
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.AbsolutelyContinuousFun` — Fundamental theorem of calculus and integration by parts for absolutely continuous functions
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.Basic` — Integral over an interval
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.ContDiff` — Fundamental theorem of calculus for `C^1` functions
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.DerivIntegrable` — `f'` is interval integrable for certain classes of functions `f`
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.DistLEIntegral` — Displacement is at most the integral of the speed
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.FundThmCalculus` — Fundamental Theorem of Calculus
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.IntegrationByParts` — Integration by parts and by substitution
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.LebesgueDifferentiationThm` — Lebesgue Differentiation Theorem (Interval Version)
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.MeanValue` — First and second mean value theorems for interval integrals
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.Periodic` — Integrals of periodic functions
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.Slope` — Some properties of the interval integral of `fun x ↦ slope f x (x + c)`, given a constant `c : ℝ`
- `Mathlib.MeasureTheory.Integral.IntervalIntegral.TrapezoidalRule` — The trapezoidal rule
- `Mathlib.MeasureTheory.Integral.Layercake` — The layer cake formula / Cavalieri's principle / tail probability formula
- `Mathlib.MeasureTheory.Integral.Lebesgue.Add` — Monotone convergence theorem and addition of Lebesgue integrals
- `Mathlib.MeasureTheory.Integral.Lebesgue.Basic` — Lower Lebesgue integral for `ℝ≥0∞`-valued functions
- `Mathlib.MeasureTheory.Integral.Lebesgue.Countable` — Lebesgue integral over finite and countable types, sets and measures
- `Mathlib.MeasureTheory.Integral.Lebesgue.DominatedConvergence` — Dominated convergence theorem
- `Mathlib.MeasureTheory.Integral.Lebesgue.Map` — Behavior of the Lebesgue integral under maps
- `Mathlib.MeasureTheory.Integral.Lebesgue.Markov` — Markov's inequality
- `Mathlib.MeasureTheory.Integral.Lebesgue.Norm` — Interactions between the Lebesgue integral and norms
- `Mathlib.MeasureTheory.Integral.Lebesgue.Sub` — Subtraction of Lebesgue integrals
- `Mathlib.MeasureTheory.Integral.LebesgueNormedSpace` — A lemma about measurability with density under scalar multiplication in normed spaces
- `Mathlib.MeasureTheory.Integral.Marginal` — Marginals of multivariate functions
- `Mathlib.MeasureTheory.Integral.MeanInequalities` — Mean value inequalities for integrals
- `Mathlib.MeasureTheory.Integral.MeanValue` — First mean value theorem for set integrals
- `Mathlib.MeasureTheory.Integral.PeakFunction` — Integrals against peak functions
- `Mathlib.MeasureTheory.Integral.Pi` — Integration with respect to a finite product of measures
- `Mathlib.MeasureTheory.Integral.Prod` — Integration with respect to the product measure
- `Mathlib.MeasureTheory.Integral.Regular` — Integrals of continuous functions with respect to regular measures
- `Mathlib.MeasureTheory.Integral.RieszMarkovKakutani.Basic` — Riesz–Markov–Kakutani representation theorem
- `Mathlib.MeasureTheory.Integral.RieszMarkovKakutani.NNReal` — Riesz–Markov–Kakutani representation theorem for `ℝ≥0`
- `Mathlib.MeasureTheory.Integral.RieszMarkovKakutani.Real` — Riesz–Markov–Kakutani representation theorem for real-linear functionals
- `Mathlib.MeasureTheory.Integral.SetToL1`
- `Mathlib.MeasureTheory.Integral.SetToL1.ChangeMeasure` — Change of measure for set-to-function extensions
- `Mathlib.MeasureTheory.Integral.SetToL1.DominatedConvergence` — Convergence and measurability for set-to-function extensions
- `Mathlib.MeasureTheory.Integral.SetToL1.Function` — Extension of set functions to integrable functions
- `Mathlib.MeasureTheory.Integral.SetToL1.L1` — Extension of set functions to L¹
- `Mathlib.MeasureTheory.Integral.SetToL1.SimpleFunc` — Extension from set functions to integrable simple functions
- `Mathlib.MeasureTheory.Integral.TorusIntegral` — Integral over a torus in `ℂⁿ`

## 5. Haar measure and measures on groups

*Source:* Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. VII · 18 modules

- `Mathlib.MeasureTheory.Group.AEStabilizer` — A.e. stabilizer of a set
- `Mathlib.MeasureTheory.Group.Action` — Measures invariant under group actions
- `Mathlib.MeasureTheory.Group.AddCircle` — Measure-theoretic results about the additive circle
- `Mathlib.MeasureTheory.Group.Arithmetic` — Typeclasses for measurability of operations
- `Mathlib.MeasureTheory.Group.Circle` — Measure-theoretic results about the circle
- `Mathlib.MeasureTheory.Group.Convolution` — The multiplicative and additive convolution of measures
- `Mathlib.MeasureTheory.Group.Defs` — Definitions about invariant measures
- `Mathlib.MeasureTheory.Group.FoelnerFilter` — Følner sequences and filters - definitions and properties
- `Mathlib.MeasureTheory.Group.FundamentalDomain` — Fundamental domain of a group action
- `Mathlib.MeasureTheory.Group.GeometryOfNumbers` — Geometry of numbers
- `Mathlib.MeasureTheory.Group.Integral` — Bochner Integration on Groups
- `Mathlib.MeasureTheory.Group.IntegralConvolution` — Bochner integrals of convolutions
- `Mathlib.MeasureTheory.Group.LIntegral` — Lebesgue Integration on Groups
- `Mathlib.MeasureTheory.Group.MeasurableEquiv` — (Scalar) multiplication and (vector) addition as measurable equivalences
- `Mathlib.MeasureTheory.Group.Measure` — Measures on Groups
- `Mathlib.MeasureTheory.Group.ModularCharacter` — Modular character of a locally compact group
- `Mathlib.MeasureTheory.Group.Pointwise` — Pointwise set operations on `MeasurableSet`s
- `Mathlib.MeasureTheory.Group.Prod` — Measure theory in the product of groups

## 6. Vector measures

*Source:* Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007), chap. VI · 23 modules

- `Mathlib.MeasureTheory.VectorMeasure.AddContent` — Constructing a vector measure from an additive content
- `Mathlib.MeasureTheory.VectorMeasure.Basic` — Basic API for vector measures
- `Mathlib.MeasureTheory.VectorMeasure.BoundedVariation` — Vector valued Stieltjes measure associated to a bounded variation function
- `Mathlib.MeasureTheory.VectorMeasure.Decomposition.Hahn` — Hahn decomposition
- `Mathlib.MeasureTheory.VectorMeasure.Decomposition.Jordan` — Jordan decomposition
- `Mathlib.MeasureTheory.VectorMeasure.Decomposition.JordanSub` — Jordan decomposition from signed measure subtraction
- `Mathlib.MeasureTheory.VectorMeasure.Decomposition.Lebesgue` — Lebesgue decomposition
- `Mathlib.MeasureTheory.VectorMeasure.Decomposition.RadonNikodym` — Radon-Nikodym derivatives of vector measures
- `Mathlib.MeasureTheory.VectorMeasure.Defs` — Vector-valued measures
- `Mathlib.MeasureTheory.VectorMeasure.Integral` — Integral of vector-valued function against vector measure
- `Mathlib.MeasureTheory.VectorMeasure.IntegrationByParts` — Integration by parts for vector measures associated to bounded variation functions
- `Mathlib.MeasureTheory.VectorMeasure.Operations` — Operations on vector measures
- `Mathlib.MeasureTheory.VectorMeasure.Order` — Order structure on vector measures
- `Mathlib.MeasureTheory.VectorMeasure.Prod` — Product of vector measures
- `Mathlib.MeasureTheory.VectorMeasure.Relations` — Relations between vector measures
- `Mathlib.MeasureTheory.VectorMeasure.SetIntegral` — Set integral
- `Mathlib.MeasureTheory.VectorMeasure.TotalVariation` — Total variation distance of vector measures
- `Mathlib.MeasureTheory.VectorMeasure.Variation.Basic` — Properties of variation
- `Mathlib.MeasureTheory.VectorMeasure.Variation.Defs` — Total variation for vector-valued measures
- `Mathlib.MeasureTheory.VectorMeasure.Variation.Semivariation` — The semivariation of a vector measure
- `Mathlib.MeasureTheory.VectorMeasure.Variation.SignedMeasure` — Equivalence of variation definitions for signed measures
- `Mathlib.MeasureTheory.VectorMeasure.WithDensity` — Vector measure defined by an integral
- `Mathlib.MeasureTheory.VectorMeasure.WithDensityVec` — Vector measure with density with respect to a vector measure

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


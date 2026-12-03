# Probability — volume structure

> Mathlib library `Mathlib.Probability` at revision `22d79a1`. 141 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **DURRETT**: R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Probability (Durrett)

## 1. Probability spaces and distributions

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 1 · 40 modules

- `Mathlib.Probability.CDF` — Cumulative distribution function of a real probability measure
- `Mathlib.Probability.Combinatorics.BinomialRandomGraph.Defs` — Binomial random graphs
- `Mathlib.Probability.Density` — Probability density function
- `Mathlib.Probability.Distributions.Bernoulli` — Bernoulli distribution
- `Mathlib.Probability.Distributions.Beta` — Beta distributions over ℝ
- `Mathlib.Probability.Distributions.Binomial` — Binomial random variables
- `Mathlib.Probability.Distributions.Cauchy` — Cauchy Distribution over ℝ
- `Mathlib.Probability.Distributions.Exponential` — Exponential distributions over ℝ
- `Mathlib.Probability.Distributions.Fernique` — Fernique's theorem for rotation-invariant measures
- `Mathlib.Probability.Distributions.Gamma` — Gamma distributions over ℝ
- `Mathlib.Probability.Distributions.Gaussian.Basic` — Gaussian distributions in Banach spaces
- `Mathlib.Probability.Distributions.Gaussian.CharFun` — Facts about Gaussian characteristic function
- `Mathlib.Probability.Distributions.Gaussian.Fernique` — Fernique's theorem for Gaussian measures
- `Mathlib.Probability.Distributions.Gaussian.HasGaussianLaw.Basic` — Gaussian random variables
- `Mathlib.Probability.Distributions.Gaussian.HasGaussianLaw.Def` — Gaussian random variables
- `Mathlib.Probability.Distributions.Gaussian.HasGaussianLaw.Independence` — Independence of Gaussian random variables
- `Mathlib.Probability.Distributions.Gaussian.IsGaussianProcess.Basic` — Gaussian processes
- `Mathlib.Probability.Distributions.Gaussian.IsGaussianProcess.Def` — Gaussian processes
- `Mathlib.Probability.Distributions.Gaussian.IsGaussianProcess.Independence` — Independence of Gaussian processes
- `Mathlib.Probability.Distributions.Gaussian.Multivariate` — Multivariate Gaussian distributions
- `Mathlib.Probability.Distributions.Gaussian.Real` — Gaussian distributions over ℝ
- `Mathlib.Probability.Distributions.Geometric` — Geometric distributions
- `Mathlib.Probability.Distributions.Pareto` — Pareto distributions over ℝ
- `Mathlib.Probability.Distributions.Poisson.Basic` — Poisson distributions over ℕ
- `Mathlib.Probability.Distributions.Poisson.PoissonLimitThm` — Poisson limit of binomial probabilities
- `Mathlib.Probability.Distributions.SetBernoulli` — Product of bernoulli distributions on a set
- `Mathlib.Probability.Distributions.TwoValued` — Distributions on two values
- `Mathlib.Probability.Distributions.Uniform` — Uniform distributions and probability mass functions
- `Mathlib.Probability.HasLaw` — Law of a random variable
- `Mathlib.Probability.HasLawExists` — Existence of Random Variables
- `Mathlib.Probability.IdentDistrib` — Identically distributed random variables
- `Mathlib.Probability.IdentDistribIndep` — Results about identically distributed random variables and independence
- `Mathlib.Probability.Notation` — Notations for probability theory
- `Mathlib.Probability.ProbabilityMassFunction.Basic` — Probability mass functions
- `Mathlib.Probability.ProbabilityMassFunction.Binomial` — The binomial distribution
- `Mathlib.Probability.ProbabilityMassFunction.Constructions` — Specific Constructions of Probability Mass Functions
- `Mathlib.Probability.ProbabilityMassFunction.Integrals` — Integrals with a measure derived from probability mass functions.
- `Mathlib.Probability.ProbabilityMassFunction.Monad` — Monad Operations for Probability Mass Functions
- `Mathlib.Probability.ProductMeasure` — Infinite product of probability measures
- `Mathlib.Probability.UniformOn` — Classical probability

## 2. Independence and laws of large numbers

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 2 · 26 modules

- `Mathlib.Probability.BorelCantelli` — The second Borel-Cantelli lemma
- `Mathlib.Probability.CondVar` — Conditional variance
- `Mathlib.Probability.Independence.Basic` — Independence of sets of sets and measure spaces (σ-algebras)
- `Mathlib.Probability.Independence.BoundedContinuousFunction` — Characterizing independence via bounded continuous functions
- `Mathlib.Probability.Independence.CharacteristicFunction` — Links between independence and characteristic function
- `Mathlib.Probability.Independence.Conditional` — Conditional Independence
- `Mathlib.Probability.Independence.InfinitePi` — Independence of an infinite family of random variables
- `Mathlib.Probability.Independence.Integrable` — Independence of functions implies that the measure is a probability measure
- `Mathlib.Probability.Independence.Integration` — Integration in Probability Theory
- `Mathlib.Probability.Independence.Kernel.Indep` — Independence of families of sets with respect to a kernel and a measure
- `Mathlib.Probability.Independence.Kernel.IndepFun` — Independence of random variables with respect to a kernel and a measure
- `Mathlib.Probability.Independence.Process.Basic` — Independence of stochastic processes
- `Mathlib.Probability.Independence.Process.HasIndepIncrements.Basic` — Stochastic processes with independent increments
- `Mathlib.Probability.Independence.Process.HasIndepIncrements.IsGaussianProcess` — A stochastic process with independent increments and Gaussian marginals is Gaussian
- `Mathlib.Probability.Independence.ZeroOne` — Kolmogorov's 0-1 law
- `Mathlib.Probability.Moments.Basic` — Moments and moment-generating function
- `Mathlib.Probability.Moments.ComplexMGF` — The complex-valued moment-generating function
- `Mathlib.Probability.Moments.Covariance` — Covariance
- `Mathlib.Probability.Moments.CovarianceBilin` — Covariance in Hilbert spaces
- `Mathlib.Probability.Moments.CovarianceBilinDual` — Covariance in Banach spaces
- `Mathlib.Probability.Moments.IntegrableExpMul` — Domain of the moment-generating function
- `Mathlib.Probability.Moments.MGFAnalytic` — The moment-generating function is analytic
- `Mathlib.Probability.Moments.SubGaussian` — Sub-Gaussian random variables
- `Mathlib.Probability.Moments.Tilted` — Results relating `Measure.tilted` to `mgf` and `cgf`
- `Mathlib.Probability.Moments.Variance` — Variance of random variables
- `Mathlib.Probability.StrongLaw` — The strong law of large numbers

## 3. Central limit theorems

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 3 · 2 modules

- `Mathlib.Probability.CentralLimitTheorem` — Central limit theorem
- `Mathlib.Probability.CramerWold` — Cramér-Wold Theorem

## 4. Conditional expectation and kernels

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 4.1 · 53 modules

- `Mathlib.Probability.ConditionalExpectation` — Probabilistic properties of the conditional expectation
- `Mathlib.Probability.ConditionalProbability` — Conditional Probability
- `Mathlib.Probability.Decision.BayesEstimator` — Bayes estimator
- `Mathlib.Probability.Decision.Risk.Basic` — Basic properties of the risk of an estimator
- `Mathlib.Probability.Decision.Risk.Countable` — Risk in countable spaces
- `Mathlib.Probability.Decision.Risk.Defs` — Risk of an estimator
- `Mathlib.Probability.Decision.Risk.RiskIncrease` — Risk increase (or statistical information)
- `Mathlib.Probability.HasCondDistrib` — A predicate for having a specified conditional distribution
- `Mathlib.Probability.Kernel.Basic` — Basic kernels
- `Mathlib.Probability.Kernel.Category.SFinKer` — SFinKer
- `Mathlib.Probability.Kernel.Category.Stoch` — Stoch
- `Mathlib.Probability.Kernel.CompProdEqIff` — Condition for two kernels to be equal almost everywhere
- `Mathlib.Probability.Kernel.Composition.AbsolutelyContinuous` — Absolute continuity of the composition of measures and kernels
- `Mathlib.Probability.Kernel.Composition.Comp` — Composition of kernels
- `Mathlib.Probability.Kernel.Composition.CompMap` — Lemmas about compositions and maps of kernels
- `Mathlib.Probability.Kernel.Composition.CompNotation` — Notation for the composition of a measure and a kernel
- `Mathlib.Probability.Kernel.Composition.CompProd` — Composition-product of kernels
- `Mathlib.Probability.Kernel.Composition.IntegralCompProd` — Bochner integral of a function against the composition and the composition-products of two kernels
- `Mathlib.Probability.Kernel.Composition.KernelLemmas` — Lemmas relating different ways to compose kernels
- `Mathlib.Probability.Kernel.Composition.Lemmas` — Lemmas relating different ways to compose measures and kernels
- `Mathlib.Probability.Kernel.Composition.MapComap` — Map of a kernel by a measurable function
- `Mathlib.Probability.Kernel.Composition.MeasureComp` — Lemmas about the composition of a measure and a kernel
- `Mathlib.Probability.Kernel.Composition.MeasureCompProd` — Composition-Product of a measure and a kernel
- `Mathlib.Probability.Kernel.Composition.ParallelComp` — Parallel composition of kernels
- `Mathlib.Probability.Kernel.Composition.Prod` — Product and composition of kernels
- `Mathlib.Probability.Kernel.Composition.RadonNikodym` — Radon-Nikodym derivative of a composition product
- `Mathlib.Probability.Kernel.Composition.WithDensity` — Composition of kernels and measures with density
- `Mathlib.Probability.Kernel.CondDistrib` — Regular conditional probability distribution
- `Mathlib.Probability.Kernel.Condexp` — Kernel associated with a conditional expectation
- `Mathlib.Probability.Kernel.Defs` — Markov Kernels
- `Mathlib.Probability.Kernel.Deterministic` — Class `IsDeterministic` of deterministic kernels
- `Mathlib.Probability.Kernel.Disintegration.Basic` — Disintegration of measures and kernels
- `Mathlib.Probability.Kernel.Disintegration.CDFToKernel` — Building a Markov kernel from a conditional cumulative distribution function
- `Mathlib.Probability.Kernel.Disintegration.CondCDF` — Conditional cumulative distribution function
- `Mathlib.Probability.Kernel.Disintegration.Density` — Kernel density
- `Mathlib.Probability.Kernel.Disintegration.Integral` — Lebesgue and Bochner integrals of conditional kernels
- `Mathlib.Probability.Kernel.Disintegration.MeasurableStieltjes` — Measurable parametric Stieltjes functions
- `Mathlib.Probability.Kernel.Disintegration.StandardBorel` — Existence of disintegration of measures and kernels for standard Borel spaces
- `Mathlib.Probability.Kernel.Disintegration.Unique` — Uniqueness of the conditional kernel
- `Mathlib.Probability.Kernel.Integral` — Bochner integrals of kernels
- `Mathlib.Probability.Kernel.Invariance` — Invariance of measures along a kernel
- `Mathlib.Probability.Kernel.IonescuTulcea.Maps` — Auxiliary maps for Ionescu-Tulcea theorem
- `Mathlib.Probability.Kernel.IonescuTulcea.PartialTraj` — Consecutive composition of kernels
- `Mathlib.Probability.Kernel.IonescuTulcea.Traj` — Ionescu-Tulcea theorem
- `Mathlib.Probability.Kernel.Irreducible` — Irreducibility of kernels
- `Mathlib.Probability.Kernel.MeasurableIntegral` — Measurability of the integral against a kernel
- `Mathlib.Probability.Kernel.MeasurableLIntegral` — Measurability of the integral against a kernel
- `Mathlib.Probability.Kernel.Posterior` — Posterior kernel
- `Mathlib.Probability.Kernel.Proper` — Proper kernels
- `Mathlib.Probability.Kernel.RadonNikodym` — Radon-Nikodym derivative and Lebesgue decomposition for kernels
- `Mathlib.Probability.Kernel.Representation` — Representation of kernels
- `Mathlib.Probability.Kernel.SetIntegral` — Integral against a kernel over a set
- `Mathlib.Probability.Kernel.WithDensity` — With Density

## 5. Martingales

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 4 · 7 modules

- `Mathlib.Probability.Martingale.Basic` — Martingales
- `Mathlib.Probability.Martingale.BorelCantelli` — Generalized Borel-Cantelli lemma
- `Mathlib.Probability.Martingale.Centering` — Centering lemma for stochastic processes
- `Mathlib.Probability.Martingale.Convergence` — Martingale convergence theorems
- `Mathlib.Probability.Martingale.OptionalSampling` — Optional sampling theorem
- `Mathlib.Probability.Martingale.OptionalStopping` — Optional stopping theorem (fair game theorem)
- `Mathlib.Probability.Martingale.Upcrossing` — Doob's upcrossing estimate

## 6. Stochastic processes and Brownian motion

*Source:* R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 7–8 · 13 modules

- `Mathlib.Probability.BrownianMotion.Basic` — Brownian motion
- `Mathlib.Probability.BrownianMotion.GaussianProjectiveFamily` — Finite dimensional distributions of Brownian motion
- `Mathlib.Probability.Process.Adapted` — Adapted and progressively measurable processes
- `Mathlib.Probability.Process.Filtration` — Filtrations
- `Mathlib.Probability.Process.FiniteDimensionalLaws` — Finite-dimensional distributions of a stochastic process
- `Mathlib.Probability.Process.HittingTime` — Hitting times
- `Mathlib.Probability.Process.Indistinguishable` — Indistinguishability of processes
- `Mathlib.Probability.Process.Kolmogorov` — Stochastic processes satisfying the Kolmogorov condition
- `Mathlib.Probability.Process.LimitProcess` — Limit of a stochastic process
- `Mathlib.Probability.Process.LocalProperty` — Local properties of processes
- `Mathlib.Probability.Process.PartitionFiltration` — Filtration built from the finite partitions of a countably generated measurable space
- `Mathlib.Probability.Process.Predictable` — Predictable σ-algebra
- `Mathlib.Probability.Process.Stopping` — Stopping times, stopped processes and stopped values

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


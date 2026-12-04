# NumberTheory — volume structure

> Mathlib library `Mathlib.NumberTheory` at revision `22d79a1`. 255 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **MILNE_ANT**: J. S. Milne, *Algebraic Number Theory* (author's free notes)
- **MILNE_MF**: J. S. Milne, *Modular Functions and Modular Forms* (author's free notes)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Number theory

## 1. Elementary number theory

*Source:* best practice (definitions before use; one subject per chapter) · 46 modules

- `Mathlib.NumberTheory.ADEInequality` — The inequality `p⁻¹ + q⁻¹ + r⁻¹ > 1`
- `Mathlib.NumberTheory.AlmostPrime` — Almost prime numbers
- `Mathlib.NumberTheory.Basic` — Basic results in number theory
- `Mathlib.NumberTheory.Bernoulli` — Bernoulli numbers
- `Mathlib.NumberTheory.BernoulliPolynomials` — Bernoulli polynomials
- `Mathlib.NumberTheory.Bertrand` — Bertrand's Postulate
- `Mathlib.NumberTheory.CarmichaelNumber` — Carmichael numbers
- `Mathlib.NumberTheory.Dioph` — Diophantine functions and Matiyasevic's theorem
- `Mathlib.NumberTheory.Divisors` — Divisor Finsets
- `Mathlib.NumberTheory.EllipticDivisibilitySequence` — Elliptic divisibility sequences
- `Mathlib.NumberTheory.FLT.Basic` — Statement of Fermat's Last Theorem
- `Mathlib.NumberTheory.FLT.Four` — Fermat's Last Theorem for the case n = 4
- `Mathlib.NumberTheory.FLT.MasonStothers` — Mason-Stothers theorem
- `Mathlib.NumberTheory.FLT.Polynomial` — Fermat's Last Theorem for polynomials over a field
- `Mathlib.NumberTheory.FLT.Three` — Fermat Last Theorem in the case `n = 3`
- `Mathlib.NumberTheory.FactorisationProperties` — Factorisation properties of natural numbers
- `Mathlib.NumberTheory.Fermat` — Fermat numbers
- `Mathlib.NumberTheory.FermatPsp` — Fermat Pseudoprimes
- `Mathlib.NumberTheory.FrobeniusNumber` — Frobenius Number
- `Mathlib.NumberTheory.Harmonic.Bounds`
- `Mathlib.NumberTheory.Harmonic.Defs`
- `Mathlib.NumberTheory.Harmonic.EulerMascheroni` — The Euler-Mascheroni constant `γ`
- `Mathlib.NumberTheory.Harmonic.GammaDeriv` — Derivative of Γ at positive integers
- `Mathlib.NumberTheory.Harmonic.Int`
- `Mathlib.NumberTheory.Harmonic.ZetaAsymp` — Asymptotics of `ζ s` as `s → 1` or `s → 0`
- `Mathlib.NumberTheory.LucasLehmer` — The Lucas-Lehmer test for Mersenne primes
- `Mathlib.NumberTheory.LucasPrimality` — The Lucas test for primes
- `Mathlib.NumberTheory.MaricaSchoenheim` — The Marica-Schönheim special case of Graham's conjecture
- `Mathlib.NumberTheory.Multiplicity` — Multiplicity in Number Theory
- `Mathlib.NumberTheory.Niven` — Niven's Theorem
- `Mathlib.NumberTheory.Pell` — Pell's Equation
- `Mathlib.NumberTheory.PellMatiyasevic` — Pell's equation and Matiyasevic's theorem
- `Mathlib.NumberTheory.PowModTotient` — Modular exponentiation with the totient function
- `Mathlib.NumberTheory.PrimeCounting` — The Prime Counting Function
- `Mathlib.NumberTheory.PrimesCongruentOne` — Primes congruent to one
- `Mathlib.NumberTheory.Primorial` — Primorial
- `Mathlib.NumberTheory.PythagoreanTriples` — Pythagorean Triples
- `Mathlib.NumberTheory.Rayleigh` — Rayleigh's theorem on Beatty sequences
- `Mathlib.NumberTheory.SmoothNumbers` — Smooth numbers
- `Mathlib.NumberTheory.SumFourSquares` — Lagrange's four square theorem
- `Mathlib.NumberTheory.SumTwoSquares` — Sums of two squares
- `Mathlib.NumberTheory.Wilson` — Wilson's theorem.
- `Mathlib.NumberTheory.Zsqrtd.Basic` — ℤ[√d]
- `Mathlib.NumberTheory.Zsqrtd.GaussianInt` — Gaussian integers
- `Mathlib.NumberTheory.Zsqrtd.QuadraticReciprocity` — Facts about the Gaussian integers relying on quadratic reciprocity.
- `Mathlib.NumberTheory.Zsqrtd.ToReal` — Image of `Zsqrtd` in `ℝ`

## 2. Quadratic reciprocity and characters

*Source:* J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 1 (background) · 19 modules

- `Mathlib.NumberTheory.AddCharacter.Trace` — The additive character attached to the trace
- `Mathlib.NumberTheory.DirichletCharacter.Basic` — Dirichlet Characters
- `Mathlib.NumberTheory.DirichletCharacter.Bounds` — Bounds for values of Dirichlet characters
- `Mathlib.NumberTheory.DirichletCharacter.GaussSum` — Gauss sums for Dirichlet characters
- `Mathlib.NumberTheory.DirichletCharacter.Orthogonality` — Orthogonality relations for Dirichlet characters
- `Mathlib.NumberTheory.GaussSum` — Gauss sums
- `Mathlib.NumberTheory.JacobiSum.Basic` — Jacobi Sums
- `Mathlib.NumberTheory.LegendreSymbol.AddCharacter` — Additive characters of finite rings and fields
- `Mathlib.NumberTheory.LegendreSymbol.Basic` — Legendre symbol
- `Mathlib.NumberTheory.LegendreSymbol.Complex` — Additive characters on finite fields
- `Mathlib.NumberTheory.LegendreSymbol.GaussEisensteinLemmas` — Lemmas of Gauss and Eisenstein
- `Mathlib.NumberTheory.LegendreSymbol.JacobiSymbol` — The Jacobi Symbol
- `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.Basic` — Quadratic characters of finite fields
- `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.GaussSum` — Quadratic characters of finite fields
- `Mathlib.NumberTheory.LegendreSymbol.QuadraticReciprocity` — Quadratic reciprocity.
- `Mathlib.NumberTheory.LegendreSymbol.ZModChar` — Quadratic characters on ℤ/nℤ
- `Mathlib.NumberTheory.MulChar.Basic` — Multiplicative characters of finite rings and fields
- `Mathlib.NumberTheory.MulChar.Duality` — Duality for multiplicative characters
- `Mathlib.NumberTheory.MulChar.Lemmas` — Further Results on multiplicative characters

## 3. Analytic number theory

*Source:* best practice (definitions before use; one subject per chapter) · 42 modules

- `Mathlib.NumberTheory.AbelSummation` — Abel's summation formula
- `Mathlib.NumberTheory.ArithmeticFunction.Carmichael` — The Carmichael function
- `Mathlib.NumberTheory.ArithmeticFunction.Defs` — Arithmetic Functions and Dirichlet Convolution
- `Mathlib.NumberTheory.ArithmeticFunction.LFunction` — Construction of L-functions
- `Mathlib.NumberTheory.ArithmeticFunction.Liouville` — The Liouville Function
- `Mathlib.NumberTheory.ArithmeticFunction.Misc` — Miscellaneous arithmetic Functions
- `Mathlib.NumberTheory.ArithmeticFunction.Moebius` — The Möbius function and Möbius inversion
- `Mathlib.NumberTheory.ArithmeticFunction.VonMangoldt` — The von Mangoldt Function
- `Mathlib.NumberTheory.ArithmeticFunction.Zeta` — The arithmetic function `ζ`
- `Mathlib.NumberTheory.Chebyshev` — Chebyshev functions
- `Mathlib.NumberTheory.EulerProduct.Basic` — Euler Products
- `Mathlib.NumberTheory.EulerProduct.DirichletLSeries` — The Euler Product for the Riemann Zeta Function and Dirichlet L-Series
- `Mathlib.NumberTheory.EulerProduct.ExpLog` — Logarithms of Euler Products
- `Mathlib.NumberTheory.LSeries.AbstractFuncEq` — Abstract functional equations for Mellin transforms
- `Mathlib.NumberTheory.LSeries.Basic` — L-series
- `Mathlib.NumberTheory.LSeries.Convergence` — Convergence of L-series
- `Mathlib.NumberTheory.LSeries.Convolution` — Dirichlet convolution of sequences and products of L-series
- `Mathlib.NumberTheory.LSeries.Deriv` — Differentiability and derivatives of L-series
- `Mathlib.NumberTheory.LSeries.Dirichlet` — L-series of Dirichlet characters and arithmetic functions
- `Mathlib.NumberTheory.LSeries.DirichletContinuation` — Analytic continuation of Dirichlet L-functions
- `Mathlib.NumberTheory.LSeries.HardyZ` — Hardy's Z function
- `Mathlib.NumberTheory.LSeries.HurwitzZeta` — The Hurwitz zeta function
- `Mathlib.NumberTheory.LSeries.HurwitzZetaEven` — Even Hurwitz zeta functions
- `Mathlib.NumberTheory.LSeries.HurwitzZetaOdd` — Odd Hurwitz zeta functions
- `Mathlib.NumberTheory.LSeries.HurwitzZetaValues` — Special values of Hurwitz and Riemann zeta functions
- `Mathlib.NumberTheory.LSeries.Injectivity` — A converging L-series determines its coefficients
- `Mathlib.NumberTheory.LSeries.Linearity` — Linearity of the L-series of `f` as a function of `f`
- `Mathlib.NumberTheory.LSeries.MellinEqDirichlet` — Dirichlet series as Mellin transforms
- `Mathlib.NumberTheory.LSeries.Nonvanishing` — The L-function of a Dirichlet character does not vanish on Re(s) ≥ 1
- `Mathlib.NumberTheory.LSeries.Positivity` — Positivity of values of L-series
- `Mathlib.NumberTheory.LSeries.PrimesInAP` — Dirichlet's Theorem on primes in arithmetic progression
- `Mathlib.NumberTheory.LSeries.RiemannZeta` — Definition of the Riemann zeta function
- `Mathlib.NumberTheory.LSeries.RiemannZetaLogDeriv` — The functional equation for the logarithmic derivative of the Riemann zeta function
- `Mathlib.NumberTheory.LSeries.SumCoeff` — Partial sums of coefficients of L-series
- `Mathlib.NumberTheory.LSeries.WeakPNT` — The weak prime number theorem
- `Mathlib.NumberTheory.LSeries.WienerIkehara` — The Wiener-Ikehara Tauberian theorem
- `Mathlib.NumberTheory.LSeries.ZMod` — L-series of functions on `ZMod N`
- `Mathlib.NumberTheory.LSeries.ZetaZeros` — Discreteness of the zeros of the Riemann zeta function
- `Mathlib.NumberTheory.SelbergSieve` — The Selberg Sieve
- `Mathlib.NumberTheory.SumPrimeReciprocals` — The sum of the reciprocals of the primes diverges
- `Mathlib.NumberTheory.TsumDivisorsAntidiagonal` — Lemmas on infinite sums over the antidiagonal of the divisors function
- `Mathlib.NumberTheory.ZetaValues` — Critical values of the Riemann zeta function

## 4. Diophantine approximation and transcendence

*Source:* best practice (definitions before use; one subject per chapter) · 20 modules

- `Mathlib.NumberTheory.DiophantineApproximation.Basic` — Diophantine Approximation
- `Mathlib.NumberTheory.DiophantineApproximation.ContinuedFractions` — Diophantine Approximation using continued fractions
- `Mathlib.NumberTheory.DiophantineApproximation.Hurwitz` — Hurwitz's Theorem in Diophantine Approximation
- `Mathlib.NumberTheory.Height.Basic` — Basic theory of heights
- `Mathlib.NumberTheory.Height.EllipticCurve` — The naïve height and the approximate parallelogram law
- `Mathlib.NumberTheory.Height.MvPolynomial` — Height bounds for linear and polynomial maps
- `Mathlib.NumberTheory.Height.Northcott` — Results on the Northcott property for heights
- `Mathlib.NumberTheory.Height.NumberField` — Heights over number fields
- `Mathlib.NumberTheory.Height.Projectivization` — Heights of points in projective space
- `Mathlib.NumberTheory.MahlerMeasure` — Mahler measure of integer polynomials
- `Mathlib.NumberTheory.Real.GoldenRatio` — The golden ratio and its conjugate
- `Mathlib.NumberTheory.Real.Irrational` — Irrational real numbers
- `Mathlib.NumberTheory.SiegelsLemma` — Siegel's Lemma
- `Mathlib.NumberTheory.Transcendental.Lindemann.AnalyticalPart` — Analytic part of the Lindemann-Weierstrass theorem
- `Mathlib.NumberTheory.Transcendental.Liouville.Basic` — Liouville's theorem
- `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleNumber` — Liouville constants
- `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleWith` — Liouville numbers with a given exponent
- `Mathlib.NumberTheory.Transcendental.Liouville.Measure` — Volume of the set of Liouville numbers
- `Mathlib.NumberTheory.Transcendental.Liouville.Residual` — Density of Liouville numbers
- `Mathlib.NumberTheory.WellApproximable` — Well-approximable numbers and Gallagher's ergodic theorem

## 5. Algebraic number theory

*Source:* J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 2–8 · 66 modules

- `Mathlib.NumberTheory.ClassNumber.AdmissibleAbs` — Admissible absolute value on the integers
- `Mathlib.NumberTheory.ClassNumber.AdmissibleAbsoluteValue` — Admissible absolute values
- `Mathlib.NumberTheory.ClassNumber.AdmissibleCardPowDegree` — Admissible absolute values on polynomials
- `Mathlib.NumberTheory.ClassNumber.Finite` — Class numbers of global fields
- `Mathlib.NumberTheory.ClassNumber.FunctionField` — Class numbers of function fields
- `Mathlib.NumberTheory.Cyclotomic.Basic` — Cyclotomic extensions
- `Mathlib.NumberTheory.Cyclotomic.CyclotomicCharacter` — The cyclotomic character
- `Mathlib.NumberTheory.Cyclotomic.Discriminant` — Discriminant of cyclotomic fields
- `Mathlib.NumberTheory.Cyclotomic.Gal` — Galois group of cyclotomic extensions
- `Mathlib.NumberTheory.Cyclotomic.PrimitiveRoots` — Primitive roots in cyclotomic fields
- `Mathlib.NumberTheory.FunctionField` — Function fields
- `Mathlib.NumberTheory.FundamentalDiscriminant` — Fundamental discriminants
- `Mathlib.NumberTheory.KummerDedekind` — Kummer-Dedekind theorem
- `Mathlib.NumberTheory.LocalField.Basic` — Definition of (Non-archimedean) local fields
- `Mathlib.NumberTheory.NumberField.AdeleRing` — The adele ring of a number field
- `Mathlib.NumberTheory.NumberField.Basic` — Number fields
- `Mathlib.NumberTheory.NumberField.CMField` — CM-extension of number fields
- `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.Basic` — Canonical embedding of a number field
- `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.ConvexBody` — Convex Bodies
- `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.FundamentalCone` — Fundamental Cone
- `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.NormLeOne` — Fundamental Cone: set of elements of norm ≤ 1
- `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.PolarCoord` — Polar coordinate change of variables for the mixed space of a number field
- `Mathlib.NumberTheory.NumberField.ClassNumber` — Class numbers of number fields
- `Mathlib.NumberTheory.NumberField.Completion.FinitePlace` — Finite places of number fields
- `Mathlib.NumberTheory.NumberField.Completion.InfinitePlace` — The completion of a number field at an infinite place
- `Mathlib.NumberTheory.NumberField.Completion.LiesOverInstances` — `LiesOver` instances for completions of number fields
- `Mathlib.NumberTheory.NumberField.Completion.Ramification` — Ramification theory of completions of number fields
- `Mathlib.NumberTheory.NumberField.Cyclotomic.Basic` — Ring of integers of cyclotomic fields
- `Mathlib.NumberTheory.NumberField.Cyclotomic.Embeddings` — Cyclotomic extensions of `ℚ` are totally complex number fields.
- `Mathlib.NumberTheory.NumberField.Cyclotomic.Galois` — Galois theory for cyclotomic fields
- `Mathlib.NumberTheory.NumberField.Cyclotomic.Ideal` — Ideals in cyclotomic fields
- `Mathlib.NumberTheory.NumberField.Cyclotomic.PID` — Cyclotomic fields whose ring of integers is a PID.
- `Mathlib.NumberTheory.NumberField.Cyclotomic.Three` — Third Cyclotomic Field
- `Mathlib.NumberTheory.NumberField.DedekindZeta` — The Dedekind zeta function of a number field
- `Mathlib.NumberTheory.NumberField.DirichletDensity` — Dirichlet density of a set of prime ideals
- `Mathlib.NumberTheory.NumberField.Discriminant.Basic` — Number field discriminant
- `Mathlib.NumberTheory.NumberField.Discriminant.Defs` — Number field discriminant
- `Mathlib.NumberTheory.NumberField.Discriminant.Different` — (Absolute) Discriminant and Different Ideal
- `Mathlib.NumberTheory.NumberField.EquivReindex` — Reindexed basis
- `Mathlib.NumberTheory.NumberField.ExistsRamified` — Every number field has a ramified prime over `ℚ`
- `Mathlib.NumberTheory.NumberField.FiniteAdeleRing` — The finite adele ring of a number field
- `Mathlib.NumberTheory.NumberField.FractionalIdeal` — Fractional ideals of number fields
- `Mathlib.NumberTheory.NumberField.HeckeLFunction` — Hecke L-Functions
- `Mathlib.NumberTheory.NumberField.House` — House of an algebraic number
- `Mathlib.NumberTheory.NumberField.Ideal.Asymptotics` — Asymptotics on integral ideals of a number field
- `Mathlib.NumberTheory.NumberField.Ideal.Basic` — Basic results on integral ideals of a number field
- `Mathlib.NumberTheory.NumberField.Ideal.KummerDedekind` — Kummer-Dedekind criterion for the splitting of prime numbers
- `Mathlib.NumberTheory.NumberField.InfiniteAdeleRing` — The infinite adele ring of a number field
- `Mathlib.NumberTheory.NumberField.InfinitePlace.Basic` — Infinite places of a number field
- `Mathlib.NumberTheory.NumberField.InfinitePlace.Embeddings` — Embeddings of number fields
- `Mathlib.NumberTheory.NumberField.InfinitePlace.Ramification` — Ramification of infinite places of a number field
- `Mathlib.NumberTheory.NumberField.InfinitePlace.TotallyRealComplex` — Totally real and totally complex number fields
- `Mathlib.NumberTheory.NumberField.Norm` — Norm in number fields
- `Mathlib.NumberTheory.NumberField.ProductFormula` — The Product Formula for number fields
- `Mathlib.NumberTheory.NumberField.Units.Basic` — Units of a number field
- `Mathlib.NumberTheory.NumberField.Units.DirichletTheorem` — Dirichlet theorem on the group of units of a number field
- `Mathlib.NumberTheory.NumberField.Units.Regulator` — Regulator of a number field
- `Mathlib.NumberTheory.Ostrowski` — Ostrowski’s Theorem
- `Mathlib.NumberTheory.RamificationInertia.Basic` — Ramification index and inertia degree
- `Mathlib.NumberTheory.RamificationInertia.Galois` — Ramification theory in Galois extensions of Dedekind domains
- `Mathlib.NumberTheory.RamificationInertia.HilbertTheory` — Decomposition and inertia rings
- `Mathlib.NumberTheory.RamificationInertia.Inertia` — Ramification index and inertia degree
- `Mathlib.NumberTheory.RamificationInertia.Ramification` — Ramification index
- `Mathlib.NumberTheory.RamificationInertia.Unramified` — Unramified and ramification index
- `Mathlib.NumberTheory.RamificationInertia.Valuation`
- `Mathlib.NumberTheory.RatFunc.Ostrowski` — Ostrowski's theorem for `K(X)`

## 6. p-adic numbers

*Source:* J. S. Milne, *Algebraic Number Theory* (author's free notes), chap. 7 · 19 modules

- `Mathlib.NumberTheory.Padics.AddChar` — Additive characters of `ℤ_[p]`
- `Mathlib.NumberTheory.Padics.Complex` — The field `ℂ_[p]` of `p`-adic complex numbers.
- `Mathlib.NumberTheory.Padics.HeightOneSpectrum` — Isomorphisms between `adicCompletion ℚ` and `ℚ_[p]`
- `Mathlib.NumberTheory.Padics.Hensel` — Hensel's lemma on `ℤ_p`
- `Mathlib.NumberTheory.Padics.LocalField` — `ℚ_[p]` is a non-archimedean local field
- `Mathlib.NumberTheory.Padics.MahlerBasis` — The Mahler basis of continuous functions
- `Mathlib.NumberTheory.Padics.Measure.AmiceTransform` — The Amice transform
- `Mathlib.NumberTheory.Padics.Measure.Basic` — Abstract measures on topological spaces
- `Mathlib.NumberTheory.Padics.Measure.Monoid` — Distributions on a topological monoid
- `Mathlib.NumberTheory.Padics.Measure.Topology` — Topologies on spaces of measures
- `Mathlib.NumberTheory.Padics.PadicIntegers` — p-adic integers
- `Mathlib.NumberTheory.Padics.PadicNorm` — p-adic norm
- `Mathlib.NumberTheory.Padics.PadicNumbers` — p-adic numbers
- `Mathlib.NumberTheory.Padics.PadicVal.Basic` — `p`-adic Valuation
- `Mathlib.NumberTheory.Padics.PadicVal.Defs` — `p`-adic Valuation
- `Mathlib.NumberTheory.Padics.ProperSpace` — Properness of the p-adic numbers
- `Mathlib.NumberTheory.Padics.RingHoms` — Relating `ℤ_[p]` to `ZMod (p ^ n)`, aka `ℤ/p^nℤ`.
- `Mathlib.NumberTheory.Padics.ValuativeRel` — p-adic numbers with a valuative relation
- `Mathlib.NumberTheory.Padics.WithVal` — Equivalence between `ℚ_[p]` and `(Rat.padicValuation p).Completion`

## 7. Modular forms

*Source:* J. S. Milne, *Modular Functions and Modular Forms* (author's free notes), chap. 1–4 · 43 modules

- `Mathlib.NumberTheory.HeckeRing.Defs` — Hecke rings: definitions
- `Mathlib.NumberTheory.Modular` — The action of the modular group SL(2, ℤ) on the upper half-plane
- `Mathlib.NumberTheory.ModularForms.ArithmeticSubgroups` — Arithmetic subgroups of `GL(2, ℝ)`
- `Mathlib.NumberTheory.ModularForms.Basic` — Modular forms
- `Mathlib.NumberTheory.ModularForms.BoundedAtCusp` — Boundedness and vanishing at cusps
- `Mathlib.NumberTheory.ModularForms.Bounds` — Bounds for the norm of a modular form
- `Mathlib.NumberTheory.ModularForms.CongruenceSubgroups` — Congruence subgroups
- `Mathlib.NumberTheory.ModularForms.CuspFormSubmodule` — Cusp form submodule and IsCuspForm predicate
- `Mathlib.NumberTheory.ModularForms.Cusps` — Cusps
- `Mathlib.NumberTheory.ModularForms.DedekindEta` — Dedekind eta function
- `Mathlib.NumberTheory.ModularForms.Derivative` — Derivatives of modular forms
- `Mathlib.NumberTheory.ModularForms.DimensionFormulas.LevelOne`
- `Mathlib.NumberTheory.ModularForms.Discriminant` — The modular discriminant Δ
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Basic` — Eisenstein series are Modular Forms
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Defs` — Eisenstein Series
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Defs` — Eisenstein Series E2
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.MDifferentiable` — MDifferentiability of the weight 2 Eisenstein series
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Summable` — Summability of E2
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Transform` — Slash action on E2
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.IsBoundedAtImInfty` — Boundedness of Eisenstein series
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.MDifferentiable` — Holomorphicity of Eisenstein series
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.QExpansion` — Eisenstein series q-expansions
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Summable` — Summability of Eisenstein series
- `Mathlib.NumberTheory.ModularForms.EisensteinSeries.UniformConvergence` — Uniform convergence of Eisenstein series
- `Mathlib.NumberTheory.ModularForms.Identities` — Identities of ModularForms and SlashInvariantForms
- `Mathlib.NumberTheory.ModularForms.JacobiTheta.Bounds` — Asymptotic bounds for Jacobi theta functions
- `Mathlib.NumberTheory.ModularForms.JacobiTheta.Manifold` — Manifold differentiability of the Jacobi theta function
- `Mathlib.NumberTheory.ModularForms.JacobiTheta.OneVariable` — Jacobi's theta function
- `Mathlib.NumberTheory.ModularForms.JacobiTheta.TwoVariable` — The two-variable Jacobi theta function
- `Mathlib.NumberTheory.ModularForms.LFunction` — The `L`-function of a modular form
- `Mathlib.NumberTheory.ModularForms.LevelOne`
- `Mathlib.NumberTheory.ModularForms.LevelOne.Basic` — Level one modular forms
- `Mathlib.NumberTheory.ModularForms.LevelOne.DimensionFormula` — Dimension formula and Sturm bound for level 1 modular forms
- `Mathlib.NumberTheory.ModularForms.LevelOne.GradedRing` — The graded ring of level-1 modular forms
- `Mathlib.NumberTheory.ModularForms.NormTrace` — Restriction, translation, norm and trace
- `Mathlib.NumberTheory.ModularForms.OrderAtInfty` — Order at infinity
- `Mathlib.NumberTheory.ModularForms.Petersson` — The Petersson scalar product
- `Mathlib.NumberTheory.ModularForms.ProperlyDiscontinuous` — Arithmetic subgroups act properly discontinuously
- `Mathlib.NumberTheory.ModularForms.QExpansion` — q-expansions of functions on the upper half plane
- `Mathlib.NumberTheory.ModularForms.QExpansionInjective` — Injectivity of the `q`-expansion on the graded ring of modular forms
- `Mathlib.NumberTheory.ModularForms.RamanujanFormula` — Ramanujan's formulas for derivatives of Eisenstein series
- `Mathlib.NumberTheory.ModularForms.SlashActions` — Slash actions
- `Mathlib.NumberTheory.ModularForms.SlashInvariantForms` — Slash invariant forms

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


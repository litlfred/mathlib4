# Number Theory — narrative outline

> Linearised from the import graph of `Mathlib/NumberTheory` at revision `c3e54ab` by `lean-library-ingest`. 255 modules, 7413 declarations (2865 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. The inequality `p⁻¹ + q⁻¹ + r⁻¹ > 1`

### 1.1 The inequality `p⁻¹ + q⁻¹ + r⁻¹ > 1`

*Source:* `Mathlib.NumberTheory.ADEInequality` (234 lines; 9 definitions/instances, 17 results; Johan Commelin)

## 2. Divisor Finsets

### 2.1 Divisor Finsets

*Source:* `Mathlib.NumberTheory.Divisors` (777 lines; 7 definitions/instances, 118 results; Aaron Anderson)

- 2.1.1 Conventions

## 3. Factorisation properties of natural numbers

### 3.1 Factorisation properties of natural numbers

*Source:* `Mathlib.NumberTheory.FactorisationProperties` (244 lines; 5 definitions/instances, 34 results; Colin Jones) · *cites* [Prielipp1970]

## 4. Basic results in number theory

### 4.1 Basic results in number theory

*Source:* `Mathlib.NumberTheory.Basic` (50 lines; 0 definitions/instances, 2 results; Johan Commelin, Kenny Lau)

- 4.1.1 Main statement

## 5. Hecke rings: definitions

### 5.1 Hecke rings: definitions

*Source:* `Mathlib.NumberTheory.HeckeRing.Defs` (229 lines; 12 definitions/instances, 13 results; Chris Birkbeck) · *cites* [shimura1971], [krieg1990]

## 6. Fundamental discriminants

### 6.1 Fundamental discriminants

*Source:* `Mathlib.NumberTheory.FundamentalDiscriminant` (113 lines; 1 definitions/instances, 8 results; Xavier Roblot)

## 7. The Marica-Schönheim special case of Graham's conjecture

### 7.1 The Marica-Schönheim special case of Graham's conjecture

*Source:* `Mathlib.NumberTheory.MaricaSchoenheim` (70 lines; 1 definitions/instances, 1 results; Yaël Dillies) · *cites* [Graham1983]

## 8. Elliptic divisibility sequences

### 8.1 Elliptic divisibility sequences

*Source:* `Mathlib.NumberTheory.EllipticDivisibilitySequence` (984 lines; 16 definitions/instances, 124 results; David Kurniadi Angdinata, Junyan Xu) · *cites* [stange2011], [ward1948], [xu2026]

- 8.1.1 Mathematical background

## 9. The Prime Counting Function

### 9.1 The Prime Counting Function

*Source:* `Mathlib.NumberTheory.PrimeCounting` (289 lines; 4 definitions/instances, 53 results; Bolton Bailey, Ralf Stephan)

## 10. Smooth numbers

### 10.1 Smooth numbers

*Source:* `Mathlib.NumberTheory.SmoothNumbers` (484 lines; 8 definitions/instances, 49 results; Michael Stoll, Ralf Stephan)

- 10.1.1 `s`-factored numbers
- 10.1.2 `n`-smooth numbers
- 10.1.3 Smooth and rough numbers up to a bound

## 11. Primorial

### 11.1 Primorial

*Source:* `Mathlib.NumberTheory.Primorial` (153 lines; 1 definitions/instances, 22 results; Patrick Stevens, Yury Kudryashov, Bhavik Mehta)

## 12. Pythagorean Triples

### 12.1 Pythagorean Triples

*Source:* `Mathlib.NumberTheory.PythagoreanTriples` (629 lines; 4 definitions/instances, 33 results; Paul van Wamelen)

- 12.1.1 A parametrization of the unit circle

## 13. The Lucas test for primes

### 13.1 The Lucas test for primes

*Source:* `Mathlib.NumberTheory.LucasPrimality` (77 lines; 0 definitions/instances, 3 results; Bolton Bailey)

## 14. Frobenius Number

### 14.1 Frobenius Number

*Source:* `Mathlib.NumberTheory.FrobeniusNumber` (229 lines; 3 definitions/instances, 17 results; Alex Zhao, Daniel Buth, Sebastian Meier, Junyan Xu)

- 14.1.1 Theorem Statement

## 15. Real

### 15.1 Irrational real numbers

*Source:* `Mathlib.NumberTheory.Real.Irrational` (520 lines; 5 definitions/instances, 114 results; Mario Carneiro, Abhimanyu Pallavi Sudhir, Jean Lo, Calle Sönne, Yury Kudryashov)

- 15.1.1 Irrationality of roots of integer and rational numbers
- 15.1.2 Dot-style operations on `Irrational`
- 15.1.3 Simplification lemmas about operations

### 15.2 The golden ratio and its conjugate

*Source:* `Mathlib.NumberTheory.Real.GoldenRatio` (240 lines; 3 definitions/instances, 31 results; Anatole Dedecker, Alexey Soloyev, Junyan Xu, Kamila Szewczyk)

- 15.2.1 Irrationality
- 15.2.2 Links with Fibonacci sequence

## 16. Rayleigh's theorem on Beatty sequences

### 16.1 Rayleigh's theorem on Beatty sequences

*Source:* `Mathlib.NumberTheory.Rayleigh` (181 lines; 2 definitions/instances, 10 results; Jason Yuen)

## 17. Diophantine Approximation

### 17.1 Hurwitz's Theorem in Diophantine Approximation

*Source:* `Mathlib.NumberTheory.DiophantineApproximation.Hurwitz` (365 lines; 2 definitions/instances, 26 results; Yuanxia Xu)

- 17.1.1 Bridging `IsGoodApprox` to `aux₀` hypotheses
- 17.1.2 Important contradiction
- 17.1.3 Mediant properties
- 17.1.4 Key step: one of three consecutive Farey endpoints is good
- 17.1.5 Generating brackets of arbitrarily large denominators
- 17.1.6 From ℤ to ℚ, and infinitude

### 17.2 Diophantine Approximation

*Source:* `Mathlib.NumberTheory.DiophantineApproximation.Basic` (580 lines; 2 definitions/instances, 20 results; Michael Geißer, Michael Stoll)

- 17.2.1 Dirichlet's approximation theorem
- 17.2.2 Infinitely many good approximations to irrational numbers
- 17.2.3 Finitely many good approximations to rational numbers
- 17.2.4 Legendre's Theorem on Rational Approximation
- 17.2.5 Convergents: definition and API lemmas
- 17.2.6 The key technical condition for the induction proof
- 17.2.7 The main result

### 17.3 Diophantine Approximation using continued fractions

*Source:* `Mathlib.NumberTheory.DiophantineApproximation.ContinuedFractions` (63 lines; 0 definitions/instances, 2 results; Michael Geißer, Michael Stoll)

## 18. Kummer-Dedekind theorem

### 18.1 Kummer-Dedekind theorem

*Source:* `Mathlib.NumberTheory.KummerDedekind` (234 lines; 2 definitions/instances, 5 results; Anne Baanen, Paul Lezeau) · *cites* [Neukirch1992]

## 19. Fermat Pseudoprimes

### 19.1 Fermat Pseudoprimes

*Source:* `Mathlib.NumberTheory.FermatPsp` (359 lines; 5 definitions/instances, 14 results; Niels Voss)

## 20. Modular exponentiation with the totient function

### 20.1 Modular exponentiation with the totient function

*Source:* `Mathlib.NumberTheory.PowModTotient` (55 lines; 0 definitions/instances, 4 results; Bolton Bailey)

## 21. Lagrange's four square theorem

### 21.1 Lagrange's four square theorem

*Source:* `Mathlib.NumberTheory.SumFourSquares` (215 lines; 0 definitions/instances, 8 results; Chris Hughes)

## 22. Wilson's theorem.

### 22.1 Wilson's theorem.

*Source:* `Mathlib.NumberTheory.Wilson` (136 lines; 0 definitions/instances, 6 results; John Nicol, Haobo Ma, Wenlin Zhang)

## 23. Arithmetic Function

### 23.1 Arithmetic Functions and Dirichlet Convolution

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Defs` (663 lines; 35 definitions/instances, 54 results; Aaron Anderson)

### 23.2 The arithmetic function `ζ`

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Zeta` (244 lines; 4 definitions/instances, 28 results; Aaron Anderson)

### 23.3 Miscellaneous arithmetic Functions

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Misc` (480 lines; 6 definitions/instances, 61 results; Aaron Anderson)

### 23.4 The Liouville Function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Liouville` (55 lines; 1 definitions/instances, 5 results; Thomas Browning)

### 23.5 The Möbius function and Möbius inversion

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Moebius` (387 lines; 3 definitions/instances, 33 results; Aaron Anderson)

### 23.6 Construction of L-functions

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.LFunction` (350 lines; 2 definitions/instances, 10 results; Thomas Browning)

### 23.7 The von Mangoldt Function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.VonMangoldt` (175 lines; 2 definitions/instances, 16 results; Bhavik Mehta)

### 23.8 The Carmichael function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Carmichael` (183 lines; 1 definitions/instances, 18 results; Snir Broshi)

## 24. Almost prime numbers

### 24.1 Almost prime numbers

*Source:* `Mathlib.NumberTheory.AlmostPrime` (96 lines; 3 definitions/instances, 8 results; Adam Kiezun)

## 25. The Selberg Sieve

### 25.1 The Selberg Sieve

*Source:* `Mathlib.NumberTheory.SelbergSieve` (408 lines; 10 definitions/instances, 22 results; Arend Mellendijk) · *cites* [MR3971232]

## 26. Lemmas on infinite sums over the antidiagonal of the divisors function

### 26.1 Lemmas on infinite sums over the antidiagonal of the divisors function

*Source:* `Mathlib.NumberTheory.TsumDivisorsAntidiagonal` (150 lines; 2 definitions/instances, 10 results; Chris Birkbeck)

## 27. Bertrand's Postulate

### 27.1 Bertrand's Postulate

*Source:* `Mathlib.NumberTheory.Bertrand` (248 lines; 0 definitions/instances, 7 results; Patrick Stevens, Bolton Bailey)

## 28. Carmichael numbers

### 28.1 Carmichael numbers

*Source:* `Mathlib.NumberTheory.CarmichaelNumber` (178 lines; 1 definitions/instances, 17 results; Felix Pernegger)

## 29. Niven's Theorem

### 29.1 Niven's Theorem

*Source:* `Mathlib.NumberTheory.Niven` (170 lines; 0 definitions/instances, 19 results; Alex Meiburg, Snir Broshi)

## 30. Definition of (Non-archimedean) local fields

### 30.1 Definition of (Non-archimedean) local fields

*Source:* `Mathlib.NumberTheory.LocalField.Basic` (192 lines; 13 definitions/instances, 1 results; Andrew Yang)

## 31. The sum of the reciprocals of the primes diverges

### 31.1 The sum of the reciprocals of the primes diverges

*Source:* `Mathlib.NumberTheory.SumPrimeReciprocals` (140 lines; 0 definitions/instances, 9 results; Michael Stoll)

## 32. Siegel's Lemma

### 32.1 Siegel's Lemma

*Source:* `Mathlib.NumberTheory.SiegelsLemma` (186 lines; 0 definitions/instances, 8 results; Fabrizio Barroero, Laura Capuano, Amos Turchet)

## 33. The action of the modular group SL(2, ℤ) on the upper half-plane

### 33.1 The action of the modular group SL(2, ℤ) on the upper half-plane

*Source:* `Mathlib.NumberTheory.Modular` (984 lines; 5 definitions/instances, 56 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu) · *cites* [serre1973]

- 33.1.1 Discussion
- 33.1.2 Topological properties of the fundamental domain

## 34. Ostrowski's theorem for `K(X)`

### 34.1 Ostrowski's theorem for `K(X)`

*Source:* `Mathlib.NumberTheory.RatFunc.Ostrowski` (286 lines; 2 definitions/instances, 16 results; María Inés de Frutos-Fernández, Xavier Généreux)

## 35. Function fields

### 35.1 Function fields

*Source:* `Mathlib.NumberTheory.FunctionField` (236 lines; 11 definitions/instances, 10 results; Anne Baanen, Ashvni Narayanan) · *cites* [samuel1967], [rosen2002]

## 36. Mul Char

### 36.1 Multiplicative characters of finite rings and fields

*Source:* `Mathlib.NumberTheory.MulChar.Basic` (653 lines; 23 definitions/instances, 55 results; Michael Stoll)

- 36.1.1 Definitions related to multiplicative characters
- 36.1.2 Equivalence of multiplicative characters with homomorphisms on units
- 36.1.3 Commutative group structure on multiplicative characters
- 36.1.4 Properties of multiplicative characters
- 36.1.5 Multiplicative characters with finite domain
- 36.1.6 Multiplicative characters on rings

### 36.2 Further Results on multiplicative characters

*Source:* `Mathlib.NumberTheory.MulChar.Lemmas` (237 lines; 4 definitions/instances, 15 results; Michael Stoll)

- 36.2.1 Multiplicative characters on finite monoids with cyclic unit group
- 36.2.2 Multiplicative characters on finite fields

### 36.3 Duality for multiplicative characters

*Source:* `Mathlib.NumberTheory.MulChar.Duality` (146 lines; 3 definitions/instances, 10 results; Michael Stoll)

## 37. Padics

### 37.1 `p`-adic Valuation

*Source:* `Mathlib.NumberTheory.Padics.PadicVal.Defs` (102 lines; 0 definitions/instances, 7 results; Robert Y. Lewis, Matthew Robert Ballard)

### 37.2 `p`-adic Valuation

*Source:* `Mathlib.NumberTheory.Padics.PadicVal.Basic` (818 lines; 2 definitions/instances, 82 results; Robert Y. Lewis, Matthew Robert Ballard) · *cites* [gouvea1997], [lewis2019]

- 37.2.1 Calculations with `p`-adic valuations

### 37.3 p-adic norm

*Source:* `Mathlib.NumberTheory.Padics.PadicNorm` (295 lines; 2 definitions/instances, 32 results; Robert Y. Lewis) · *cites* [gouvea1997], [lewis2019]

### 37.4 Abstract measures on topological spaces

*Source:* `Mathlib.NumberTheory.Padics.Measure.Basic` (271 lines; 17 definitions/instances, 21 results; David Loeffler)

- 37.4.1 Basic definitions
- 37.4.2 Product structure

### 37.5 Distributions on a topological monoid

*Source:* `Mathlib.NumberTheory.Padics.Measure.Monoid` (198 lines; 11 definitions/instances, 13 results; David Loeffler)

- 37.5.1 Convolution of a measure and a function
- 37.5.2 Convolution of two measures
- 37.5.3 Commutativity for compact abelian `G`

### 37.6 p-adic numbers

*Source:* `Mathlib.NumberTheory.Padics.PadicNumbers` (1271 lines; 29 definitions/instances, 114 results; Robert Y. Lewis) · *cites* [gouvea1997], [lewis2019]

- 37.6.1 Important definitions
- 37.6.2 Valuation on `PadicSeq`
- 37.6.3 Valuation on `ℚ_[p]`
- 37.6.4 Various characterizations of open unit balls

### 37.7 Topologies on spaces of measures

*Source:* `Mathlib.NumberTheory.Padics.Measure.Topology` (60 lines; 2 definitions/instances, 0 results; David Loeffler)

### 37.8 p-adic integers

*Source:* `Mathlib.NumberTheory.Padics.PadicIntegers` (618 lines; 28 definitions/instances, 78 results; Robert Y. Lewis, Mario Carneiro, Johan Commelin) · *cites* [gouvea1997], [lewis2019]

- 37.8.1 Important definitions
- 37.8.2 Ring structure and coercion to `ℚ_[p]`
- 37.8.3 Instances
- 37.8.4 Norm
- 37.8.5 Valuation on `ℤ_[p]`
- 37.8.6 Units of `ℤ_[p]`
- 37.8.7 Various characterizations of open unit balls
- 37.8.8 Discrete valuation ring

### 37.9 Relating `ℤ_[p]` to `ZMod (p ^ n)`, aka `ℤ/p^nℤ`.

*Source:* `Mathlib.NumberTheory.Padics.RingHoms` (777 lines; 11 definitions/instances, 60 results; Johan Commelin, Robert Y. Lewis)

- 37.9.1 Ring homomorphisms to `ZMod p` and `ZMod (p ^ n)`
- 37.9.2 Universal property as projective limit

### 37.10 Properness of the p-adic numbers

*Source:* `Mathlib.NumberTheory.Padics.ProperSpace` (75 lines; 2 definitions/instances, 1 results; Jou Glasheen, Kevin Buzzard)

### 37.11 Hensel's lemma on `ℤ_p`

*Source:* `Mathlib.NumberTheory.Padics.Hensel` (471 lines; 8 definitions/instances, 47 results; Robert Y. Lewis) · *cites* [lewis2019]

### 37.12 The Mahler basis of continuous functions

*Source:* `Mathlib.NumberTheory.Padics.MahlerBasis` (413 lines; 5 definitions/instances, 23 results; Giulio Caflisch, David Loeffler) · *cites* [colmez2010]

- 37.12.1 Continuous linear functionals are determined by their values on the Mahler basis

### 37.13 Additive characters of `ℤ_[p]`

*Source:* `Mathlib.NumberTheory.Padics.AddChar` (146 lines; 3 definitions/instances, 9 results; David Loeffler)

- 37.13.1 Main definitions and theorems:

### 37.14 The Amice transform

*Source:* `Mathlib.NumberTheory.Padics.Measure.AmiceTransform` (238 lines; 9 definitions/instances, 12 results; David Loeffler) · *cites* [colmez2010]

### 37.15 p-adic numbers with a valuative relation

*Source:* `Mathlib.NumberTheory.Padics.ValuativeRel` (76 lines; 5 definitions/instances, 2 results; Yakov Pechersky)

### 37.16 `ℚ_[p]` is a non-archimedean local field

*Source:* `Mathlib.NumberTheory.Padics.LocalField` (29 lines; 1 definitions/instances, 0 results; Wenrong Zou)

### 37.17 Equivalence between `ℚ_[p]` and `(Rat.padicValuation p).Completion`

*Source:* `Mathlib.NumberTheory.Padics.WithVal` (214 lines; 4 definitions/instances, 8 results; Yakov Pechersky)

### 37.18 The field `ℂ_[p]` of `p`-adic complex numbers.

*Source:* `Mathlib.NumberTheory.Padics.Complex` (267 lines; 22 definitions/instances, 21 results; María Inés de Frutos-Fernández)

### 37.19 Isomorphisms between `adicCompletion ℚ` and `ℚ_[p]`

*Source:* `Mathlib.NumberTheory.Padics.HeightOneSpectrum` (283 lines; 8 definitions/instances, 12 results; Salvatore Mercuri)

## 38. Multiplicity in Number Theory

### 38.1 Multiplicity in Number Theory

*Source:* `Mathlib.NumberTheory.Multiplicity` (410 lines; 0 definitions/instances, 25 results; Tian Chen, Mantas Bakšys)

## 39. Bernoulli numbers

### 39.1 Bernoulli numbers

*Source:* `Mathlib.NumberTheory.Bernoulli` (767 lines; 7 definitions/instances, 51 results; Johan Commelin, Kevin Buzzard, Seewoo Lee) · *cites* [Rado1934]

- 39.1.1 Mathematical overview
- 39.1.2 Implementation detail
- 39.1.3 Examples
- 39.1.4 The von Staudt-Clausen Theorem

## 40. Bernoulli polynomials

### 40.1 Bernoulli polynomials

*Source:* `Mathlib.NumberTheory.BernoulliPolynomials` (290 lines; 1 definitions/instances, 20 results; Ashvni Narayanan, David Loeffler)

- 40.1.1 Mathematical overview
- 40.1.2 Implementation detail

## 41. Ostrowski’s Theorem

### 41.1 Ostrowski’s Theorem

*Source:* `Mathlib.NumberTheory.Ostrowski` (452 lines; 2 definitions/instances, 24 results; David Kurniadi Angdinata, Fabrizio Barroero, Laura Capuano, Nirvana Coppola,)

- 41.1.1 Preliminary lemmas
- 41.1.2 The non-archimedean case
- 41.1.3 Archimedean case
- 41.1.4 The main result

## 42. Well-approximable numbers and Gallagher's ergodic theorem

### 42.1 Well-approximable numbers and Gallagher's ergodic theorem

*Source:* `Mathlib.NumberTheory.WellApproximable` (365 lines; 2 definitions/instances, 11 results; Oliver Nash) · *cites* [Gallagher1961], [KoukoulopoulosMaynard2020]

- 42.1.1 Main definitions and results:

## 43. Transcendental

### 43.1 Liouville's theorem

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Basic` (222 lines; 1 definitions/instances, 4 results; Damiano Testa, Jujian Zhang)

### 43.2 Liouville constants

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleNumber` (193 lines; 3 definitions/instances, 11 results; Damiano Testa, Jujian Zhang)

### 43.3 Density of Liouville numbers

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Residual` (91 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 43.4 Liouville numbers with a given exponent

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleWith` (344 lines; 1 definitions/instances, 47 results; Yury Kudryashov)

### 43.5 Volume of the set of Liouville numbers

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Measure` (139 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 43.6 Analytic part of the Lindemann-Weierstrass theorem

*Source:* `Mathlib.NumberTheory.Transcendental.Lindemann.AnalyticalPart` (207 lines; 1 definitions/instances, 8 results; Yuyang Zhao) · *cites* [jacobson1974]

## 44. Class Number

### 44.1 Admissible absolute values

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleAbsoluteValue` (132 lines; 1 definitions/instances, 3 results; Anne Baanen)

### 44.2 Admissible absolute value on the integers

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleAbs` (71 lines; 2 definitions/instances, 1 results; Anne Baanen)

### 44.3 Admissible absolute values on polynomials

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleCardPowDegree` (258 lines; 1 definitions/instances, 6 results; Anne Baanen)

### 44.4 Class numbers of global fields

*Source:* `Mathlib.NumberTheory.ClassNumber.Finite` (381 lines; 7 definitions/instances, 12 results; Anne Baanen)

### 44.5 Class numbers of function fields

*Source:* `Mathlib.NumberTheory.ClassNumber.FunctionField` (59 lines; 2 definitions/instances, 1 results; Anne Baanen)

## 45. Abel's summation formula

### 45.1 Abel's summation formula

*Source:* `Mathlib.NumberTheory.AbelSummation` (401 lines; 0 definitions/instances, 18 results; Xavier Roblot)

## 46. Chebyshev functions

### 46.1 Chebyshev functions

*Source:* `Mathlib.NumberTheory.Chebyshev` (979 lines; 5 definitions/instances, 92 results; Alastair Irving, Terry Tao, Ruben Van de Velde)

- 46.1.1 Least common multiple of `{1,...,n}`
- 46.1.2 Relating `ψ` and `θ`
- 46.1.3 The Costa-Pereira inequalities
- 46.1.4 Relation to prime counting

## 47. Primes congruent to one

### 47.1 Primes congruent to one

*Source:* `Mathlib.NumberTheory.PrimesCongruentOne` (79 lines; 0 definitions/instances, 3 results; Riccardo Brasca)

## 48. Ramification Inertia

### 48.1 Ramification index

*Source:* `Mathlib.NumberTheory.RamificationInertia.Ramification` (447 lines; 1 definitions/instances, 30 results; Anne Baanen)

### 48.2 Ramification index and inertia degree

*Source:* `Mathlib.NumberTheory.RamificationInertia.Inertia` (246 lines; 1 definitions/instances, 14 results; Anne Baanen)

### 48.3 Ramification index and inertia degree

*Source:* `Mathlib.NumberTheory.RamificationInertia.Basic` (677 lines; 13 definitions/instances, 24 results; Anne Baanen)

- 48.3.1 Properties of the factors of `p.map (algebraMap R S)`

### 48.4 Unramified and ramification index

*Source:* `Mathlib.NumberTheory.RamificationInertia.Unramified` (182 lines; 0 definitions/instances, 10 results; Andrew Yang)

### 48.5 Ramification theory in Galois extensions of Dedekind domains

*Source:* `Mathlib.NumberTheory.RamificationInertia.Galois` (403 lines; 5 definitions/instances, 24 results; Yongle Hu, Jiedong Jiang) · *cites* [Neukirch1992]

### 48.6 Decomposition and inertia rings

*Source:* `Mathlib.NumberTheory.RamificationInertia.HilbertTheory` (559 lines; 12 definitions/instances, 33 results; Xavier Roblot)

- 48.6.1 Ring predicates
- 48.6.2 Relation to the classical field setting
- 48.6.3 Degree formulas
- 48.6.4 Splitting of a prime in a decomposition ring

### 48.7 Valuation

*Source:* `Mathlib.NumberTheory.RamificationInertia.Valuation` (11 lines; 0 definitions/instances, 0 results; Salvatore Mercuri)

> ⚠ no module docstring — this section has no source narrative to start from.

## 49. Critical values of the Riemann zeta function

### 49.1 Critical values of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.ZetaValues` (482 lines; 3 definitions/instances, 34 results; David Loeffler)

- 49.1.1 Values at 1/2

## 50. Pell's equation and Matiyasevic's theorem

### 50.1 Pell's equation and Matiyasevic's theorem

*Source:* `Mathlib.NumberTheory.PellMatiyasevic` (895 lines; 8 definitions/instances, 73 results; Mario Carneiro) · *cites* [MR317916]

## 51. Diophantine functions and Matiyasevic's theorem

### 51.1 Diophantine functions and Matiyasevic's theorem

*Source:* `Mathlib.NumberTheory.Dioph` (714 lines; 34 definitions/instances, 64 results; Mario Carneiro) · *cites* [MR317916]

- 51.1.1 Multivariate integer polynomials
- 51.1.2 Diophantine sets

## 52. Pell's Equation

### 52.1 Pell's Equation

*Source:* `Mathlib.NumberTheory.Pell` (666 lines; 9 definitions/instances, 54 results; Michael Geißer, Michael Stoll) · *cites* [IrelandRosen1990]

- 52.1.1 Group structure of the solution set
- 52.1.2 Existence of nontrivial solutions
- 52.1.3 Fundamental solutions

## 53. Zsqrtd

### 53.1 ℤ[√d]

*Source:* `Mathlib.NumberTheory.Zsqrtd.Basic` (907 lines; 46 definitions/instances, 97 results; Mario Carneiro)

### 53.2 Image of `Zsqrtd` in `ℝ`

*Source:* `Mathlib.NumberTheory.Zsqrtd.ToReal` (35 lines; 1 definitions/instances, 1 results; Eric Wieser)

### 53.3 Gaussian integers

*Source:* `Mathlib.NumberTheory.Zsqrtd.GaussianInt` (258 lines; 9 definitions/instances, 35 results; Chris Hughes)

- 53.3.1 See also

### 53.4 Facts about the Gaussian integers relying on quadratic reciprocity.

*Source:* `Mathlib.NumberTheory.Zsqrtd.QuadraticReciprocity` (90 lines; 0 definitions/instances, 3 results; Chris Hughes)

## 54. Sums of two squares

### 54.1 Sums of two squares

*Source:* `Mathlib.NumberTheory.SumTwoSquares` (236 lines; 1 definitions/instances, 13 results; Chris Hughes, Michael Stoll)

- 54.1.1 Generalities on sums of two squares
- 54.1.2 Results on when -1 is a square modulo a natural number
- 54.1.3 Relation to sums of two squares
- 54.1.4 Characterization in terms of the prime factorization

## 55. Cyclotomic

### 55.1 The cyclotomic character

*Source:* `Mathlib.NumberTheory.Cyclotomic.CyclotomicCharacter` (363 lines; 6 definitions/instances, 22 results; Kevin Buzzard, Hanneke Wiersema, Andrew Yang)

- 55.1.1 Important definitions

### 55.2 Cyclotomic extensions

*Source:* `Mathlib.NumberTheory.Cyclotomic.Basic` (971 lines; 20 definitions/instances, 58 results; Riccardo Brasca)

### 55.3 Primitive roots in cyclotomic fields

*Source:* `Mathlib.NumberTheory.Cyclotomic.PrimitiveRoots` (579 lines; 4 definitions/instances, 31 results; Alex J. Best, Riccardo Brasca, Eric Rodriguez)

### 55.4 Galois group of cyclotomic extensions

*Source:* `Mathlib.NumberTheory.Cyclotomic.Gal` (183 lines; 4 definitions/instances, 7 results; Eric Rodriguez)

### 55.5 Discriminant of cyclotomic fields

*Source:* `Mathlib.NumberTheory.Cyclotomic.Discriminant` (210 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

## 56. The additive character attached to the trace

### 56.1 The additive character attached to the trace

*Source:* `Mathlib.NumberTheory.AddCharacter.Trace` (147 lines; 1 definitions/instances, 12 results; Xavier Roblot)

## 57. Gauss sums

### 57.1 Gauss sums

*Source:* `Mathlib.NumberTheory.GaussSum` (416 lines; 1 definitions/instances, 21 results; Michael Stoll)

- 57.1.1 Definition and first properties
- 57.1.2 Gauss sums of trivial characters
- 57.1.3 The product of two Gauss sums
- 57.1.4 Gauss sums and Frobenius
- 57.1.5 Values of quadratic characters
- 57.1.6 The quadratic character of 2

## 58. Dirichlet Character

### 58.1 Dirichlet Characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Basic` (588 lines; 17 definitions/instances, 73 results; Ashvni Narayanan, Moritz Firsching, Michael Stoll)

- 58.1.1 Changing levels
- 58.1.2 Edge cases
- 58.1.3 The conductor
- 58.1.4 Specific subgroups

### 58.2 Bounds for values of Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Bounds` (52 lines; 0 definitions/instances, 3 results; Michael Stoll)

### 58.3 Orthogonality relations for Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Orthogonality` (87 lines; 1 definitions/instances, 6 results; Michael Stoll)

### 58.4 Gauss sums for Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.GaussSum` (66 lines; 0 definitions/instances, 4 results; David Loeffler)

## 59. Jacobi Sums

### 59.1 Jacobi Sums

*Source:* `Mathlib.NumberTheory.JacobiSum.Basic` (355 lines; 1 definitions/instances, 17 results; Michael Stoll) · *cites* [IrelandRosen1990]

- 59.1.1 Jacobi sums: definition and first properties
- 59.1.2 Jacobi sums over finite fields

## 60. Legendre Symbol

### 60.1 Quadratic characters on ℤ/nℤ

*Source:* `Mathlib.NumberTheory.LegendreSymbol.ZModChar` (197 lines; 3 definitions/instances, 22 results; Michael Stoll)

- 60.1.1 Quadratic characters mod 4 and 8

### 60.2 Quadratic characters of finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.Basic` (290 lines; 2 definitions/instances, 26 results; Michael Stoll)

- 60.2.1 Definition of the quadratic character
- 60.2.2 Basic properties of the quadratic character
- 60.2.3 Special values of the quadratic character

### 60.3 Legendre symbol

*Source:* `Mathlib.NumberTheory.LegendreSymbol.Basic` (306 lines; 2 definitions/instances, 28 results; Chris Hughes, Michael Stoll)

- 60.3.1 Definition of the Legendre symbol and basic properties
- 60.3.2 Applications to binary quadratic forms
- 60.3.3 The value of the Legendre symbol at `-1`

### 60.4 Lemmas of Gauss and Eisenstein

*Source:* `Mathlib.NumberTheory.LegendreSymbol.GaussEisensteinLemmas` (220 lines; 0 definitions/instances, 10 results; Chris Hughes)

### 60.5 Additive characters of finite rings and fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.AddCharacter` (295 lines; 5 definitions/instances, 17 results; Michael Stoll)

- 60.5.1 Main definitions and results
- 60.5.2 Additive characters on `ZMod n`
- 60.5.3 Existence of a primitive additive character on a finite field
- 60.5.4 The sum of all character values
- 60.5.5 Complex-valued additive characters

### 60.6 Quadratic characters of finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.GaussSum` (112 lines; 0 definitions/instances, 7 results; Michael Stoll)

- 60.6.1 Basic properties of the quadratic character

### 60.7 Quadratic reciprocity.

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticReciprocity` (172 lines; 0 definitions/instances, 10 results; Chris Hughes, Michael Stoll)

- 60.7.1 The value of the Legendre symbol at `2` and `-2`
- 60.7.2 The Law of Quadratic Reciprocity

### 60.8 The Jacobi Symbol

*Source:* `Mathlib.NumberTheory.LegendreSymbol.JacobiSymbol` (602 lines; 5 definitions/instances, 51 results; Michael Stoll, Thomas Zhu, Mario Carneiro)

- 60.8.1 Definition of the Jacobi symbol
- 60.8.2 Properties of the Jacobi symbol
- 60.8.3 Values at `-1`, `2` and `-2`
- 60.8.4 Quadratic Reciprocity
- 60.8.5 Fast computation of the Jacobi symbol

### 60.9 Additive characters on finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.Complex` (47 lines; 1 definitions/instances, 2 results; Michael Stoll)

## 61. Fermat numbers

### 61.1 Fermat numbers

*Source:* `Mathlib.NumberTheory.Fermat` (220 lines; 1 definitions/instances, 24 results; Moritz Firsching, Ralf Stephan) · *cites* [juskevic2022]

- 61.1.1 Primality of Mersenne numbers `Mₙ = a ^ n - 1`

## 62. The Lucas-Lehmer test for Mersenne primes

### 62.1 The Lucas-Lehmer test for Mersenne primes

*Source:* `Mathlib.NumberTheory.LucasLehmer` (756 lines; 28 definitions/instances, 75 results; Mario Carneiro, Alastair Irving, Kim Morrison, Ainsley Pahljina)

- 62.1.1 History
- 62.1.2 `norm_num` extension

## 63. Euler Product

### 63.1 Euler Products

*Source:* `Mathlib.NumberTheory.EulerProduct.Basic` (422 lines; 0 definitions/instances, 26 results; Michael Stoll)

- 63.1.1 General Euler Products
- 63.1.2 Versions for arithmetic functions
- 63.1.3 Euler Products for completely multiplicative functions
- 63.1.4 Reindexing infinite sums and products over prime powers

### 63.2 Logarithms of Euler Products

*Source:* `Mathlib.NumberTheory.EulerProduct.ExpLog` (54 lines; 0 definitions/instances, 2 results; Michael Stoll)

### 63.3 The Euler Product for the Riemann Zeta Function and Dirichlet L-Series

*Source:* `Mathlib.NumberTheory.EulerProduct.DirichletLSeries` (280 lines; 2 definitions/instances, 18 results; Michael Stoll)

- 63.3.1 Changing the level of a Dirichlet `L`-series

## 64. Harmonic

### 64.1 Defs

*Source:* `Mathlib.NumberTheory.Harmonic.Defs` (35 lines; 1 definitions/instances, 2 results; Koundinya Vajjha, Thomas Browning)

### 64.2 Int

*Source:* `Mathlib.NumberTheory.Harmonic.Int` (59 lines; 0 definitions/instances, 4 results; Koundinya Vajjha, Thomas Browning)

### 64.3 The Euler-Mascheroni constant `γ`

*Source:* `Mathlib.NumberTheory.Harmonic.EulerMascheroni` (181 lines; 3 definitions/instances, 15 results; David Loeffler)

- 64.3.1 Main definitions and results
- 64.3.2 Outline of proofs

### 64.4 Bounds

*Source:* `Mathlib.NumberTheory.Harmonic.Bounds` (76 lines; 0 definitions/instances, 5 results; Arend Mellendijk)

### 64.5 Derivative of Γ at positive integers

*Source:* `Mathlib.NumberTheory.Harmonic.GammaDeriv` (243 lines; 0 definitions/instances, 15 results; David Loeffler)

### 64.6 Asymptotics of `ζ s` as `s → 1` or `s → 0`

*Source:* `Mathlib.NumberTheory.Harmonic.ZetaAsymp` (711 lines; 5 definitions/instances, 49 results; David Loeffler, Terence Tao)

- 64.6.1 Outline of arguments
- 64.6.2 Evaluation of the sum for `s = 1`
- 64.6.3 Evaluation of the sum for `1 < s`
- 64.6.4 Continuity of the sum
- 64.6.5 More asymptotics near `s = 1`

## 65. Modular Forms

### 65.1 Arithmetic subgroups of `GL(2, ℝ)`

*Source:* `Mathlib.NumberTheory.ModularForms.ArithmeticSubgroups` (343 lines; 30 definitions/instances, 20 results; David Loeffler)

### 65.2 Congruence subgroups

*Source:* `Mathlib.NumberTheory.ModularForms.CongruenceSubgroups` (350 lines; 10 definitions/instances, 31 results; Chris Birkbeck)

### 65.3 Slash actions

*Source:* `Mathlib.NumberTheory.ModularForms.SlashActions` (288 lines; 5 definitions/instances, 32 results; Chris Birkbeck)

### 65.4 Slash invariant forms

*Source:* `Mathlib.NumberTheory.ModularForms.SlashInvariantForms` (277 lines; 31 definitions/instances, 11 results; Chris Birkbeck)

### 65.5 Eisenstein Series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Defs` (226 lines; 10 definitions/instances, 17 results; Chris Birkbeck, David Loeffler) · *cites* [diamondshurman2005]

### 65.6 Cusps

*Source:* `Mathlib.NumberTheory.ModularForms.Cusps` (659 lines; 18 definitions/instances, 66 results; David Loeffler)

- 65.6.1 Cusp orbits
- 65.6.2 Width of a cusp

### 65.7 Identities of ModularForms and SlashInvariantForms

*Source:* `Mathlib.NumberTheory.ModularForms.Identities` (69 lines; 0 definitions/instances, 5 results; Chris Birkbeck)

### 65.8 Boundedness and vanishing at cusps

*Source:* `Mathlib.NumberTheory.ModularForms.BoundedAtCusp` (128 lines; 2 definitions/instances, 14 results; David Loeffler)

### 65.9 Summability of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Summable` (300 lines; 2 definitions/instances, 36 results; Chris Birkbeck)

### 65.10 Uniform convergence of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.UniformConvergence` (73 lines; 0 definitions/instances, 2 results; Chris Birkbeck, David Loeffler)

- 65.10.1 Outline of argument

### 65.11 Arithmetic subgroups act properly discontinuously

*Source:* `Mathlib.NumberTheory.ModularForms.ProperlyDiscontinuous` (41 lines; 2 definitions/instances, 0 results; David Loeffler)

### 65.12 Boundedness of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.IsBoundedAtImInfty` (78 lines; 0 definitions/instances, 3 results; Chris Birkbeck)

- 65.12.1 Outline of argument

### 65.13 Holomorphicity of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.MDifferentiable` (69 lines; 0 definitions/instances, 3 results; Chris Birkbeck)

### 65.14 Modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.Basic` (684 lines; 61 definitions/instances, 30 results; Chris Birkbeck)

### 65.15 Eisenstein series are Modular Forms

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Basic` (60 lines; 4 definitions/instances, 0 results; Chris Birkbeck)

### 65.16 q-expansions of functions on the upper half plane

*Source:* `Mathlib.NumberTheory.ModularForms.QExpansion` (803 lines; 7 definitions/instances, 82 results; David Loeffler)

- 65.16.1 Main definitions and results
- 65.16.2 See also

### 65.17 Order at infinity

*Source:* `Mathlib.NumberTheory.ModularForms.OrderAtInfty` (331 lines; 1 definitions/instances, 25 results; David Loeffler)

- 65.17.1 Main statements (general functions)
- 65.17.2 Main statements (periodic holomorphic functions)
- 65.17.3 Elementary theory for arbitrary functions
- 65.17.4 Theory for periodic holomorphic functions
- 65.17.5 Relation to the `q`-expansion

### 65.18 The Petersson scalar product

*Source:* `Mathlib.NumberTheory.ModularForms.Petersson` (144 lines; 1 definitions/instances, 12 results; David Loeffler)

### 65.19 Injectivity of the `q`-expansion on the graded ring of modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.QExpansionInjective` (214 lines; 3 definitions/instances, 14 results; Riccardo Brasca)

### 65.20 Level one modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.Basic` (125 lines; 0 definitions/instances, 10 results; Chris Birkbeck)

### 65.21 Level One

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne` (12 lines; 0 definitions/instances, 0 results; Chris Birkbeck)

> ⚠ no module docstring — this section has no source narrative to start from.

### 65.22 Restriction, translation, norm and trace

*Source:* `Mathlib.NumberTheory.ModularForms.NormTrace` (348 lines; 15 definitions/instances, 20 results; David Loeffler)

### 65.23 Cusp form submodule and IsCuspForm predicate

*Source:* `Mathlib.NumberTheory.ModularForms.CuspFormSubmodule` (166 lines; 5 definitions/instances, 11 results; Chris Birkbeck)

### 65.24 The two-variable Jacobi theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.TwoVariable` (530 lines; 6 definitions/instances, 34 results; David Loeffler)

- 65.24.1 Definitions of the summands
- 65.24.2 Bounds for the summands
- 65.24.3 Definitions of the functions
- 65.24.4 Derivatives and continuity
- 65.24.5 Periodicity and conjugation
- 65.24.6 Functional equations

### 65.25 Asymptotic bounds for Jacobi theta functions

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.Bounds` (282 lines; 5 definitions/instances, 16 results; David Loeffler)

- 65.25.1 Sum over `ℕ` with `k = 0`
- 65.25.2 Sum over `ℕ` with `k = 1`

### 65.26 Jacobi's theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.OneVariable` (128 lines; 1 definitions/instances, 11 results; David Loeffler)

### 65.27 Eisenstein Series E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Defs` (106 lines; 4 definitions/instances, 9 results; Chris Birkbeck)

### 65.28 Manifold differentiability of the Jacobi theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.Manifold` (35 lines; 0 definitions/instances, 1 results; David Loeffler)

### 65.29 Bounds for the norm of a modular form

*Source:* `Mathlib.NumberTheory.ModularForms.Bounds` (498 lines; 0 definitions/instances, 22 results; David Loeffler)

### 65.30 The `L`-function of a modular form

*Source:* `Mathlib.NumberTheory.ModularForms.LFunction` (246 lines; 3 definitions/instances, 16 results; David Loeffler)

### 65.31 Eisenstein series q-expansions

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.QExpansion` (365 lines; 0 definitions/instances, 24 results; Chris Birkbeck)

### 65.32 Summability of E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Summable` (301 lines; 0 definitions/instances, 28 results; Chris Birkbeck, David Loeffler)

- 65.32.1 Proof Strategy

### 65.33 Slash action on E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Transform` (242 lines; 2 definitions/instances, 17 results; Chris Birkbeck)

- 65.33.1 Overview
- 65.33.2 Proof Strategy

### 65.34 Dedekind eta function

*Source:* `Mathlib.NumberTheory.ModularForms.DedekindEta` (187 lines; 2 definitions/instances, 21 results; Chris Birkbeck, David Loeffler) · *cites* [diamondshurman2005]

### 65.35 MDifferentiability of the weight 2 Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.MDifferentiable` (42 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

### 65.36 Derivatives of modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.Derivative` (324 lines; 3 definitions/instances, 24 results; Seewoo Lee)

- 65.36.1 Main Definitions and Theorems

### 65.37 The modular discriminant Δ

*Source:* `Mathlib.NumberTheory.ModularForms.Discriminant` (280 lines; 2 definitions/instances, 19 results; Chris Birkbeck) · *cites* [diamondshurman2005]

### 65.38 Dimension formula and Sturm bound for level 1 modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.DimensionFormula` (332 lines; 4 definitions/instances, 25 results; Chris Birkbeck)

### 65.39 Level One

*Source:* `Mathlib.NumberTheory.ModularForms.DimensionFormulas.LevelOne` (12 lines; 0 definitions/instances, 0 results; Chris Birkbeck)

> ⚠ no module docstring — this section has no source narrative to start from.

### 65.40 Ramanujan's formulas for derivatives of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.RamanujanFormula` (135 lines; 1 definitions/instances, 9 results; Seewoo Lee)

- 65.40.1 Proof Strategy
- 65.40.2 Ramanujan's formulas in terms of `D`

### 65.41 The graded ring of level-1 modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.GradedRing` (398 lines; 7 definitions/instances, 32 results; Chris Birkbeck) · *cites* [serre1973]

- 65.41.1 `E₄` and `E₆` generate the graded ring
- 65.41.2 `E₄` and `E₆` are algebraically independent

## 66. LSeries

### 66.1 L-series

*Source:* `Mathlib.NumberTheory.LSeries.Basic` (403 lines; 5 definitions/instances, 39 results; Aaron Anderson, Michael Stoll)

- 66.1.1 The terms of an L-series
- 66.1.2 Definition of the L-series and related statements
- 66.1.3 LSeries of 0 and δ
- 66.1.4 Criteria for and consequences of summability of L-series

### 66.2 Convergence of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Convergence` (147 lines; 1 definitions/instances, 13 results; Michael Stoll)

### 66.3 Linearity of the L-series of `f` as a function of `f`

*Source:* `Mathlib.NumberTheory.LSeries.Linearity` (169 lines; 0 definitions/instances, 28 results; Michael Stoll)

- 66.3.1 Addition
- 66.3.2 Negation
- 66.3.3 Subtraction
- 66.3.4 Scalar multiplication
- 66.3.5 Sums

### 66.4 A converging L-series determines its coefficients

*Source:* `Mathlib.NumberTheory.LSeries.Injectivity` (251 lines; 0 definitions/instances, 12 results; Michael Stoll)

### 66.5 Dirichlet convolution of sequences and products of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Convolution` (210 lines; 2 definitions/instances, 17 results; Michael Stoll)

- 66.5.1 Dirichlet convolution of two functions
- 66.5.2 Multiplication of L-series
- 66.5.3 Versions for arithmetic functions

### 66.6 Abstract functional equations for Mellin transforms

*Source:* `Mathlib.NumberTheory.LSeries.AbstractFuncEq` (494 lines; 8 definitions/instances, 29 results; David Loeffler)

- 66.6.1 FE-pairs
- 66.6.2 Main definitions and results
- 66.6.3 Definitions and symmetry
- 66.6.4 Auxiliary results I: lemmas on asymptotics
- 66.6.5 Auxiliary results II: building a strong FE-pair from a weak FE-pair
- 66.6.6 Main theorems on weak FE-pairs
- 66.6.7 Main theorems on strong FE-pairs

### 66.7 Partial sums of coefficients of L-series

*Source:* `Mathlib.NumberTheory.LSeries.SumCoeff` (390 lines; 0 definitions/instances, 15 results; Xavier Roblot)

### 66.8 Differentiability and derivatives of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Deriv` (168 lines; 1 definitions/instances, 12 results; Michael Stoll)

- 66.8.1 The derivative of an L-series
- 66.8.2 Higher derivatives of L-series
- 66.8.3 The L-series is holomorphic

### 66.9 Positivity of values of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Positivity` (115 lines; 0 definitions/instances, 6 results; Chris Birkbeck, David Loeffler, Michael Stoll)

### 66.10 Dirichlet series as Mellin transforms

*Source:* `Mathlib.NumberTheory.LSeries.MellinEqDirichlet` (162 lines; 0 definitions/instances, 5 results; David Loeffler)

### 66.11 The Wiener-Ikehara Tauberian theorem

*Source:* `Mathlib.NumberTheory.LSeries.WienerIkehara` (657 lines; 6 definitions/instances, 39 results; Jose Francisco Antonio Balderas, Vincent Beffara, Alex Kontorovich, Terence Tao,)

- 66.11.1 Proof outline

### 66.12 Odd Hurwitz zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaOdd` (573 lines; 8 definitions/instances, 45 results; David Loeffler)

- 66.12.1 Main definitions and theorems
- 66.12.2 Definitions and elementary properties of kernels
- 66.12.3 Formulae for the kernels as sums
- 66.12.4 Asymptotics of the kernels as `t → ∞`
- 66.12.5 Construction of an FE-pair
- 66.12.6 Definition of the completed odd Hurwitz zeta function
- 66.12.7 Parity and functional equations
- 66.12.8 Relation to the Dirichlet series for `1 < re s`
- 66.12.9 Non-completed zeta functions

### 66.13 Even Hurwitz zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaEven` (788 lines; 9 definitions/instances, 64 results; David Loeffler)

- 66.13.1 Main definitions and statements
- 66.13.2 Definitions and elementary properties of kernels
- 66.13.3 Formulae for the kernels as sums
- 66.13.4 Asymptotics of the kernels as `t → ∞`
- 66.13.5 Construction of an FE-pair
- 66.13.6 Definition of the completed even Hurwitz zeta function
- 66.13.7 Parity and functional equations
- 66.13.8 Differentiability and residues
- 66.13.9 Relation to the Dirichlet series for `1 < re s`
- 66.13.10 The un-completed even Hurwitz zeta
- 66.13.11 The un-completed cosine zeta
- 66.13.12 Functional equations for the un-completed zetas

### 66.14 The Hurwitz zeta function

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZeta` (194 lines; 2 definitions/instances, 16 results; David Loeffler)

- 66.14.1 Main definitions and results
- 66.14.2 The exponential zeta function
- 66.14.3 The functional equation

### 66.15 Definition of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.RiemannZeta` (264 lines; 4 definitions/instances, 31 results; David Loeffler)

- 66.15.1 Outline of proofs:
- 66.15.2 Definition of the completed Riemann zeta
- 66.15.3 The un-completed Riemann zeta function
- 66.15.4 Relating the Mellin transform to the Dirichlet series

### 66.16 The functional equation for the logarithmic derivative of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.RiemannZetaLogDeriv` (56 lines; 0 definitions/instances, 1 results; Terence Tao)

### 66.17 L-series of Dirichlet characters and arithmetic functions

*Source:* `Mathlib.NumberTheory.LSeries.Dirichlet` (450 lines; 0 definitions/instances, 49 results; Michael Stoll)

- 66.17.1 The L-series of the Möbius function
- 66.17.2 L-series of Dirichlet characters
- 66.17.3 L-series of Dirichlet characters do not vanish on re s > 1
- 66.17.4 The L-series of the constant sequence 1 / the arithmetic function ζ
- 66.17.5 The L-series of the von Mangoldt function

### 66.18 Hardy's Z function

*Source:* `Mathlib.NumberTheory.LSeries.HardyZ` (141 lines; 1 definitions/instances, 12 results; Thomas Lince) · *cites* [Titchmarsh1986]

### 66.19 Special values of Hurwitz and Riemann zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaValues` (268 lines; 0 definitions/instances, 19 results; David Loeffler)

### 66.20 L-series of functions on `ZMod N`

*Source:* `Mathlib.NumberTheory.LSeries.ZMod` (533 lines; 3 definitions/instances, 30 results; David Loeffler)

### 66.21 Analytic continuation of Dirichlet L-functions

*Source:* `Mathlib.NumberTheory.LSeries.DirichletContinuation` (405 lines; 6 definitions/instances, 27 results; David Loeffler, Michael Stoll)

- 66.21.1 Results on changing levels
- 66.21.2 The `L`-function of the trivial character mod `N`
- 66.21.3 Completed L-functions and the functional equation
- 66.21.4 The logarithmic derivative of the L-function of a Dirichlet character

### 66.22 The L-function of a Dirichlet character does not vanish on Re(s) ≥ 1

*Source:* `Mathlib.NumberTheory.LSeries.Nonvanishing` (494 lines; 3 definitions/instances, 32 results; Michael Stoll, David Loeffler, Terence Tao)

- 66.22.1 Outline of proofs
- 66.22.2 Convolution of a Dirichlet character with ζ

### 66.23 Discreteness of the zeros of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.ZetaZeros` (79 lines; 1 definitions/instances, 7 results; Huanyu Zheng)

### 66.24 Dirichlet's Theorem on primes in arithmetic progression

*Source:* `Mathlib.NumberTheory.LSeries.PrimesInAP` (485 lines; 5 definitions/instances, 23 results; Michael Stoll)

- 66.24.1 The L-series of the von Mangoldt function restricted to a residue class
- 66.24.2 Dirichlet's Theorem

### 66.25 The weak prime number theorem

*Source:* `Mathlib.NumberTheory.LSeries.WeakPNT` (251 lines; 0 definitions/instances, 18 results; Jose Francisco Antonio Balderas, Vincent Beffara, Alex Kontorovich, Terence Tao,)

- 66.25.1 Future directions

## 67. Number Field

### 67.1 Number fields

*Source:* `Mathlib.NumberTheory.NumberField.Basic` (456 lines; 48 definitions/instances, 34 results; Ashvni Narayanan, Anne Baanen) · *cites* [samuel1967]

### 67.2 Number field discriminant

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Defs` (128 lines; 1 definitions/instances, 7 results; Xavier Roblot)

### 67.3 Norm in number fields

*Source:* `Mathlib.NumberTheory.NumberField.Norm` (139 lines; 1 definitions/instances, 10 results; Riccardo Brasca, Eric Rodriguez)

### 67.4 Fractional ideals of number fields

*Source:* `Mathlib.NumberTheory.NumberField.FractionalIdeal` (122 lines; 5 definitions/instances, 4 results; Xavier Roblot)

- 67.4.1 Main definitions and results

### 67.5 Dirichlet density of a set of prime ideals

*Source:* `Mathlib.NumberTheory.NumberField.DirichletDensity` (149 lines; 3 definitions/instances, 11 results; Chris Birkbeck, Riccardo Brasca, Xavier Roblot)

### 67.6 Kummer-Dedekind criterion for the splitting of prime numbers

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.KummerDedekind` (390 lines; 6 definitions/instances, 22 results; Xavier Roblot)

### 67.7 Embeddings of number fields

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Embeddings` (383 lines; 15 definitions/instances, 38 results; Alex J. Best, Xavier Roblot)

- 67.7.1 Main Definitions and Results

### 67.8 Infinite places of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Basic` (628 lines; 21 definitions/instances, 67 results; Xavier Roblot)

- 67.8.1 Main Definitions and Results
- 67.8.2 The infinite place of the rationals.

### 67.9 Ramification of infinite places of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Ramification` (789 lines; 13 definitions/instances, 100 results; Andrew Yang)

- 67.9.1 Main Definitions and Results

### 67.10 The completion of a number field at an infinite place

*Source:* `Mathlib.NumberTheory.NumberField.Completion.InfinitePlace` (438 lines; 15 definitions/instances, 55 results; Salvatore Mercuri)

### 67.11 `LiesOver` instances for completions of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.LiesOverInstances` (58 lines; 0 definitions/instances, 1 results; Salvatore Mercuri)

### 67.12 Totally real and totally complex number fields

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.TotallyRealComplex` (254 lines; 12 definitions/instances, 20 results; Kevin Buzzard, Xavier Roblot)

- 67.12.1 Main Definitions and Results

### 67.13 Units of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.Basic` (272 lines; 8 definitions/instances, 27 results; Xavier Roblot)

### 67.14 Canonical embedding of a number field

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.Basic` (1240 lines; 38 definitions/instances, 108 results; Xavier Roblot)

- 67.14.1 Main definitions and results

### 67.15 Reindexed basis

*Source:* `Mathlib.NumberTheory.NumberField.EquivReindex` (87 lines; 3 definitions/instances, 5 results; Michail Karatarakis)

### 67.16 The infinite adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfiniteAdeleRing` (151 lines; 6 definitions/instances, 7 results; Salvatore Mercuri, María Inés de Frutos-Fernández)

- 67.16.1 The infinite adele ring

### 67.17 Polar coordinate change of variables for the mixed space of a number field

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.PolarCoord` (466 lines; 10 definitions/instances, 32 results; Xavier Roblot)

- 67.17.1 Main definitions and results

### 67.18 House of an algebraic number

*Source:* `Mathlib.NumberTheory.NumberField.House` (375 lines; 9 definitions/instances, 25 results; Michail Karatarakis)

### 67.19 Convex Bodies

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.ConvexBody` (626 lines; 8 definitions/instances, 41 results; Xavier Roblot)

- 67.19.1 Main definitions and results

### 67.20 Ramification theory of completions of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.Ramification` (155 lines; 1 definitions/instances, 8 results; Salvatore Mercuri)

### 67.21 Dirichlet theorem on the group of units of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.DirichletTheorem` (537 lines; 17 definitions/instances, 27 results; Xavier Roblot)

- 67.21.1 Dirichlet Unit Theorem

### 67.22 Fundamental Cone

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.FundamentalCone` (613 lines; 19 definitions/instances, 47 results; Xavier Roblot)

- 67.22.1 Main definitions and results

### 67.23 Number field discriminant

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Basic` (517 lines; 3 definitions/instances, 21 results; Xavier Roblot)

- 67.23.1 Hermite Theorem

### 67.24 Regulator of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.Regulator` (374 lines; 5 definitions/instances, 23 results; Xavier Roblot)

- 67.24.1 Main definitions and results

### 67.25 Fundamental Cone: set of elements of norm ≤ 1

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.NormLeOne` (887 lines; 13 definitions/instances, 70 results; Xavier Roblot)

- 67.25.1 Strategy of proof
- 67.25.2 Spaces and maps

### 67.26 Cyclotomic extensions of `ℚ` are totally complex number fields.

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Embeddings` (75 lines; 0 definitions/instances, 3 results; Riccardo Brasca)

### 67.27 CM-extension of number fields

*Source:* `Mathlib.NumberTheory.NumberField.CMField` (581 lines; 15 definitions/instances, 40 results; Xavier Roblot)

- 67.27.1 Main definitions and results

### 67.28 Finite places of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.FinitePlace` (457 lines; 21 definitions/instances, 40 results; Fabrizio Barroero)

- 67.28.1 Main definitions and statements

### 67.29 The Product Formula for number fields

*Source:* `Mathlib.NumberTheory.NumberField.ProductFormula` (104 lines; 0 definitions/instances, 3 results; Fabrizio Barroero)

### 67.30 The finite adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.FiniteAdeleRing` (141 lines; 1 definitions/instances, 15 results; Salvatore Mercuri)

### 67.31 The adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.AdeleRing` (189 lines; 14 definitions/instances, 10 results; Salvatore Mercuri, María Inés de Frutos-Fernández)

- 67.31.1 The adele ring

### 67.32 Class numbers of number fields

*Source:* `Mathlib.NumberTheory.NumberField.ClassNumber` (250 lines; 3 definitions/instances, 10 results; Anne Baanen, Riccardo Brasca, Xavier Roblot)

### 67.33 Hecke L-Functions

*Source:* `Mathlib.NumberTheory.NumberField.HeckeLFunction` (139 lines; 9 definitions/instances, 6 results; Thomas Browning)

### 67.34 Asymptotics on integral ideals of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.Asymptotics` (166 lines; 1 definitions/instances, 4 results; Xavier Roblot)

### 67.35 The Dedekind zeta function of a number field

*Source:* `Mathlib.NumberTheory.NumberField.DedekindZeta` (94 lines; 2 definitions/instances, 4 results; Xavier Roblot)

- 67.35.1 Main definitions and results

### 67.36 (Absolute) Discriminant and Different Ideal

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Different` (213 lines; 0 definitions/instances, 10 results; Andrew Yang)

### 67.37 Every number field has a ramified prime over `ℚ`

*Source:* `Mathlib.NumberTheory.NumberField.ExistsRamified` (98 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 67.38 Ring of integers of cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Basic` (946 lines; 9 definitions/instances, 57 results; Riccardo Brasca)

### 67.39 Third Cyclotomic Field

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Three` (215 lines; 0 definitions/instances, 13 results; Riccardo Brasca, Pietro Monticone)

### 67.40 Ideals in cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Ideal` (438 lines; 3 definitions/instances, 38 results; Xavier Roblot)

### 67.41 Basic results on integral ideals of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.Basic` (208 lines; 2 definitions/instances, 12 results; Xavier Roblot)

- 67.41.1 Main definitions and results

### 67.42 Cyclotomic fields whose ring of integers is a PID.

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.PID` (190 lines; 0 definitions/instances, 10 results; Riccardo Brasca)

### 67.43 Galois theory for cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Galois` (226 lines; 3 definitions/instances, 11 results; Xavier Roblot)

- 67.43.1 Main definitions and results

## 68. Height

### 68.1 Basic theory of heights

*Source:* `Mathlib.NumberTheory.Height.Basic` (927 lines; 8 definitions/instances, 80 results; Michael Stoll)

- 68.1.1 Families of admissible absolute values
- 68.1.2 Heights of field elements
- 68.1.3 Positivity extension for mulHeight₁, logHeight₁
- 68.1.4 Heights of tuples and finitely supported maps
- 68.1.5 First properties of heights
- 68.1.6 Positivity extension for mulHeight, logHeight
- 68.1.7 Further properties of heights
- 68.1.8 Heights and "Segre embedding"
- 68.1.9 Height bound for products
- 68.1.10 Bounds for the height of sums of field elements

### 68.2 Results on the Northcott property for heights

*Source:* `Mathlib.NumberTheory.Height.Northcott` (42 lines; 1 definitions/instances, 0 results; Michael Stoll)

### 68.3 Heights of points in projective space

*Source:* `Mathlib.NumberTheory.Height.Projectivization` (108 lines; 2 definitions/instances, 9 results; Michael Stoll)

### 68.4 Height bounds for linear and polynomial maps

*Source:* `Mathlib.NumberTheory.Height.MvPolynomial` (629 lines; 1 definitions/instances, 28 results; Michael Stoll)

- 68.4.1 Upper bound for the height of the image under a linear map
- 68.4.2 Upper bound for the height of the image under a polynomial map
- 68.4.3 Lower bound for the height of the image under a polynomial map
- 68.4.4 Bounds for the height of ![x*y, x+y, 1]

### 68.5 The naïve height and the approximate parallelogram law

*Source:* `Mathlib.NumberTheory.Height.EllipticCurve` (130 lines; 2 definitions/instances, 7 results; Michael Stoll)

### 68.6 Heights over number fields

*Source:* `Mathlib.NumberTheory.Height.NumberField` (568 lines; 5 definitions/instances, 36 results; Michael Stoll, Ralf Stephan)

- 68.6.1 Instance for number fields
- 68.6.2 The Northcott property for heights on number fields
- 68.6.3 Positivity extension for totalWeight on number fields
- 68.6.4 Heights over the rational numbers

## 69. Mahler measure of integer polynomials

### 69.1 Mahler measure of integer polynomials

*Source:* `Mathlib.NumberTheory.MahlerMeasure` (237 lines; 1 definitions/instances, 13 results; Fabrizio Barroero)

## 70. FLT

### 70.1 Statement of Fermat's Last Theorem

*Source:* `Mathlib.NumberTheory.FLT.Basic` (257 lines; 4 definitions/instances, 17 results; Kevin Buzzard, Yaël Dillies, Jineon Baek)

- 70.1.1 History

### 70.2 Fermat's Last Theorem for the case n = 4

*Source:* `Mathlib.NumberTheory.FLT.Four` (282 lines; 2 definitions/instances, 15 results; Paul van Wamelen)

### 70.3 Mason-Stothers theorem

*Source:* `Mathlib.NumberTheory.FLT.MasonStothers` (101 lines; 0 definitions/instances, 2 results; Jineon Baek, Seewoo Lee)

### 70.4 Fermat's Last Theorem for polynomials over a field

*Source:* `Mathlib.NumberTheory.FLT.Polynomial` (269 lines; 0 definitions/instances, 9 results; Jineon Baek, Seewoo Lee)

### 70.5 Fermat Last Theorem in the case `n = 3`

*Source:* `Mathlib.NumberTheory.FLT.Three` (775 lines; 19 definitions/instances, 61 results; Riccardo Brasca, Sanyam Gupta, Omar Haddad, David Lowry-Duda,)


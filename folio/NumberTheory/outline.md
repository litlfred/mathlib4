# Number Theory — narrative outline

> Linearised from the import graph of `Mathlib/NumberTheory` at revision `76aee2b` by `lean-library-ingest`. 252 modules, 7413 declarations (2865 with docstrings), in 24 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. The inequality `p⁻¹ + q⁻¹ + r⁻¹ > 1`, and 21 further short topics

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

# Part II. Arithmetic Function

## 23. Arithmetic Functions and Dirichlet Convolution

### 23.1 Arithmetic Functions and Dirichlet Convolution

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Defs` (663 lines; 35 definitions/instances, 54 results; Aaron Anderson)

## 24. The arithmetic function `ζ`

### 24.1 The arithmetic function `ζ`

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Zeta` (244 lines; 4 definitions/instances, 28 results; Aaron Anderson)

## 25. Miscellaneous arithmetic Functions

### 25.1 Miscellaneous arithmetic Functions

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Misc` (480 lines; 6 definitions/instances, 61 results; Aaron Anderson)

## 26. The Liouville Function

### 26.1 The Liouville Function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Liouville` (55 lines; 1 definitions/instances, 5 results; Thomas Browning)

## 27. The Möbius function and Möbius inversion

### 27.1 The Möbius function and Möbius inversion

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Moebius` (387 lines; 3 definitions/instances, 33 results; Aaron Anderson)

## 28. Construction of L-functions

### 28.1 Construction of L-functions

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.LFunction` (350 lines; 2 definitions/instances, 10 results; Thomas Browning)

## 29. The von Mangoldt Function

### 29.1 The von Mangoldt Function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.VonMangoldt` (175 lines; 2 definitions/instances, 16 results; Bhavik Mehta)

## 30. The Carmichael function

### 30.1 The Carmichael function

*Source:* `Mathlib.NumberTheory.ArithmeticFunction.Carmichael` (183 lines; 1 definitions/instances, 18 results; Snir Broshi)

# Part III. Almost prime numbers, and 12 further short topics

## 31. Almost prime numbers

### 31.1 Almost prime numbers

*Source:* `Mathlib.NumberTheory.AlmostPrime` (96 lines; 3 definitions/instances, 8 results; Adam Kiezun)

## 32. The Selberg Sieve

### 32.1 The Selberg Sieve

*Source:* `Mathlib.NumberTheory.SelbergSieve` (408 lines; 10 definitions/instances, 22 results; Arend Mellendijk) · *cites* [MR3971232]

## 33. Lemmas on infinite sums over the antidiagonal of the divisors function

### 33.1 Lemmas on infinite sums over the antidiagonal of the divisors function

*Source:* `Mathlib.NumberTheory.TsumDivisorsAntidiagonal` (150 lines; 2 definitions/instances, 10 results; Chris Birkbeck)

## 34. Bertrand's Postulate

### 34.1 Bertrand's Postulate

*Source:* `Mathlib.NumberTheory.Bertrand` (248 lines; 0 definitions/instances, 7 results; Patrick Stevens, Bolton Bailey)

## 35. Carmichael numbers

### 35.1 Carmichael numbers

*Source:* `Mathlib.NumberTheory.CarmichaelNumber` (178 lines; 1 definitions/instances, 17 results; Felix Pernegger)

## 36. Niven's Theorem

### 36.1 Niven's Theorem

*Source:* `Mathlib.NumberTheory.Niven` (170 lines; 0 definitions/instances, 19 results; Alex Meiburg, Snir Broshi)

## 37. Definition of (Non-archimedean) local fields

### 37.1 Definition of (Non-archimedean) local fields

*Source:* `Mathlib.NumberTheory.LocalField.Basic` (192 lines; 13 definitions/instances, 1 results; Andrew Yang)

## 38. The sum of the reciprocals of the primes diverges

### 38.1 The sum of the reciprocals of the primes diverges

*Source:* `Mathlib.NumberTheory.SumPrimeReciprocals` (140 lines; 0 definitions/instances, 9 results; Michael Stoll)

## 39. Siegel's Lemma

### 39.1 Siegel's Lemma

*Source:* `Mathlib.NumberTheory.SiegelsLemma` (186 lines; 0 definitions/instances, 8 results; Fabrizio Barroero, Laura Capuano, Amos Turchet)

## 40. The action of the modular group SL(2, ℤ) on the upper half-plane

### 40.1 The action of the modular group SL(2, ℤ) on the upper half-plane

*Source:* `Mathlib.NumberTheory.Modular` (984 lines; 5 definitions/instances, 56 results; Alex Kontorovich, Heather Macbeth, Marc Masdeu) · *cites* [serre1973]

- 40.1.1 Discussion
- 40.1.2 Topological properties of the fundamental domain

## 41. Ostrowski's theorem for `K(X)`

### 41.1 Ostrowski's theorem for `K(X)`

*Source:* `Mathlib.NumberTheory.RatFunc.Ostrowski` (286 lines; 2 definitions/instances, 16 results; María Inés de Frutos-Fernández, Xavier Généreux)

## 42. Function fields

### 42.1 Function fields

*Source:* `Mathlib.NumberTheory.FunctionField` (236 lines; 11 definitions/instances, 10 results; Anne Baanen, Ashvni Narayanan) · *cites* [samuel1967], [rosen2002]

## 43. Mul Char

### 43.1 Multiplicative characters of finite rings and fields

*Source:* `Mathlib.NumberTheory.MulChar.Basic` (653 lines; 23 definitions/instances, 55 results; Michael Stoll)

- 43.1.1 Definitions related to multiplicative characters
- 43.1.2 Equivalence of multiplicative characters with homomorphisms on units
- 43.1.3 Commutative group structure on multiplicative characters
- 43.1.4 Properties of multiplicative characters
- 43.1.5 Multiplicative characters with finite domain
- 43.1.6 Multiplicative characters on rings

### 43.2 Further Results on multiplicative characters

*Source:* `Mathlib.NumberTheory.MulChar.Lemmas` (237 lines; 4 definitions/instances, 15 results; Michael Stoll)

- 43.2.1 Multiplicative characters on finite monoids with cyclic unit group
- 43.2.2 Multiplicative characters on finite fields

### 43.3 Duality for multiplicative characters

*Source:* `Mathlib.NumberTheory.MulChar.Duality` (146 lines; 3 definitions/instances, 10 results; Michael Stoll)

# Part IV. Padics

## 44. Padic Val

### 44.1 `p`-adic Valuation

*Source:* `Mathlib.NumberTheory.Padics.PadicVal.Defs` (102 lines; 0 definitions/instances, 7 results; Robert Y. Lewis, Matthew Robert Ballard)

### 44.2 `p`-adic Valuation

*Source:* `Mathlib.NumberTheory.Padics.PadicVal.Basic` (818 lines; 2 definitions/instances, 82 results; Robert Y. Lewis, Matthew Robert Ballard) · *cites* [gouvea1997], [lewis2019]

- 44.2.1 Calculations with `p`-adic valuations

## 45. p-adic norm

### 45.1 p-adic norm

*Source:* `Mathlib.NumberTheory.Padics.PadicNorm` (295 lines; 2 definitions/instances, 32 results; Robert Y. Lewis) · *cites* [gouvea1997], [lewis2019]

## 46. p-adic numbers

### 46.1 p-adic numbers

*Source:* `Mathlib.NumberTheory.Padics.PadicNumbers` (1271 lines; 29 definitions/instances, 114 results; Robert Y. Lewis) · *cites* [gouvea1997], [lewis2019]

- 46.1.1 Important definitions
- 46.1.2 Valuation on `PadicSeq`
- 46.1.3 Valuation on `ℚ_[p]`
- 46.1.4 Various characterizations of open unit balls

## 47. p-adic integers

### 47.1 p-adic integers

*Source:* `Mathlib.NumberTheory.Padics.PadicIntegers` (618 lines; 28 definitions/instances, 78 results; Robert Y. Lewis, Mario Carneiro, Johan Commelin) · *cites* [gouvea1997], [lewis2019]

- 47.1.1 Important definitions
- 47.1.2 Ring structure and coercion to `ℚ_[p]`
- 47.1.3 Instances
- 47.1.4 Norm
- 47.1.5 Valuation on `ℤ_[p]`
- 47.1.6 Units of `ℤ_[p]`
- 47.1.7 Various characterizations of open unit balls
- 47.1.8 Discrete valuation ring

## 48. Relating `ℤ_[p]` to `ZMod (p ^ n)`, aka `ℤ/p^nℤ`.

### 48.1 Relating `ℤ_[p]` to `ZMod (p ^ n)`, aka `ℤ/p^nℤ`.

*Source:* `Mathlib.NumberTheory.Padics.RingHoms` (777 lines; 11 definitions/instances, 60 results; Johan Commelin, Robert Y. Lewis)

- 48.1.1 Ring homomorphisms to `ZMod p` and `ZMod (p ^ n)`
- 48.1.2 Universal property as projective limit

## 49. Properness of the p-adic numbers

### 49.1 Properness of the p-adic numbers

*Source:* `Mathlib.NumberTheory.Padics.ProperSpace` (75 lines; 2 definitions/instances, 1 results; Jou Glasheen, Kevin Buzzard)

## 50. Hensel's lemma on `ℤ_p`

### 50.1 Hensel's lemma on `ℤ_p`

*Source:* `Mathlib.NumberTheory.Padics.Hensel` (471 lines; 8 definitions/instances, 47 results; Robert Y. Lewis) · *cites* [lewis2019]

## 51. The Mahler basis of continuous functions

### 51.1 The Mahler basis of continuous functions

*Source:* `Mathlib.NumberTheory.Padics.MahlerBasis` (413 lines; 5 definitions/instances, 23 results; Giulio Caflisch, David Loeffler) · *cites* [colmez2010]

- 51.1.1 Continuous linear functionals are determined by their values on the Mahler basis

## 52. Additive characters of `ℤ_[p]`

### 52.1 Additive characters of `ℤ_[p]`

*Source:* `Mathlib.NumberTheory.Padics.AddChar` (146 lines; 3 definitions/instances, 9 results; David Loeffler)

- 52.1.1 Main definitions and theorems:

## 53. Measure

### 53.1 Abstract measures on topological spaces

*Source:* `Mathlib.NumberTheory.Padics.Measure.Basic` (271 lines; 17 definitions/instances, 21 results; David Loeffler)

- 53.1.1 Basic definitions
- 53.1.2 Product structure

### 53.2 Distributions on a topological monoid

*Source:* `Mathlib.NumberTheory.Padics.Measure.Monoid` (198 lines; 11 definitions/instances, 13 results; David Loeffler)

- 53.2.1 Convolution of a measure and a function
- 53.2.2 Convolution of two measures
- 53.2.3 Commutativity for compact abelian `G`

### 53.3 Topologies on spaces of measures

*Source:* `Mathlib.NumberTheory.Padics.Measure.Topology` (60 lines; 2 definitions/instances, 0 results; David Loeffler)

### 53.4 The Amice transform

*Source:* `Mathlib.NumberTheory.Padics.Measure.AmiceTransform` (238 lines; 9 definitions/instances, 12 results; David Loeffler) · *cites* [colmez2010]

## 54. p-adic numbers with a valuative relation

### 54.1 p-adic numbers with a valuative relation

*Source:* `Mathlib.NumberTheory.Padics.ValuativeRel` (76 lines; 5 definitions/instances, 2 results; Yakov Pechersky)

## 55. `ℚ_[p]` is a non-archimedean local field

### 55.1 `ℚ_[p]` is a non-archimedean local field

*Source:* `Mathlib.NumberTheory.Padics.LocalField` (29 lines; 1 definitions/instances, 0 results; Wenrong Zou)

## 56. Equivalence between `ℚ_[p]` and `(Rat.padicValuation p).Completion`

### 56.1 Equivalence between `ℚ_[p]` and `(Rat.padicValuation p).Completion`

*Source:* `Mathlib.NumberTheory.Padics.WithVal` (214 lines; 4 definitions/instances, 8 results; Yakov Pechersky)

## 57. The field `ℂ_[p]` of `p`-adic complex numbers.

### 57.1 The field `ℂ_[p]` of `p`-adic complex numbers.

*Source:* `Mathlib.NumberTheory.Padics.Complex` (267 lines; 22 definitions/instances, 21 results; María Inés de Frutos-Fernández)

## 58. Isomorphisms between `adicCompletion ℚ` and `ℚ_[p]`

### 58.1 Isomorphisms between `adicCompletion ℚ` and `ℚ_[p]`

*Source:* `Mathlib.NumberTheory.Padics.HeightOneSpectrum` (283 lines; 8 definitions/instances, 12 results; Salvatore Mercuri)

# Part V. Multiplicity in Number Theory, and 4 further short topics

## 59. Multiplicity in Number Theory

### 59.1 Multiplicity in Number Theory

*Source:* `Mathlib.NumberTheory.Multiplicity` (410 lines; 0 definitions/instances, 25 results; Tian Chen, Mantas Bakšys)

## 60. Bernoulli numbers

### 60.1 Bernoulli numbers

*Source:* `Mathlib.NumberTheory.Bernoulli` (767 lines; 7 definitions/instances, 51 results; Johan Commelin, Kevin Buzzard, Seewoo Lee) · *cites* [Rado1934]

- 60.1.1 Mathematical overview
- 60.1.2 Implementation detail
- 60.1.3 Examples
- 60.1.4 The von Staudt-Clausen Theorem

## 61. Bernoulli polynomials

### 61.1 Bernoulli polynomials

*Source:* `Mathlib.NumberTheory.BernoulliPolynomials` (290 lines; 1 definitions/instances, 20 results; Ashvni Narayanan, David Loeffler)

- 61.1.1 Mathematical overview
- 61.1.2 Implementation detail

## 62. Ostrowski’s Theorem

### 62.1 Ostrowski’s Theorem

*Source:* `Mathlib.NumberTheory.Ostrowski` (452 lines; 2 definitions/instances, 24 results; David Kurniadi Angdinata, Fabrizio Barroero, Laura Capuano, Nirvana Coppola,)

- 62.1.1 Preliminary lemmas
- 62.1.2 The non-archimedean case
- 62.1.3 Archimedean case
- 62.1.4 The main result

## 63. Well-approximable numbers and Gallagher's ergodic theorem

### 63.1 Well-approximable numbers and Gallagher's ergodic theorem

*Source:* `Mathlib.NumberTheory.WellApproximable` (365 lines; 2 definitions/instances, 11 results; Oliver Nash) · *cites* [Gallagher1961], [KoukoulopoulosMaynard2020]

- 63.1.1 Main definitions and results:

# Part VI. Ramification Inertia

## 64. Ramification index

### 64.1 Ramification index

*Source:* `Mathlib.NumberTheory.RamificationInertia.Ramification` (447 lines; 1 definitions/instances, 30 results; Anne Baanen)

## 65. Ramification index and inertia degree

### 65.1 Ramification index and inertia degree

*Source:* `Mathlib.NumberTheory.RamificationInertia.Inertia` (246 lines; 1 definitions/instances, 14 results; Anne Baanen)

## 66. Ramification index and inertia degree

### 66.1 Ramification index and inertia degree

*Source:* `Mathlib.NumberTheory.RamificationInertia.Basic` (677 lines; 13 definitions/instances, 24 results; Anne Baanen)

- 66.1.1 Properties of the factors of `p.map (algebraMap R S)`

## 67. Unramified and ramification index

### 67.1 Unramified and ramification index

*Source:* `Mathlib.NumberTheory.RamificationInertia.Unramified` (182 lines; 0 definitions/instances, 10 results; Andrew Yang)

## 68. Ramification theory in Galois extensions of Dedekind domains

### 68.1 Ramification theory in Galois extensions of Dedekind domains

*Source:* `Mathlib.NumberTheory.RamificationInertia.Galois` (403 lines; 5 definitions/instances, 24 results; Yongle Hu, Jiedong Jiang) · *cites* [Neukirch1992]

## 69. Decomposition and inertia rings

### 69.1 Decomposition and inertia rings

*Source:* `Mathlib.NumberTheory.RamificationInertia.HilbertTheory` (559 lines; 12 definitions/instances, 33 results; Xavier Roblot)

- 69.1.1 Ring predicates
- 69.1.2 Relation to the classical field setting
- 69.1.3 Degree formulas
- 69.1.4 Splitting of a prime in a decomposition ring

# Part VII. Transcendental

## 70. Liouville

### 70.1 Liouville's theorem

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Basic` (222 lines; 1 definitions/instances, 4 results; Damiano Testa, Jujian Zhang)

### 70.2 Liouville constants

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleNumber` (193 lines; 3 definitions/instances, 11 results; Damiano Testa, Jujian Zhang)

### 70.3 Density of Liouville numbers

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Residual` (91 lines; 0 definitions/instances, 5 results; Yury Kudryashov)

### 70.4 Liouville numbers with a given exponent

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.LiouvilleWith` (344 lines; 1 definitions/instances, 47 results; Yury Kudryashov)

### 70.5 Volume of the set of Liouville numbers

*Source:* `Mathlib.NumberTheory.Transcendental.Liouville.Measure` (139 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

## 71. Analytic part of the Lindemann-Weierstrass theorem

### 71.1 Analytic part of the Lindemann-Weierstrass theorem

*Source:* `Mathlib.NumberTheory.Transcendental.Lindemann.AnalyticalPart` (207 lines; 1 definitions/instances, 8 results; Yuyang Zhao) · *cites* [jacobson1974]

# Part VIII. Class Number

## 72. Admissible absolute values

### 72.1 Admissible absolute values

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleAbsoluteValue` (132 lines; 1 definitions/instances, 3 results; Anne Baanen)

## 73. Admissible absolute value on the integers

### 73.1 Admissible absolute value on the integers

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleAbs` (71 lines; 2 definitions/instances, 1 results; Anne Baanen)

## 74. Admissible absolute values on polynomials

### 74.1 Admissible absolute values on polynomials

*Source:* `Mathlib.NumberTheory.ClassNumber.AdmissibleCardPowDegree` (258 lines; 1 definitions/instances, 6 results; Anne Baanen)

## 75. Class numbers of global fields

### 75.1 Class numbers of global fields

*Source:* `Mathlib.NumberTheory.ClassNumber.Finite` (381 lines; 7 definitions/instances, 12 results; Anne Baanen)

## 76. Class numbers of function fields

### 76.1 Class numbers of function fields

*Source:* `Mathlib.NumberTheory.ClassNumber.FunctionField` (59 lines; 2 definitions/instances, 1 results; Anne Baanen)

# Part IX. Abel's summation formula, and 6 further short topics

## 77. Abel's summation formula

### 77.1 Abel's summation formula

*Source:* `Mathlib.NumberTheory.AbelSummation` (401 lines; 0 definitions/instances, 18 results; Xavier Roblot)

## 78. Chebyshev functions

### 78.1 Chebyshev functions

*Source:* `Mathlib.NumberTheory.Chebyshev` (979 lines; 5 definitions/instances, 92 results; Alastair Irving, Terry Tao, Ruben Van de Velde)

- 78.1.1 Least common multiple of `{1,...,n}`
- 78.1.2 Relating `ψ` and `θ`
- 78.1.3 The Costa-Pereira inequalities
- 78.1.4 Relation to prime counting

## 79. Primes congruent to one

### 79.1 Primes congruent to one

*Source:* `Mathlib.NumberTheory.PrimesCongruentOne` (79 lines; 0 definitions/instances, 3 results; Riccardo Brasca)

## 80. Critical values of the Riemann zeta function

### 80.1 Critical values of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.ZetaValues` (482 lines; 3 definitions/instances, 34 results; David Loeffler)

- 80.1.1 Values at 1/2

## 81. Pell's equation and Matiyasevic's theorem

### 81.1 Pell's equation and Matiyasevic's theorem

*Source:* `Mathlib.NumberTheory.PellMatiyasevic` (895 lines; 8 definitions/instances, 73 results; Mario Carneiro) · *cites* [MR317916]

## 82. Diophantine functions and Matiyasevic's theorem

### 82.1 Diophantine functions and Matiyasevic's theorem

*Source:* `Mathlib.NumberTheory.Dioph` (714 lines; 34 definitions/instances, 64 results; Mario Carneiro) · *cites* [MR317916]

- 82.1.1 Multivariate integer polynomials
- 82.1.2 Diophantine sets

## 83. Pell's Equation

### 83.1 Pell's Equation

*Source:* `Mathlib.NumberTheory.Pell` (666 lines; 9 definitions/instances, 54 results; Michael Geißer, Michael Stoll) · *cites* [IrelandRosen1990]

- 83.1.1 Group structure of the solution set
- 83.1.2 Existence of nontrivial solutions
- 83.1.3 Fundamental solutions

# Part X. Zsqrtd

## 84. ℤ[√d]

### 84.1 ℤ[√d]

*Source:* `Mathlib.NumberTheory.Zsqrtd.Basic` (907 lines; 46 definitions/instances, 97 results; Mario Carneiro)

## 85. Image of `Zsqrtd` in `ℝ`

### 85.1 Image of `Zsqrtd` in `ℝ`

*Source:* `Mathlib.NumberTheory.Zsqrtd.ToReal` (35 lines; 1 definitions/instances, 1 results; Eric Wieser)

## 86. Gaussian integers

### 86.1 Gaussian integers

*Source:* `Mathlib.NumberTheory.Zsqrtd.GaussianInt` (258 lines; 9 definitions/instances, 35 results; Chris Hughes)

- 86.1.1 See also

## 87. Facts about the Gaussian integers relying on quadratic reciprocity.

### 87.1 Facts about the Gaussian integers relying on quadratic reciprocity.

*Source:* `Mathlib.NumberTheory.Zsqrtd.QuadraticReciprocity` (90 lines; 0 definitions/instances, 3 results; Chris Hughes)

# Part XI. Sums of two squares

## 88. Sums of two squares

### 88.1 Sums of two squares

*Source:* `Mathlib.NumberTheory.SumTwoSquares` (236 lines; 1 definitions/instances, 13 results; Chris Hughes, Michael Stoll)

- 88.1.1 Generalities on sums of two squares
- 88.1.2 Results on when -1 is a square modulo a natural number
- 88.1.3 Relation to sums of two squares
- 88.1.4 Characterization in terms of the prime factorization

# Part XII. Cyclotomic

## 89. The cyclotomic character

### 89.1 The cyclotomic character

*Source:* `Mathlib.NumberTheory.Cyclotomic.CyclotomicCharacter` (363 lines; 6 definitions/instances, 22 results; Kevin Buzzard, Hanneke Wiersema, Andrew Yang)

- 89.1.1 Important definitions

## 90. Cyclotomic extensions

### 90.1 Cyclotomic extensions

*Source:* `Mathlib.NumberTheory.Cyclotomic.Basic` (971 lines; 20 definitions/instances, 58 results; Riccardo Brasca)

## 91. Primitive roots in cyclotomic fields

### 91.1 Primitive roots in cyclotomic fields

*Source:* `Mathlib.NumberTheory.Cyclotomic.PrimitiveRoots` (579 lines; 4 definitions/instances, 31 results; Alex J. Best, Riccardo Brasca, Eric Rodriguez)

## 92. Galois group of cyclotomic extensions

### 92.1 Galois group of cyclotomic extensions

*Source:* `Mathlib.NumberTheory.Cyclotomic.Gal` (183 lines; 4 definitions/instances, 7 results; Eric Rodriguez)

## 93. Discriminant of cyclotomic fields

### 93.1 Discriminant of cyclotomic fields

*Source:* `Mathlib.NumberTheory.Cyclotomic.Discriminant` (210 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

# Part XIII. The additive character attached to the trace; Gauss sums

## 94. The additive character attached to the trace

### 94.1 The additive character attached to the trace

*Source:* `Mathlib.NumberTheory.AddCharacter.Trace` (147 lines; 1 definitions/instances, 12 results; Xavier Roblot)

## 95. Gauss sums

### 95.1 Gauss sums

*Source:* `Mathlib.NumberTheory.GaussSum` (416 lines; 1 definitions/instances, 21 results; Michael Stoll)

- 95.1.1 Definition and first properties
- 95.1.2 Gauss sums of trivial characters
- 95.1.3 The product of two Gauss sums
- 95.1.4 Gauss sums and Frobenius
- 95.1.5 Values of quadratic characters
- 95.1.6 The quadratic character of 2

# Part XIV. Dirichlet Character

## 96. Dirichlet Characters

### 96.1 Dirichlet Characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Basic` (588 lines; 17 definitions/instances, 73 results; Ashvni Narayanan, Moritz Firsching, Michael Stoll)

- 96.1.1 Changing levels
- 96.1.2 Edge cases
- 96.1.3 The conductor
- 96.1.4 Specific subgroups

## 97. Bounds for values of Dirichlet characters

### 97.1 Bounds for values of Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Bounds` (52 lines; 0 definitions/instances, 3 results; Michael Stoll)

## 98. Orthogonality relations for Dirichlet characters

### 98.1 Orthogonality relations for Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.Orthogonality` (87 lines; 1 definitions/instances, 6 results; Michael Stoll)

## 99. Gauss sums for Dirichlet characters

### 99.1 Gauss sums for Dirichlet characters

*Source:* `Mathlib.NumberTheory.DirichletCharacter.GaussSum` (66 lines; 0 definitions/instances, 4 results; David Loeffler)

# Part XV. Jacobi Sums

## 100. Jacobi Sums

### 100.1 Jacobi Sums

*Source:* `Mathlib.NumberTheory.JacobiSum.Basic` (355 lines; 1 definitions/instances, 17 results; Michael Stoll) · *cites* [IrelandRosen1990]

- 100.1.1 Jacobi sums: definition and first properties
- 100.1.2 Jacobi sums over finite fields

# Part XVI. Legendre Symbol

## 101. Quadratic characters on ℤ/nℤ

### 101.1 Quadratic characters on ℤ/nℤ

*Source:* `Mathlib.NumberTheory.LegendreSymbol.ZModChar` (197 lines; 3 definitions/instances, 22 results; Michael Stoll)

- 101.1.1 Quadratic characters mod 4 and 8

## 102. Additive characters of finite rings and fields

### 102.1 Additive characters of finite rings and fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.AddCharacter` (295 lines; 5 definitions/instances, 17 results; Michael Stoll)

- 102.1.1 Main definitions and results
- 102.1.2 Additive characters on `ZMod n`
- 102.1.3 Existence of a primitive additive character on a finite field
- 102.1.4 The sum of all character values
- 102.1.5 Complex-valued additive characters

## 103. Quadratic Char

### 103.1 Quadratic characters of finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.Basic` (290 lines; 2 definitions/instances, 26 results; Michael Stoll)

- 103.1.1 Definition of the quadratic character
- 103.1.2 Basic properties of the quadratic character
- 103.1.3 Special values of the quadratic character

### 103.2 Quadratic characters of finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticChar.GaussSum` (112 lines; 0 definitions/instances, 7 results; Michael Stoll)

- 103.2.1 Basic properties of the quadratic character

## 104. Legendre symbol

### 104.1 Legendre symbol

*Source:* `Mathlib.NumberTheory.LegendreSymbol.Basic` (306 lines; 2 definitions/instances, 28 results; Chris Hughes, Michael Stoll)

- 104.1.1 Definition of the Legendre symbol and basic properties
- 104.1.2 Applications to binary quadratic forms
- 104.1.3 The value of the Legendre symbol at `-1`

## 105. Lemmas of Gauss and Eisenstein

### 105.1 Lemmas of Gauss and Eisenstein

*Source:* `Mathlib.NumberTheory.LegendreSymbol.GaussEisensteinLemmas` (220 lines; 0 definitions/instances, 10 results; Chris Hughes)

## 106. Quadratic reciprocity.

### 106.1 Quadratic reciprocity.

*Source:* `Mathlib.NumberTheory.LegendreSymbol.QuadraticReciprocity` (172 lines; 0 definitions/instances, 10 results; Chris Hughes, Michael Stoll)

- 106.1.1 The value of the Legendre symbol at `2` and `-2`
- 106.1.2 The Law of Quadratic Reciprocity

## 107. The Jacobi Symbol

### 107.1 The Jacobi Symbol

*Source:* `Mathlib.NumberTheory.LegendreSymbol.JacobiSymbol` (602 lines; 5 definitions/instances, 51 results; Michael Stoll, Thomas Zhu, Mario Carneiro)

- 107.1.1 Definition of the Jacobi symbol
- 107.1.2 Properties of the Jacobi symbol
- 107.1.3 Values at `-1`, `2` and `-2`
- 107.1.4 Quadratic Reciprocity
- 107.1.5 Fast computation of the Jacobi symbol

## 108. Additive characters on finite fields

### 108.1 Additive characters on finite fields

*Source:* `Mathlib.NumberTheory.LegendreSymbol.Complex` (47 lines; 1 definitions/instances, 2 results; Michael Stoll)

# Part XVII. Fermat numbers; The Lucas-Lehmer test for Mersenne primes; Euler Product

## 109. Fermat numbers

### 109.1 Fermat numbers

*Source:* `Mathlib.NumberTheory.Fermat` (220 lines; 1 definitions/instances, 24 results; Moritz Firsching, Ralf Stephan) · *cites* [juskevic2022]

- 109.1.1 Primality of Mersenne numbers `Mₙ = a ^ n - 1`

## 110. The Lucas-Lehmer test for Mersenne primes

### 110.1 The Lucas-Lehmer test for Mersenne primes

*Source:* `Mathlib.NumberTheory.LucasLehmer` (756 lines; 28 definitions/instances, 75 results; Mario Carneiro, Alastair Irving, Kim Morrison, Ainsley Pahljina)

- 110.1.1 History
- 110.1.2 `norm_num` extension

## 111. Euler Product

### 111.1 Euler Products

*Source:* `Mathlib.NumberTheory.EulerProduct.Basic` (422 lines; 0 definitions/instances, 26 results; Michael Stoll)

- 111.1.1 General Euler Products
- 111.1.2 Versions for arithmetic functions
- 111.1.3 Euler Products for completely multiplicative functions
- 111.1.4 Reindexing infinite sums and products over prime powers

### 111.2 Logarithms of Euler Products

*Source:* `Mathlib.NumberTheory.EulerProduct.ExpLog` (54 lines; 0 definitions/instances, 2 results; Michael Stoll)

### 111.3 The Euler Product for the Riemann Zeta Function and Dirichlet L-Series

*Source:* `Mathlib.NumberTheory.EulerProduct.DirichletLSeries` (280 lines; 2 definitions/instances, 18 results; Michael Stoll)

- 111.3.1 Changing the level of a Dirichlet `L`-series

# Part XVIII. Harmonic

## 112. Defs

### 112.1 Defs

*Source:* `Mathlib.NumberTheory.Harmonic.Defs` (35 lines; 1 definitions/instances, 2 results; Koundinya Vajjha, Thomas Browning)

## 113. Int

### 113.1 Int

*Source:* `Mathlib.NumberTheory.Harmonic.Int` (59 lines; 0 definitions/instances, 4 results; Koundinya Vajjha, Thomas Browning)

## 114. The Euler-Mascheroni constant `γ`

### 114.1 The Euler-Mascheroni constant `γ`

*Source:* `Mathlib.NumberTheory.Harmonic.EulerMascheroni` (181 lines; 3 definitions/instances, 15 results; David Loeffler)

- 114.1.1 Main definitions and results
- 114.1.2 Outline of proofs

## 115. Bounds

### 115.1 Bounds

*Source:* `Mathlib.NumberTheory.Harmonic.Bounds` (76 lines; 0 definitions/instances, 5 results; Arend Mellendijk)

## 116. Derivative of Γ at positive integers

### 116.1 Derivative of Γ at positive integers

*Source:* `Mathlib.NumberTheory.Harmonic.GammaDeriv` (243 lines; 0 definitions/instances, 15 results; David Loeffler)

## 117. Asymptotics of `ζ s` as `s → 1` or `s → 0`

### 117.1 Asymptotics of `ζ s` as `s → 1` or `s → 0`

*Source:* `Mathlib.NumberTheory.Harmonic.ZetaAsymp` (711 lines; 5 definitions/instances, 49 results; David Loeffler, Terence Tao)

- 117.1.1 Outline of arguments
- 117.1.2 Evaluation of the sum for `s = 1`
- 117.1.3 Evaluation of the sum for `1 < s`
- 117.1.4 Continuity of the sum
- 117.1.5 More asymptotics near `s = 1`

# Part XIX. Modular Forms

## 118. Arithmetic subgroups of `GL(2, ℝ)`

### 118.1 Arithmetic subgroups of `GL(2, ℝ)`

*Source:* `Mathlib.NumberTheory.ModularForms.ArithmeticSubgroups` (343 lines; 30 definitions/instances, 20 results; David Loeffler)

## 119. Congruence subgroups

### 119.1 Congruence subgroups

*Source:* `Mathlib.NumberTheory.ModularForms.CongruenceSubgroups` (350 lines; 10 definitions/instances, 31 results; Chris Birkbeck)

## 120. Slash actions

### 120.1 Slash actions

*Source:* `Mathlib.NumberTheory.ModularForms.SlashActions` (288 lines; 5 definitions/instances, 32 results; Chris Birkbeck)

## 121. Slash invariant forms

### 121.1 Slash invariant forms

*Source:* `Mathlib.NumberTheory.ModularForms.SlashInvariantForms` (277 lines; 31 definitions/instances, 11 results; Chris Birkbeck)

## 122. Cusps

### 122.1 Cusps

*Source:* `Mathlib.NumberTheory.ModularForms.Cusps` (659 lines; 18 definitions/instances, 66 results; David Loeffler)

- 122.1.1 Cusp orbits
- 122.1.2 Width of a cusp

## 123. Identities of ModularForms and SlashInvariantForms

### 123.1 Identities of ModularForms and SlashInvariantForms

*Source:* `Mathlib.NumberTheory.ModularForms.Identities` (69 lines; 0 definitions/instances, 5 results; Chris Birkbeck)

## 124. Boundedness and vanishing at cusps

### 124.1 Boundedness and vanishing at cusps

*Source:* `Mathlib.NumberTheory.ModularForms.BoundedAtCusp` (128 lines; 2 definitions/instances, 14 results; David Loeffler)

## 125. Arithmetic subgroups act properly discontinuously

### 125.1 Arithmetic subgroups act properly discontinuously

*Source:* `Mathlib.NumberTheory.ModularForms.ProperlyDiscontinuous` (41 lines; 2 definitions/instances, 0 results; David Loeffler)

## 126. Modular forms

### 126.1 Modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.Basic` (684 lines; 61 definitions/instances, 30 results; Chris Birkbeck)

## 127. q-expansions of functions on the upper half plane

### 127.1 q-expansions of functions on the upper half plane

*Source:* `Mathlib.NumberTheory.ModularForms.QExpansion` (803 lines; 7 definitions/instances, 82 results; David Loeffler)

- 127.1.1 Main definitions and results
- 127.1.2 See also

## 128. Order at infinity

### 128.1 Order at infinity

*Source:* `Mathlib.NumberTheory.ModularForms.OrderAtInfty` (331 lines; 1 definitions/instances, 25 results; David Loeffler)

- 128.1.1 Main statements (general functions)
- 128.1.2 Main statements (periodic holomorphic functions)
- 128.1.3 Elementary theory for arbitrary functions
- 128.1.4 Theory for periodic holomorphic functions
- 128.1.5 Relation to the `q`-expansion

## 129. The Petersson scalar product

### 129.1 The Petersson scalar product

*Source:* `Mathlib.NumberTheory.ModularForms.Petersson` (144 lines; 1 definitions/instances, 12 results; David Loeffler)

## 130. Injectivity of the `q`-expansion on the graded ring of modular forms

### 130.1 Injectivity of the `q`-expansion on the graded ring of modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.QExpansionInjective` (214 lines; 3 definitions/instances, 14 results; Riccardo Brasca)

## 131. Jacobi Theta

### 131.1 The two-variable Jacobi theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.TwoVariable` (530 lines; 6 definitions/instances, 34 results; David Loeffler)

- 131.1.1 Definitions of the summands
- 131.1.2 Bounds for the summands
- 131.1.3 Definitions of the functions
- 131.1.4 Derivatives and continuity
- 131.1.5 Periodicity and conjugation
- 131.1.6 Functional equations

### 131.2 Asymptotic bounds for Jacobi theta functions

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.Bounds` (282 lines; 5 definitions/instances, 16 results; David Loeffler)

- 131.2.1 Sum over `ℕ` with `k = 0`
- 131.2.2 Sum over `ℕ` with `k = 1`

### 131.3 Jacobi's theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.OneVariable` (128 lines; 1 definitions/instances, 11 results; David Loeffler)

### 131.4 Manifold differentiability of the Jacobi theta function

*Source:* `Mathlib.NumberTheory.ModularForms.JacobiTheta.Manifold` (35 lines; 0 definitions/instances, 1 results; David Loeffler)

## 132. Restriction, translation, norm and trace

### 132.1 Restriction, translation, norm and trace

*Source:* `Mathlib.NumberTheory.ModularForms.NormTrace` (348 lines; 15 definitions/instances, 20 results; David Loeffler)

## 133. Bounds for the norm of a modular form

### 133.1 Bounds for the norm of a modular form

*Source:* `Mathlib.NumberTheory.ModularForms.Bounds` (498 lines; 0 definitions/instances, 22 results; David Loeffler)

## 134. The `L`-function of a modular form

### 134.1 The `L`-function of a modular form

*Source:* `Mathlib.NumberTheory.ModularForms.LFunction` (246 lines; 3 definitions/instances, 16 results; David Loeffler)

## 135. Cusp form submodule and IsCuspForm predicate

### 135.1 Cusp form submodule and IsCuspForm predicate

*Source:* `Mathlib.NumberTheory.ModularForms.CuspFormSubmodule` (166 lines; 5 definitions/instances, 11 results; Chris Birkbeck)

## 136. Dedekind eta function

### 136.1 Dedekind eta function

*Source:* `Mathlib.NumberTheory.ModularForms.DedekindEta` (187 lines; 2 definitions/instances, 21 results; Chris Birkbeck, David Loeffler) · *cites* [diamondshurman2005]

## 137. Eisenstein Series

### 137.1 Eisenstein Series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Defs` (226 lines; 10 definitions/instances, 17 results; Chris Birkbeck, David Loeffler) · *cites* [diamondshurman2005]

### 137.2 Summability of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Summable` (300 lines; 2 definitions/instances, 36 results; Chris Birkbeck)

### 137.3 Uniform convergence of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.UniformConvergence` (73 lines; 0 definitions/instances, 2 results; Chris Birkbeck, David Loeffler)

- 137.3.1 Outline of argument

### 137.4 Boundedness of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.IsBoundedAtImInfty` (78 lines; 0 definitions/instances, 3 results; Chris Birkbeck)

- 137.4.1 Outline of argument

### 137.5 Holomorphicity of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.MDifferentiable` (69 lines; 0 definitions/instances, 3 results; Chris Birkbeck)

### 137.6 Eisenstein series are Modular Forms

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.Basic` (60 lines; 4 definitions/instances, 0 results; Chris Birkbeck)

### 137.7 Eisenstein Series E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Defs` (106 lines; 4 definitions/instances, 9 results; Chris Birkbeck)

### 137.8 Eisenstein series q-expansions

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.QExpansion` (365 lines; 0 definitions/instances, 24 results; Chris Birkbeck)

### 137.9 Summability of E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Summable` (301 lines; 0 definitions/instances, 28 results; Chris Birkbeck, David Loeffler)

- 137.9.1 Proof Strategy

### 137.10 Slash action on E2

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.Transform` (242 lines; 2 definitions/instances, 17 results; Chris Birkbeck)

- 137.10.1 Overview
- 137.10.2 Proof Strategy

### 137.11 MDifferentiability of the weight 2 Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.EisensteinSeries.E2.MDifferentiable` (42 lines; 0 definitions/instances, 1 results; Chris Birkbeck)

## 138. Derivatives of modular forms

### 138.1 Derivatives of modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.Derivative` (324 lines; 3 definitions/instances, 24 results; Seewoo Lee)

- 138.1.1 Main Definitions and Theorems

## 139. The modular discriminant Δ

### 139.1 The modular discriminant Δ

*Source:* `Mathlib.NumberTheory.ModularForms.Discriminant` (280 lines; 2 definitions/instances, 19 results; Chris Birkbeck) · *cites* [diamondshurman2005]

## 140. Level One

### 140.1 Level one modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.Basic` (125 lines; 0 definitions/instances, 10 results; Chris Birkbeck)

### 140.2 Dimension formula and Sturm bound for level 1 modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.DimensionFormula` (332 lines; 4 definitions/instances, 25 results; Chris Birkbeck)

### 140.3 The graded ring of level-1 modular forms

*Source:* `Mathlib.NumberTheory.ModularForms.LevelOne.GradedRing` (398 lines; 7 definitions/instances, 32 results; Chris Birkbeck) · *cites* [serre1973]

- 140.3.1 `E₄` and `E₆` generate the graded ring
- 140.3.2 `E₄` and `E₆` are algebraically independent

## 141. Ramanujan's formulas for derivatives of Eisenstein series

### 141.1 Ramanujan's formulas for derivatives of Eisenstein series

*Source:* `Mathlib.NumberTheory.ModularForms.RamanujanFormula` (135 lines; 1 definitions/instances, 9 results; Seewoo Lee)

- 141.1.1 Proof Strategy
- 141.1.2 Ramanujan's formulas in terms of `D`

# Part XX. LSeries

## 142. L-series

### 142.1 L-series

*Source:* `Mathlib.NumberTheory.LSeries.Basic` (403 lines; 5 definitions/instances, 39 results; Aaron Anderson, Michael Stoll)

- 142.1.1 The terms of an L-series
- 142.1.2 Definition of the L-series and related statements
- 142.1.3 LSeries of 0 and δ
- 142.1.4 Criteria for and consequences of summability of L-series

## 143. Convergence of L-series

### 143.1 Convergence of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Convergence` (147 lines; 1 definitions/instances, 13 results; Michael Stoll)

## 144. Linearity of the L-series of `f` as a function of `f`

### 144.1 Linearity of the L-series of `f` as a function of `f`

*Source:* `Mathlib.NumberTheory.LSeries.Linearity` (169 lines; 0 definitions/instances, 28 results; Michael Stoll)

- 144.1.1 Addition
- 144.1.2 Negation
- 144.1.3 Subtraction
- 144.1.4 Scalar multiplication
- 144.1.5 Sums

## 145. A converging L-series determines its coefficients

### 145.1 A converging L-series determines its coefficients

*Source:* `Mathlib.NumberTheory.LSeries.Injectivity` (251 lines; 0 definitions/instances, 12 results; Michael Stoll)

## 146. Dirichlet convolution of sequences and products of L-series

### 146.1 Dirichlet convolution of sequences and products of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Convolution` (210 lines; 2 definitions/instances, 17 results; Michael Stoll)

- 146.1.1 Dirichlet convolution of two functions
- 146.1.2 Multiplication of L-series
- 146.1.3 Versions for arithmetic functions

## 147. Abstract functional equations for Mellin transforms

### 147.1 Abstract functional equations for Mellin transforms

*Source:* `Mathlib.NumberTheory.LSeries.AbstractFuncEq` (494 lines; 8 definitions/instances, 29 results; David Loeffler)

- 147.1.1 FE-pairs
- 147.1.2 Main definitions and results
- 147.1.3 Definitions and symmetry
- 147.1.4 Auxiliary results I: lemmas on asymptotics
- 147.1.5 Auxiliary results II: building a strong FE-pair from a weak FE-pair
- 147.1.6 Main theorems on weak FE-pairs
- 147.1.7 Main theorems on strong FE-pairs

## 148. Partial sums of coefficients of L-series

### 148.1 Partial sums of coefficients of L-series

*Source:* `Mathlib.NumberTheory.LSeries.SumCoeff` (390 lines; 0 definitions/instances, 15 results; Xavier Roblot)

## 149. Differentiability and derivatives of L-series

### 149.1 Differentiability and derivatives of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Deriv` (168 lines; 1 definitions/instances, 12 results; Michael Stoll)

- 149.1.1 The derivative of an L-series
- 149.1.2 Higher derivatives of L-series
- 149.1.3 The L-series is holomorphic

## 150. Positivity of values of L-series

### 150.1 Positivity of values of L-series

*Source:* `Mathlib.NumberTheory.LSeries.Positivity` (115 lines; 0 definitions/instances, 6 results; Chris Birkbeck, David Loeffler, Michael Stoll)

## 151. Dirichlet series as Mellin transforms

### 151.1 Dirichlet series as Mellin transforms

*Source:* `Mathlib.NumberTheory.LSeries.MellinEqDirichlet` (162 lines; 0 definitions/instances, 5 results; David Loeffler)

## 152. The Wiener-Ikehara Tauberian theorem

### 152.1 The Wiener-Ikehara Tauberian theorem

*Source:* `Mathlib.NumberTheory.LSeries.WienerIkehara` (657 lines; 6 definitions/instances, 39 results; Jose Francisco Antonio Balderas, Vincent Beffara, Alex Kontorovich, Terence Tao,)

- 152.1.1 Proof outline

## 153. Odd Hurwitz zeta functions

### 153.1 Odd Hurwitz zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaOdd` (573 lines; 8 definitions/instances, 45 results; David Loeffler)

- 153.1.1 Main definitions and theorems
- 153.1.2 Definitions and elementary properties of kernels
- 153.1.3 Formulae for the kernels as sums
- 153.1.4 Asymptotics of the kernels as `t → ∞`
- 153.1.5 Construction of an FE-pair
- 153.1.6 Definition of the completed odd Hurwitz zeta function
- 153.1.7 Parity and functional equations
- 153.1.8 Relation to the Dirichlet series for `1 < re s`
- 153.1.9 Non-completed zeta functions

## 154. Even Hurwitz zeta functions

### 154.1 Even Hurwitz zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaEven` (788 lines; 9 definitions/instances, 64 results; David Loeffler)

- 154.1.1 Main definitions and statements
- 154.1.2 Definitions and elementary properties of kernels
- 154.1.3 Formulae for the kernels as sums
- 154.1.4 Asymptotics of the kernels as `t → ∞`
- 154.1.5 Construction of an FE-pair
- 154.1.6 Definition of the completed even Hurwitz zeta function
- 154.1.7 Parity and functional equations
- 154.1.8 Differentiability and residues
- 154.1.9 Relation to the Dirichlet series for `1 < re s`
- 154.1.10 The un-completed even Hurwitz zeta
- 154.1.11 The un-completed cosine zeta
- 154.1.12 Functional equations for the un-completed zetas

## 155. The Hurwitz zeta function

### 155.1 The Hurwitz zeta function

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZeta` (194 lines; 2 definitions/instances, 16 results; David Loeffler)

- 155.1.1 Main definitions and results
- 155.1.2 The exponential zeta function
- 155.1.3 The functional equation

## 156. Definition of the Riemann zeta function

### 156.1 Definition of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.RiemannZeta` (264 lines; 4 definitions/instances, 31 results; David Loeffler)

- 156.1.1 Outline of proofs:
- 156.1.2 Definition of the completed Riemann zeta
- 156.1.3 The un-completed Riemann zeta function
- 156.1.4 Relating the Mellin transform to the Dirichlet series

## 157. The functional equation for the logarithmic derivative of the Riemann zeta function

### 157.1 The functional equation for the logarithmic derivative of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.RiemannZetaLogDeriv` (56 lines; 0 definitions/instances, 1 results; Terence Tao)

## 158. L-series of Dirichlet characters and arithmetic functions

### 158.1 L-series of Dirichlet characters and arithmetic functions

*Source:* `Mathlib.NumberTheory.LSeries.Dirichlet` (450 lines; 0 definitions/instances, 49 results; Michael Stoll)

- 158.1.1 The L-series of the Möbius function
- 158.1.2 L-series of Dirichlet characters
- 158.1.3 L-series of Dirichlet characters do not vanish on re s > 1
- 158.1.4 The L-series of the constant sequence 1 / the arithmetic function ζ
- 158.1.5 The L-series of the von Mangoldt function

## 159. Hardy's Z function

### 159.1 Hardy's Z function

*Source:* `Mathlib.NumberTheory.LSeries.HardyZ` (141 lines; 1 definitions/instances, 12 results; Thomas Lince) · *cites* [Titchmarsh1986]

## 160. Special values of Hurwitz and Riemann zeta functions

### 160.1 Special values of Hurwitz and Riemann zeta functions

*Source:* `Mathlib.NumberTheory.LSeries.HurwitzZetaValues` (268 lines; 0 definitions/instances, 19 results; David Loeffler)

## 161. L-series of functions on `ZMod N`

### 161.1 L-series of functions on `ZMod N`

*Source:* `Mathlib.NumberTheory.LSeries.ZMod` (533 lines; 3 definitions/instances, 30 results; David Loeffler)

## 162. Analytic continuation of Dirichlet L-functions

### 162.1 Analytic continuation of Dirichlet L-functions

*Source:* `Mathlib.NumberTheory.LSeries.DirichletContinuation` (405 lines; 6 definitions/instances, 27 results; David Loeffler, Michael Stoll)

- 162.1.1 Results on changing levels
- 162.1.2 The `L`-function of the trivial character mod `N`
- 162.1.3 Completed L-functions and the functional equation
- 162.1.4 The logarithmic derivative of the L-function of a Dirichlet character

## 163. The L-function of a Dirichlet character does not vanish on Re(s) ≥ 1

### 163.1 The L-function of a Dirichlet character does not vanish on Re(s) ≥ 1

*Source:* `Mathlib.NumberTheory.LSeries.Nonvanishing` (494 lines; 3 definitions/instances, 32 results; Michael Stoll, David Loeffler, Terence Tao)

- 163.1.1 Outline of proofs
- 163.1.2 Convolution of a Dirichlet character with ζ

## 164. Discreteness of the zeros of the Riemann zeta function

### 164.1 Discreteness of the zeros of the Riemann zeta function

*Source:* `Mathlib.NumberTheory.LSeries.ZetaZeros` (79 lines; 1 definitions/instances, 7 results; Huanyu Zheng)

## 165. Dirichlet's Theorem on primes in arithmetic progression

### 165.1 Dirichlet's Theorem on primes in arithmetic progression

*Source:* `Mathlib.NumberTheory.LSeries.PrimesInAP` (485 lines; 5 definitions/instances, 23 results; Michael Stoll)

- 165.1.1 The L-series of the von Mangoldt function restricted to a residue class
- 165.1.2 Dirichlet's Theorem

## 166. The weak prime number theorem

### 166.1 The weak prime number theorem

*Source:* `Mathlib.NumberTheory.LSeries.WeakPNT` (251 lines; 0 definitions/instances, 18 results; Jose Francisco Antonio Balderas, Vincent Beffara, Alex Kontorovich, Terence Tao,)

- 166.1.1 Future directions

# Part XXI. Number Field

## 167. Number fields

### 167.1 Number fields

*Source:* `Mathlib.NumberTheory.NumberField.Basic` (456 lines; 48 definitions/instances, 34 results; Ashvni Narayanan, Anne Baanen) · *cites* [samuel1967]

## 168. Norm in number fields

### 168.1 Norm in number fields

*Source:* `Mathlib.NumberTheory.NumberField.Norm` (139 lines; 1 definitions/instances, 10 results; Riccardo Brasca, Eric Rodriguez)

## 169. Fractional ideals of number fields

### 169.1 Fractional ideals of number fields

*Source:* `Mathlib.NumberTheory.NumberField.FractionalIdeal` (122 lines; 5 definitions/instances, 4 results; Xavier Roblot)

- 169.1.1 Main definitions and results

## 170. Dirichlet density of a set of prime ideals

### 170.1 Dirichlet density of a set of prime ideals

*Source:* `Mathlib.NumberTheory.NumberField.DirichletDensity` (149 lines; 3 definitions/instances, 11 results; Chris Birkbeck, Riccardo Brasca, Xavier Roblot)

## 171. Infinite Place

### 171.1 Embeddings of number fields

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Embeddings` (383 lines; 15 definitions/instances, 38 results; Alex J. Best, Xavier Roblot)

- 171.1.1 Main Definitions and Results

### 171.2 Infinite places of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Basic` (628 lines; 21 definitions/instances, 67 results; Xavier Roblot)

- 171.2.1 Main Definitions and Results
- 171.2.2 The infinite place of the rationals.

### 171.3 Ramification of infinite places of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.Ramification` (789 lines; 13 definitions/instances, 100 results; Andrew Yang)

- 171.3.1 Main Definitions and Results

### 171.4 Totally real and totally complex number fields

*Source:* `Mathlib.NumberTheory.NumberField.InfinitePlace.TotallyRealComplex` (254 lines; 12 definitions/instances, 20 results; Kevin Buzzard, Xavier Roblot)

- 171.4.1 Main Definitions and Results

## 172. Completion

### 172.1 The completion of a number field at an infinite place

*Source:* `Mathlib.NumberTheory.NumberField.Completion.InfinitePlace` (438 lines; 15 definitions/instances, 55 results; Salvatore Mercuri)

### 172.2 `LiesOver` instances for completions of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.LiesOverInstances` (58 lines; 0 definitions/instances, 1 results; Salvatore Mercuri)

### 172.3 Ramification theory of completions of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.Ramification` (155 lines; 1 definitions/instances, 8 results; Salvatore Mercuri)

### 172.4 Finite places of number fields

*Source:* `Mathlib.NumberTheory.NumberField.Completion.FinitePlace` (457 lines; 21 definitions/instances, 40 results; Fabrizio Barroero)

- 172.4.1 Main definitions and statements

## 173. The Product Formula for number fields

### 173.1 The Product Formula for number fields

*Source:* `Mathlib.NumberTheory.NumberField.ProductFormula` (104 lines; 0 definitions/instances, 3 results; Fabrizio Barroero)

## 174. The finite adele ring of a number field

### 174.1 The finite adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.FiniteAdeleRing` (141 lines; 1 definitions/instances, 15 results; Salvatore Mercuri)

## 175. Reindexed basis

### 175.1 Reindexed basis

*Source:* `Mathlib.NumberTheory.NumberField.EquivReindex` (87 lines; 3 definitions/instances, 5 results; Michail Karatarakis)

## 176. House of an algebraic number

### 176.1 House of an algebraic number

*Source:* `Mathlib.NumberTheory.NumberField.House` (375 lines; 9 definitions/instances, 25 results; Michail Karatarakis)

## 177. The infinite adele ring of a number field

### 177.1 The infinite adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.InfiniteAdeleRing` (151 lines; 6 definitions/instances, 7 results; Salvatore Mercuri, María Inés de Frutos-Fernández)

- 177.1.1 The infinite adele ring

## 178. The adele ring of a number field

### 178.1 The adele ring of a number field

*Source:* `Mathlib.NumberTheory.NumberField.AdeleRing` (189 lines; 14 definitions/instances, 10 results; Salvatore Mercuri, María Inés de Frutos-Fernández)

- 178.1.1 The adele ring

## 179. Hecke L-Functions

### 179.1 Hecke L-Functions

*Source:* `Mathlib.NumberTheory.NumberField.HeckeLFunction` (139 lines; 9 definitions/instances, 6 results; Thomas Browning)

## 180. Units

### 180.1 Units of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.Basic` (272 lines; 8 definitions/instances, 27 results; Xavier Roblot)

### 180.2 Dirichlet theorem on the group of units of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.DirichletTheorem` (537 lines; 17 definitions/instances, 27 results; Xavier Roblot)

- 180.2.1 Dirichlet Unit Theorem

### 180.3 Regulator of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Units.Regulator` (374 lines; 5 definitions/instances, 23 results; Xavier Roblot)

- 180.3.1 Main definitions and results

## 181. Canonical Embedding

### 181.1 Canonical embedding of a number field

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.Basic` (1240 lines; 38 definitions/instances, 108 results; Xavier Roblot)

- 181.1.1 Main definitions and results

### 181.2 Polar coordinate change of variables for the mixed space of a number field

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.PolarCoord` (466 lines; 10 definitions/instances, 32 results; Xavier Roblot)

- 181.2.1 Main definitions and results

### 181.3 Convex Bodies

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.ConvexBody` (626 lines; 8 definitions/instances, 41 results; Xavier Roblot)

- 181.3.1 Main definitions and results

### 181.4 Fundamental Cone

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.FundamentalCone` (613 lines; 19 definitions/instances, 47 results; Xavier Roblot)

- 181.4.1 Main definitions and results

### 181.5 Fundamental Cone: set of elements of norm ≤ 1

*Source:* `Mathlib.NumberTheory.NumberField.CanonicalEmbedding.NormLeOne` (887 lines; 13 definitions/instances, 70 results; Xavier Roblot)

- 181.5.1 Strategy of proof
- 181.5.2 Spaces and maps

## 182. Discriminant

### 182.1 Number field discriminant

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Defs` (128 lines; 1 definitions/instances, 7 results; Xavier Roblot)

### 182.2 Number field discriminant

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Basic` (517 lines; 3 definitions/instances, 21 results; Xavier Roblot)

- 182.2.1 Hermite Theorem

### 182.3 (Absolute) Discriminant and Different Ideal

*Source:* `Mathlib.NumberTheory.NumberField.Discriminant.Different` (213 lines; 0 definitions/instances, 10 results; Andrew Yang)

## 183. Class numbers of number fields

### 183.1 Class numbers of number fields

*Source:* `Mathlib.NumberTheory.NumberField.ClassNumber` (250 lines; 3 definitions/instances, 10 results; Anne Baanen, Riccardo Brasca, Xavier Roblot)

## 184. Every number field has a ramified prime over `ℚ`

### 184.1 Every number field has a ramified prime over `ℚ`

*Source:* `Mathlib.NumberTheory.NumberField.ExistsRamified` (98 lines; 0 definitions/instances, 5 results; Andrew Yang)

## 185. CM-extension of number fields

### 185.1 CM-extension of number fields

*Source:* `Mathlib.NumberTheory.NumberField.CMField` (581 lines; 15 definitions/instances, 40 results; Xavier Roblot)

- 185.1.1 Main definitions and results

## 186. The Dedekind zeta function of a number field

### 186.1 The Dedekind zeta function of a number field

*Source:* `Mathlib.NumberTheory.NumberField.DedekindZeta` (94 lines; 2 definitions/instances, 4 results; Xavier Roblot)

- 186.1.1 Main definitions and results

## 187. Ideal

### 187.1 Kummer-Dedekind criterion for the splitting of prime numbers

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.KummerDedekind` (390 lines; 6 definitions/instances, 22 results; Xavier Roblot)

### 187.2 Asymptotics on integral ideals of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.Asymptotics` (166 lines; 1 definitions/instances, 4 results; Xavier Roblot)

### 187.3 Basic results on integral ideals of a number field

*Source:* `Mathlib.NumberTheory.NumberField.Ideal.Basic` (208 lines; 2 definitions/instances, 12 results; Xavier Roblot)

- 187.3.1 Main definitions and results

## 188. Cyclotomic

### 188.1 Cyclotomic extensions of `ℚ` are totally complex number fields.

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Embeddings` (75 lines; 0 definitions/instances, 3 results; Riccardo Brasca)

### 188.2 Ring of integers of cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Basic` (946 lines; 9 definitions/instances, 57 results; Riccardo Brasca)

### 188.3 Third Cyclotomic Field

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Three` (215 lines; 0 definitions/instances, 13 results; Riccardo Brasca, Pietro Monticone)

### 188.4 Ideals in cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Ideal` (438 lines; 3 definitions/instances, 38 results; Xavier Roblot)

### 188.5 Cyclotomic fields whose ring of integers is a PID.

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.PID` (190 lines; 0 definitions/instances, 10 results; Riccardo Brasca)

### 188.6 Galois theory for cyclotomic fields

*Source:* `Mathlib.NumberTheory.NumberField.Cyclotomic.Galois` (226 lines; 3 definitions/instances, 11 results; Xavier Roblot)

- 188.6.1 Main definitions and results

# Part XXII. Height

## 189. Basic theory of heights

### 189.1 Basic theory of heights

*Source:* `Mathlib.NumberTheory.Height.Basic` (927 lines; 8 definitions/instances, 80 results; Michael Stoll)

- 189.1.1 Families of admissible absolute values
- 189.1.2 Heights of field elements
- 189.1.3 Positivity extension for mulHeight₁, logHeight₁
- 189.1.4 Heights of tuples and finitely supported maps
- 189.1.5 First properties of heights
- 189.1.6 Positivity extension for mulHeight, logHeight
- 189.1.7 Further properties of heights
- 189.1.8 Heights and "Segre embedding"
- 189.1.9 Height bound for products
- 189.1.10 Bounds for the height of sums of field elements

## 190. Results on the Northcott property for heights

### 190.1 Results on the Northcott property for heights

*Source:* `Mathlib.NumberTheory.Height.Northcott` (42 lines; 1 definitions/instances, 0 results; Michael Stoll)

## 191. Heights of points in projective space

### 191.1 Heights of points in projective space

*Source:* `Mathlib.NumberTheory.Height.Projectivization` (108 lines; 2 definitions/instances, 9 results; Michael Stoll)

## 192. Height bounds for linear and polynomial maps

### 192.1 Height bounds for linear and polynomial maps

*Source:* `Mathlib.NumberTheory.Height.MvPolynomial` (629 lines; 1 definitions/instances, 28 results; Michael Stoll)

- 192.1.1 Upper bound for the height of the image under a linear map
- 192.1.2 Upper bound for the height of the image under a polynomial map
- 192.1.3 Lower bound for the height of the image under a polynomial map
- 192.1.4 Bounds for the height of ![x*y, x+y, 1]

## 193. The naïve height and the approximate parallelogram law

### 193.1 The naïve height and the approximate parallelogram law

*Source:* `Mathlib.NumberTheory.Height.EllipticCurve` (130 lines; 2 definitions/instances, 7 results; Michael Stoll)

## 194. Heights over number fields

### 194.1 Heights over number fields

*Source:* `Mathlib.NumberTheory.Height.NumberField` (568 lines; 5 definitions/instances, 36 results; Michael Stoll, Ralf Stephan)

- 194.1.1 Instance for number fields
- 194.1.2 The Northcott property for heights on number fields
- 194.1.3 Positivity extension for totalWeight on number fields
- 194.1.4 Heights over the rational numbers

# Part XXIII. Mahler measure of integer polynomials

## 195. Mahler measure of integer polynomials

### 195.1 Mahler measure of integer polynomials

*Source:* `Mathlib.NumberTheory.MahlerMeasure` (237 lines; 1 definitions/instances, 13 results; Fabrizio Barroero)

# Part XXIV. FLT

## 196. Statement of Fermat's Last Theorem

### 196.1 Statement of Fermat's Last Theorem

*Source:* `Mathlib.NumberTheory.FLT.Basic` (257 lines; 4 definitions/instances, 17 results; Kevin Buzzard, Yaël Dillies, Jineon Baek)

- 196.1.1 History

## 197. Fermat's Last Theorem for the case n = 4

### 197.1 Fermat's Last Theorem for the case n = 4

*Source:* `Mathlib.NumberTheory.FLT.Four` (282 lines; 2 definitions/instances, 15 results; Paul van Wamelen)

## 198. Mason-Stothers theorem

### 198.1 Mason-Stothers theorem

*Source:* `Mathlib.NumberTheory.FLT.MasonStothers` (101 lines; 0 definitions/instances, 2 results; Jineon Baek, Seewoo Lee)

## 199. Fermat's Last Theorem for polynomials over a field

### 199.1 Fermat's Last Theorem for polynomials over a field

*Source:* `Mathlib.NumberTheory.FLT.Polynomial` (269 lines; 0 definitions/instances, 9 results; Jineon Baek, Seewoo Lee)

## 200. Fermat Last Theorem in the case `n = 3`

### 200.1 Fermat Last Theorem in the case `n = 3`

*Source:* `Mathlib.NumberTheory.FLT.Three` (775 lines; 19 definitions/instances, 61 results; Riccardo Brasca, Sanyam Gupta, Omar Haddad, David Lowry-Duda,)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.NumberTheory.ModularForms.DimensionFormulas.LevelOne`, `Mathlib.NumberTheory.ModularForms.LevelOne`, `Mathlib.NumberTheory.RamificationInertia.Valuation`.

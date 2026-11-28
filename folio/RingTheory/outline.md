# Ring Theory — narrative outline

> Linearised from the import graph of `Mathlib/RingTheory` at revision `76aee2b` by `lean-library-ingest`. 732 modules, 19029 declarations (4853 with docstrings), in 74 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Ring involutions, and 5 further short topics

## 1. Ring involutions

### 1.1 Ring involutions

*Source:* `Mathlib.RingTheory.RingInvo` (121 lines; 10 definitions/instances, 3 results; Andreas Swerdlow, Kenny Lau)

## 2. Non Unital Subsemiring

### 2.1 Bundled non-unital subsemirings

*Source:* `Mathlib.RingTheory.NonUnitalSubsemiring.Defs` (357 lines; 23 definitions/instances, 31 results; Jireh Loreaux)

### 2.2 Bundled non-unital subsemirings

*Source:* `Mathlib.RingTheory.NonUnitalSubsemiring.Basic` (796 lines; 25 definitions/instances, 105 results; Jireh Loreaux)

## 3. Non Unital Subring

### 3.1 `NonUnitalSubring`s

*Source:* `Mathlib.RingTheory.NonUnitalSubring.Defs` (370 lines; 19 definitions/instances, 40 results; Jireh Loreaux)

- 3.1.1 Partial order

### 3.2 `NonUnitalSubring`s

*Source:* `Mathlib.RingTheory.NonUnitalSubring.Basic` (864 lines; 28 definitions/instances, 109 results; Jireh Loreaux)

- 3.2.1 top
- 3.2.2 comap
- 3.2.3 map
- 3.2.4 range
- 3.2.5 bot
- 3.2.6 inf
- 3.2.7 Center of a ring
- 3.2.8 `NonUnitalSubring` closure of a subset

## 4. Multiplicity of a divisor

### 4.1 Multiplicity of a divisor

*Source:* `Mathlib.RingTheory.Multiplicity` (864 lines; 5 definitions/instances, 131 results; Robert Y. Lewis, Chris Hughes, Daniel Weber)

## 5. Prime elements in rings

### 5.1 Prime elements in rings

*Source:* `Mathlib.RingTheory.Prime` (82 lines; 0 definitions/instances, 4 results; Chris Hughes)

## 6. The filtration on abelian groups and rings

### 6.1 The filtration on abelian groups and rings

*Source:* `Mathlib.RingTheory.FilteredAlgebra.Basic` (108 lines; 3 definitions/instances, 4 results; Nailin Guan)

# Part II. Ore Localization

## 7. (Left) Ore sets and rings

### 7.1 (Left) Ore sets and rings

*Source:* `Mathlib.RingTheory.OreLocalization.OreSet` (69 lines; 2 definitions/instances, 2 results; Jakob von Raumer, Kevin Klinge)

## 8. Localization over left Ore sets.

### 8.1 Localization over left Ore sets.

*Source:* `Mathlib.RingTheory.OreLocalization.Basic` (305 lines; 17 definitions/instances, 17 results; Jakob von Raumer, Kevin Klinge, Andrew Yang) · *cites* [skoda2006]

## 9. Ore Localization over nonZeroDivisors in monoids with zeros.

### 9.1 Ore Localization over nonZeroDivisors in monoids with zeros.

*Source:* `Mathlib.RingTheory.OreLocalization.NonZeroDivisors` (105 lines; 5 definitions/instances, 6 results; Jakob von Raumer, Kevin Klinge, Andrew Yang)

## 10. Module and Ring instances of Ore Localizations

### 10.1 Module and Ring instances of Ore Localizations

*Source:* `Mathlib.RingTheory.OreLocalization.Ring` (256 lines; 11 definitions/instances, 10 results; Jakob von Raumer, Kevin Klinge, Andrew Yang)

## 11. Cardinality of Ore localizations of rings

### 11.1 Cardinality of Ore localizations of rings

*Source:* `Mathlib.RingTheory.OreLocalization.Cardinality` (34 lines; 0 definitions/instances, 1 results; Jz Pan)

# Part III. Free rings; Tensor product of `R`-algebras and rings

## 12. Free rings

### 12.1 Free rings

*Source:* `Mathlib.RingTheory.FreeRing` (134 lines; 4 definitions/instances, 10 results; Kenny Lau, Johan Commelin)

## 13. Tensor product of `R`-algebras and rings

### 13.1 Tensor product of `R`-algebras and rings

*Source:* `Mathlib.RingTheory.PiTensorProduct` (310 lines; 16 definitions/instances, 17 results; Jujian Zhang)

# Part IV. Congruence

## 14. Congruence relations on rings

### 14.1 Congruence relations on rings

*Source:* `Mathlib.RingTheory.Congruence.Defs` (514 lines; 54 definitions/instances, 39 results; Eric Wieser)

- 14.1.1 Basic notation
- 14.1.2 Algebraic structure

## 15. Helpers for working with star operators on quotients.

### 15.1 Helpers for working with star operators on quotients.

*Source:* `Mathlib.RingTheory.Congruence.Star` (44 lines; 0 definitions/instances, 2 results; Eric Wieser)

## 16. Interactions between `∑, ∏` and `RingCon`

### 16.1 Interactions between `∑, ∏` and `RingCon`

*Source:* `Mathlib.RingTheory.Congruence.BigOperators` (170 lines; 0 definitions/instances, 22 results; Eric Wieser)

## 17. Congruence relations on rings

### 17.1 Congruence relations on rings

*Source:* `Mathlib.RingTheory.Congruence.Basic` (361 lines; 19 definitions/instances, 38 results; Eric Wieser)

- 17.1.1 Scalar multiplication
- 17.1.2 Lattice structure

## 18. Congruences on the opposite ring

### 18.1 Congruences on the opposite ring

*Source:* `Mathlib.RingTheory.Congruence.Opposite` (57 lines; 3 definitions/instances, 2 results; Eric Wieser)

## 19. Congruence relations and ring homomorphisms

### 19.1 Congruence relations and ring homomorphisms

*Source:* `Mathlib.RingTheory.Congruence.Hom` (628 lines; 23 definitions/instances, 66 results; Antoine Chambert-Loir)

# Part V. Towers of algebras, and 9 further short topics

## 20. Towers of algebras

### 20.1 Towers of algebras

*Source:* `Mathlib.RingTheory.AlgebraTower` (224 lines; 8 definitions/instances, 13 results; Kenny Lau)

## 21. Some facts about finite rings

### 21.1 Some facts about finite rings

*Source:* `Mathlib.RingTheory.Fintype` (87 lines; 0 definitions/instances, 6 results; Kim Morrison)

## 22. Free commutative rings

### 22.1 Free commutative rings

*Source:* `Mathlib.RingTheory.FreeCommRing` (408 lines; 18 definitions/instances, 31 results; Kenny Lau, Johan Commelin)

## 23. Reducing a module modulo an element of the ring

### 23.1 Reducing a module modulo an element of the ring

*Source:* `Mathlib.RingTheory.QuotSMulTop` (156 lines; 8 definitions/instances, 11 results; Brendan Murphy)

## 24. Integral domains

### 24.1 Integral domains

*Source:* `Mathlib.RingTheory.IntegralDomain` (234 lines; 5 definitions/instances, 10 results; Johan Commelin, Chris Hughes)

- 24.1.1 Notes

## 25. Morita

### 25.1 Morita equivalence

*Source:* `Mathlib.RingTheory.Morita.Basic` (146 lines; 7 definitions/instances, 4 results; Jujian Zhang, Yunzhou Xie) · *cites* [jacobson1989]

### 25.2 Morita Equivalence between `R` and `Mₙ(R)`

*Source:* `Mathlib.RingTheory.Morita.Matrix` (222 lines; 11 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang)

## 26. Properties of ring homomorphisms

### 26.1 Properties of ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHomProperties` (301 lines; 7 definitions/instances, 19 results; Andrew Yang)

## 27. A predicate on adjoining roots of polynomial

### 27.1 A predicate on adjoining roots of polynomial

*Source:* `Mathlib.RingTheory.IsAdjoinRoot` (742 lines; 22 definitions/instances, 82 results; Anne Baanen)

- 27.1.1 Motivation

## 28. Norm

### 28.1 Norm for (finite) ring extensions

*Source:* `Mathlib.RingTheory.Norm.Defs` (107 lines; 1 definitions/instances, 8 results; Anne Baanen)

### 28.2 Norm for (finite) ring extensions

*Source:* `Mathlib.RingTheory.Norm.Basic` (249 lines; 0 definitions/instances, 17 results; Anne Baanen)

### 28.3 Transitivity of algebra norm

*Source:* `Mathlib.RingTheory.Norm.Transitivity` (278 lines; 2 definitions/instances, 20 results; Junyan Xu) · *cites* [silvester2000]

## 29. Chains of divisors

### 29.1 Chains of divisors

*Source:* `Mathlib.RingTheory.ChainOfDivisors` (442 lines; 1 definitions/instances, 19 results; Anne Baanen, Paul Lezeau)

# Part VI. Two Sided Ideal

## 30. Two Sided Ideals

### 30.1 Two Sided Ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Basic` (262 lines; 21 definitions/instances, 26 results; Jujian Zhang)

- 30.1.1 Main definitions and results

## 31. Additional instances for two-sided ideals.

### 31.1 Additional instances for two-sided ideals.

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Instances` (20 lines; 1 definitions/instances, 0 results; euprunin)

## 32. The complete lattice structure on two-sided ideals

### 32.1 The complete lattice structure on two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Lattice` (149 lines; 9 definitions/instances, 19 results; Jujian Zhang)

## 33. Kernel of a ring homomorphism as a two-sided ideal

### 33.1 Kernel of a ring homomorphism as a two-sided ideal

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Kernel` (73 lines; 1 definitions/instances, 4 results; Johan Commelin, Jujian Zhang)

## 34. Operations on two-sided ideals

### 34.1 Operations on two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Operations` (425 lines; 19 definitions/instances, 32 results; Jujian Zhang, Jireh Loreaux, Yunzhou Xie)

- 34.1.1 Main definitions and results

## 35. Interactions between `∑, ∏` and two-sided ideals

### 35.1 Interactions between `∑, ∏` and two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.BigOperators` (101 lines; 0 definitions/instances, 10 results; Jujian Zhang)

# Part VII. Primary submodules, and 8 further short topics

## 36. Primary submodules

### 36.1 Primary submodules

*Source:* `Mathlib.RingTheory.IsPrimary` (129 lines; 1 definitions/instances, 8 results; Yakov Pechersky)

## 37. The characteristic predicate of tensor product

### 37.1 The characteristic predicate of tensor product

*Source:* `Mathlib.RingTheory.IsTensorProduct` (861 lines; 21 definitions/instances, 63 results; Andrew Yang)

## 38. Base change of polynomial algebras

### 38.1 Base change of polynomial algebras

*Source:* `Mathlib.RingTheory.PolynomialAlgebra` (235 lines; 13 definitions/instances, 20 results; Kim Morrison)

## 39. Coprime

### 39.1 Coprime elements of a ring or monoid

*Source:* `Mathlib.RingTheory.Coprime.Basic` (610 lines; 2 definitions/instances, 140 results; Kenny Lau, Ken Lee, Chris Hughes)

### 39.2 Additional lemmas about elements of a ring satisfying `IsCoprime`

*Source:* `Mathlib.RingTheory.Coprime.Lemmas` (311 lines; 1 definitions/instances, 39 results; Kenny Lau, Ken Lee, Chris Hughes)

### 39.3 An additional lemma about coprime ideals

*Source:* `Mathlib.RingTheory.Coprime.Ideal` (122 lines; 0 definitions/instances, 1 results; Pierre-Alexandre Bazin)

## 40. Principal ideal rings, principal ideal domains, and Bézout rings

### 40.1 Principal ideal rings, principal ideal domains, and Bézout rings

*Source:* `Mathlib.RingTheory.PrincipalIdealDomain` (564 lines; 15 definitions/instances, 59 results; Chris Hughes, Morenikeji Neri)

## 41. Bézout rings

### 41.1 Bézout rings

*Source:* `Mathlib.RingTheory.Bezout` (84 lines; 0 definitions/instances, 3 results; Andrew Yang)

## 42. Lemmas about Euclidean domains

### 42.1 Lemmas about Euclidean domains

*Source:* `Mathlib.RingTheory.EuclideanDomain` (111 lines; 1 definitions/instances, 8 results; Mario Carneiro, Chris Hughes)

## 43. Divisibility over ℤ

### 43.1 Divisibility over ℤ

*Source:* `Mathlib.RingTheory.Int.Basic` (153 lines; 2 definitions/instances, 19 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 44. Radical

### 44.1 Radical of an element of a unique factorization normalization monoid

*Source:* `Mathlib.RingTheory.Radical.Basic` (421 lines; 3 definitions/instances, 58 results; Jineon Baek, Seewoo Lee, Bhavik Mehta, Arend Mellendijk)

- 44.1.1 For Euclidean domains

### 44.2 The radical in `ℕ` and `ℤ`

*Source:* `Mathlib.RingTheory.Radical.NatInt` (157 lines; 0 definitions/instances, 21 results; Bhavik Mehta, Arend Mellendijk, Jeremy Tan)

- 44.2.1 Declarations for `ℕ`
- 44.2.2 Declarations for `ℤ`
- 44.2.3 Lemmas about natural numbers
- 44.2.4 Lemmas about integers

# Part VIII. Simple Ring

## 45. Simple rings

### 45.1 Simple rings

*Source:* `Mathlib.RingTheory.SimpleRing.Defs` (30 lines; 1 definitions/instances, 0 results; Jujian Zhang)

## 46. Basic Properties of Simple rings

### 46.1 Basic Properties of Simple rings

*Source:* `Mathlib.RingTheory.SimpleRing.Basic` (92 lines; 3 definitions/instances, 7 results; Jujian Zhang)

## 47. Simplicity is preserved by ring isomorphisms/surjective ring homomorphisms

### 47.1 Simplicity is preserved by ring isomorphisms/surjective ring homomorphisms

*Source:* `Mathlib.RingTheory.SimpleRing.Congr` (44 lines; 0 definitions/instances, 3 results; Jujian Zhang)

## 48. Simple ring and fields

### 48.1 Simple ring and fields

*Source:* `Mathlib.RingTheory.SimpleRing.Field` (58 lines; 0 definitions/instances, 2 results; Jujian Zhang)

## 49. A commutative simple ring is a principal ideal domain

### 49.1 A commutative simple ring is a principal ideal domain

*Source:* `Mathlib.RingTheory.SimpleRing.Principal` (35 lines; 3 definitions/instances, 0 results; Yakov Pechersky)

## 50. The matrix ring over a simple ring is simple

### 50.1 The matrix ring over a simple ring is simple

*Source:* `Mathlib.RingTheory.SimpleRing.Matrix` (27 lines; 1 definitions/instances, 0 results; Jujian Zhang)

## 51. Simple modules over division rings

### 51.1 Simple modules over division rings

*Source:* `Mathlib.RingTheory.SimpleRing.DivisionRing` (63 lines; 0 definitions/instances, 3 results; Edison Xie)

# Part IX. Principal ideal domains and prime ideals, and 7 further short topics

## 52. Principal ideal domains and prime ideals

### 52.1 Principal ideal domains and prime ideals

*Source:* `Mathlib.RingTheory.PrincipalIdealDomainOfPrime` (64 lines; 0 definitions/instances, 3 results; Anne Baanen)

## 53. Ideal Filter

### 53.1 Ideal Filters

*Source:* `Mathlib.RingTheory.IdealFilter.Basic` (193 lines; 7 definitions/instances, 10 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 53.2 Topologies associated to ideal filters

*Source:* `Mathlib.RingTheory.IdealFilter.Topology` (145 lines; 8 definitions/instances, 3 results; Blake Farman)

## 54. Idempotents in rings

### 54.1 Idempotents in rings

*Source:* `Mathlib.RingTheory.Idempotents` (637 lines; 13 definitions/instances, 51 results; Andrew Yang)

## 55. Nakayama's lemma

### 55.1 Nakayama's lemma

*Source:* `Mathlib.RingTheory.Nakayama` (282 lines; 0 definitions/instances, 23 results; Chris Hughes)

## 56. Orzech property of rings

### 56.1 Orzech property of rings

*Source:* `Mathlib.RingTheory.OrzechProperty` (107 lines; 2 definitions/instances, 5 results; Jz Pan) · *cites* [orzech1971], [djokovic1973], [ribenboim1971]

## 57. Binomial rings

### 57.1 Binomial rings

*Source:* `Mathlib.RingTheory.Binomial` (546 lines; 7 definitions/instances, 48 results; Scott Carnahan)

## 58. Algebraic properties of dual numbers

### 58.1 Algebraic properties of dual numbers

*Source:* `Mathlib.RingTheory.DualNumber` (177 lines; 2 definitions/instances, 12 results; Yakov Pechersky)

## 59. The universal divided power algebra

### 59.1 The universal divided power algebra

*Source:* `Mathlib.RingTheory.DividedPowerAlgebra.Init` (507 lines; 10 definitions/instances, 46 results; Antoine Chambert-Loir, María Inés de Frutos—Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

# Part X. Noetherian

## 60. Noetherian rings and modules

### 60.1 Noetherian rings and modules

*Source:* `Mathlib.RingTheory.Noetherian.Defs` (206 lines; 4 definitions/instances, 14 results; Mario Carneiro, Kevin Buzzard) · *cites* [samuel1967]

## 61. Noetherian modules and finiteness of chains

### 61.1 Noetherian modules and finiteness of chains

*Source:* `Mathlib.RingTheory.Noetherian.Filter` (48 lines; 0 definitions/instances, 1 results; Mario Carneiro, Kevin Buzzard) · *cites* [samuel1967]

## 62. Noetherian domains have unique factorization

### 62.1 Noetherian domains have unique factorization

*Source:* `Mathlib.RingTheory.Noetherian.UniqueFactorizationDomain` (27 lines; 1 definitions/instances, 0 results; Aaron Anderson)

## 63. Noetherian rings and prime ideals

### 63.1 Noetherian rings and prime ideals

*Source:* `Mathlib.RingTheory.Noetherian.OfPrime` (82 lines; 0 definitions/instances, 3 results; Anthony Fernandes, Marc Robin) · *cites* [cohen1950]

## 64. Noetherian rings and modules

### 64.1 Noetherian rings and modules

*Source:* `Mathlib.RingTheory.Noetherian.Basic` (403 lines; 19 definitions/instances, 29 results; Mario Carneiro, Kevin Buzzard, María Inés de Frutos-Fernández) · *cites* [samuel1967], [lam_1999]

## 65. Noetherian rings have the Orzech property

### 65.1 Noetherian rings have the Orzech property

*Source:* `Mathlib.RingTheory.Noetherian.Orzech` (89 lines; 2 definitions/instances, 5 results; Mario Carneiro, Kevin Buzzard) · *cites* [djokovic1973], [orzech1971]

## 66. Nilpotent ideals in Noetherian rings

### 66.1 Nilpotent ideals in Noetherian rings

*Source:* `Mathlib.RingTheory.Noetherian.Nilpotent` (34 lines; 0 definitions/instances, 2 results; Andrew Yang)

# Part XI. Formal group laws over commutative ring, and 14 further short topics

## 67. Formal group laws over commutative ring

### 67.1 Formal group laws over commutative ring

*Source:* `Mathlib.RingTheory.FormalGroup.Basic` (346 lines; 15 definitions/instances, 14 results; Wenrong Zou) · *cites* [hazewinkel1978]

- 67.1.1 Main definitions/lemmas

## 68. Lasker ring

### 68.1 Lasker ring

*Source:* `Mathlib.RingTheory.Lasker` (280 lines; 2 definitions/instances, 12 results; Thomas Browning, Yakov Pechersky)

## 69. Algebra isomorphisms between tensor products and matrices

### 69.1 Algebra isomorphisms between tensor products and matrices

*Source:* `Mathlib.RingTheory.MatrixAlgebra` (313 lines; 12 definitions/instances, 29 results; Kim Morrison, Eric Wieser)

## 70. Algebra isomorphism between matrices of polynomials and polynomials of matrices

### 70.1 Algebra isomorphism between matrices of polynomials and polynomials of matrices

*Source:* `Mathlib.RingTheory.MatrixPolynomialAlgebra` (184 lines; 3 definitions/instances, 18 results; Kim Morrison)

## 71. Finiteness conditions in commutative algebra

### 71.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FiniteType` (693 lines; 13 definitions/instances, 44 results; Johan Commelin) · *cites* [orzech1971]

## 72. Finiteness conditions in commutative algebra

### 72.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FinitePresentation` (557 lines; 7 definitions/instances, 29 results; Johan Commelin)

## 73. Henselian rings

### 73.1 Henselian rings

*Source:* `Mathlib.RingTheory.Henselian` (261 lines; 5 definitions/instances, 3 results; Johan Commelin)

## 74. Ring Homomorphisms surjective on stalks

### 74.1 Ring Homomorphisms surjective on stalks

*Source:* `Mathlib.RingTheory.SurjectiveOnStalks` (238 lines; 1 definitions/instances, 17 results; Andrew Yang)

## 75. Modules of finite length

### 75.1 Modules of finite length

*Source:* `Mathlib.RingTheory.FiniteLength` (133 lines; 2 definitions/instances, 8 results; Junyan Xu)

## 76. Length of modules

### 76.1 Length of modules

*Source:* `Mathlib.RingTheory.Length` (308 lines; 2 definitions/instances, 38 results; Andrew Yang)

## 77. Polynomial laws on modules

### 77.1 Polynomial laws on modules

*Source:* `Mathlib.RingTheory.PolynomialLaw.Basic` (628 lines; 23 definitions/instances, 40 results; Antoine Chambert-Loir & María-Inés de Frutos-Fernández) · *cites* [Roby-1963]

- 77.1.1 Main definitions/lemmas

## 78. Stability of finiteness conditions in commutative algebra

### 78.1 Stability of finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FiniteStability` (79 lines; 2 definitions/instances, 1 results; Christian Merten)

## 79. Essentially of finite type algebras

### 79.1 Essentially of finite type algebras

*Source:* `Mathlib.RingTheory.EssentialFiniteness` (289 lines; 13 definitions/instances, 16 results; Andrew Yang)

## 80. Rees algebra

### 80.1 Rees algebra

*Source:* `Mathlib.RingTheory.ReesAlgebra` (166 lines; 3 definitions/instances, 11 results; Andrew Yang)

## 81. `I`-filtrations of modules

### 81.1 `I`-filtrations of modules

*Source:* `Mathlib.RingTheory.Filtration` (466 lines; 15 definitions/instances, 34 results; Andrew Yang)

# Part XII. Hahn Series

## 82. Hahn Series

### 82.1 Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Basic` (606 lines; 18 definitions/instances, 81 results; Aaron Anderson)

## 83. Additive properties of Hahn series

### 83.1 Additive properties of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Addition` (563 lines; 21 definitions/instances, 56 results; Aaron Anderson)

## 84. Multiplicative properties of Hahn series

### 84.1 Multiplicative properties of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Multiplication` (1030 lines; 47 definitions/instances, 78 results; Aaron Anderson, Scott Carnahan)

## 85. Summable families of Hahn Series

### 85.1 Summable families of Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Summable` (918 lines; 27 definitions/instances, 70 results; Aaron Anderson)

## 86. Lexicographical order on Hahn series

### 86.1 Lexicographical order on Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Lex` (430 lines; 12 definitions/instances, 18 results; Weiyi Wang)

## 87. Cardinality of Hahn series

### 87.1 Cardinality of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Cardinal` (217 lines; 5 definitions/instances, 26 results; Violeta Hernández Palacios)

- 87.1.1 Cardinality function
- 87.1.2 Substructures

## 88. Valuations on Hahn Series rings

### 88.1 Valuations on Hahn Series rings

*Source:* `Mathlib.RingTheory.HahnSeries.Valuation` (69 lines; 1 definitions/instances, 3 results; Aaron Anderson)

## 89. Evaluation of power series in Hahn Series

### 89.1 Evaluation of power series in Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.HEval` (231 lines; 2 definitions/instances, 13 results; Scott Carnahan)

## 90. Comparison between Hahn series and power series

### 90.1 Comparison between Hahn series and power series

*Source:* `Mathlib.RingTheory.HahnSeries.PowerSeries` (243 lines; 7 definitions/instances, 13 results; Aaron Anderson)

## 91. Binomial expansions of powers of Hahn Series

### 91.1 Binomial expansions of powers of Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Binomial` (127 lines; 2 definitions/instances, 8 results; Scott Carnahan)

## 92. Hahn embedding theorem

### 92.1 Hahn embedding theorem

*Source:* `Mathlib.RingTheory.HahnSeries.HahnEmbedding` (100 lines; 1 definitions/instances, 2 results; Weiyi Wang) · *cites* [clifford1954]

# Part XIII. Artinian

## 93. Artinian rings and modules

### 93.1 Artinian rings and modules

*Source:* `Mathlib.RingTheory.Artinian.Defs` (70 lines; 2 definitions/instances, 3 results; Chris Hughes) · *cites* [samuel1967]

## 94. Artinian rings and modules

### 94.1 Artinian rings and modules

*Source:* `Mathlib.RingTheory.Artinian.Module` (676 lines; 29 definitions/instances, 60 results; Chris Hughes) · *cites* [samuel1967]

## 95. Artinian rings

### 95.1 Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Ring` (109 lines; 1 definitions/instances, 7 results; Chris Hughes, Junyan Xu, Jujian Zhang) · *cites* [samuel1967]

## 96. Algebras over Artinian rings

### 96.1 Algebras over Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Algebra` (63 lines; 0 definitions/instances, 5 results; Michal Staromiejski)

## 97. Instances related to Artinian rings

### 97.1 Instances related to Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Instances` (49 lines; 2 definitions/instances, 1 results; Junyan Xu)

# Part XIV. Graded Algebra

## 98. Internally-graded rings and algebras

### 98.1 Internally-graded rings and algebras

*Source:* `Mathlib.RingTheory.GradedAlgebra.Basic` (372 lines; 12 definitions/instances, 29 results; Eric Wieser, Kevin Buzzard, Jujian Zhang, Fangming Li)

## 99. Homomorphisms of graded (semi)rings

### 99.1 Homomorphisms of graded (semi)rings

*Source:* `Mathlib.RingTheory.GradedAlgebra.RingHom` (306 lines; 14 definitions/instances, 36 results; Kenny Lau)

## 100. `R`-linear homomorphisms of graded algebras

### 100.1 `R`-linear homomorphisms of graded algebras

*Source:* `Mathlib.RingTheory.GradedAlgebra.AlgHom` (286 lines; 13 definitions/instances, 39 results; Kenny Lau)

## 101. Tensor product of graded algebra

### 101.1 Tensor product of graded algebra

*Source:* `Mathlib.RingTheory.GradedAlgebra.TensorProduct` (160 lines; 9 definitions/instances, 5 results; Kenny Lau)

## 102. Homogeneous

### 102.1 Homogeneous subsemirings of a graded semiring

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Subsemiring` (141 lines; 5 definitions/instances, 12 results; Jujian Zhang, Fangming Li)

### 102.2 Homogeneous submodules of a graded module

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Submodule` (129 lines; 8 definitions/instances, 6 results; Jujian Zhang, Eric Wieser)

### 102.3 Homogeneous ideals of a graded algebra

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Ideal` (634 lines; 21 definitions/instances, 70 results; Jujian Zhang, Eric Wieser)

- 102.3.1 Operations
- 102.3.2 Homogeneous core
- 102.3.3 Homogeneous hulls

### 102.4 Maps on homogeneous ideals

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Maps` (115 lines; 3 definitions/instances, 13 results; Kenny Lau)

## 103. Radicals of homogeneous ideals

### 103.1 Radicals of homogeneous ideals

*Source:* `Mathlib.RingTheory.GradedAlgebra.Radical` (181 lines; 1 definitions/instances, 6 results; Jujian Zhang, Eric Wieser)

## 104. The properties of a graded Noetherian ring.

### 104.1 The properties of a graded Noetherian ring.

*Source:* `Mathlib.RingTheory.GradedAlgebra.Noetherian` (37 lines; 1 definitions/instances, 0 results; Fangming Li)

## 105. Graded rings of finite type

### 105.1 Graded rings of finite type

*Source:* `Mathlib.RingTheory.GradedAlgebra.FiniteType` (58 lines; 0 definitions/instances, 2 results; Kevin Buzzard, Harald Carlens, Andrew Yang, Jujian Zhang)

## 106. Homogeneous Localization

### 106.1 Homogeneous Localization

*Source:* `Mathlib.RingTheory.GradedAlgebra.HomogeneousLocalization` (1130 lines; 48 definitions/instances, 83 results; Jujian Zhang, Eric Wieser)

- 106.1.1 Main definitions and results

# Part XV. Coalgebra

## 107. Coalgebras

### 107.1 Coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Basic` (591 lines; 22 definitions/instances, 49 results; Ali Ramsey, Eric Wieser)

## 108. Homomorphisms of `R`-coalgebras

### 108.1 Homomorphisms of `R`-coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Hom` (324 lines; 13 definitions/instances, 33 results; Kenny Lau, Yury Kudryashov, Amelia Livingston)

## 109. MulOpposite of coalgebras

### 109.1 MulOpposite of coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.MulOpposite` (56 lines; 2 definitions/instances, 2 results; Monica Omar)

## 110. Tactic to reassociate comultiplication in a coalgebra

### 110.1 Tactic to reassociate comultiplication in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.CoassocSimps` (691 lines; 0 definitions/instances, 45 results; Andrew Yang, Yaël Dillies)

- 110.1.1 Notes

## 111. Isomorphisms of `R`-coalgebras

### 111.1 Isomorphisms of `R`-coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Equiv` (337 lines; 16 definitions/instances, 33 results; Amelia Livingston)

## 112. Skew-primitive elements in a coalgebra

### 112.1 Skew-primitive elements in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.Primitive` (144 lines; 2 definitions/instances, 12 results; Robert Hawkins)

## 113. Tensor products of coalgebras

### 113.1 Tensor products of coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.TensorProduct` (333 lines; 10 definitions/instances, 16 results; Amelia Livingston, Andrew Yang)

## 114. Convolution product on linear maps from a coalgebra to an algebra

### 114.1 Convolution product on linear maps from a coalgebra to an algebra

*Source:* `Mathlib.RingTheory.Coalgebra.Convolution` (290 lines; 15 definitions/instances, 20 results; Yaël Dillies, Michał Mrugała, Yunzhou Xie)

## 115. Frobenius equations

### 115.1 Frobenius equations

*Source:* `Mathlib.RingTheory.Coalgebra.IsFrobenius` (259 lines; 6 definitions/instances, 18 results; Monica Omar)

- 115.1.1 Main definitions and results
- 115.1.2 Definition and basic properties
- 115.1.3 Unital coalgebras
- 115.1.4 The snake equations
- 115.1.5 Bialgebras and the Frobenius equations

## 116. Coalgebra structure on the quotient by a coideal

### 116.1 Coalgebra structure on the quotient by a coideal

*Source:* `Mathlib.RingTheory.Coalgebra.Quotient` (92 lines; 4 definitions/instances, 6 results; Robert Hawkins)

## 117. The coalgebra structure on monoid algebras

### 117.1 The coalgebra structure on monoid algebras

*Source:* `Mathlib.RingTheory.Coalgebra.MonoidAlgebra` (105 lines; 4 definitions/instances, 8 results; Amelia Livingston)

## 118. Group-like elements in a coalgebra

### 118.1 Group-like elements in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.GroupLike` (164 lines; 4 definitions/instances, 8 results; Yaël Dillies, Michał Mrugała)

# Part XVI. Bialgebra

## 119. Bialgebras

### 119.1 Bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Basic` (215 lines; 6 definitions/instances, 14 results; Ali Ramsey, Kevin Buzzard)

## 120. Homomorphisms of `R`-bialgebras

### 120.1 Homomorphisms of `R`-bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Hom` (371 lines; 17 definitions/instances, 40 results; Kenny Lau, Yury Kudryashov, Amelia Livingston)

## 121. Isomorphisms of `R`-bialgebras

### 121.1 Isomorphisms of `R`-bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Equiv` (344 lines; 20 definitions/instances, 39 results; Amelia Livingston)

## 122. Primitive elements in a bialgebra

### 122.1 Primitive elements in a bialgebra

*Source:* `Mathlib.RingTheory.Bialgebra.Primitive` (81 lines; 1 definitions/instances, 4 results; Robert Hawkins) · *cites* [GrinbergReiner2020]

## 123. Tensor products of bialgebras

### 123.1 Tensor products of bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.TensorProduct` (283 lines; 14 definitions/instances, 27 results; Amelia Livingston, Andrew Yang)

## 124. Convolution product on bialgebra homs

### 124.1 Convolution product on bialgebra homs

*Source:* `Mathlib.RingTheory.Bialgebra.Convolution` (174 lines; 9 definitions/instances, 21 results; Yaël Dillies, Michał Mrugała)

## 125. Bialgebra structure on `SymmetricAlgebra R M`

### 125.1 Bialgebra structure on `SymmetricAlgebra R M`

*Source:* `Mathlib.RingTheory.Bialgebra.SymmetricAlgebra` (63 lines; 2 definitions/instances, 3 results; Robert Hawkins)

## 126. Bialgebra structure on quotients

### 126.1 Bialgebra structure on quotients

*Source:* `Mathlib.RingTheory.Bialgebra.Quotient` (85 lines; 4 definitions/instances, 5 results; Robert Hawkins)

## 127. Group-like elements in a bialgebra

### 127.1 Group-like elements in a bialgebra

*Source:* `Mathlib.RingTheory.Bialgebra.GroupLike` (96 lines; 7 definitions/instances, 9 results; Yaël Dillies, Michał Mrugała)

## 128. The bialgebra structure on monoid algebras

### 128.1 The bialgebra structure on monoid algebras

*Source:* `Mathlib.RingTheory.Bialgebra.MonoidAlgebra` (450 lines; 15 definitions/instances, 32 results; Amelia Livingston, Yaël Dillies, Michał Mrugała)

# Part XVII. Hopf Algebra

## 129. Hopf algebras

### 129.1 Hopf algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.Basic` (183 lines; 5 definitions/instances, 10 results; Ali Ramsey) · *cites* [Kassel1995]

## 130. Primitive elements in a Hopf algebra

### 130.1 Primitive elements in a Hopf algebra

*Source:* `Mathlib.RingTheory.HopfAlgebra.Primitive` (48 lines; 0 definitions/instances, 3 results; Robert Hawkins) · *cites* [GrinbergReiner2020]

## 131. Tensor products of Hopf algebras

### 131.1 Tensor products of Hopf algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.TensorProduct` (60 lines; 1 definitions/instances, 1 results; Amelia Livingston, Andrew Yang)

## 132. Convolution product on Hopf algebra maps

### 132.1 Convolution product on Hopf algebra maps

*Source:* `Mathlib.RingTheory.HopfAlgebra.Convolution` (277 lines; 7 definitions/instances, 14 results; Yaël Dillies, Michał Mrugała, Yunzhou Xie)

## 133. Hopf algebra structure on quotients by Hopf ideals

### 133.1 Hopf algebra structure on quotients by Hopf ideals

*Source:* `Mathlib.RingTheory.HopfAlgebra.Quotient` (72 lines; 3 definitions/instances, 2 results; Robert Hawkins)

## 134. Group-like elements in a Hopf algebra

### 134.1 Group-like elements in a Hopf algebra

*Source:* `Mathlib.RingTheory.HopfAlgebra.GroupLike` (78 lines; 4 definitions/instances, 6 results; Yaël Dillies, Michał Mrugała)

## 135. The Hopf algebra structure on group algebras

### 135.1 The Hopf algebra structure on group algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.MonoidAlgebra` (92 lines; 3 definitions/instances, 4 results; Amelia Livingston)

# Part XVIII. Kaehler

## 136. The module of Kähler differentials

### 136.1 The module of Kähler differentials

*Source:* `Mathlib.RingTheory.Kaehler.Basic` (880 lines; 23 definitions/instances, 44 results; Nicolò Cavalleri, Andrew Yang)

- 136.1.1 Future project

## 137. The Kähler differential module of polynomial algebras

### 137.1 The Kähler differential module of polynomial algebras

*Source:* `Mathlib.RingTheory.Kaehler.Polynomial` (144 lines; 4 definitions/instances, 10 results; Andrew Yang)

## 138. Kähler differential module under base change

### 138.1 Kähler differential module under base change

*Source:* `Mathlib.RingTheory.Kaehler.TensorProduct` (302 lines; 13 definitions/instances, 11 results; Andrew Yang)

## 139. The Jacobi-Zariski exact sequence

### 139.1 The Jacobi-Zariski exact sequence

*Source:* `Mathlib.RingTheory.Kaehler.JacobiZariski` (565 lines; 4 definitions/instances, 32 results; Andrew Yang)

# Part XIX. Divided Powers

## 140. Divided powers

### 140.1 Divided powers

*Source:* `Mathlib.RingTheory.DividedPowers.Basic` (447 lines; 7 definitions/instances, 23 results; Antoine Chambert-Loir, María-Inés de Frutos—Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 140.1.1 Discussion
- 140.1.2 Rewriting lemmas

## 141. Divided power morphisms

### 141.1 Divided power morphisms

*Source:* `Mathlib.RingTheory.DividedPowers.DPMorphism` (261 lines; 10 definitions/instances, 13 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 141.1.1 Implementation remarks

## 142. Examples of divided power structures

### 142.1 Examples of divided power structures

*Source:* `Mathlib.RingTheory.DividedPowers.RatAlgebra` (314 lines; 7 definitions/instances, 21 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

## 143. Sub-divided power-ideals

### 143.1 Sub-divided power-ideals

*Source:* `Mathlib.RingTheory.DividedPowers.SubDPIdeal` (673 lines; 29 definitions/instances, 37 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 143.1.1 Implementation remarks

## 144. Divided powers on `ℤ_[p]`

### 144.1 Divided powers on `ℤ_[p]`

*Source:* `Mathlib.RingTheory.DividedPowers.Padic` (177 lines; 4 definitions/instances, 5 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

# Part XX. Noether normalization lemma; Power basis; Adjoining roots of polynomials

## 145. Noether normalization lemma

### 145.1 Noether normalization lemma

*Source:* `Mathlib.RingTheory.NoetherNormalization` (305 lines; 6 definitions/instances, 12 results; Riccardo Brasca, Sihan Su, Wan Lin, Xiaoyang Su)

- 145.1.1 Strategy of the proof

## 146. Power basis

### 146.1 Power basis

*Source:* `Mathlib.RingTheory.PowerBasis` (493 lines; 10 definitions/instances, 43 results; Anne Baanen)

## 147. Adjoining roots of polynomials

### 147.1 Adjoining roots of polynomials

*Source:* `Mathlib.RingTheory.AdjoinRoot` (1197 lines; 47 definitions/instances, 112 results; Mario Carneiro, Chris Hughes)

- 147.1.1 Main definitions and results

# Part XXI. Derivation

## 148. Derivations

### 148.1 Derivations

*Source:* `Mathlib.RingTheory.Derivation.Basic` (581 lines; 34 definitions/instances, 56 results; Nicolò Cavalleri, Andrew Yang) · *cites* [Rosenlicht_1972]

- 148.1.1 Future project

## 149. Differential and Algebras

### 149.1 Differential and Algebras

*Source:* `Mathlib.RingTheory.Derivation.DifferentialRing` (100 lines; 6 definitions/instances, 3 results; Daniel Weber)

## 150. Derivations into Square-Zero Ideals

### 150.1 Derivations into Square-Zero Ideals

*Source:* `Mathlib.RingTheory.Derivation.ToSquareZero` (124 lines; 4 definitions/instances, 4 results; Nicolò Cavalleri, Andrew Yang)

## 151. Lie Algebra Structure on Derivations

### 151.1 Lie Algebra Structure on Derivations

*Source:* `Mathlib.RingTheory.Derivation.Lie` (122 lines; 7 definitions/instances, 7 results; Nicolò Cavalleri, Andrew Yang)

- 151.1.1 Lie structures

## 152. Coefficient-wise derivation on polynomials

### 152.1 Coefficient-wise derivation on polynomials

*Source:* `Mathlib.RingTheory.Derivation.MapCoeffs` (196 lines; 3 definitions/instances, 19 results; Daniel Weber)

# Part XXII. The conductor ideal; Relation between norms and traces; Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`

## 153. The conductor ideal

### 153.1 The conductor ideal

*Source:* `Mathlib.RingTheory.Conductor` (208 lines; 2 definitions/instances, 12 results; Paul Lezeau, Xavier Roblot, Andrew Yang) · *cites* [Neukirch1992]

## 154. Relation between norms and traces

### 154.1 Relation between norms and traces

*Source:* `Mathlib.RingTheory.NormTrace` (33 lines; 0 definitions/instances, 1 results; Andrew Yang)

## 155. Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`

### 155.1 Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`

*Source:* `Mathlib.RingTheory.Complex` (47 lines; 0 definitions/instances, 4 results; Eric Wieser)

# Part XXIII. Adjoin

## 156. Adjoining elements to form subalgebras

### 156.1 Adjoining elements to form subalgebras

*Source:* `Mathlib.RingTheory.Adjoin.Basic` (212 lines; 0 definitions/instances, 15 results; Kenny Lau)

## 157. Some results on dimensions of algebra adjoin

### 157.1 Some results on dimensions of algebra adjoin

*Source:* `Mathlib.RingTheory.Adjoin.Dimension` (65 lines; 0 definitions/instances, 2 results; Jz Pan)

## 158. Adjoining elements to form subalgebras

### 158.1 Adjoining elements to form subalgebras

*Source:* `Mathlib.RingTheory.Adjoin.FG` (212 lines; 2 definitions/instances, 15 results; Kenny Lau)

## 159. Adjoining elements and being finitely generated in an algebra tower

### 159.1 Adjoining elements and being finitely generated in an algebra tower

*Source:* `Mathlib.RingTheory.Adjoin.Tower` (158 lines; 0 definitions/instances, 5 results; Kenny Lau)

## 160. Finitely generated subalgebras of a base change obtained from an element

### 160.1 Finitely generated subalgebras of a base change obtained from an element

*Source:* `Mathlib.RingTheory.Adjoin.FGBaseChange` (35 lines; 0 definitions/instances, 1 results; Dion Leijnse)

## 161. Power basis for `R[x]`

### 161.1 Power basis for `R[x]`

*Source:* `Mathlib.RingTheory.Adjoin.PowerBasis` (184 lines; 3 definitions/instances, 6 results; Anne Baanen)

## 162. Adjoining elements to a field

### 162.1 Adjoining elements to a field

*Source:* `Mathlib.RingTheory.Adjoin.Field` (170 lines; 2 definitions/instances, 13 results; Chris Hughes)

## 163. Polynomial

### 163.1 Polynomials and adjoining roots

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Basic` (120 lines; 3 definitions/instances, 9 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 163.2 Polynomials and adjoining transcendental elements

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Transcendental` (145 lines; 5 definitions/instances, 9 results; Xavier Généreux, María Inés de Frutos Fernández, Miriam Philipp, Justus Springer, Junyan Xu)

- 163.2.1 Instances

### 163.3 Bivariate polynomials and adjoining transcendental elements

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Bivariate` (81 lines; 1 definitions/instances, 4 results; Xavier Généreux, María Inés de Frutos Fernández)

## 164. Adjoin one single element

### 164.1 Adjoin one single element

*Source:* `Mathlib.RingTheory.Adjoin.Singleton` (64 lines; 4 definitions/instances, 2 results; Xavier Généreux, María Inés de Frutos Fernández)

# Part XXIV. Is Galois Group; Support of a module

## 165. Is Galois Group

### 165.1 Predicate for Galois Groups

*Source:* `Mathlib.RingTheory.IsGaloisGroup.Defs` (159 lines; 4 definitions/instances, 9 results; Thomas Browning)

### 165.2 Galois Groups of Rings

*Source:* `Mathlib.RingTheory.IsGaloisGroup.Basic` (263 lines; 11 definitions/instances, 9 results; Thomas Browning)

## 166. Support of a module

### 166.1 Support of a module

*Source:* `Mathlib.RingTheory.Support` (284 lines; 1 definitions/instances, 26 results; Andrew Yang)

# Part XXV. Unique Factorization Domain

## 167. Unique factorization

### 167.1 Unique factorization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Defs` (237 lines; 6 definitions/instances, 17 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 168. Basic results on unique factorization monoids

### 168.1 Basic results on unique factorization monoids

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Basic` (484 lines; 2 definitions/instances, 34 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 169. Unique factorization and normalization

### 169.1 Unique factorization and normalization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.NormalizedFactors` (445 lines; 4 definitions/instances, 40 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 170. Finiteness of divisors

### 170.1 Finiteness of divisors

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Finite` (64 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 171. Multiplicative maps on unique factorization domains

### 171.1 Multiplicative maps on unique factorization domains

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicative` (173 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 172. Set of factors

### 172.1 Set of factors

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.FactorSet` (636 lines; 12 definitions/instances, 65 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 173. Building GCD out of unique factorization

### 173.1 Building GCD out of unique factorization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.GCDMonoid` (90 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 174. Unique factorization and multiplicity

### 174.1 Unique factorization and multiplicity

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicity` (255 lines; 0 definitions/instances, 19 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 175. Unique factorization of natural numbers

### 175.1 Unique factorization of natural numbers

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Nat` (71 lines; 2 definitions/instances, 2 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 176. Factors as finsupp

### 176.1 Factors as finsupp

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Finsupp` (71 lines; 1 definitions/instances, 7 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 177. Unique factorization and ascending chain condition on ideals

### 177.1 Unique factorization and ascending chain condition on ideals

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Ideal` (73 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 178. Kaplansky criterion for factoriality

### 178.1 Kaplansky criterion for factoriality

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Kaplansky` (118 lines; 1 definitions/instances, 6 results; Riccardo Brasca, Emilie Uthaiwat)

## 179. The Moebius function on a unique factorization monoid

### 179.1 The Moebius function on a unique factorization monoid

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Moebius` (82 lines; 1 definitions/instances, 9 results; Thomas Browning)

## 180. The class group of a Unique Factorization Domain is trivial

### 180.1 The class group of a Unique Factorization Domain is trivial

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.ClassGroup` (135 lines; 1 definitions/instances, 3 results; Boris Bilich, Alexei Piskunov, Jonathan Shneyer)

# Part XXVI. Roots Of Unity

## 181. Roots of unity

### 181.1 Roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Basic` (342 lines; 11 definitions/instances, 28 results; Johan Commelin)

## 182. Primitive roots of unity

### 182.1 Primitive roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.PrimitiveRoots` (914 lines; 8 definitions/instances, 94 results; Johan Commelin)

## 183. Cyclotomic units.

### 183.1 Cyclotomic units.

*Source:* `Mathlib.RingTheory.RootsOfUnity.CyclotomicUnits` (170 lines; 0 definitions/instances, 12 results; Alex J. Best, Riccardo Brasca)

## 184. Commutative monoids with enough roots of unity

### 184.1 Commutative monoids with enough roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.EnoughRootsOfUnity` (128 lines; 5 definitions/instances, 6 results; Michael Stoll)

## 185. Complex roots of unity

### 185.1 Complex roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Complex` (222 lines; 0 definitions/instances, 20 results; Johan Commelin, Snir Broshi)

## 186. Minimal polynomial of roots of unity

### 186.1 Minimal polynomial of roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Minpoly` (226 lines; 0 definitions/instances, 12 results; Riccardo Brasca, Johan Commelin)

## 187. More results on primitive roots of unity

### 187.1 More results on primitive roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Lemmas` (82 lines; 0 definitions/instances, 3 results; Michael Stoll)

## 188. Instances for HasEnoughRootsOfUnity

### 188.1 Instances for HasEnoughRootsOfUnity

*Source:* `Mathlib.RingTheory.RootsOfUnity.AlgebraicallyClosed` (74 lines; 6 definitions/instances, 0 results; Michael Stoll)

# Part XXVII. Class Group; Linearly disjoint subalgebras; The Hopkins–Levitzki theorem

## 189. Class Group

### 189.1 The ideal class group

*Source:* `Mathlib.RingTheory.ClassGroup.Basic` (515 lines; 10 definitions/instances, 36 results; Anne Baanen)

### 189.2 Class group map induced by an extension of domains

*Source:* `Mathlib.RingTheory.ClassGroup.ExtendedHom` (210 lines; 4 definitions/instances, 13 results; Chris Birkbeck, Riccardo Brasca)

## 190. Linearly disjoint subalgebras

### 190.1 Linearly disjoint subalgebras

*Source:* `Mathlib.RingTheory.LinearDisjoint` (870 lines; 5 definitions/instances, 69 results; Jz Pan)

- 190.1.1 Equivalent characterization of linear disjointness
- 190.1.2 Equivalent characterization by `IsDomain` or `IsField` of tensor product
- 190.1.3 Other main results

## 191. The Hopkins–Levitzki theorem

### 191.1 The Hopkins–Levitzki theorem

*Source:* `Mathlib.RingTheory.HopkinsLevitzki` (194 lines; 1 definitions/instances, 14 results; Junyan Xu) · *cites* [Lorenz2008]

# Part XXVIII. Jacobson

## 192. Jacobson radical of modules and rings

### 192.1 Jacobson radical of modules and rings

*Source:* `Mathlib.RingTheory.Jacobson.Radical` (212 lines; 3 definitions/instances, 27 results; Junyan Xu) · *cites* [Lorenz2008]

## 193. Jacobson radical

### 193.1 Jacobson radical

*Source:* `Mathlib.RingTheory.Jacobson.Ideal` (446 lines; 5 definitions/instances, 39 results; Kenny Lau, Devon Tuma, Wojciech Nawrocki)

## 194. Semiprimary rings

### 194.1 Semiprimary rings

*Source:* `Mathlib.RingTheory.Jacobson.Semiprimary` (64 lines; 2 definitions/instances, 5 results; Junyan Xu)

## 195. Jacobson radical of polynomial ring

### 195.1 Jacobson radical of polynomial ring

*Source:* `Mathlib.RingTheory.Jacobson.Polynomial` (78 lines; 0 definitions/instances, 4 results; Devon Tuma)

## 196. Jacobson Rings

### 196.1 Jacobson Rings

*Source:* `Mathlib.RingTheory.Jacobson.Ring` (740 lines; 7 definitions/instances, 36 results; Devon Tuma)

## 197. Artinian rings over Jacobson rings

### 197.1 Artinian rings over Jacobson rings

*Source:* `Mathlib.RingTheory.Jacobson.Artinian` (53 lines; 0 definitions/instances, 4 results; Junyan Xu, Andrew Yang)

# Part XXIX. Nullstellensatz

## 198. Nullstellensatz

### 198.1 Nullstellensatz

*Source:* `Mathlib.RingTheory.Nullstellensatz` (189 lines; 5 definitions/instances, 20 results; Devon Tuma)

# Part XXX. Mv Polynomial

## 199. Algebra towers for multivariate polynomial

### 199.1 Algebra towers for multivariate polynomial

*Source:* `Mathlib.RingTheory.MvPolynomial.Tower` (92 lines; 0 definitions/instances, 6 results; Yuyang Zhao)

## 200. Constructing Ring terms from MvPolynomial

### 200.1 Constructing Ring terms from MvPolynomial

*Source:* `Mathlib.RingTheory.MvPolynomial.FreeCommRing` (101 lines; 2 definitions/instances, 2 results; Chris Hughes)

## 201. Multivariate polynomials over commutative rings

### 201.1 Multivariate polynomials over commutative rings

*Source:* `Mathlib.RingTheory.MvPolynomial.Basic` (237 lines; 13 definitions/instances, 17 results; Johannes Hölzl)

## 202. Weighted homogeneous polynomials

### 202.1 Weighted homogeneous polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.WeightedHomogeneous` (738 lines; 9 definitions/instances, 62 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 202.1.1 Main definitions/lemmas
- 202.1.2 `weight`

## 203. Localization and multivariate polynomial rings

### 203.1 Localization and multivariate polynomial rings

*Source:* `Mathlib.RingTheory.MvPolynomial.Localization` (130 lines; 4 definitions/instances, 5 results; Christian Merten)

## 204. Symmetric

### 204.1 Symmetric Polynomials and Elementary Symmetric Polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.Defs` (422 lines; 11 definitions/instances, 50 results; Hanting Zhang, Johan Commelin)

### 204.2 Newton's Identities

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.NewtonIdentities` (271 lines; 3 definitions/instances, 21 results; Michael Lee) · *cites* [zeilberger1984]

### 204.3 The Fundamental Theorem of Symmetric Polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.FundamentalTheorem` (354 lines; 5 definitions/instances, 23 results; Junyan Xu)

- 204.3.1 Proof strategy

### 204.4 Evaluating symmetric polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.Eval` (183 lines; 2 definitions/instances, 11 results; Yuyang Zhao)

## 205. Determinantal ideals of a generic matrix

### 205.1 Determinantal ideals of a generic matrix

*Source:* `Mathlib.RingTheory.MvPolynomial.DeterminantalIdeal` (125 lines; 3 definitions/instances, 11 results; Jiabai Wang)

## 206. Homogeneous polynomials

### 206.1 Homogeneous polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Homogeneous` (700 lines; 6 definitions/instances, 76 results; Johan Commelin, Eric Wieser)

- 206.1.1 Main definitions/lemmas
- 206.1.2 Library notes

## 207. Euler's homogeneous identity

### 207.1 Euler's homogeneous identity

*Source:* `Mathlib.RingTheory.MvPolynomial.EulerIdentity` (81 lines; 0 definitions/instances, 4 results; Junyan Xu)

## 208. Monomial Order

### 208.1 Degree, leading coefficient and leading term of polynomials with respect to a monomial order

*Source:* `Mathlib.RingTheory.MvPolynomial.MonomialOrder` (1461 lines; 7 definitions/instances, 177 results; Antoine Chambert-Loir) · *cites* [Becker-Weispfenning1993]

### 208.2 Some lemmas about the degree lexicographic monomial order on multivariate polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.MonomialOrder.DegLex` (54 lines; 0 definitions/instances, 2 results; Antoine Chambert-Loir)

## 209. Division algorithm with respect to monomial orders

### 209.1 Division algorithm with respect to monomial orders

*Source:* `Mathlib.RingTheory.MvPolynomial.Groebner` (271 lines; 2 definitions/instances, 7 results; Antoine Chambert-Loir) · *cites* [Becker-Weispfenning1993]

## 210. Introduction

### 210.1 Multivariate polynomials over fields

*Source:* `Mathlib.RingTheory.MvPolynomial` (65 lines; 1 definitions/instances, 5 results; Johannes Hölzl)

## 211. Lemmas about ideals of `MvPolynomial`

### 211.1 Lemmas about ideals of `MvPolynomial`

*Source:* `Mathlib.RingTheory.MvPolynomial.Ideal` (232 lines; 1 definitions/instances, 23 results; Eric Wieser)

## 212. Irreducibility of linear and quadratic polynomials

### 212.1 Irreducibility of linear and quadratic polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.IrreducibleQuadratic` (237 lines; 3 definitions/instances, 6 results; Antoine Chambert-Loir, Johan Commelin, Andrew Yang)

- 212.1.1 The quadratic polynomial $$\sum_{i=1}^n X_i Y_i$$.

## 213. Results on `MvPolynomial.expand`

### 213.1 Results on `MvPolynomial.expand`

*Source:* `Mathlib.RingTheory.MvPolynomial.Expand` (53 lines; 0 definitions/instances, 3 results; Wenrong Zou)

# Part XXXI. Simple Module

## 214. Simple Modules

### 214.1 Simple Modules

*Source:* `Mathlib.RingTheory.SimpleModule.Basic` (592 lines; 24 definitions/instances, 58 results; Aaron Anderson) · *cites* [Lorenz2008]

## 215. Isotypic modules and isotypic components

### 215.1 Isotypic modules and isotypic components

*Source:* `Mathlib.RingTheory.SimpleModule.Isotypic` (508 lines; 16 definitions/instances, 47 results; Junyan Xu)

## 216. Modules over semisimple rings are injective and projective

### 216.1 Modules over semisimple rings are injective and projective

*Source:* `Mathlib.RingTheory.SimpleModule.InjectiveProjective` (36 lines; 0 definitions/instances, 2 results; Sophie Morel)

## 217. Wedderburn–Artin Theorem

### 217.1 Wedderburn–Artin Theorem

*Source:* `Mathlib.RingTheory.SimpleModule.WedderburnArtin` (257 lines; 3 definitions/instances, 22 results; Junyan Xu)

## 218. A module over a division ring is simple iff it has rank one

### 218.1 A module over a division ring is simple iff it has rank one

*Source:* `Mathlib.RingTheory.SimpleModule.Rank` (25 lines; 0 definitions/instances, 1 results; Junyan Xu)

## 219. Wedderburn–Artin Theorem over an algebraically closed field

### 219.1 Wedderburn–Artin Theorem over an algebraically closed field

*Source:* `Mathlib.RingTheory.SimpleModule.IsAlgClosed` (44 lines; 0 definitions/instances, 2 results; Junyan Xu)

# Part XXXII. Discrete Valuation Ring

## 220. Discrete Valuation Ring

### 220.1 Discrete valuation rings

*Source:* `Mathlib.RingTheory.DiscreteValuationRing.Basic` (715 lines; 10 definitions/instances, 49 results; Kevin Buzzard)

- 220.1.1 Important definitions
- 220.1.2 The additive valuation on a DVR

### 220.2 Equivalent conditions for DVR

*Source:* `Mathlib.RingTheory.DiscreteValuationRing.TFAE` (261 lines; 2 definitions/instances, 8 results; Andrew Yang)

# Part XXXIII. Algebraic Independent

## 221. Algebraic Independence

### 221.1 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Defs` (199 lines; 6 definitions/instances, 21 results; Chris Hughes)

## 222. Algebraic Independence

### 222.1 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Basic` (500 lines; 3 definitions/instances, 61 results; Chris Hughes)

## 223. Algebraic Independence

### 223.1 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Transcendental` (289 lines; 0 definitions/instances, 31 results; Chris Hughes)

## 224. Algebraic Independence

### 224.1 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Adjoin` (75 lines; 2 definitions/instances, 4 results; Chris Hughes)

## 225. Transcendence basis

### 225.1 Transcendence basis

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.TranscendenceBasis` (612 lines; 3 definitions/instances, 54 results; Chris Hughes)

## 226. Cardinality of a transcendence basis

### 226.1 Cardinality of a transcendence basis

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.RankAndCardinality` (89 lines; 0 definitions/instances, 4 results; Chris Hughes)

## 227. Algebraic independence persists to the algebraic closure

### 227.1 Algebraic independence persists to the algebraic closure

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.AlgebraicClosure` (149 lines; 0 definitions/instances, 15 results; Junyan Xu)

# Part XXXIV. Nilpotent

## 228. Definition of nilpotent elements

### 228.1 Definition of nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Defs` (185 lines; 4 definitions/instances, 20 results; Oliver Nash)

## 229. Nilpotent elements

### 229.1 Nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Basic` (234 lines; 1 definitions/instances, 29 results; Oliver Nash)

## 230. Exponential map on algebras

### 230.1 Exponential map on algebras

*Source:* `Mathlib.RingTheory.Nilpotent.Exp` (252 lines; 1 definitions/instances, 12 results; Janos Wolosz)

## 231. Nilpotent elements

### 231.1 Nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Lemmas` (168 lines; 1 definitions/instances, 18 results; Oliver Nash)

## 232. Geometrically reduced algebras

### 232.1 Geometrically reduced algebras

*Source:* `Mathlib.RingTheory.Nilpotent.GeometricallyReduced` (104 lines; 2 definitions/instances, 4 results; Dion Leijnse)

# Part XXXV. ZMod

## 233. `ZMod (p ^ r)` is a local ring

### 233.1 `ZMod (p ^ r)` is a local ring

*Source:* `Mathlib.RingTheory.ZMod.LocalRing` (39 lines; 1 definitions/instances, 1 results; Nicola Falciola)

## 234. Introduction

### 234.1 Ring-theoretic facts about `ZMod n`

*Source:* `Mathlib.RingTheory.ZMod` (55 lines; 1 definitions/instances, 3 results; Alex J. Best)

## 235. Torsion group of `ZMod p` for prime `p`

### 235.1 Torsion group of `ZMod p` for prime `p`

*Source:* `Mathlib.RingTheory.ZMod.Torsion` (38 lines; 1 definitions/instances, 1 results; Yakov Pechersky)

## 236. Cyclicity of the units of `ZMod n`

### 236.1 Cyclicity of the units of `ZMod n`

*Source:* `Mathlib.RingTheory.ZMod.UnitsCyclic` (452 lines; 2 definitions/instances, 27 results; Antoine Chambert-Loir, Junyan Xu) · *cites* [IrelandRosen1990]

# Part XXXVI. Mv Power Series

## 237. Formal (multivariate) power series

### 237.1 Formal (multivariate) power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Basic` (1017 lines; 33 definitions/instances, 112 results; Johan Commelin, Kenny Lau) · *cites* [bourbaki1981]

- 237.1.1 Note

## 238. Order of multivariate power series

### 238.1 Order of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Order` (794 lines; 6 definitions/instances, 77 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 238.1.1 Weighted Order
- 238.1.2 Order
- 238.1.3 Homogeneous components

## 239. Gauss norm for multivariate power series

### 239.1 Gauss norm for multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.GaussNorm` (267 lines; 3 definitions/instances, 13 results; William Coram)

- 239.1.1 Main definitions and results

## 240. Formal (multivariate) power series - Truncation

### 240.1 Formal (multivariate) power series - Truncation

*Source:* `Mathlib.RingTheory.MvPowerSeries.Trunc` (385 lines; 4 definitions/instances, 46 results; Johan Commelin, Kenny Lau)

## 241. LexOrder of multivariate power series

### 241.1 LexOrder of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.LexOrder` (173 lines; 1 definitions/instances, 12 results; Antoine Chambert-Loir)

## 242. ZeroDivisors in a MvPowerSeries ring

### 242.1 ZeroDivisors in a MvPowerSeries ring

*Source:* `Mathlib.RingTheory.MvPowerSeries.NoZeroDivisors` (207 lines; 1 definitions/instances, 11 results; Antoine Chambert-Loir) · *cites* [Fields1971]

- 242.1.1 Instance
- 242.1.2 Remark

## 243. Formal (multivariate) power series - Inverses

### 243.1 Formal (multivariate) power series - Inverses

*Source:* `Mathlib.RingTheory.MvPowerSeries.Inverse` (298 lines; 6 definitions/instances, 23 results; Johan Commelin, Kenny Lau)

## 244. Lemmas about ideals of `MvPowerSeries`

### 244.1 Lemmas about ideals of `MvPowerSeries`

*Source:* `Mathlib.RingTheory.MvPowerSeries.Ideal` (87 lines; 0 definitions/instances, 5 results; Wenrong Zou)

## 245. Product topology on multivariate power series

### 245.1 Product topology on multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.PiTopology` (388 lines; 1 definitions/instances, 32 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

- 245.1.1 Instances

## 246. Linear topology on the ring of multivariate power series

### 246.1 Linear topology on the ring of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.LinearTopology` (175 lines; 3 definitions/instances, 6 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 246.1.1 Instances
- 246.1.2 Note

## 247. Formal partial derivatives of multivariate power series

### 247.1 Formal partial derivatives of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Derivative` (208 lines; 2 definitions/instances, 22 results; Justus Springer)

## 248. Evaluation of multivariate power series

### 248.1 Evaluation of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Evaluation` (360 lines; 7 definitions/instances, 30 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

## 249. Substitutions in multivariate power series

### 249.1 Substitutions in multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Substitution` (820 lines; 7 definitions/instances, 87 results; Antoine Chambert-Loir, María Inés de Frutos Fernández) · *cites* [bourbaki1981]

## 250. Renaming variables of power series

### 250.1 Renaming variables of power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Rename` (330 lines; 5 definitions/instances, 42 results; Riccardo Brasca, Bingyu Xia)

## 251. Multivariate restricted power series

### 251.1 Multivariate restricted power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Restricted` (383 lines; 14 definitions/instances, 47 results; William Coram)

## 252. Equivalences related to power series rings

### 252.1 Equivalences related to power series rings

*Source:* `Mathlib.RingTheory.MvPowerSeries.Equiv` (442 lines; 11 definitions/instances, 36 results; Bingyu Xia, Wenrong Zou)

## 253. Expand multivariate power series

### 253.1 Expand multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Expand` (269 lines; 1 definitions/instances, 24 results; Wenrong Zou)

- 253.1.1 Main declaration

# Part XXXVII. Extension

## 254. Extension of algebras

### 254.1 Extension of algebras

*Source:* `Mathlib.RingTheory.Extension.Basic` (572 lines; 33 definitions/instances, 36 results; Andrew Yang)

## 255. Generators of algebras

### 255.1 Generators of algebras

*Source:* `Mathlib.RingTheory.Extension.Generators` (801 lines; 38 definitions/instances, 43 results; Andrew Yang)

## 256. Extension of Scalars for Algebra Extensions

### 256.1 Extension of Scalars for Algebra Extensions

*Source:* `Mathlib.RingTheory.Extension.ExtendScalars` (169 lines; 6 definitions/instances, 6 results; Bingyu Xia)

- 256.1.1 Main definitions and results

## 257. Presentation

### 257.1 Presentations of algebras

*Source:* `Mathlib.RingTheory.Extension.Presentation.Basic` (552 lines; 19 definitions/instances, 33 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 257.1.1 Notes
- 257.1.2 Composition of presentations

### 257.2 Submersive presentations

*Source:* `Mathlib.RingTheory.Extension.Presentation.Submersive` (657 lines; 26 definitions/instances, 33 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 257.2.1 Notes
- 257.2.2 Jacobian of composition

### 257.3 Presentations on subrings

*Source:* `Mathlib.RingTheory.Extension.Presentation.Core` (384 lines; 27 definitions/instances, 27 results; Christian Merten)

## 258. Cotangent

### 258.1 Naive cotangent complex associated to a presentation.

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Basic` (604 lines; 22 definitions/instances, 38 results; Andrew Yang)

### 258.2 Base change for the naive cotangent complex

*Source:* `Mathlib.RingTheory.Extension.Cotangent.BaseChange` (219 lines; 5 definitions/instances, 7 results; Christian Merten)

### 258.3 Computation of Jacobian of presentations from basis of Cotangent

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Free` (138 lines; 0 definitions/instances, 4 results; Christian Merten)

### 258.4 Cotangent and localization away

*Source:* `Mathlib.RingTheory.Extension.Cotangent.LocalizationAway` (246 lines; 3 definitions/instances, 13 results; Christian Merten)

### 258.5 Basis of cotangent space can be realized as a presentation

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Basis` (432 lines; 20 definitions/instances, 14 results; Christian Merten)

# Part XXXVIII. Power Series

## 259. Formal power series (in one variable)

### 259.1 Formal power series (in one variable)

*Source:* `Mathlib.RingTheory.PowerSeries.Basic` (964 lines; 21 definitions/instances, 142 results; Johan Commelin, Kenny Lau, Ralf Stephan)

## 260. Definition of well-known power series

### 260.1 Definition of well-known power series

*Source:* `Mathlib.RingTheory.PowerSeries.WellKnown` (217 lines; 4 definitions/instances, 21 results; Yury Kudryashov)

## 261. Schröder Numbers Power Series

### 261.1 Schröder Numbers Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Schroder` (113 lines; 1 definitions/instances, 5 results; Weijie Jiang)

## 262. Formal power series in one variable - Truncation

### 262.1 Formal power series in one variable - Truncation

*Source:* `Mathlib.RingTheory.PowerSeries.Trunc` (259 lines; 2 definitions/instances, 32 results; Johan Commelin, Kenny Lau)

## 263. Gauss norm for power series

### 263.1 Gauss norm for power series

*Source:* `Mathlib.RingTheory.PowerSeries.GaussNorm` (111 lines; 2 definitions/instances, 7 results; Fabrizio Barroero)

- 263.1.1 Main definitions and results

## 264. Formal power series (in one variable) - Order

### 264.1 Formal power series (in one variable) - Order

*Source:* `Mathlib.RingTheory.PowerSeries.Order` (471 lines; 4 definitions/instances, 55 results; Johan Commelin, Kenny Lau)

## 265. Catalan Power Series

### 265.1 Catalan Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Catalan` (59 lines; 1 definitions/instances, 3 results; Weijie Jiang)

## 266. Some results on the coefficients of multiplication of two power series

### 266.1 Some results on the coefficients of multiplication of two power series

*Source:* `Mathlib.RingTheory.PowerSeries.CoeffMulMem` (76 lines; 0 definitions/instances, 6 results; Jz Pan)

## 267. Power series over rings with no zero divisors

### 267.1 Power series over rings with no zero divisors

*Source:* `Mathlib.RingTheory.PowerSeries.NoZeroDivisors` (85 lines; 2 definitions/instances, 4 results; Johan Commelin, Kenny Lau)

- 267.1.1 Instance

## 268. Product topology on power series

### 268.1 Product topology on power series

*Source:* `Mathlib.RingTheory.PowerSeries.PiTopology` (339 lines; 0 definitions/instances, 28 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

- 268.1.1 Instances

## 269. Binomial Power Series

### 269.1 Binomial Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Binomial` (103 lines; 1 definitions/instances, 6 results; Scott Carnahan)

## 270. Evaluation of power series

### 270.1 Evaluation of power series

*Source:* `Mathlib.RingTheory.PowerSeries.Evaluation` (248 lines; 5 definitions/instances, 28 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

## 271. Univariate restricted power series

### 271.1 Univariate restricted power series

*Source:* `Mathlib.RingTheory.PowerSeries.Restricted` (96 lines; 3 definitions/instances, 11 results; William Coram)

## 272. Substitutions in power series

### 272.1 Substitutions in power series

*Source:* `Mathlib.RingTheory.PowerSeries.Substitution` (672 lines; 8 definitions/instances, 84 results; Antoine Chambert-Loir, María Inés de Frutos Fernández)

## 273. Formal derivatives of univariate power series

### 273.1 Formal derivatives of univariate power series

*Source:* `Mathlib.RingTheory.PowerSeries.Derivative` (256 lines; 2 definitions/instances, 32 results; Richard M. Hill, Ralf Stephan)

## 274. Formal power series - Inverses

### 274.1 Formal power series - Inverses

*Source:* `Mathlib.RingTheory.PowerSeries.Inverse` (345 lines; 10 definitions/instances, 38 results; Johan Commelin, Kenny Lau, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 275. Ideals in power series.

### 275.1 Ideals in power series.

*Source:* `Mathlib.RingTheory.PowerSeries.Ideal` (215 lines; 2 definitions/instances, 8 results; Riccardo Brasca, Anthony Fernandes, Marc Robin) · *cites* [zbMATH05171613]

## 276. Weierstrass preparation theorem for power series over a complete local ring

### 276.1 Weierstrass preparation theorem for power series over a complete local ring

*Source:* `Mathlib.RingTheory.PowerSeries.WeierstrassPreparation` (903 lines; 18 definitions/instances, 66 results; Jz Pan)

- 276.1.1 Weierstrass division
- 276.1.2 Weierstrass preparation theorem

## 277. Exponential module of a commutative ring

### 277.1 Exponential module of a commutative ring

*Source:* `Mathlib.RingTheory.PowerSeries.ExponentialModule` (346 lines; 10 definitions/instances, 33 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

## 278. Exponential Power Series

### 278.1 Exponential Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Exp` (178 lines; 1 definitions/instances, 11 results; Yuma Mizuno, Ralf Stephan)

- 278.1.1 Derivative of exp
- 278.1.2 Uniqueness characterization
- 278.1.3 Order and invertibility

## 279. Logarithmic Power Series

### 279.1 Logarithmic Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Log` (163 lines; 2 definitions/instances, 16 results; Ralf Stephan)

- 279.1.1 Substitution
- 279.1.2 Log and exp as inverses

## 280. Expand power series

### 280.1 Expand power series

*Source:* `Mathlib.RingTheory.PowerSeries.Expand` (140 lines; 1 definitions/instances, 21 results; Wenrong Zou)

- 280.1.1 Main declaration

# Part XXXIX. Laurent Series; Discriminant of a family of vectors; Normal closure of an extension of domains

## 281. Laurent Series

### 281.1 Laurent Series

*Source:* `Mathlib.RingTheory.LaurentSeries` (1241 lines; 35 definitions/instances, 84 results; Aaron Anderson, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 281.1.1 About the `X`-Adic valuation:

## 282. Discriminant of a family of vectors

### 282.1 Discriminant of a family of vectors

*Source:* `Mathlib.RingTheory.Discriminant` (309 lines; 1 definitions/instances, 16 results; Riccardo Brasca)

## 283. Normal closure of an extension of domains

### 283.1 Normal closure of an extension of domains

*Source:* `Mathlib.RingTheory.NormalClosure` (144 lines; 14 definitions/instances, 0 results; Xavier Roblot)

- 283.1.1 Technical notes

# Part XL. Integral Closure

## 284. Integrally closed rings

### 284.1 Integrally closed rings

*Source:* `Mathlib.RingTheory.IntegralClosure.IntegrallyClosed` (404 lines; 8 definitions/instances, 32 results; Anne Baanen)

- 284.1.1 TODO Related notions

## 285. Restriction of various maps between fields to integrally closed subrings.

### 285.1 Restriction of various maps between fields to integrally closed subrings.

*Source:* `Mathlib.RingTheory.IntegralClosure.IntegralRestrict` (538 lines; 10 definitions/instances, 33 results; Andrew Yang)

## 286. Algebra

### 286.1 Integral algebras

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Defs` (48 lines; 1 definitions/instances, 2 results; Kenny Lau)

### 286.2 Integral closure of a subring.

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Basic` (291 lines; 9 definitions/instances, 31 results; Kenny Lau)

### 286.3 Integrality over ideals

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Ideal` (102 lines; 0 definitions/instances, 4 results; Andrew Yang)

## 287. Is Integral

### 287.1 Integral closure of a subring.

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.Defs` (57 lines; 3 definitions/instances, 0 results; Kenny Lau)

### 287.2 Properties of integral elements.

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.Basic` (269 lines; 0 definitions/instances, 32 results; Kenny Lau)

### 287.3 Almost integral elements

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.AlmostIntegral` (135 lines; 2 definitions/instances, 9 results; Andrew Yang)

## 288. Is Integral Closure

### 288.1 Integral closure as a characteristic predicate

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Defs` (39 lines; 1 definitions/instances, 1 results; Kenny Lau)

### 288.2 # Integral closure as a characteristic predicate

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Basic` (725 lines; 15 definitions/instances, 83 results; Kenny Lau)

## 289. Going down for integrally closed domains

### 289.1 Going down for integrally closed domains

*Source:* `Mathlib.RingTheory.IntegralClosure.GoingDown` (91 lines; 1 definitions/instances, 1 results; Andrew Yang)

# Part XLI. Ring-theoretic properties of quadratic algebras

## 290. Ring-theoretic properties of quadratic algebras

### 290.1 Ring-theoretic properties of quadratic algebras

*Source:* `Mathlib.RingTheory.QuadraticAlgebra` (80 lines; 0 definitions/instances, 5 results; Xavier Roblot)

# Part XLII. Tensor Product

## 291. The tensor product of R-algebras

### 291.1 The tensor product of R-algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Basic` (737 lines; 31 definitions/instances, 46 results; Kim Morrison, Johan Commelin) · *cites* [Kassel1995]

- 291.1.1 The `R`-algebra structure on `A ⊗[R] B`

## 292. Maps between tensor products of R-algebras

### 292.1 Maps between tensor products of R-algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Maps` (981 lines; 35 definitions/instances, 93 results; Kim Morrison, Johan Commelin) · *cites* [Kassel1995]

## 293. Tensor product and products of algebras

### 293.1 Tensor product and products of algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Pi` (115 lines; 4 definitions/instances, 10 results; Christian Merten)

## 294. Monoid algebras commute with base change

### 294.1 Monoid algebras commute with base change

*Source:* `Mathlib.RingTheory.TensorProduct.MonoidAlgebra` (162 lines; 8 definitions/instances, 10 results; Michał Mrugała)

## 295. Finiteness of the tensor product of (sub)modules

### 295.1 Finiteness of the tensor product of (sub)modules

*Source:* `Mathlib.RingTheory.TensorProduct.Finite` (189 lines; 3 definitions/instances, 9 results; Kim Morrison, Johan Commelin)

## 296. Lemmas about `IsBaseChange` under exact sequences

### 296.1 Lemmas about `IsBaseChange` under exact sequences

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeRightExact` (66 lines; 0 definitions/instances, 1 results; Jingting Wang, Nailin Guan)

## 297. Interaction between quotients and tensor products for algebras

### 297.1 Interaction between quotients and tensor products for algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Quotient` (198 lines; 6 definitions/instances, 11 results; Christian Merten, Yi Song, Sihan Su)

## 298. Tensor Product of (multivariate) polynomial rings

### 298.1 Tensor Product of (multivariate) polynomial rings

*Source:* `Mathlib.RingTheory.TensorProduct.MvPolynomial` (187 lines; 6 definitions/instances, 15 results; Antoine Chambert-Loir)

## 299. Results on bases of tensor products

### 299.1 Results on bases of tensor products

*Source:* `Mathlib.RingTheory.TensorProduct.Free` (135 lines; 3 definitions/instances, 9 results; Kim Morrison, Johan Commelin)

## 300. Base change properties

### 300.1 Base change properties

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangePi` (152 lines; 2 definitions/instances, 6 results; Christian Merten, Antoine Chambert-Loir)

## 301. Base change of a free module

### 301.1 Base change of a free module

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeFree` (137 lines; 1 definitions/instances, 7 results; Antoine Chambert-Loir)

## 302. Tensor products and finitely generated submodules

### 302.1 Tensor products and finitely generated submodules

*Source:* `Mathlib.RingTheory.TensorProduct.DirectLimitFG` (345 lines; 4 definitions/instances, 16 results; Antoine Chambert-Loir, María-Inés de Frutos Fernández)

## 303. Nontriviality of tensor product of algebras

### 303.1 Nontriviality of tensor product of algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Nontrivial` (49 lines; 0 definitions/instances, 1 results; Jz Pan)

## 304. Base change properties for modules of linear maps

### 304.1 Base change properties for modules of linear maps

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeHom` (239 lines; 4 definitions/instances, 13 results; Antoine Chambert-Loir)

## 305. Exactness properties of the difference map on tensor products

### 305.1 Exactness properties of the difference map on tensor products

*Source:* `Mathlib.RingTheory.TensorProduct.IncludeLeftSubRight` (195 lines; 3 definitions/instances, 12 results; Yong-Gyu Choi)

# Part XLIII. Witt Vector

## 306. Witt polynomials

### 306.1 Witt polynomials

*Source:* `Mathlib.RingTheory.WittVector.WittPolynomial` (291 lines; 2 definitions/instances, 19 results; Johan Commelin, Robert Y. Lewis)

- 306.1.1 Witt polynomials as a basis of the polynomial algebra

## 307. Witt structure polynomials

### 307.1 Witt structure polynomials

*Source:* `Mathlib.RingTheory.WittVector.StructurePolynomial` (417 lines; 2 definitions/instances, 20 results; Johan Commelin, Robert Y. Lewis)

- 307.1.1 Special cases
- 307.1.2 Outline of the proof

## 308. Witt vectors

### 308.1 Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Defs` (382 lines; 27 definitions/instances, 36 results; Johan Commelin, Robert Y. Lewis)

## 309. Witt vectors

### 309.1 Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Basic` (352 lines; 10 definitions/instances, 35 results; Johan Commelin, Robert Y. Lewis)

## 310. Teichmüller lifts

### 310.1 Teichmüller lifts

*Source:* `Mathlib.RingTheory.WittVector.Teichmuller` (134 lines; 2 definitions/instances, 10 results; Johan Commelin)

- 310.1.1 `teichmuller` is a monoid homomorphism

## 311. The `IsPoly` predicate

### 311.1 The `IsPoly` predicate

*Source:* `Mathlib.RingTheory.WittVector.IsPoly` (481 lines; 16 definitions/instances, 13 results; Johan Commelin, Robert Y. Lewis)

- 311.1.1 On higher arity analogues
- 311.1.2 Tactics

## 312. `init` and `tail`

### 312.1 `init` and `tail`

*Source:* `Mathlib.RingTheory.WittVector.InitTail` (224 lines; 5 definitions/instances, 13 results; Johan Commelin, Robert Y. Lewis)

## 313. Multiplication by `n` in the ring of Witt vectors

### 313.1 Multiplication by `n` in the ring of Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.MulP` (87 lines; 1 definitions/instances, 4 results; Johan Commelin)

## 314. The Verschiebung operator

### 314.1 The Verschiebung operator

*Source:* `Mathlib.RingTheory.WittVector.Verschiebung` (196 lines; 4 definitions/instances, 18 results; Johan Commelin)

## 315. The Frobenius operator

### 315.1 The Frobenius operator

*Source:* `Mathlib.RingTheory.WittVector.Frobenius` (314 lines; 8 definitions/instances, 18 results; Johan Commelin)

- 315.1.1 Main definitions and results

## 316. Truncated Witt vectors

### 316.1 Truncated Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Truncated` (483 lines; 24 definitions/instances, 38 results; Johan Commelin, Robert Y. Lewis)

## 317. Leading terms of Witt vector multiplication

### 317.1 Leading terms of Witt vector multiplication

*Source:* `Mathlib.RingTheory.WittVector.MulCoeff` (287 lines; 5 definitions/instances, 16 results; Robert Y. Lewis, Heather Macbeth)

## 318. Identities between operations on the ring of Witt vectors

### 318.1 Identities between operations on the ring of Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Identities` (237 lines; 0 definitions/instances, 23 results; Johan Commelin)

- 318.1.1 Iteration lemmas

## 319. Witt vectors over a domain

### 319.1 Witt vectors over a domain

*Source:* `Mathlib.RingTheory.WittVector.Domain` (117 lines; 3 definitions/instances, 4 results; Robert Y. Lewis)

- 319.1.1 The `shift` operator

## 320. The ring of Witt vectors is p-torsion free and p-adically complete

### 320.1 The ring of Witt vectors is p-torsion free and p-adically complete

*Source:* `Mathlib.RingTheory.WittVector.Complete` (141 lines; 2 definitions/instances, 6 results; Jiedong Jiang)

## 321. Teichmuller Series

### 321.1 Teichmuller Series

*Source:* `Mathlib.RingTheory.WittVector.TeichmullerSeries` (139 lines; 0 definitions/instances, 5 results; Jiedong Jiang)

## 322. Witt vectors over a perfect ring

### 322.1 Witt vectors over a perfect ring

*Source:* `Mathlib.RingTheory.WittVector.DiscreteValuationRing` (158 lines; 4 definitions/instances, 5 results; Robert Y. Lewis, Heather Macbeth, Johan Commelin)

## 323. Solving equations about the Frobenius map on the field of fractions of `𝕎 k`

### 323.1 Solving equations about the Frobenius map on the field of fractions of `𝕎 k`

*Source:* `Mathlib.RingTheory.WittVector.FrobeniusFractionField` (262 lines; 5 definitions/instances, 12 results; Robert Y. Lewis, Heather Macbeth) · *cites* [dupuis-lewis-macbeth2022]

- 323.1.1 The recursive case of the vector coefficients

## 324. F-isocrystals over a perfect field

### 324.1 F-isocrystals over a perfect field

*Source:* `Mathlib.RingTheory.WittVector.Isocrystal` (215 lines; 10 definitions/instances, 2 results; Heather Macbeth) · *cites* [dupuis-lewis-macbeth2022], [manin1963]

- 324.1.1 Frobenius-linear maps
- 324.1.2 Isocrystals
- 324.1.3 Classification of isocrystals in dimension 1

## 325. Comparison isomorphism between `WittVector p (ZMod p)` and `ℤ_[p]`

### 325.1 Comparison isomorphism between `WittVector p (ZMod p)` and `ℤ_[p]`

*Source:* `Mathlib.RingTheory.WittVector.Compare` (208 lines; 5 definitions/instances, 14 results; Johan Commelin, Robert Y. Lewis)

# Part XLIV. Fractional Ideal

## 326. Fractional ideals

### 326.1 Fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Basic` (740 lines; 35 definitions/instances, 74 results; Anne Baanen, Filippo A. E. Nuccio)

- 326.1.1 `Lattice` section

## 327. More operations on fractional ideals

### 327.1 More operations on fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Operations` (1078 lines; 12 definitions/instances, 112 results; Anne Baanen, Filippo A. E. Nuccio)

- 327.1.1 Main statement
- 327.1.2 `IsFractionRing` section
- 327.1.3 `quotient` section

## 328. Inverse operator for fractional ideals

### 328.1 Inverse operator for fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Inverse` (215 lines; 2 definitions/instances, 27 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

## 329. Extension of fractional ideals

### 329.1 Extension of fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Extended` (331 lines; 3 definitions/instances, 23 results; James Sundstrom, Xavier Roblot)

## 330. Fractional ideal norms

### 330.1 Fractional ideal norms

*Source:* `Mathlib.RingTheory.FractionalIdeal.Norm` (159 lines; 1 definitions/instances, 10 results; Xavier Roblot)

- 330.1.1 Main definitions and results

# Part XLV. Local isomorphisms

## 331. Local isomorphisms

### 331.1 Local isomorphisms

*Source:* `Mathlib.RingTheory.LocalIso` (186 lines; 3 definitions/instances, 8 results; Jiedong Jiang, Christian Merten)

# Part XLVI. Algebraic

## 332. Algebraic elements and algebraic extensions

### 332.1 Algebraic elements and algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Defs` (110 lines; 5 definitions/instances, 7 results; Johan Commelin)

## 333. Algebraic functions

### 333.1 Algebraic functions

*Source:* `Mathlib.RingTheory.Algebraic.Pi` (85 lines; 3 definitions/instances, 4 results; Johan Commelin)

## 334. Linear independence of transcendental elements

### 334.1 Linear independence of transcendental elements

*Source:* `Mathlib.RingTheory.Algebraic.LinearIndependent` (58 lines; 0 definitions/instances, 1 results; Johan Commelin)

## 335. Cardinality of algebraic extensions

### 335.1 Cardinality of algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Cardinality` (79 lines; 0 definitions/instances, 4 results; Chris Hughes)

## 336. Algebraic elements and algebraic extensions

### 336.1 Algebraic elements and algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Basic` (698 lines; 3 definitions/instances, 83 results; Johan Commelin)

## 337. Transcendental elements in `MvPolynomial`

### 337.1 Transcendental elements in `MvPolynomial`

*Source:* `Mathlib.RingTheory.Algebraic.MvPolynomial` (109 lines; 0 definitions/instances, 7 results; Johan Commelin)

## 338. Algebraic elements and integral elements

### 338.1 Algebraic elements and integral elements

*Source:* `Mathlib.RingTheory.Algebraic.Integral` (722 lines; 20 definitions/instances, 63 results; Johan Commelin)

## 339. Denominators of elements of an algebra

### 339.1 Denominators of elements of an algebra

*Source:* `Mathlib.RingTheory.Algebraic.Denominator` (102 lines; 2 definitions/instances, 8 results; Michail Karatarakis)

## 340. Strongly transcendental elements

### 340.1 Strongly transcendental elements

*Source:* `Mathlib.RingTheory.Algebraic.StronglyTranscendental` (143 lines; 1 definitions/instances, 11 results; Andrew Yang)

# Part XLVII. Ring Perfection and Tilt; Teichmüller map

## 341. Ring Perfection and Tilt

### 341.1 Ring Perfection and Tilt

*Source:* `Mathlib.RingTheory.Perfection` (829 lines; 35 definitions/instances, 75 results; Kenny Lau)

## 342. Teichmüller map

### 342.1 Teichmüller map

*Source:* `Mathlib.RingTheory.Teichmuller` (210 lines; 6 definitions/instances, 23 results; Kenny Lau)

# Part XLVIII. Finiteness

## 343. Finiteness conditions in commutative algebra

### 343.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.Finiteness.Defs` (197 lines; 7 definitions/instances, 11 results; Johan Commelin)

## 344. Finitely generated submodules and bilinear maps

### 344.1 Finitely generated submodules and bilinear maps

*Source:* `Mathlib.RingTheory.Finiteness.Bilinear` (41 lines; 0 definitions/instances, 1 results; Johan Commelin)

## 345. Finitely generated product (sub)modules

### 345.1 Finitely generated product (sub)modules

*Source:* `Mathlib.RingTheory.Finiteness.Prod` (56 lines; 1 definitions/instances, 1 results; Johan Commelin)

## 346. Basic results on finitely generated (sub)modules

### 346.1 Basic results on finitely generated (sub)modules

*Source:* `Mathlib.RingTheory.Finiteness.Basic` (526 lines; 22 definitions/instances, 46 results; Johan Commelin)

## 347. Finite suprema of finite modules

### 347.1 Finite suprema of finite modules

*Source:* `Mathlib.RingTheory.Finiteness.Lattice` (36 lines; 1 definitions/instances, 0 results; Johan Commelin)

## 348. Finiteness of (sub)modules and finitely supported functions

### 348.1 Finiteness of (sub)modules and finitely supported functions

*Source:* `Mathlib.RingTheory.Finiteness.Finsupp` (203 lines; 6 definitions/instances, 7 results; Johan Commelin)

## 349. Nakayama's lemma

### 349.1 Nakayama's lemma

*Source:* `Mathlib.RingTheory.Finiteness.Nakayama` (92 lines; 0 definitions/instances, 2 results; Johan Commelin)

## 350. Subalgebras that are finitely generated as submodules

### 350.1 Subalgebras that are finitely generated as submodules

*Source:* `Mathlib.RingTheory.Finiteness.Subalgebra` (66 lines; 1 definitions/instances, 5 results; Johan Commelin)

## 351. Finitely generated ideals

### 351.1 Finitely generated ideals

*Source:* `Mathlib.RingTheory.Finiteness.Ideal` (113 lines; 0 definitions/instances, 9 results; Johan Commelin)

## 352. Finite modules and types with finitely many elements

### 352.1 Finite modules and types with finitely many elements

*Source:* `Mathlib.RingTheory.Finiteness.Cardinality` (149 lines; 6 definitions/instances, 10 results; Johan Commelin)

## 353. Finite and projective modules

### 353.1 Finite and projective modules

*Source:* `Mathlib.RingTheory.Finiteness.Projective` (40 lines; 0 definitions/instances, 1 results; Johan Commelin)

## 354. Co-finitely generated submodules

### 354.1 Co-finitely generated submodules

*Source:* `Mathlib.RingTheory.Finiteness.Cofinite` (120 lines; 1 definitions/instances, 13 results; Martin Winter)

## 355. Nilpotent maps on finite modules

### 355.1 Nilpotent maps on finite modules

*Source:* `Mathlib.RingTheory.Finiteness.Nilpotent` (70 lines; 0 definitions/instances, 5 results; Johan Commelin)

## 356. Descend finiteness along quotients by nilpotent ideals

### 356.1 Descend finiteness along quotients by nilpotent ideals

*Source:* `Mathlib.RingTheory.Finiteness.NilpotentKer` (67 lines; 0 definitions/instances, 1 results; Andrew Yang)

## 357. Finiteness of quotient modules

### 357.1 Finiteness of quotient modules

*Source:* `Mathlib.RingTheory.Finiteness.Quotient` (43 lines; 4 definitions/instances, 0 results; Anne Baanen, Yongle Hu)

## 358. Smallness properties of modules and algebras

### 358.1 Smallness properties of modules and algebras

*Source:* `Mathlib.RingTheory.Finiteness.Small` (94 lines; 6 definitions/instances, 5 results; Antoine Chambert-Loir, Maria-Inés de Frutos-Fernandez)

## 359. Locality of `Algebra.FiniteType`

### 359.1 Locality of `Algebra.FiniteType`

*Source:* `Mathlib.RingTheory.Finiteness.FiniteTypeLocal` (164 lines; 0 definitions/instances, 4 results; Andrew Yang)

## 360. `Algebra.FinitePresentation` is local

### 360.1 `Algebra.FinitePresentation` is local

*Source:* `Mathlib.RingTheory.Finiteness.FinitePresentationLocal` (148 lines; 1 definitions/instances, 3 results; Christian Merten)

## 361. Finitely presented algebras and finitely presented modules

### 361.1 Finitely presented algebras and finitely presented modules

*Source:* `Mathlib.RingTheory.Finiteness.ModuleFinitePresentation` (98 lines; 1 definitions/instances, 3 results; Christian Merten)

## 362. Descent of finiteness conditions under faithfully flat maps

### 362.1 Descent of finiteness conditions under faithfully flat maps

*Source:* `Mathlib.RingTheory.Finiteness.Descent` (142 lines; 0 definitions/instances, 7 results; Christian Merten)

# Part XLIX. Invariant

## 363. Invariant Extensions of Rings

### 363.1 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Defs` (38 lines; 1 definitions/instances, 0 results; Thomas Browning)

## 364. Invariant Extensions of Rings

### 364.1 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Basic` (597 lines; 9 definitions/instances, 31 results; Thomas Browning)

## 365. Invariant Extensions of Rings and Galois Theory

### 365.1 Invariant Extensions of Rings and Galois Theory

*Source:* `Mathlib.RingTheory.Invariant.Galois` (157 lines; 2 definitions/instances, 6 results; Thomas Browning)

## 366. Invariant Extensions of Rings

### 366.1 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Profinite` (223 lines; 3 definitions/instances, 4 results; Andrew Yang)

# Part L. Valuation

## 367. The basics of valuation theory.

### 367.1 The basics of valuation theory.

*Source:* `Mathlib.RingTheory.Valuation.Basic` (1423 lines; 38 definitions/instances, 186 results; Kevin Buzzard, Johan Commelin, Patrick Massot, Filippo A. E. Nuccio)

## 368. Ring of integers under a given valuation

### 368.1 Ring of integers under a given valuation

*Source:* `Mathlib.RingTheory.Valuation.Integers` (461 lines; 7 definitions/instances, 47 results; Kenny Lau)

## 369. `multiplicity` of a prime in an integral domain as an additive valuation

### 369.1 `multiplicity` of a prime in an integral domain as an additive valuation

*Source:* `Mathlib.RingTheory.Valuation.PrimeMultiplicity` (33 lines; 1 definitions/instances, 1 results; Robert Y. Lewis, Chris Hughes)

## 370. Valuative Rel

### 370.1 Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.ValuativeRel.Basic` (1343 lines; 60 definitions/instances, 134 results; Aaron Liu, Adam Topaz)

- 370.1.1 Remark
- 370.1.2 Projects

### 370.2 Trivial Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.ValuativeRel.Trivial` (89 lines; 1 definitions/instances, 5 results; Yakov Pechersky)

## 371. Extending valuations to a localization

### 371.1 Extending valuations to a localization

*Source:* `Mathlib.RingTheory.Valuation.ExtendToLocalization` (64 lines; 1 definitions/instances, 2 results; Adam Topaz)

## 372. The valuation on a quotient ring

### 372.1 The valuation on a quotient ring

*Source:* `Mathlib.RingTheory.Valuation.Quotient` (123 lines; 4 definitions/instances, 11 results; Kevin Buzzard, Johan Commelin, Patrick Massot)

## 373. Valuation Rings

### 373.1 Valuation Rings

*Source:* `Mathlib.RingTheory.Valuation.ValuationRing` (507 lines; 23 definitions/instances, 22 results; Adam Topaz)

## 374. Ring of integers under a given valuation in a multiplicatively archimedean codomain

### 374.1 Ring of integers under a given valuation in a multiplicatively archimedean codomain

*Source:* `Mathlib.RingTheory.Valuation.Archimedean` (94 lines; 2 definitions/instances, 4 results; Yakov Pechersky)

## 375. Basic lemmas on valuations that are trivial over a base ring

### 375.1 Basic lemmas on valuations that are trivial over a base ring

*Source:* `Mathlib.RingTheory.Valuation.IsTrivialOn` (92 lines; 0 definitions/instances, 3 results; Xavier Généreux, María Inés de Frutos-Fernández)

## 376. Rank one valuations

### 376.1 Rank one valuations

*Source:* `Mathlib.RingTheory.Valuation.RankOne` (278 lines; 12 definitions/instances, 13 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 377. Discrete Valuative Relations

### 377.1 Discrete Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.DiscreteValuativeRel` (80 lines; 0 definitions/instances, 2 results; Yakov Pechersky)

## 378. Valuation of an algebraic element

### 378.1 Valuation of an algebraic element

*Source:* `Mathlib.RingTheory.Valuation.Algebraic` (55 lines; 0 definitions/instances, 1 results; Aaron Liu)

## 379. Minimal polynomials.

### 379.1 Minimal polynomials.

*Source:* `Mathlib.RingTheory.Valuation.Minpoly` (61 lines; 0 definitions/instances, 2 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 380. Integral elements over the ring of integers of a valuation

### 380.1 Integral elements over the ring of integers of a valuation

*Source:* `Mathlib.RingTheory.Valuation.Integral` (93 lines; 1 definitions/instances, 4 results; Kenny Lau, Yakov Pechersky)

## 381. Valuation subrings of a field

### 381.1 Valuation subrings of a field

*Source:* `Mathlib.RingTheory.Valuation.ValuationSubring` (921 lines; 52 definitions/instances, 107 results; Adam Topaz, Junyan Xu, Jack McKoen)

- 381.1.1 Projects
- 381.1.2 Pointwise actions

## 382. Algebra instances

### 382.1 Algebra instances

*Source:* `Mathlib.RingTheory.Valuation.AlgebraInstances` (86 lines; 4 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

## 383. Extension of Valuations

### 383.1 Extension of Valuations

*Source:* `Mathlib.RingTheory.Valuation.Extension` (330 lines; 11 definitions/instances, 26 results; Jiedong Jiang, Bichang Lei, María Inés de Frutos-Fernández, Filippo A. E. Nuccio) · *cites* [bourbaki1989b]

## 384. Ramification groups

### 384.1 Ramification groups

*Source:* `Mathlib.RingTheory.Valuation.RamificationGroup` (57 lines; 4 definitions/instances, 0 results; Michail Karatarakis)

## 385. Valuation subrings are exactly the maximal local subrings

### 385.1 Valuation subrings are exactly the maximal local subrings

*Source:* `Mathlib.RingTheory.Valuation.LocalSubring` (253 lines; 3 definitions/instances, 15 results; Andrew Yang, Yaël Dillies, Javier López-Contreras, Daniel Funck, Junyan Xu)

## 386. Discrete

### 386.1 Discrete Valuations

*Source:* `Mathlib.RingTheory.Valuation.Discrete.Basic` (474 lines; 12 definitions/instances, 36 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio) · *cites* [serre1968]

### 386.2 Discrete valuations have rank one

*Source:* `Mathlib.RingTheory.Valuation.Discrete.RankOne` (103 lines; 2 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 386.2.1 Main definitions and results

### 386.3 Valuations associated to discrete valuation rings

*Source:* `Mathlib.RingTheory.Valuation.Discrete.IsDiscreteValuationRing` (190 lines; 4 definitions/instances, 6 results; María Inés de Frutos-Fernández)

# Part LI. Order Of Vanishing; Perfectoid

## 387. Order Of Vanishing

### 387.1 Order of vanishing

*Source:* `Mathlib.RingTheory.OrderOfVanishing.Basic` (346 lines; 5 definitions/instances, 28 results; Raphael Douglas Giles)

### 387.2 Order of vanishing in Noetherian rings.

*Source:* `Mathlib.RingTheory.OrderOfVanishing.Noetherian` (227 lines; 1 definitions/instances, 19 results; Raphael Douglas Giles)

## 388. Perfectoid

### 388.1 Untilt Function

*Source:* `Mathlib.RingTheory.Perfectoid.Untilt` (83 lines; 1 definitions/instances, 3 results; Jiedong Jiang) · *cites* [MR4446467]

- 388.1.1 Main theorem

### 388.2 Fontaine's θ map

*Source:* `Mathlib.RingTheory.Perfectoid.FontaineTheta` (218 lines; 3 definitions/instances, 11 results; Jiedong Jiang)

- 388.2.1 θ as a ring homomorphism

### 388.3 The de Rham Period Ring $\mathbb{B}_{dR}^+$ and $\mathbb{B}_{dR}$

*Source:* `Mathlib.RingTheory.Perfectoid.BDeRham` (97 lines; 3 definitions/instances, 0 results; Jiedong Jiang)

# Part LII. Spectrum

## 389. Maximal

### 389.1 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Defs` (38 lines; 2 definitions/instances, 0 results; David Kurniadi Angdinata)

### 389.2 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Basic` (58 lines; 3 definitions/instances, 3 results; David Kurniadi Angdinata)

### 389.3 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Localization` (284 lines; 8 definitions/instances, 23 results; David Kurniadi Angdinata)

### 389.4 The Zariski topology on the maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Topology` (57 lines; 2 definitions/instances, 2 results; David Kurniadi Angdinata)

## 390. Prime

### 390.1 Prime spectrum of a commutative (semi)ring as a type

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Defs` (75 lines; 4 definitions/instances, 2 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang)

- 390.1.1 The specialization order

### 390.2 Prime spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Basic` (523 lines; 9 definitions/instances, 64 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang) · *cites* [samuel1967]

- 390.2.1 Conventions
- 390.2.2 Inspiration/contributors

### 390.3 Functoriality of the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.RingHom` (323 lines; 6 definitions/instances, 22 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang)

### 390.4 The Zariski topology on the prime spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Topology` (1455 lines; 27 definitions/instances, 141 results; Johan Commelin)

- 390.4.1 Conventions
- 390.4.2 Inspiration/contributors
- 390.4.3 The specialization order

### 390.5 Constructible sets in the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.ConstructibleSet` (173 lines; 8 definitions/instances, 13 results; Yaël Dillies, Andrew Yang)

### 390.6 `Spec R[X] → Spec R` is an open map

*Source:* `Mathlib.RingTheory.Spectrum.Prime.IsOpenComapC` (82 lines; 1 definitions/instances, 4 results; Damiano Testa)

### 390.7 Lemmas regarding the prime spectrum of tensor products

*Source:* `Mathlib.RingTheory.Spectrum.Prime.TensorProduct` (85 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 390.8 Prime spectra of Noetherian and Artinian rings

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Noetherian` (96 lines; 3 definitions/instances, 3 results; Filippo A. E. Nuccio, Andrew Yang)

### 390.9 The prime spectrum of a Jacobson ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Jacobson` (114 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 390.10 Lemmas about `LTSeries` in the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.LTSeries` (109 lines; 0 definitions/instances, 3 results; Yongle Hu)

### 390.11 Prime spectrum of (multivariate) polynomials

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Polynomial` (235 lines; 0 definitions/instances, 15 results; Andrew Yang)

### 390.12 Chevalley's theorem with complexity bound

*Source:* `Mathlib.RingTheory.Spectrum.Prime.ChevalleyComplexity` (906 lines; 12 definitions/instances, 22 results; Yaël Dillies, Andrew Yang)

- 390.12.1 Sketch proof
- 390.12.2 Main reference
- 390.12.3 The `C : R → R[X]` case
- 390.12.4 The `C : R → R[X₁, ..., Xₘ]` case
- 390.12.5 The general `f : R[Y₁, ..., Yₙ] → R[X₁, ..., Xₘ]` case

### 390.13 Chevalley's theorem

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Chevalley` (109 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 390.14 Purely inseparable extensions are universal homeomorphisms

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Homeomorph` (93 lines; 0 definitions/instances, 3 results; Christian Merten, Junyan Xu)

### 390.15 Subsets of prime spectra related to modules

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Module` (57 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 390.16 The free locus of a module

*Source:* `Mathlib.RingTheory.Spectrum.Prime.FreeLocus` (399 lines; 2 definitions/instances, 32 results; Andrew Yang)

- 390.16.1 Main definitions and results

# Part LIII. Grassmannians

## 391. Grassmannians

### 391.1 Grassmannians

*Source:* `Mathlib.RingTheory.Grassmannian` (198 lines; 6 definitions/instances, 5 results; Kenny Lau) · *cites* [grothendieck-1971]

# Part LIV. Adic Completion

## 392. Completion of a module with respect to an ideal.

### 392.1 Completion of a module with respect to an ideal.

*Source:* `Mathlib.RingTheory.AdicCompletion.Basic` (920 lines; 51 definitions/instances, 82 results; Kenny Lau, Judith Ludwig, Christian Merten, Jiedong Jiang)

## 393. Connection between adic properties and topological properties

### 393.1 Connection between adic properties and topological properties

*Source:* `Mathlib.RingTheory.AdicCompletion.Topology` (102 lines; 0 definitions/instances, 6 results; Andrew Yang)

## 394. Algebra instance on adic completion

### 394.1 Algebra instance on adic completion

*Source:* `Mathlib.RingTheory.AdicCompletion.Algebra` (492 lines; 32 definitions/instances, 38 results; Judith Ludwig, Christian Merten)

## 395. Lift of ring homomorphisms to adic completions

### 395.1 Lift of ring homomorphisms to adic completions

*Source:* `Mathlib.RingTheory.AdicCompletion.RingHom` (194 lines; 3 definitions/instances, 12 results; Jiedong Jiang)

## 396. Functoriality of adic completions

### 396.1 Functoriality of adic completions

*Source:* `Mathlib.RingTheory.AdicCompletion.Functoriality` (468 lines; 10 definitions/instances, 34 results; Judith Ludwig, Christian Merten)

- 396.1.1 Adic completion in families

## 397. Exactness of adic completion

### 397.1 Exactness of adic completion

*Source:* `Mathlib.RingTheory.AdicCompletion.Exactness` (206 lines; 4 definitions/instances, 3 results; Judith Ludwig, Christian Merten)

## 398. Completeness of the Adic Completion for Finitely Generated Ideals

### 398.1 Completeness of the Adic Completion for Finitely Generated Ideals

*Source:* `Mathlib.RingTheory.AdicCompletion.Completeness` (231 lines; 5 definitions/instances, 11 results; Bingyu Xia)

## 399. Adic completion as tensor product

### 399.1 Adic completion as tensor product

*Source:* `Mathlib.RingTheory.AdicCompletion.AsTensorProduct` (382 lines; 7 definitions/instances, 19 results; Judith Ludwig, Christian Merten)

- 399.1.1 Noetherian case

## 400. Hausdorff-ness for Noetherian rings

### 400.1 Hausdorff-ness for Noetherian rings

*Source:* `Mathlib.RingTheory.AdicCompletion.Noetherian` (52 lines; 2 definitions/instances, 4 results; Andrew Yang)

## 401. Basic Properties of Complete Local Ring

### 401.1 Basic Properties of Complete Local Ring

*Source:* `Mathlib.RingTheory.AdicCompletion.LocalRing` (203 lines; 3 definitions/instances, 12 results; Nailin Guan)

# Part LV. Flat

## 402. Flat modules

### 402.1 Flat modules

*Source:* `Mathlib.RingTheory.Flat.Basic` (665 lines; 12 definitions/instances, 53 results; Johan Commelin, Jujian Zhang, Yongle Hu) · *cites* [Katsov2004], [KatsovNam2011]

- 402.1.1 Main declaration
- 402.1.2 Flatness over a semiring
- 402.1.3 Flatness over a ring

## 403. Base change along flat modules preserves equalizers

### 403.1 Base change along flat modules preserves equalizers

*Source:* `Mathlib.RingTheory.Flat.Equalizer` (382 lines; 14 definitions/instances, 21 results; Christian Merten)

## 404. Lemmas about `IsBaseChange` under exact sequences

### 404.1 Lemmas about `IsBaseChange` under exact sequences

*Source:* `Mathlib.RingTheory.Flat.IsBaseChange` (64 lines; 0 definitions/instances, 1 results; Jingting Wang, Nailin Guan)

## 405. Flatness is stable under composition and base change

### 405.1 Flatness is stable under composition and base change

*Source:* `Mathlib.RingTheory.Flat.Stability` (131 lines; 3 definitions/instances, 5 results; Christian Merten)

- 405.1.1 Composition
- 405.1.2 Base change

## 406. Flatness and localization

### 406.1 Flatness and localization

*Source:* `Mathlib.RingTheory.Flat.Localization` (135 lines; 2 definitions/instances, 8 results; Junyan Xu)

## 407. Flat modules in domains

### 407.1 Flat modules in domains

*Source:* `Mathlib.RingTheory.Flat.Domain` (83 lines; 0 definitions/instances, 3 results; Andrew Yang)

## 408. Flat modules

### 408.1 Flat modules

*Source:* `Mathlib.RingTheory.Flat.Tensor` (100 lines; 0 definitions/instances, 8 results; Johan Commelin, Jujian Zhang) · *cites* [Lambek_1964]

## 409. The equational criterion for flatness

### 409.1 The equational criterion for flatness

*Source:* `Mathlib.RingTheory.Flat.EquationalCriterion` (291 lines; 1 definitions/instances, 14 results; Mitchell Lee, Junyan Xu)

## 410. Tensoring with a flat module is an exact functor

### 410.1 Tensoring with a flat module is an exact functor

*Source:* `Mathlib.RingTheory.Flat.CategoryTheory` (93 lines; 2 definitions/instances, 6 results; Jujian Zhang)

## 411. Faithfully Flat

### 411.1 Faithfully flat modules

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Basic` (676 lines; 9 definitions/instances, 42 results; Judith Ludwig, Florent Schaffhauser, Yunzhou Xie, Jujian Zhang)

- 411.1.1 Main declaration
- 411.1.2 Faithfully flat modules and exact sequences
- 411.1.3 Faithfully flat modules and linear maps

### 411.2 Properties of faithfully flat algebras

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Algebra` (170 lines; 4 definitions/instances, 9 results; Christian Merten, Yi Song, Sihan Su)

### 411.3 Properties satisfying faithfully flat descent for rings

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Descent` (76 lines; 0 definitions/instances, 6 results; Christian Merten)

## 412. A finite flat module `M` is locally free if `rankAtStalk M` is constant

### 412.1 A finite flat module `M` is locally free if `rankAtStalk M` is constant

*Source:* `Mathlib.RingTheory.Flat.LocallyFree` (68 lines; 0 definitions/instances, 2 results; Yongle Hu)

## 413. Relationships between flatness and torsionfreeness.

### 413.1 Relationships between flatness and torsionfreeness.

*Source:* `Mathlib.RingTheory.Flat.TorsionFree` (153 lines; 2 definitions/instances, 6 results; Matthew Jasper, Kevin Buzzard)

## 414. Results for the rank of a finite flat algebra

### 414.1 Results for the rank of a finite flat algebra

*Source:* `Mathlib.RingTheory.Flat.Rank` (188 lines; 1 definitions/instances, 13 results; Christian Merten)

# Part LVI. The Picard group of a commutative ring; Frobenius elements

## 415. The Picard group of a commutative ring

### 415.1 The Picard group of a commutative ring

*Source:* `Mathlib.RingTheory.PicardGroup` (933 lines; 56 definitions/instances, 67 results; Junyan Xu) · *cites* [RobertsSingh1993], [Weibel2013], [BorgerJun2024]

## 416. Frobenius elements

### 416.1 Frobenius elements

*Source:* `Mathlib.RingTheory.Frobenius` (288 lines; 5 definitions/instances, 20 results; Andrew Yang)

# Part LVII. Krull Dimension

## 417. Krull dimensions of (commutative) rings

### 417.1 Krull dimensions of (commutative) rings

*Source:* `Mathlib.RingTheory.KrullDimension.Basic` (211 lines; 5 definitions/instances, 32 results; Fangming Li, Jujian Zhang)

## 418. The Krull dimension of a field

### 418.1 The Krull dimension of a field

*Source:* `Mathlib.RingTheory.KrullDimension.Field` (30 lines; 0 definitions/instances, 2 results; Fangming Li, Jujian Zhang)

## 419. Krull dimension and non-zero-divisors

### 419.1 Krull dimension and non-zero-divisors

*Source:* `Mathlib.RingTheory.KrullDimension.NonZeroDivisors` (132 lines; 0 definitions/instances, 9 results; Andrew Yang)

## 420. Zero-dimensional rings

### 420.1 Zero-dimensional rings

*Source:* `Mathlib.RingTheory.KrullDimension.Zero` (206 lines; 2 definitions/instances, 22 results; Andrew Yang)

## 421. The Krull dimension of a local ring

### 421.1 The Krull dimension of a local ring

*Source:* `Mathlib.RingTheory.KrullDimension.LocalRing` (51 lines; 0 definitions/instances, 1 results; Jingting Wang)

## 422. The Krull dimension of a principal ideal domain

### 422.1 The Krull dimension of a principal ideal domain

*Source:* `Mathlib.RingTheory.KrullDimension.PID` (59 lines; 1 definitions/instances, 2 results; Jingting Wang)

## 423. Krull dimension of polynomial ring

### 423.1 Krull dimension of polynomial ring

*Source:* `Mathlib.RingTheory.KrullDimension.Polynomial` (142 lines; 0 definitions/instances, 7 results; Jingting Wang, Sihan Su, Yi Song, Christian Merten)

## 424. Krull Dimension of Module

### 424.1 Krull Dimension of Module

*Source:* `Mathlib.RingTheory.KrullDimension.Module` (107 lines; 1 definitions/instances, 12 results; Nailin Guan)

## 425. Krull Dimension of quotient regular sequence

### 425.1 Krull Dimension of quotient regular sequence

*Source:* `Mathlib.RingTheory.KrullDimension.Regular` (204 lines; 0 definitions/instances, 17 results; Nailin Guan, Yongle Hu)

# Part LVIII. Regular Local Ring

## 426. Regular Local Ring

### 426.1 Regular local rings

*Source:* `Mathlib.RingTheory.RegularLocalRing.Defs` (133 lines; 4 definitions/instances, 7 results; Nailin Guan)

- 426.1.1 Main definitions and results

### 426.2 Polynomial over Regular Ring

*Source:* `Mathlib.RingTheory.RegularLocalRing.Polynomial` (113 lines; 2 definitions/instances, 1 results; Nailin Guan)

# Part LIX. Local Properties

## 427. Local properties of modules and submodules

### 427.1 Local properties of modules and submodules

*Source:* `Mathlib.RingTheory.LocalProperties.Submodule` (215 lines; 0 definitions/instances, 22 results; Andrew Yang, David Swinarski)

## 428. Local properties about linear maps

### 428.1 Local properties about linear maps

*Source:* `Mathlib.RingTheory.LocalProperties.Exactness` (334 lines; 0 definitions/instances, 24 results; Sihan Su, Yongle Hu, Yi Song)

## 429. `Module.FinitePresentation` is a local property

### 429.1 `Module.FinitePresentation` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.FinitePresentation` (58 lines; 0 definitions/instances, 2 results; Sihan Su, Yongle Hu, Yi Song)

## 430. Being projective is a local property

### 430.1 Being projective is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Projective` (185 lines; 2 definitions/instances, 7 results; Andrew Yang, David Swinarski)

## 431. Local properties of commutative rings

### 431.1 Local properties of commutative rings

*Source:* `Mathlib.RingTheory.LocalProperties.Basic` (589 lines; 16 definitions/instances, 36 results; Andrew Yang)

- 431.1.1 Naming Conventions

## 432. `IsReduced` is a local property

### 432.1 `IsReduced` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Reduced` (60 lines; 1 definitions/instances, 2 results; Andrew Yang)

## 433. Being injective is a local property

### 433.1 Being injective is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Injective` (135 lines; 0 definitions/instances, 3 results; Nailin Guan)

## 434. `IsIntegrallyClosed` is a local property

### 434.1 `IsIntegrallyClosed` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.IntegrallyClosed` (95 lines; 0 definitions/instances, 7 results; Yongle Hu)

## 435. The Projective Dimension Equal to Supremum over Localizations

### 435.1 The Projective Dimension Equal to Supremum over Localizations

*Source:* `Mathlib.RingTheory.LocalProperties.ProjectiveDimension` (175 lines; 1 definitions/instances, 6 results; Nailin Guan)

## 436. Local properties for semilocal rings

### 436.1 Local properties for semilocal rings

*Source:* `Mathlib.RingTheory.LocalProperties.Semilocal` (145 lines; 0 definitions/instances, 6 results; Yiming Fu)

## 437. Relation of Injective Dimension with Localizations

### 437.1 Relation of Injective Dimension with Localizations

*Source:* `Mathlib.RingTheory.LocalProperties.InjectiveDimension` (179 lines; 1 definitions/instances, 6 results; Nailin Guan)

## 438. `Module.Invertible` is a local property

### 438.1 `Module.Invertible` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Invertible` (112 lines; 0 definitions/instances, 3 results; Yongle Hu)

# Part LX. Trace

## 439. Trace

### 439.1 Trace for (finite) ring extensions.

*Source:* `Mathlib.RingTheory.Trace.Defs` (189 lines; 2 definitions/instances, 16 results; Anne Baanen)

### 439.2 Trace for (finite) ring extensions.

*Source:* `Mathlib.RingTheory.Trace.Basic` (649 lines; 4 definitions/instances, 47 results; Anne Baanen)

### 439.3 The trace map on quotients and localizations

*Source:* `Mathlib.RingTheory.Trace.Quotient` (110 lines; 0 definitions/instances, 3 results; Andrew Yang, Riccardo Brasca)

# Part LXI. Regular

## 440. Categorical constructions for `IsSMulRegular`

### 440.1 Categorical constructions for `IsSMulRegular`

*Source:* `Mathlib.RingTheory.Regular.Category` (54 lines; 2 definitions/instances, 4 results; Jingting Wang, Wanyi He, Nailin Guan)

## 441. Lemmas about the `IsSMulRegular` Predicate

### 441.1 Lemmas about the `IsSMulRegular` Predicate

*Source:* `Mathlib.RingTheory.Regular.IsSMulRegular` (187 lines; 0 definitions/instances, 19 results; Brendan Murphy)

## 442. Freeness of `QuotSMulTop` by a regular element

### 442.1 Freeness of `QuotSMulTop` by a regular element

*Source:* `Mathlib.RingTheory.Regular.Free` (70 lines; 1 definitions/instances, 1 results; Nailin Guan)

## 443. Regular sequences and weakly regular sequences

### 443.1 Regular sequences and weakly regular sequences

*Source:* `Mathlib.RingTheory.Regular.RegularSequence` (727 lines; 13 definitions/instances, 46 results; Brendan Murphy)

## 444. `RingTheory.Sequence.IsWeaklyRegular` is stable under flat base change

### 444.1 `RingTheory.Sequence.IsWeaklyRegular` is stable under flat base change

*Source:* `Mathlib.RingTheory.Regular.Flat` (101 lines; 0 definitions/instances, 8 results; Yongle Hu, Nailin Guan)

## 445. Hom(N,M) is subsingleton iff there exists a smul regular element of M in ann(N)

### 445.1 Hom(N,M) is subsingleton iff there exists a smul regular element of M in ann(N)

*Source:* `Mathlib.RingTheory.Regular.LinearMap` (113 lines; 0 definitions/instances, 2 results; Nailin Guan, Yi Song)

## 446. ProjectiveDimension of quotient by regular element

### 446.1 ProjectiveDimension of quotient by regular element

*Source:* `Mathlib.RingTheory.Regular.ProjectiveDimension` (184 lines; 0 definitions/instances, 4 results; Nailin Guan)

# Part LXII. Depth; Quasi Finite; Algebraic Zariski's Main Theorem

## 447. Depth

### 447.1 The Rees theorem

*Source:* `Mathlib.RingTheory.Depth.Rees` (185 lines; 0 definitions/instances, 4 results; Nailin Guan)

### 447.2 The Definition of Depth

*Source:* `Mathlib.RingTheory.Depth.Basic` (426 lines; 3 definitions/instances, 32 results; Nailin Guan) · *cites* [brunsHerzog1998]

- 447.2.1 Main definition and results

## 448. Quasi Finite

### 448.1 Quasi-finite algebras

*Source:* `Mathlib.RingTheory.QuasiFinite.Basic` (591 lines; 14 definitions/instances, 30 results; Andrew Yang)

- 448.1.1 Main definition and results

### 448.2 Weakly Quasi-finite primes

*Source:* `Mathlib.RingTheory.QuasiFinite.Weakly` (272 lines; 3 definitions/instances, 9 results; Andrew Yang)

### 448.3 Quasi-finite primes in polynomial algebras

*Source:* `Mathlib.RingTheory.QuasiFinite.Polynomial` (97 lines; 0 definitions/instances, 6 results; Andrew Yang)

## 449. Algebraic Zariski's Main Theorem

### 449.1 Algebraic Zariski's Main Theorem

*Source:* `Mathlib.RingTheory.ZariskisMainTheorem` (772 lines; 1 definitions/instances, 28 results; Andrew Yang)

- 449.1.1 Main definitions and statements

# Part LXIII. Local Ring

## 450. Local rings

### 450.1 Local rings

*Source:* `Mathlib.RingTheory.LocalRing.Defs` (36 lines; 1 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

## 451. Subrings of local rings

### 451.1 Subrings of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Subring` (52 lines; 0 definitions/instances, 3 results; Michal Staromiejski)

## 452. Local rings

### 452.1 Local rings

*Source:* `Mathlib.RingTheory.LocalRing.Basic` (142 lines; 3 definitions/instances, 12 results; Kenny Lau, Chris Hughes, Mario Carneiro)

## 453. Maximal Ideal

### 453.1 Maximal ideal of local rings

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Defs` (36 lines; 1 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 453.2 Maximal ideal of local rings

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Basic` (140 lines; 2 definitions/instances, 16 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 453.3 Lemmas about square of maximal ideal of local ring

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Square` (45 lines; 0 definitions/instances, 3 results; Nailin Guan)

## 454. Non-local rings

### 454.1 Non-local rings

*Source:* `Mathlib.RingTheory.LocalRing.NonLocalRing` (94 lines; 0 definitions/instances, 5 results; Michal Staromiejski)

## 455. Local rings homomorphisms

### 455.1 Local rings homomorphisms

*Source:* `Mathlib.RingTheory.LocalRing.RingHom.Basic` (170 lines; 2 definitions/instances, 16 results; Kenny Lau, Chris Hughes, Mario Carneiro)

## 456. Local Ring Properties of Equalizers and Pullbacks

### 456.1 Local Ring Properties of Equalizers and Pullbacks

*Source:* `Mathlib.RingTheory.LocalRing.Pullback` (156 lines; 8 definitions/instances, 12 results; Bingyu Xia)

## 457. Local subrings of fields

### 457.1 Local subrings of fields

*Source:* `Mathlib.RingTheory.LocalRing.LocalSubring` (129 lines; 12 definitions/instances, 4 results; Andrew Yang, Yaël Dillies, Javier López-Contreras)

## 458. Lengths along extensions of local rings

### 458.1 Lengths along extensions of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Length` (130 lines; 0 definitions/instances, 4 results; Thomas Browning)

## 459. Residue Field

### 459.1 Residue Field of local rings

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Defs` (42 lines; 3 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 459.2 Residue Field of local rings

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Basic` (279 lines; 21 definitions/instances, 24 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 459.3 The residue field of a prime ideal

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Ideal` (257 lines; 19 definitions/instances, 17 results; Andrew Yang)

### 459.4 Instances on residue fields

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Instances` (105 lines; 7 definitions/instances, 1 results; Andrew Yang)

### 459.5 The fiber of a ring homomorphism at a prime ideal

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Fiber` (231 lines; 11 definitions/instances, 3 results; Jingting Wang, Junyan Xu, Andrew Yang)

### 459.6 Separable residue field extensions

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Separable` (137 lines; 5 definitions/instances, 2 results; Xavier Roblot)

### 459.7 Residue field of primes in polynomial algebras

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Polynomial` (156 lines; 2 definitions/instances, 5 results; Andrew Yang)

## 460. Quotients of local rings

### 460.1 Quotients of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Quotient` (140 lines; 2 definitions/instances, 6 results; Andrew Yang, Riccardo Brasca)

## 461. Finite modules over local rings

### 461.1 Finite modules over local rings

*Source:* `Mathlib.RingTheory.LocalRing.Module` (425 lines; 0 definitions/instances, 18 results; Andrew Yang)

## 462. Étale extensions of local rings

### 462.1 Étale extensions of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Etale` (151 lines; 0 definitions/instances, 5 results; Bianca Viray, Bryan Boehnke, Grant Yang, George Peykanu, Tianshuo Wang)

- 462.1.1 Key intermediate results

# Part LXIV. Totally split algebras

## 463. Totally split algebras

### 463.1 Totally split algebras

*Source:* `Mathlib.RingTheory.TotallySplit` (215 lines; 9 definitions/instances, 6 results; Christian Merten)

# Part LXV. Ring Hom

## 464. Meta properties of injective ring homomorphisms

### 464.1 Meta properties of injective ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Injective` (28 lines; 0 definitions/instances, 2 results; Andrew Yang, Qi Ge, Christian Merten)

## 465. Standard Open Immersion

### 465.1 Standard Open Immersion

*Source:* `Mathlib.RingTheory.RingHom.OpenImmersion` (148 lines; 5 definitions/instances, 16 results; Kenny Lau)

## 466. The meta properties of surjective ring homomorphisms.

### 466.1 The meta properties of surjective ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Surjective` (96 lines; 0 definitions/instances, 6 results; Andrew Yang)

## 467. Target local closure of ring homomorphism properties

### 467.1 Target local closure of ring homomorphism properties

*Source:* `Mathlib.RingTheory.RingHom.Locally` (379 lines; 1 definitions/instances, 18 results; Christian Merten)

## 468. Meta properties of essentially of finite type ring homomorphisms

### 468.1 Meta properties of essentially of finite type ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.EssFiniteType` (63 lines; 0 definitions/instances, 8 results; Christian Merten)

## 469. Meta properties of bijective ring homomorphisms

### 469.1 Meta properties of bijective ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Bijective` (50 lines; 0 definitions/instances, 5 results; Christian Merten)

## 470. The meta properties of finite ring homomorphisms.

### 470.1 The meta properties of finite ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Finite` (130 lines; 0 definitions/instances, 7 results; Andrew Yang)

## 471. The meta properties of finite-type ring homomorphisms.

### 471.1 The meta properties of finite-type ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.FiniteType` (100 lines; 0 definitions/instances, 9 results; Andrew Yang)

## 472. The meta properties of integral ring homomorphisms.

### 472.1 The meta properties of integral ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Integral` (71 lines; 0 definitions/instances, 4 results; Andrew Yang)

## 473. The meta properties of finitely-presented ring homomorphisms.

### 473.1 The meta properties of finitely-presented ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.FinitePresentation` (81 lines; 0 definitions/instances, 7 results; Christian Merten)

## 474. Flat ring homomorphisms

### 474.1 Flat ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Flat` (275 lines; 3 definitions/instances, 25 results; Christian Merten)

## 475. Faithfully flat ring maps

### 475.1 Faithfully flat ring maps

*Source:* `Mathlib.RingTheory.RingHom.FaithfullyFlat` (84 lines; 1 definitions/instances, 9 results; Christian Merten, Joël Riou)

## 476. The meta properties of quasi-finite ring homomorphisms.

### 476.1 The meta properties of quasi-finite ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.QuasiFinite` (136 lines; 2 definitions/instances, 13 results; Andrew Yang)

## 477. Purely inseparable ring homomorphisms

### 477.1 Purely inseparable ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.PurelyInseparable` (60 lines; 1 definitions/instances, 4 results; Justus Springer)

## 478. The meta properties of unramified ring homomorphisms.

### 478.1 The meta properties of unramified ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Unramified` (129 lines; 1 definitions/instances, 13 results; Andrew Yang)

## 479. Smooth ring homomorphisms

### 479.1 Smooth ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Smooth` (161 lines; 2 definitions/instances, 23 results; Andrew Yang)

## 480. Étale ring homomorphisms

### 480.1 Étale ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Etale` (95 lines; 1 definitions/instances, 14 results; Christian Merten)

## 481. Standard smooth ring homomorphisms

### 481.1 Standard smooth ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.StandardSmooth` (265 lines; 2 definitions/instances, 24 results; Christian Merten)

- 481.1.1 Notes

## 482. Smooth is locally standard smooth

### 482.1 Smooth is locally standard smooth

*Source:* `Mathlib.RingTheory.RingHom.LocallyStandardSmooth` (59 lines; 0 definitions/instances, 4 results; Christian Merten)

# Part LXVI. Localization

## 483. Localizations of commutative rings

### 483.1 Localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Defs` (945 lines; 16 definitions/instances, 126 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

- 483.1.1 Constructing a localization at a given submonoid

## 484. Integer elements of a localization

### 484.1 Integer elements of a localization

*Source:* `Mathlib.RingTheory.Localization.Integer` (169 lines; 5 definitions/instances, 14 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 485. Localizations of commutative rings

### 485.1 Localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Basic` (722 lines; 17 definitions/instances, 49 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 486. Localization and submonoid saturation

### 486.1 Localization and submonoid saturation

*Source:* `Mathlib.RingTheory.Localization.Saturation` (52 lines; 0 definitions/instances, 5 results; Kenny Lau)

## 487. Fraction ring / fraction field Frac(R) as localization

### 487.1 Fraction ring / fraction field Frac(R) as localization

*Source:* `Mathlib.RingTheory.Localization.FractionRing` (828 lines; 32 definitions/instances, 69 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 488. Modules / vector spaces over localizations / fraction fields

### 488.1 Modules / vector spaces over localizations / fraction fields

*Source:* `Mathlib.RingTheory.Localization.Module` (371 lines; 9 definitions/instances, 26 results; Junyan Xu, Anne Baanen)

## 489. Numerator and denominator in a localization

### 489.1 Numerator and denominator in a localization

*Source:* `Mathlib.RingTheory.Localization.NumDen` (174 lines; 2 definitions/instances, 17 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 490. Cardinality of localizations

### 490.1 Cardinality of localizations

*Source:* `Mathlib.RingTheory.Localization.Cardinality` (105 lines; 0 definitions/instances, 8 results; Eric Rodriguez)

## 491. Ideals in localizations of commutative rings

### 491.1 Ideals in localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Ideal` (408 lines; 7 definitions/instances, 25 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 492. Ring-theoretic fractions in `ℚ`

### 492.1 Ring-theoretic fractions in `ℚ`

*Source:* `Mathlib.RingTheory.Localization.Rat` (41 lines; 0 definitions/instances, 4 results; Ruben Van de Velde)

## 493. Submonoid of inverses

### 493.1 Submonoid of inverses

*Source:* `Mathlib.RingTheory.Localization.InvSubmonoid` (129 lines; 4 definitions/instances, 10 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 494. Submodules in localizations of commutative rings

### 494.1 Submodules in localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Submodule` (207 lines; 2 definitions/instances, 21 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 495. Away

### 495.1 Localizations away from an element

*Source:* `Mathlib.RingTheory.Localization.Away.Basic` (755 lines; 21 definitions/instances, 59 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 495.2 More lemmas on localization away

*Source:* `Mathlib.RingTheory.Localization.Away.Lemmas` (97 lines; 1 definitions/instances, 4 results; Christian Merten)

### 495.3 Localization away from `r` and adjoining an inverse

*Source:* `Mathlib.RingTheory.Localization.Away.AdjoinRoot` (63 lines; 3 definitions/instances, 3 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 496. Localized Module

### 496.1 Localized Module

*Source:* `Mathlib.RingTheory.Localization.BaseChange` (482 lines; 22 definitions/instances, 26 results; Andrew Yang, Jujian Zhang)

## 497. Localization of algebra maps

### 497.1 Localization of algebra maps

*Source:* `Mathlib.RingTheory.Localization.Algebra` (188 lines; 5 definitions/instances, 12 results; Christian Merten)

- 497.1.1 Implementation detail

## 498. Integral and algebraic elements of a fraction field

### 498.1 Integral and algebraic elements of a fraction field

*Source:* `Mathlib.RingTheory.Localization.Integral` (589 lines; 1 definitions/instances, 32 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 499. Localizing a product of commutative rings

### 499.1 Localizing a product of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Pi` (110 lines; 1 definitions/instances, 5 results; Madison Crim)

## 500. Field/algebra norm / trace and localization

### 500.1 Field/algebra norm / trace and localization

*Source:* `Mathlib.RingTheory.Localization.NormTrace` (120 lines; 0 definitions/instances, 6 results; Anne Baanen)

## 501. At Prime

### 501.1 Localizations of commutative rings at the complement of a prime ideal

*Source:* `Mathlib.RingTheory.Localization.AtPrime.Basic` (704 lines; 25 definitions/instances, 42 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 501.2 Primes in an extension of localization at prime

*Source:* `Mathlib.RingTheory.Localization.AtPrime.Extension` (254 lines; 2 definitions/instances, 13 results; Xavier Roblot)

- 501.2.1 Main definitions and results

## 502. Localizations of localizations

### 502.1 Localizations of localizations

*Source:* `Mathlib.RingTheory.Localization.LocalizationLocalization` (301 lines; 9 definitions/instances, 13 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

## 503. Localizations of domains as subalgebras of the fraction field.

### 503.1 Localizations of domains as subalgebras of the fraction field.

*Source:* `Mathlib.RingTheory.Localization.AsSubring` (150 lines; 10 definitions/instances, 5 results; Adam Topaz, Junyan Xu)

## 504. Finiteness properties under localization

### 504.1 Finiteness properties under localization

*Source:* `Mathlib.RingTheory.Localization.Finiteness` (336 lines; 3 definitions/instances, 15 results; Christian Merten)

## 505. Free modules and localization

### 505.1 Free modules and localization

*Source:* `Mathlib.RingTheory.Localization.Free` (94 lines; 0 definitions/instances, 2 results; Andrew Yang)

# Part LXVII. Etale

## 506. Étale morphisms

### 506.1 Étale morphisms

*Source:* `Mathlib.RingTheory.Etale.Basic` (297 lines; 15 definitions/instances, 21 results; Andrew Yang)

## 507. Formal-étaleness of finite products of rings

### 507.1 Formal-étaleness of finite products of rings

*Source:* `Mathlib.RingTheory.Etale.Pi` (41 lines; 2 definitions/instances, 1 results; Andrew Yang)

## 508. The differential module and étale algebras

### 508.1 The differential module and étale algebras

*Source:* `Mathlib.RingTheory.Etale.Kaehler` (389 lines; 8 definitions/instances, 5 results; Andrew Yang)

## 509. Standard etale maps

### 509.1 Standard etale maps

*Source:* `Mathlib.RingTheory.Etale.StandardEtale` (451 lines; 24 definitions/instances, 20 results; Andrew Yang)

## 510. Etale locus of an algebra

### 510.1 Etale locus of an algebra

*Source:* `Mathlib.RingTheory.Etale.Locus` (117 lines; 2 definitions/instances, 10 results; Andrew Yang)

## 511. Étale algebras over fields

### 511.1 Étale algebras over fields

*Source:* `Mathlib.RingTheory.Etale.Field` (287 lines; 2 definitions/instances, 9 results; Andrew Yang)

## 512. Weakly étale algebras

### 512.1 Weakly étale algebras

*Source:* `Mathlib.RingTheory.Etale.Weakly` (99 lines; 3 definitions/instances, 2 results; Christian Merten)

## 513. Etale descends along faithfully flat ring maps

### 513.1 Etale descends along faithfully flat ring maps

*Source:* `Mathlib.RingTheory.Etale.Descent` (109 lines; 0 definitions/instances, 7 results; Christian Merten)

## 514. Category of finite étale `R`-algebras

### 514.1 Category of finite étale `R`-algebras

*Source:* `Mathlib.RingTheory.Etale.Finite` (194 lines; 21 definitions/instances, 0 results; Christian Merten)

## 515. Etale local structure of finite maps

### 515.1 Etale local structure of finite maps

*Source:* `Mathlib.RingTheory.Etale.QuasiFinite` (632 lines; 1 definitions/instances, 11 results; Andrew Yang)

# Part LXVIII. Ramification Inertia

## 516. Ramification Inertia

### 516.1 Inertia degree

*Source:* `Mathlib.RingTheory.RamificationInertia.Inertia` (223 lines; 1 definitions/instances, 17 results; Thomas Browning)

### 516.2 Ramification index

*Source:* `Mathlib.RingTheory.RamificationInertia.Ramification` (353 lines; 1 definitions/instances, 24 results; Thomas Browning)

### 516.3 Ramification index and inertia degree

*Source:* `Mathlib.RingTheory.RamificationInertia.Basic` (93 lines; 0 definitions/instances, 3 results; Thomas Browning)

# Part LXIX. Ideal

## 517. Ideals over a ring, and 28 further short topics

### 517.1 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Defs` (176 lines; 6 definitions/instances, 18 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.2 Big operators for ideals

*Source:* `Mathlib.RingTheory.Ideal.BigOperators` (36 lines; 0 definitions/instances, 1 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.3 The lattice of ideals in a ring

*Source:* `Mathlib.RingTheory.Ideal.Lattice` (121 lines; 3 definitions/instances, 13 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.4 Prime ideals

*Source:* `Mathlib.RingTheory.Ideal.Prime` (195 lines; 4 definitions/instances, 25 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.5 Ideals generated by a set of elements

*Source:* `Mathlib.RingTheory.Ideal.Span` (379 lines; 4 definitions/instances, 74 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.6 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Maximal` (298 lines; 4 definitions/instances, 26 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.7 The set of non-invertible elements of a monoid

*Source:* `Mathlib.RingTheory.Ideal.Nonunits` (115 lines; 1 definitions/instances, 15 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.8 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Basic` (318 lines; 5 definitions/instances, 23 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 517.9 More operations on modules and ideals

*Source:* `Mathlib.RingTheory.Ideal.Operations` (1388 lines; 17 definitions/instances, 199 results; Kenny Lau)

### 517.10 Augmentation ideals

*Source:* `Mathlib.RingTheory.Ideal.IsAugmentation` (47 lines; 1 definitions/instances, 2 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 517.11 Lemmas for action of ideals on submodules of `Finsupp`

*Source:* `Mathlib.RingTheory.Ideal.Finsupp` (26 lines; 0 definitions/instances, 1 results; Nailin Guan)

### 517.12 The basis of ideals

*Source:* `Mathlib.RingTheory.Ideal.Basis` (68 lines; 1 definitions/instances, 4 results; Anne Baanen)

### 517.13 Maps on modules and ideals

*Source:* `Mathlib.RingTheory.Ideal.Maps` (1358 lines; 26 definitions/instances, 180 results; Kenny Lau)

### 517.14 Ideals in product rings

*Source:* `Mathlib.RingTheory.Ideal.Prod` (218 lines; 3 definitions/instances, 24 results; Markus Himmel)

### 517.15 Pointwise instances on `Ideal`s

*Source:* `Mathlib.RingTheory.Ideal.Pointwise` (245 lines; 9 definitions/instances, 23 results; Eric Wieser)

### 517.16 Lemmas on idempotent finitely generated ideals

*Source:* `Mathlib.RingTheory.Ideal.IdempotentFG` (52 lines; 0 definitions/instances, 2 results; Mario Carneiro, Kevin Buzzard)

### 517.17 The colon ideal

*Source:* `Mathlib.RingTheory.Ideal.Colon` (185 lines; 2 definitions/instances, 28 results; Kenny Lau)

### 517.18 Oka predicates

*Source:* `Mathlib.RingTheory.Ideal.Oka` (84 lines; 1 definitions/instances, 3 results; Anthony Fernandes, Marc Robin) · *cites* [lam_reyes_2009]

### 517.19 Primary ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrimary` (80 lines; 1 definitions/instances, 7 results; Kenny Lau, Yakov Pechersky)

### 517.20 Principal Ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrincipal` (212 lines; 8 definitions/instances, 17 results; Xavier Roblot)

- 517.20.1 Main definitions and results

### 517.21 Prime ideals in ℕ and ℤ

*Source:* `Mathlib.RingTheory.Ideal.NatInt` (111 lines; 1 definitions/instances, 9 results; Junyan Xu)

### 517.22 The module `I ⧸ I ^ 2`

*Source:* `Mathlib.RingTheory.Ideal.Cotangent` (444 lines; 17 definitions/instances, 38 results; Andrew Yang)

### 517.23 Base change of cotangent spaces

*Source:* `Mathlib.RingTheory.Ideal.CotangentBaseChange` (123 lines; 2 definitions/instances, 4 results; Christian Merten)

### 517.24 Ideals over/under ideals in integral extensions

*Source:* `Mathlib.RingTheory.Ideal.GoingUp` (473 lines; 4 definitions/instances, 38 results; Anne Baanen, Yongle Hu)

### 517.25 Going up

*Source:* `Mathlib.RingTheory.Ideal.HasGoingUp` (134 lines; 2 definitions/instances, 5 results; Robert Shlyakhtenko)

### 517.26 Going down

*Source:* `Mathlib.RingTheory.Ideal.GoingDown` (163 lines; 2 definitions/instances, 6 results; Christian Merten, Yi Song, Sihan Su)

- 517.26.1 Note

### 517.27 Pure ideals

*Source:* `Mathlib.RingTheory.Ideal.Pure` (136 lines; 1 definitions/instances, 9 results; Christian Merten)

- 517.27.1 Main results and definitions

### 517.28 Quotients of powers of principal ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrincipalPowQuotient` (93 lines; 2 definitions/instances, 0 results; Yakov Pechersky)

- 517.28.1 Main definitions and results

### 517.29 Ideals over/under ideals

*Source:* `Mathlib.RingTheory.Ideal.Over` (402 lines; 26 definitions/instances, 33 results; Anne Baanen, Yongle Hu)

## 518. Minimal Prime

### 518.1 Minimal primes

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Basic` (215 lines; 4 definitions/instances, 18 results; Andrew Yang)

### 518.2 Finiteness of minimal primes

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Noetherian` (46 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 518.3 Minimal primes over a colon ideal

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Colon` (103 lines; 0 definitions/instances, 1 results; Thomas Browning)

### 518.4 Minimal primes and localization

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Localization` (225 lines; 0 definitions/instances, 16 results; Andrew Yang)

## 519. Associated Prime, and 5 further short topics

### 519.1 Associated primes of a module

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Basic` (300 lines; 6 definitions/instances, 22 results; Andrew Yang)

### 519.2 Finitely generated module over Noetherian ring have finitely many associated primes.

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Finiteness` (208 lines; 2 definitions/instances, 7 results; Jinzhao Pan)

### 519.3 Associated primes of localized module

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Localization` (149 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 519.4 The Height of an Ideal

*Source:* `Mathlib.RingTheory.Ideal.Height` (510 lines; 4 definitions/instances, 50 results; Wanyi He, Jiedong Jiang, Jingting Wang, Andrew Yang, Shouxin Zhang)

### 519.5 Lemmas for ideal in polynomial span by monic polynomial

*Source:* `Mathlib.RingTheory.Ideal.MonicSpan` (57 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 519.6 Krull's Height Theorem

*Source:* `Mathlib.RingTheory.Ideal.KrullsHeightTheorem` (520 lines; 2 definitions/instances, 32 results; Wanyi He, Jiedong Jiang, Christian Merten, Jingting Wang, Andrew Yang, Shouxin Zhang)

### 519.7 UFD criteria via height `1` prime ideals and localization

*Source:* `Mathlib.RingTheory.Ideal.UFD` (116 lines; 0 definitions/instances, 7 results; Yongle Hu)

### 519.8 Ideal of `ℤ`

*Source:* `Mathlib.RingTheory.Ideal.Int` (130 lines; 2 definitions/instances, 8 results; Xavier Roblot)

- 519.8.1 Main definitions and results

## 520. Quotient

### 520.1 Ideal quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Defs` (231 lines; 16 definitions/instances, 21 results; Kenny Lau, Chris Hughes, Mario Carneiro, Anne Baanen)

### 520.2 Ideal quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Basic` (227 lines; 11 definitions/instances, 15 results; Kenny Lau, Chris Hughes, Mario Carneiro, Anne Baanen)

### 520.3 The quotient map from `R ⧸ I ^ m` to `R ⧸ I ^ n` where `m ≥ n`

*Source:* `Mathlib.RingTheory.Ideal.Quotient.PowTransition` (218 lines; 5 definitions/instances, 13 results; Nailin Guan, Jiedong Jiang)

### 520.4 More operations on modules and ideals related to quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Operations` (1207 lines; 46 definitions/instances, 126 results; Kenny Lau, Patrick Massot)

### 520.5 Lemmas about `primesOver` in quotient rings.

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Over` (38 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 520.6 Module version of Chinese remainder theorem

*Source:* `Mathlib.RingTheory.Ideal.Quotient.ChineseRemainder` (64 lines; 0 definitions/instances, 3 results; Junyan Xu)

### 520.7 Noetherian quotient rings and quotient modules

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Noetherian` (23 lines; 1 definitions/instances, 0 results; Anne Baanen)

### 520.8 Nilpotent elements in quotient rings

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Nilpotent` (102 lines; 0 definitions/instances, 6 results; Oliver Nash)

### 520.9 Indices of ideals

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Index` (122 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 520.10 Rings with finite quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Basic` (125 lines; 7 definitions/instances, 4 results; Xavier Roblot)

### 520.11 Northcott property for the norm of ideals in rings with finite quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Norm` (35 lines; 3 definitions/instances, 0 results; Thomas Browning)

## 521. Norm

### 521.1 Ideal norms

*Source:* `Mathlib.RingTheory.Ideal.Norm.AbsNorm` (626 lines; 2 definitions/instances, 52 results; Anne Baanen, Alex J. Best)

### 521.2 Ideal norms

*Source:* `Mathlib.RingTheory.Ideal.Norm.RelNorm` (496 lines; 2 definitions/instances, 39 results; Anne Baanen, Alex J. Best)

# Part LXX. Unramified

## 522. Unramified morphisms

### 522.1 Unramified morphisms

*Source:* `Mathlib.RingTheory.Unramified.Basic` (399 lines; 8 definitions/instances, 21 results; Andrew Yang)

## 523. Formal-unramification of finite products of rings

### 523.1 Formal-unramification of finite products of rings

*Source:* `Mathlib.RingTheory.Unramified.Pi` (102 lines; 1 definitions/instances, 1 results; Andrew Yang)

## 524. Various results about unramified algebras

### 524.1 Various results about unramified algebras

*Source:* `Mathlib.RingTheory.Unramified.Finite` (545 lines; 6 definitions/instances, 45 results; Andrew Yang)

## 525. Unramified locus of an algebra

### 525.1 Unramified locus of an algebra

*Source:* `Mathlib.RingTheory.Unramified.Locus` (164 lines; 4 definitions/instances, 12 results; Andrew Yang)

## 526. Unramified algebras over fields

### 526.1 Unramified algebras over fields

*Source:* `Mathlib.RingTheory.Unramified.Field` (250 lines; 0 definitions/instances, 9 results; Andrew Yang)

## 527. Unramified algebras over Dedekind domains

### 527.1 Unramified algebras over Dedekind domains

*Source:* `Mathlib.RingTheory.Unramified.Dedekind` (58 lines; 0 definitions/instances, 1 results; Thomas Browning)

## 528. Unramified algebras over local rings

### 528.1 Unramified algebras over local rings

*Source:* `Mathlib.RingTheory.Unramified.LocalRing` (312 lines; 6 definitions/instances, 12 results; Andrew Yang)

## 529. Local structure of unramified algebras

### 529.1 Local structure of unramified algebras

*Source:* `Mathlib.RingTheory.Unramified.LocalStructure` (428 lines; 2 definitions/instances, 12 results; Andrew Yang)

- 529.1.1 Main definition and results

# Part LXXI. Smooth

## 530. Relation of smoothness and `Ω[S⁄R]`

### 530.1 Relation of smoothness and `Ω[S⁄R]`

*Source:* `Mathlib.RingTheory.Smooth.Kaehler` (422 lines; 8 definitions/instances, 14 results; Andrew Yang)

- 530.1.1 Future projects

## 531. Standard smooth algebras

### 531.1 Standard smooth algebras

*Source:* `Mathlib.RingTheory.Smooth.StandardSmooth` (222 lines; 11 definitions/instances, 11 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 531.1.1 Notes

## 532. Smooth morphisms

### 532.1 Smooth morphisms

*Source:* `Mathlib.RingTheory.Smooth.Basic` (579 lines; 14 definitions/instances, 28 results; Andrew Yang)

## 533. Formal-smoothness of finite products of rings

### 533.1 Formal-smoothness of finite products of rings

*Source:* `Mathlib.RingTheory.Smooth.Pi` (123 lines; 1 definitions/instances, 2 results; Andrew Yang)

## 534. Formally smooth algebras and adic completion

### 534.1 Formally smooth algebras and adic completion

*Source:* `Mathlib.RingTheory.Smooth.AdicCompletion` (119 lines; 1 definitions/instances, 5 results; Judith Ludwig, Christian Merten)

## 535. Cotangent complex of a submersive presentation

### 535.1 Cotangent complex of a submersive presentation

*Source:* `Mathlib.RingTheory.Smooth.StandardSmoothCotangent` (356 lines; 16 definitions/instances, 18 results; Christian Merten)

## 536. Formally smooth local algebras

### 536.1 Formally smooth local algebras

*Source:* `Mathlib.RingTheory.Smooth.Local` (106 lines; 0 definitions/instances, 3 results; Andrew Yang)

## 537. Smooth locus of an algebra

### 537.1 Smooth locus of an algebra

*Source:* `Mathlib.RingTheory.Smooth.Locus` (159 lines; 2 definitions/instances, 8 results; Andrew Yang)

## 538. Some lemmas about formally smooth under quotient

### 538.1 Some lemmas about formally smooth under quotient

*Source:* `Mathlib.RingTheory.Smooth.Quotient` (223 lines; 0 definitions/instances, 5 results; Nailin Guan)

## 539. Standard smooth of free Kaehler differentials

### 539.1 Standard smooth of free Kaehler differentials

*Source:* `Mathlib.RingTheory.Smooth.StandardSmoothOfFree` (170 lines; 0 definitions/instances, 5 results; Christian Merten)

- 539.1.1 Notes

## 540. Smooth algebras have Noetherian models

### 540.1 Smooth algebras have Noetherian models

*Source:* `Mathlib.RingTheory.Smooth.NoetherianDescent` (295 lines; 9 definitions/instances, 9 results; Judith Ludwig, Christian Merten)

## 541. Smooth algebras over fields

### 541.1 Smooth algebras over fields

*Source:* `Mathlib.RingTheory.Smooth.Field` (60 lines; 1 definitions/instances, 3 results; Andrew Yang)

## 542. Smooth algebras are flat

### 542.1 Smooth algebras are flat

*Source:* `Mathlib.RingTheory.Smooth.Flat` (70 lines; 1 definitions/instances, 3 results; Judith Ludwig, Christian Merten)

## 543. Flat and smooth fibers imply smooth

### 543.1 Flat and smooth fibers imply smooth

*Source:* `Mathlib.RingTheory.Smooth.Fiber` (261 lines; 0 definitions/instances, 6 results; Andrew Yang)

- 543.1.1 Note

## 544. Smooth base change commutes with integral closure

### 544.1 Smooth base change commutes with integral closure

*Source:* `Mathlib.RingTheory.Smooth.IntegralClosure` (393 lines; 1 definitions/instances, 9 results; Andrew Yang)

# Part LXXII. Polynomial

## 545. Polynomials over subrings, and 32 further short topics

### 545.1 Polynomials over subrings

*Source:* `Mathlib.RingTheory.Polynomial.Subring` (123 lines; 2 definitions/instances, 11 results; Kenny Lau, María Inés de Frutos-Fernández)

### 545.2 The Pochhammer polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Pochhammer` (542 lines; 2 definitions/instances, 57 results; Kim Morrison)

- 545.2.1 Implementation

### 545.3 Interactions between `R[X]` and `Rᵐᵒᵖ[X]`

*Source:* `Mathlib.RingTheory.Polynomial.Opposites` (132 lines; 1 definitions/instances, 16 results; Damiano Testa)

### 545.4 Algebra towers for polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Tower` (99 lines; 0 definitions/instances, 6 results; Kenny Lau, Yuyang Zhao)

### 545.5 shifted Legendre Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.ShiftedLegendre` (116 lines; 1 definitions/instances, 6 results; Junqi Liu, Jinzhao Pan)

### 545.6 Wronskian of a pair of polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Wronskian` (143 lines; 2 definitions/instances, 14 results; Jineon Baek, Seewoo Lee)

### 545.7 Ideals in polynomial rings

*Source:* `Mathlib.RingTheory.Polynomial.Ideal` (128 lines; 0 definitions/instances, 7 results; Kenny Lau)

### 545.8 Gauss norm for polynomials

*Source:* `Mathlib.RingTheory.Polynomial.GaussNorm` (315 lines; 1 definitions/instances, 19 results; Fabrizio Barroero)

- 545.8.1 Main definitions and results

### 545.9 Bernstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Bernstein` (394 lines; 1 definitions/instances, 22 results; Kim Morrison)

- 545.9.1 Notes

### 545.10 Hilbert polynomials

*Source:* `Mathlib.RingTheory.Polynomial.HilbertPoly` (291 lines; 3 definitions/instances, 18 results; Fangming Li, Jujian Zhang)

### 545.11 GCD structures on polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Content` (498 lines; 6 definitions/instances, 50 results; Aaron Anderson)

- 545.11.1 Note

### 545.12 Scaling the roots of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.ScaleRoots` (367 lines; 1 definitions/instances, 39 results; Anne Baanen, Devon Tuma)

### 545.13 Theory of monic polynomials

*Source:* `Mathlib.RingTheory.Polynomial.IntegralNormalization` (211 lines; 1 definitions/instances, 22 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Andrew Yang, Yuyang Zhao)

### 545.14 The content ideal of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.ContentIdeal` (226 lines; 1 definitions/instances, 22 results; Fabrizio Barroero)

### 545.15 Radical of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Radical` (77 lines; 0 definitions/instances, 5 results; Jineon Baek, Seewoo Lee)

### 545.16 Ring-theoretic supplement of Algebra.Polynomial.

*Source:* `Mathlib.RingTheory.Polynomial.Basic` (1005 lines; 13 definitions/instances, 70 results; Kenny Lau)

### 545.17 Galois Groups of Morse Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Morse` (98 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 545.18 Vieta's Formula

*Source:* `Mathlib.RingTheory.Polynomial.Vieta` (166 lines; 0 definitions/instances, 11 results; Hanting Zhang)

### 545.19 Vieta's Formula for polynomial of small degrees.

*Source:* `Mathlib.RingTheory.Polynomial.SmallDegreeVieta` (117 lines; 0 definitions/instances, 9 results; Qinchuan Zhang)

### 545.20 Nilpotency in polynomial rings.

*Source:* `Mathlib.RingTheory.Polynomial.Nilpotent` (219 lines; 1 definitions/instances, 18 results; Emilie Uthaiwat, Oliver Nash)

### 545.21 Polynomials over an irreducible ring

*Source:* `Mathlib.RingTheory.Polynomial.IrreducibleRing` (61 lines; 0 definitions/instances, 1 results; Jz Pan)

### 545.22 Quotients of polynomial rings

*Source:* `Mathlib.RingTheory.Polynomial.Quotient` (278 lines; 5 definitions/instances, 14 results; Kenny Lau, David Kurniadi Angdinata, Devon Tuma, Riccardo Brasca)

### 545.23 Chebyshev polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Chebyshev` (1147 lines; 5 definitions/instances, 141 results; Johan Commelin, Julian Kuelshammer, Heather Macbeth, Mitchell Lee)

### 545.24 Unique factorization for univariate and multivariate polynomials

*Source:* `Mathlib.RingTheory.Polynomial.UniqueFactorization` (151 lines; 4 definitions/instances, 4 results; Kenny Lau)

### 545.25 Dickson polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Dickson` (277 lines; 1 definitions/instances, 20 results; Julian Kuelshammer) · *cites* [MR1237403]

- 545.25.1 A Lambda structure on `ℤ[X]`

### 545.26 Polynomials with degree strictly less than `n`

*Source:* `Mathlib.RingTheory.Polynomial.DegreeLT` (197 lines; 6 definitions/instances, 22 results; Anne Baanen, Kenny Lau)

- 545.26.1 Main definitions/lemmas

### 545.27 Separable degree

*Source:* `Mathlib.RingTheory.Polynomial.SeparableDegree` (139 lines; 4 definitions/instances, 8 results; Jakob Scholbach)

### 545.28 Rational root theorem and integral root theorem

*Source:* `Mathlib.RingTheory.Polynomial.RationalRoot` (150 lines; 1 definitions/instances, 8 results; Anne Baanen)

### 545.29 Results about coefficients of polynomials being integral

*Source:* `Mathlib.RingTheory.Polynomial.IsIntegral` (248 lines; 1 definitions/instances, 8 results; Andrew Yang)

### 545.30 Gauss's Lemma

*Source:* `Mathlib.RingTheory.Polynomial.GaussLemma` (326 lines; 0 definitions/instances, 17 results; Aaron Anderson)

### 545.31 Hermite polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Hermite.Basic` (202 lines; 1 definitions/instances, 16 results; Luke Mantle)

- 545.31.1 Lemmas about `Polynomial.coeff`

### 545.32 Hermite polynomials and Gaussians

*Source:* `Mathlib.RingTheory.Polynomial.Hermite.Gaussian` (72 lines; 0 definitions/instances, 3 results; Luke Mantle, Jake Levinson)

### 545.33 Resultant of two polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Resultant.Basic` (1032 lines; 6 definitions/instances, 63 results; Kenny Lau, Anne Baanen, Andrew Yang)

### 545.34 Universal factorization ring

*Source:* `Mathlib.RingTheory.Polynomial.UniversalFactorizationRing` (709 lines; 20 definitions/instances, 28 results; Andrew Yang)

## 546. Cyclotomic

### 546.1 Cyclotomic polynomials.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Basic` (665 lines; 2 definitions/instances, 57 results; Riccardo Brasca)

### 546.2 Roots of cyclotomic polynomials.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Roots` (247 lines; 0 definitions/instances, 19 results; Riccardo Brasca)

### 546.3 Cyclotomic polynomials and `expand`.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Expand` (192 lines; 0 definitions/instances, 9 results; Riccardo Brasca)

### 546.4 Factorization of cyclotomic polynomials over finite fields

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Factorization` (178 lines; 0 definitions/instances, 7 results; Riccardo Brasca)

### 546.5 Evaluating cyclotomic polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Eval` (315 lines; 0 definitions/instances, 16 results; Eric Rodriguez)

## 547. Eisenstein

### 547.1 The Eisenstein criterion

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Criterion` (210 lines; 0 definitions/instances, 3 results; Chris Hughes, Antoine Chambert-Loir)

### 547.2 Eisenstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Basic` (242 lines; 2 definitions/instances, 14 results; Riccardo Brasca)

### 547.3 Distinguished polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Distinguished` (88 lines; 1 definitions/instances, 5 results; Nailin Guan)

### 547.4 Eisenstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.IsIntegral` (376 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

## 548. Irreducibility of Selmer Polynomials

### 548.1 Irreducibility of Selmer Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Selmer` (83 lines; 0 definitions/instances, 3 results; Thomas Browning)

# Part LXXIII. Wedderburn's Little Theorem

## 549. Wedderburn's Little Theorem

### 549.1 Wedderburn's Little Theorem

*Source:* `Mathlib.RingTheory.LittleWedderburn` (182 lines; 3 definitions/instances, 3 results; Johan Commelin, Eric Rodriguez) · *cites* [chintala2020], [dolan1976]

# Part LXXIV. Dedekind Domain

## 550. Dedekind rings and domains

### 550.1 Dedekind rings and domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Basic` (190 lines; 8 definitions/instances, 9 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

## 551. Ideal

### 551.1 Dedekind domains and invertible ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.Ideal.Basic` (457 lines; 15 definitions/instances, 18 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

### 551.2 Dedekind domains and ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.Ideal.Lemmas` (1170 lines; 20 definitions/instances, 87 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

- 551.2.1 GCD and LCM of ideals in a Dedekind domain
- 551.2.2 Height one spectrum of a Dedekind domain

## 552. Integral closure of Dedekind domains

### 552.1 Integral closure of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.IntegralClosure` (251 lines; 1 definitions/instances, 14 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

- 552.1.1 `IsIntegralClosure` section

## 553. Dedekind domains

### 553.1 Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Dvr` (161 lines; 1 definitions/instances, 6 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio, Yongle Hu) · *cites* [Neukirch1992]

## 554. Criteria under which a Dedekind domain is a PID

### 554.1 Criteria under which a Dedekind domain is a PID

*Source:* `Mathlib.RingTheory.DedekindDomain.PID` (253 lines; 0 definitions/instances, 9 results; Anne Baanen, Kenny Lau)

## 555. Instances for Dedekind domains

### 555.1 Instances for Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Instances` (219 lines; 22 definitions/instances, 2 results; Riccardo Brasca)

## 556. Factorization of ideals and fractional ideals of Dedekind domains

### 556.1 Factorization of ideals and fractional ideals of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Factorization` (994 lines; 4 definitions/instances, 60 results; María Inés de Frutos-Fernández)

- 556.1.1 Factorization of ideals of Dedekind domains
- 556.1.2 Factorization of fractional ideals of Dedekind domains
- 556.1.3 Conversion between various multiplicities
- 556.1.4 Lemmas about multiplicities

## 557. The different ideal

### 557.1 The different ideal

*Source:* `Mathlib.RingTheory.DedekindDomain.Different` (979 lines; 3 definitions/instances, 57 results; Andrew Yang)

## 558. Disjoint extensions with coprime different ideals

### 558.1 Disjoint extensions with coprime different ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.LinearDisjoint` (289 lines; 1 definitions/instances, 10 results; Xavier Roblot)

- 558.1.1 Main results and definitions

## 559. Adic Valuation

### 559.1 Adic valuations on Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Valuation` (697 lines; 16 definitions/instances, 63 results; María Inés de Frutos-Fernández) · *cites* [janusz1996], [Neukirch1992]

- 559.1.1 Adic valuations on the Dedekind domain R
- 559.1.2 Adic valuations on the field of fractions `K`

### 559.2 Completions of Dedekind domains with respect to adic valuations

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Completion` (505 lines; 32 definitions/instances, 48 results; María Inés de Frutos-Fernández)

### 559.3 Ramification theory for valuations

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Ramification` (118 lines; 0 definitions/instances, 3 results; Salvatore Mercuri)

## 560. `S`-integers and `S`-units of fraction fields of Dedekind domains

### 560.1 `S`-integers and `S`-units of fraction fields of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.SInteger` (225 lines; 7 definitions/instances, 10 results; David Kurniadi Angdinata) · *cites* [Neukirch1992]

- 560.1.1 `S`-integers
- 560.1.2 `S`-units

## 561. Selmer groups of fraction fields of Dedekind domains

### 561.1 Selmer groups of fraction fields of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.SelmerGroup` (241 lines; 8 definitions/instances, 9 results; David Kurniadi Angdinata)

- 561.1.1 Valuations of non-zero elements
- 561.1.2 Selmer groups

## 562. Gauss's Lemma for Dedekind Domains

### 562.1 Gauss's Lemma for Dedekind Domains

*Source:* `Mathlib.RingTheory.DedekindDomain.GaussLemma` (76 lines; 0 definitions/instances, 4 results; Fabrizio Barroero)

## 563. The finite adèle ring of a Dedekind domain

### 563.1 The finite adèle ring of a Dedekind domain

*Source:* `Mathlib.RingTheory.DedekindDomain.FiniteAdeleRing` (220 lines; 12 definitions/instances, 10 results; María Inés de Frutos-Fernández)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.RingTheory.ClassGroup`, `Mathlib.RingTheory.DedekindDomain.AdicValuation`, `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients`, `Mathlib.RingTheory.UniqueFactorizationDomain.Localization`.

# Ring Theory — narrative outline

> Linearised from the import graph of `Mathlib/RingTheory` at revision `c3e54ab` by `lean-library-ingest`. 736 modules, 19029 declarations (4853 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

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

## 7. Ore Localization

### 7.1 (Left) Ore sets and rings

*Source:* `Mathlib.RingTheory.OreLocalization.OreSet` (69 lines; 2 definitions/instances, 2 results; Jakob von Raumer, Kevin Klinge)

### 7.2 Localization over left Ore sets.

*Source:* `Mathlib.RingTheory.OreLocalization.Basic` (305 lines; 17 definitions/instances, 17 results; Jakob von Raumer, Kevin Klinge, Andrew Yang) · *cites* [skoda2006]

### 7.3 Ore Localization over nonZeroDivisors in monoids with zeros.

*Source:* `Mathlib.RingTheory.OreLocalization.NonZeroDivisors` (105 lines; 5 definitions/instances, 6 results; Jakob von Raumer, Kevin Klinge, Andrew Yang)

### 7.4 Module and Ring instances of Ore Localizations

*Source:* `Mathlib.RingTheory.OreLocalization.Ring` (256 lines; 11 definitions/instances, 10 results; Jakob von Raumer, Kevin Klinge, Andrew Yang)

### 7.5 Cardinality of Ore localizations of rings

*Source:* `Mathlib.RingTheory.OreLocalization.Cardinality` (34 lines; 0 definitions/instances, 1 results; Jz Pan)

## 8. Free rings

### 8.1 Free rings

*Source:* `Mathlib.RingTheory.FreeRing` (134 lines; 4 definitions/instances, 10 results; Kenny Lau, Johan Commelin)

## 9. Tensor product of `R`-algebras and rings

### 9.1 Tensor product of `R`-algebras and rings

*Source:* `Mathlib.RingTheory.PiTensorProduct` (310 lines; 16 definitions/instances, 17 results; Jujian Zhang)

## 10. Congruence

### 10.1 Congruence relations on rings

*Source:* `Mathlib.RingTheory.Congruence.Defs` (514 lines; 54 definitions/instances, 39 results; Eric Wieser)

- 10.1.1 Basic notation
- 10.1.2 Algebraic structure

### 10.2 Helpers for working with star operators on quotients.

*Source:* `Mathlib.RingTheory.Congruence.Star` (44 lines; 0 definitions/instances, 2 results; Eric Wieser)

### 10.3 Interactions between `∑, ∏` and `RingCon`

*Source:* `Mathlib.RingTheory.Congruence.BigOperators` (170 lines; 0 definitions/instances, 22 results; Eric Wieser)

### 10.4 Congruence relations on rings

*Source:* `Mathlib.RingTheory.Congruence.Basic` (361 lines; 19 definitions/instances, 38 results; Eric Wieser)

- 10.4.1 Scalar multiplication
- 10.4.2 Lattice structure

### 10.5 Congruences on the opposite ring

*Source:* `Mathlib.RingTheory.Congruence.Opposite` (57 lines; 3 definitions/instances, 2 results; Eric Wieser)

### 10.6 Congruence relations and ring homomorphisms

*Source:* `Mathlib.RingTheory.Congruence.Hom` (628 lines; 23 definitions/instances, 66 results; Antoine Chambert-Loir)

## 11. Towers of algebras

### 11.1 Towers of algebras

*Source:* `Mathlib.RingTheory.AlgebraTower` (224 lines; 8 definitions/instances, 13 results; Kenny Lau)

## 12. Some facts about finite rings

### 12.1 Some facts about finite rings

*Source:* `Mathlib.RingTheory.Fintype` (87 lines; 0 definitions/instances, 6 results; Kim Morrison)

## 13. Free commutative rings

### 13.1 Free commutative rings

*Source:* `Mathlib.RingTheory.FreeCommRing` (408 lines; 18 definitions/instances, 31 results; Kenny Lau, Johan Commelin)

## 14. Reducing a module modulo an element of the ring

### 14.1 Reducing a module modulo an element of the ring

*Source:* `Mathlib.RingTheory.QuotSMulTop` (156 lines; 8 definitions/instances, 11 results; Brendan Murphy)

## 15. Integral domains

### 15.1 Integral domains

*Source:* `Mathlib.RingTheory.IntegralDomain` (234 lines; 5 definitions/instances, 10 results; Johan Commelin, Chris Hughes)

- 15.1.1 Notes

## 16. Morita

### 16.1 Morita equivalence

*Source:* `Mathlib.RingTheory.Morita.Basic` (146 lines; 7 definitions/instances, 4 results; Jujian Zhang, Yunzhou Xie) · *cites* [jacobson1989]

### 16.2 Morita Equivalence between `R` and `Mₙ(R)`

*Source:* `Mathlib.RingTheory.Morita.Matrix` (222 lines; 11 definitions/instances, 3 results; Yunzhou Xie, Jujian Zhang)

## 17. Properties of ring homomorphisms

### 17.1 Properties of ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHomProperties` (301 lines; 7 definitions/instances, 19 results; Andrew Yang)

## 18. A predicate on adjoining roots of polynomial

### 18.1 A predicate on adjoining roots of polynomial

*Source:* `Mathlib.RingTheory.IsAdjoinRoot` (742 lines; 22 definitions/instances, 82 results; Anne Baanen)

- 18.1.1 Motivation

## 19. Norm

### 19.1 Norm for (finite) ring extensions

*Source:* `Mathlib.RingTheory.Norm.Defs` (107 lines; 1 definitions/instances, 8 results; Anne Baanen)

### 19.2 Norm for (finite) ring extensions

*Source:* `Mathlib.RingTheory.Norm.Basic` (249 lines; 0 definitions/instances, 17 results; Anne Baanen)

### 19.3 Transitivity of algebra norm

*Source:* `Mathlib.RingTheory.Norm.Transitivity` (278 lines; 2 definitions/instances, 20 results; Junyan Xu) · *cites* [silvester2000]

## 20. Chains of divisors

### 20.1 Chains of divisors

*Source:* `Mathlib.RingTheory.ChainOfDivisors` (442 lines; 1 definitions/instances, 19 results; Anne Baanen, Paul Lezeau)

## 21. Two Sided Ideal

### 21.1 Two Sided Ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Basic` (262 lines; 21 definitions/instances, 26 results; Jujian Zhang)

- 21.1.1 Main definitions and results

### 21.2 Additional instances for two-sided ideals.

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Instances` (20 lines; 1 definitions/instances, 0 results; euprunin)

### 21.3 The complete lattice structure on two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Lattice` (149 lines; 9 definitions/instances, 19 results; Jujian Zhang)

### 21.4 Kernel of a ring homomorphism as a two-sided ideal

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Kernel` (73 lines; 1 definitions/instances, 4 results; Johan Commelin, Jujian Zhang)

### 21.5 Operations on two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.Operations` (425 lines; 19 definitions/instances, 32 results; Jujian Zhang, Jireh Loreaux, Yunzhou Xie)

- 21.5.1 Main definitions and results

### 21.6 Interactions between `∑, ∏` and two-sided ideals

*Source:* `Mathlib.RingTheory.TwoSidedIdeal.BigOperators` (101 lines; 0 definitions/instances, 10 results; Jujian Zhang)

## 22. Primary submodules

### 22.1 Primary submodules

*Source:* `Mathlib.RingTheory.IsPrimary` (129 lines; 1 definitions/instances, 8 results; Yakov Pechersky)

## 23. The characteristic predicate of tensor product

### 23.1 The characteristic predicate of tensor product

*Source:* `Mathlib.RingTheory.IsTensorProduct` (861 lines; 21 definitions/instances, 63 results; Andrew Yang)

## 24. Base change of polynomial algebras

### 24.1 Base change of polynomial algebras

*Source:* `Mathlib.RingTheory.PolynomialAlgebra` (235 lines; 13 definitions/instances, 20 results; Kim Morrison)

## 25. Coprime

### 25.1 Coprime elements of a ring or monoid

*Source:* `Mathlib.RingTheory.Coprime.Basic` (610 lines; 2 definitions/instances, 140 results; Kenny Lau, Ken Lee, Chris Hughes)

### 25.2 Additional lemmas about elements of a ring satisfying `IsCoprime`

*Source:* `Mathlib.RingTheory.Coprime.Lemmas` (311 lines; 1 definitions/instances, 39 results; Kenny Lau, Ken Lee, Chris Hughes)

### 25.3 An additional lemma about coprime ideals

*Source:* `Mathlib.RingTheory.Coprime.Ideal` (122 lines; 0 definitions/instances, 1 results; Pierre-Alexandre Bazin)

## 26. Principal ideal rings, principal ideal domains, and Bézout rings

### 26.1 Principal ideal rings, principal ideal domains, and Bézout rings

*Source:* `Mathlib.RingTheory.PrincipalIdealDomain` (564 lines; 15 definitions/instances, 59 results; Chris Hughes, Morenikeji Neri)

## 27. Bézout rings

### 27.1 Bézout rings

*Source:* `Mathlib.RingTheory.Bezout` (84 lines; 0 definitions/instances, 3 results; Andrew Yang)

## 28. Lemmas about Euclidean domains

### 28.1 Lemmas about Euclidean domains

*Source:* `Mathlib.RingTheory.EuclideanDomain` (111 lines; 1 definitions/instances, 8 results; Mario Carneiro, Chris Hughes)

## 29. Divisibility over ℤ

### 29.1 Divisibility over ℤ

*Source:* `Mathlib.RingTheory.Int.Basic` (153 lines; 2 definitions/instances, 19 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

## 30. Radical

### 30.1 Radical of an element of a unique factorization normalization monoid

*Source:* `Mathlib.RingTheory.Radical.Basic` (421 lines; 3 definitions/instances, 58 results; Jineon Baek, Seewoo Lee, Bhavik Mehta, Arend Mellendijk)

- 30.1.1 For Euclidean domains

### 30.2 The radical in `ℕ` and `ℤ`

*Source:* `Mathlib.RingTheory.Radical.NatInt` (157 lines; 0 definitions/instances, 21 results; Bhavik Mehta, Arend Mellendijk, Jeremy Tan)

- 30.2.1 Declarations for `ℕ`
- 30.2.2 Declarations for `ℤ`
- 30.2.3 Lemmas about natural numbers
- 30.2.4 Lemmas about integers

## 31. Simple Ring

### 31.1 Simple rings

*Source:* `Mathlib.RingTheory.SimpleRing.Defs` (30 lines; 1 definitions/instances, 0 results; Jujian Zhang)

### 31.2 Basic Properties of Simple rings

*Source:* `Mathlib.RingTheory.SimpleRing.Basic` (92 lines; 3 definitions/instances, 7 results; Jujian Zhang)

### 31.3 Simplicity is preserved by ring isomorphisms/surjective ring homomorphisms

*Source:* `Mathlib.RingTheory.SimpleRing.Congr` (44 lines; 0 definitions/instances, 3 results; Jujian Zhang)

### 31.4 Simple ring and fields

*Source:* `Mathlib.RingTheory.SimpleRing.Field` (58 lines; 0 definitions/instances, 2 results; Jujian Zhang)

### 31.5 A commutative simple ring is a principal ideal domain

*Source:* `Mathlib.RingTheory.SimpleRing.Principal` (35 lines; 3 definitions/instances, 0 results; Yakov Pechersky)

### 31.6 The matrix ring over a simple ring is simple

*Source:* `Mathlib.RingTheory.SimpleRing.Matrix` (27 lines; 1 definitions/instances, 0 results; Jujian Zhang)

### 31.7 Simple modules over division rings

*Source:* `Mathlib.RingTheory.SimpleRing.DivisionRing` (63 lines; 0 definitions/instances, 3 results; Edison Xie)

## 32. Principal ideal domains and prime ideals

### 32.1 Principal ideal domains and prime ideals

*Source:* `Mathlib.RingTheory.PrincipalIdealDomainOfPrime` (64 lines; 0 definitions/instances, 3 results; Anne Baanen)

## 33. Ideal Filter

### 33.1 Ideal Filters

*Source:* `Mathlib.RingTheory.IdealFilter.Basic` (193 lines; 7 definitions/instances, 10 results; Blake Farman) · *cites* [stenstrom1971], [stenstrom1975]

### 33.2 Topologies associated to ideal filters

*Source:* `Mathlib.RingTheory.IdealFilter.Topology` (145 lines; 8 definitions/instances, 3 results; Blake Farman)

## 34. Idempotents in rings

### 34.1 Idempotents in rings

*Source:* `Mathlib.RingTheory.Idempotents` (637 lines; 13 definitions/instances, 51 results; Andrew Yang)

## 35. Nakayama's lemma

### 35.1 Nakayama's lemma

*Source:* `Mathlib.RingTheory.Nakayama` (282 lines; 0 definitions/instances, 23 results; Chris Hughes)

## 36. Orzech property of rings

### 36.1 Orzech property of rings

*Source:* `Mathlib.RingTheory.OrzechProperty` (107 lines; 2 definitions/instances, 5 results; Jz Pan) · *cites* [orzech1971], [djokovic1973], [ribenboim1971]

## 37. Binomial rings

### 37.1 Binomial rings

*Source:* `Mathlib.RingTheory.Binomial` (546 lines; 7 definitions/instances, 48 results; Scott Carnahan)

## 38. Algebraic properties of dual numbers

### 38.1 Algebraic properties of dual numbers

*Source:* `Mathlib.RingTheory.DualNumber` (177 lines; 2 definitions/instances, 12 results; Yakov Pechersky)

## 39. The universal divided power algebra

### 39.1 The universal divided power algebra

*Source:* `Mathlib.RingTheory.DividedPowerAlgebra.Init` (507 lines; 10 definitions/instances, 46 results; Antoine Chambert-Loir, María Inés de Frutos—Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

## 40. Noetherian

### 40.1 Noetherian rings and modules

*Source:* `Mathlib.RingTheory.Noetherian.Defs` (206 lines; 4 definitions/instances, 14 results; Mario Carneiro, Kevin Buzzard) · *cites* [samuel1967]

### 40.2 Noetherian modules and finiteness of chains

*Source:* `Mathlib.RingTheory.Noetherian.Filter` (48 lines; 0 definitions/instances, 1 results; Mario Carneiro, Kevin Buzzard) · *cites* [samuel1967]

### 40.3 Noetherian domains have unique factorization

*Source:* `Mathlib.RingTheory.Noetherian.UniqueFactorizationDomain` (27 lines; 1 definitions/instances, 0 results; Aaron Anderson)

### 40.4 Noetherian rings and prime ideals

*Source:* `Mathlib.RingTheory.Noetherian.OfPrime` (82 lines; 0 definitions/instances, 3 results; Anthony Fernandes, Marc Robin) · *cites* [cohen1950]

### 40.5 Noetherian rings and modules

*Source:* `Mathlib.RingTheory.Noetherian.Basic` (403 lines; 19 definitions/instances, 29 results; Mario Carneiro, Kevin Buzzard, María Inés de Frutos-Fernández) · *cites* [samuel1967], [lam_1999]

### 40.6 Noetherian rings have the Orzech property

*Source:* `Mathlib.RingTheory.Noetherian.Orzech` (89 lines; 2 definitions/instances, 5 results; Mario Carneiro, Kevin Buzzard) · *cites* [djokovic1973], [orzech1971]

### 40.7 Nilpotent ideals in Noetherian rings

*Source:* `Mathlib.RingTheory.Noetherian.Nilpotent` (34 lines; 0 definitions/instances, 2 results; Andrew Yang)

## 41. Formal group laws over commutative ring

### 41.1 Formal group laws over commutative ring

*Source:* `Mathlib.RingTheory.FormalGroup.Basic` (346 lines; 15 definitions/instances, 14 results; Wenrong Zou) · *cites* [hazewinkel1978]

- 41.1.1 Main definitions/lemmas

## 42. Lasker ring

### 42.1 Lasker ring

*Source:* `Mathlib.RingTheory.Lasker` (280 lines; 2 definitions/instances, 12 results; Thomas Browning, Yakov Pechersky)

## 43. Algebra isomorphisms between tensor products and matrices

### 43.1 Algebra isomorphisms between tensor products and matrices

*Source:* `Mathlib.RingTheory.MatrixAlgebra` (313 lines; 12 definitions/instances, 29 results; Kim Morrison, Eric Wieser)

## 44. Algebra isomorphism between matrices of polynomials and polynomials of matrices

### 44.1 Algebra isomorphism between matrices of polynomials and polynomials of matrices

*Source:* `Mathlib.RingTheory.MatrixPolynomialAlgebra` (184 lines; 3 definitions/instances, 18 results; Kim Morrison)

## 45. Finiteness conditions in commutative algebra

### 45.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FiniteType` (693 lines; 13 definitions/instances, 44 results; Johan Commelin) · *cites* [orzech1971]

## 46. Finiteness conditions in commutative algebra

### 46.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FinitePresentation` (557 lines; 7 definitions/instances, 29 results; Johan Commelin)

## 47. Henselian rings

### 47.1 Henselian rings

*Source:* `Mathlib.RingTheory.Henselian` (261 lines; 5 definitions/instances, 3 results; Johan Commelin)

## 48. Ring Homomorphisms surjective on stalks

### 48.1 Ring Homomorphisms surjective on stalks

*Source:* `Mathlib.RingTheory.SurjectiveOnStalks` (238 lines; 1 definitions/instances, 17 results; Andrew Yang)

## 49. Modules of finite length

### 49.1 Modules of finite length

*Source:* `Mathlib.RingTheory.FiniteLength` (133 lines; 2 definitions/instances, 8 results; Junyan Xu)

## 50. Length of modules

### 50.1 Length of modules

*Source:* `Mathlib.RingTheory.Length` (308 lines; 2 definitions/instances, 38 results; Andrew Yang)

## 51. Polynomial laws on modules

### 51.1 Polynomial laws on modules

*Source:* `Mathlib.RingTheory.PolynomialLaw.Basic` (628 lines; 23 definitions/instances, 40 results; Antoine Chambert-Loir & María-Inés de Frutos-Fernández) · *cites* [Roby-1963]

- 51.1.1 Main definitions/lemmas

## 52. Stability of finiteness conditions in commutative algebra

### 52.1 Stability of finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.FiniteStability` (79 lines; 2 definitions/instances, 1 results; Christian Merten)

## 53. Essentially of finite type algebras

### 53.1 Essentially of finite type algebras

*Source:* `Mathlib.RingTheory.EssentialFiniteness` (289 lines; 13 definitions/instances, 16 results; Andrew Yang)

## 54. Rees algebra

### 54.1 Rees algebra

*Source:* `Mathlib.RingTheory.ReesAlgebra` (166 lines; 3 definitions/instances, 11 results; Andrew Yang)

## 55. `I`-filtrations of modules

### 55.1 `I`-filtrations of modules

*Source:* `Mathlib.RingTheory.Filtration` (466 lines; 15 definitions/instances, 34 results; Andrew Yang)

## 56. Hahn Series

### 56.1 Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Basic` (606 lines; 18 definitions/instances, 81 results; Aaron Anderson)

### 56.2 Additive properties of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Addition` (563 lines; 21 definitions/instances, 56 results; Aaron Anderson)

### 56.3 Multiplicative properties of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Multiplication` (1030 lines; 47 definitions/instances, 78 results; Aaron Anderson, Scott Carnahan)

### 56.4 Summable families of Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Summable` (918 lines; 27 definitions/instances, 70 results; Aaron Anderson)

### 56.5 Lexicographical order on Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Lex` (430 lines; 12 definitions/instances, 18 results; Weiyi Wang)

### 56.6 Cardinality of Hahn series

*Source:* `Mathlib.RingTheory.HahnSeries.Cardinal` (217 lines; 5 definitions/instances, 26 results; Violeta Hernández Palacios)

- 56.6.1 Cardinality function
- 56.6.2 Substructures

### 56.7 Valuations on Hahn Series rings

*Source:* `Mathlib.RingTheory.HahnSeries.Valuation` (69 lines; 1 definitions/instances, 3 results; Aaron Anderson)

### 56.8 Evaluation of power series in Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.HEval` (231 lines; 2 definitions/instances, 13 results; Scott Carnahan)

### 56.9 Comparison between Hahn series and power series

*Source:* `Mathlib.RingTheory.HahnSeries.PowerSeries` (243 lines; 7 definitions/instances, 13 results; Aaron Anderson)

### 56.10 Binomial expansions of powers of Hahn Series

*Source:* `Mathlib.RingTheory.HahnSeries.Binomial` (127 lines; 2 definitions/instances, 8 results; Scott Carnahan)

### 56.11 Hahn embedding theorem

*Source:* `Mathlib.RingTheory.HahnSeries.HahnEmbedding` (100 lines; 1 definitions/instances, 2 results; Weiyi Wang) · *cites* [clifford1954]

## 57. Artinian

### 57.1 Artinian rings and modules

*Source:* `Mathlib.RingTheory.Artinian.Defs` (70 lines; 2 definitions/instances, 3 results; Chris Hughes) · *cites* [samuel1967]

### 57.2 Artinian rings and modules

*Source:* `Mathlib.RingTheory.Artinian.Module` (676 lines; 29 definitions/instances, 60 results; Chris Hughes) · *cites* [samuel1967]

### 57.3 Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Ring` (109 lines; 1 definitions/instances, 7 results; Chris Hughes, Junyan Xu, Jujian Zhang) · *cites* [samuel1967]

### 57.4 Algebras over Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Algebra` (63 lines; 0 definitions/instances, 5 results; Michal Staromiejski)

### 57.5 Instances related to Artinian rings

*Source:* `Mathlib.RingTheory.Artinian.Instances` (49 lines; 2 definitions/instances, 1 results; Junyan Xu)

## 58. Graded Algebra

### 58.1 Internally-graded rings and algebras

*Source:* `Mathlib.RingTheory.GradedAlgebra.Basic` (372 lines; 12 definitions/instances, 29 results; Eric Wieser, Kevin Buzzard, Jujian Zhang, Fangming Li)

### 58.2 Homogeneous subsemirings of a graded semiring

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Subsemiring` (141 lines; 5 definitions/instances, 12 results; Jujian Zhang, Fangming Li)

### 58.3 Homogeneous submodules of a graded module

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Submodule` (129 lines; 8 definitions/instances, 6 results; Jujian Zhang, Eric Wieser)

### 58.4 Homomorphisms of graded (semi)rings

*Source:* `Mathlib.RingTheory.GradedAlgebra.RingHom` (306 lines; 14 definitions/instances, 36 results; Kenny Lau)

### 58.5 `R`-linear homomorphisms of graded algebras

*Source:* `Mathlib.RingTheory.GradedAlgebra.AlgHom` (286 lines; 13 definitions/instances, 39 results; Kenny Lau)

### 58.6 Tensor product of graded algebra

*Source:* `Mathlib.RingTheory.GradedAlgebra.TensorProduct` (160 lines; 9 definitions/instances, 5 results; Kenny Lau)

### 58.7 Homogeneous ideals of a graded algebra

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Ideal` (634 lines; 21 definitions/instances, 70 results; Jujian Zhang, Eric Wieser)

- 58.7.1 Operations
- 58.7.2 Homogeneous core
- 58.7.3 Homogeneous hulls

### 58.8 Radicals of homogeneous ideals

*Source:* `Mathlib.RingTheory.GradedAlgebra.Radical` (181 lines; 1 definitions/instances, 6 results; Jujian Zhang, Eric Wieser)

### 58.9 Maps on homogeneous ideals

*Source:* `Mathlib.RingTheory.GradedAlgebra.Homogeneous.Maps` (115 lines; 3 definitions/instances, 13 results; Kenny Lau)

### 58.10 The properties of a graded Noetherian ring.

*Source:* `Mathlib.RingTheory.GradedAlgebra.Noetherian` (37 lines; 1 definitions/instances, 0 results; Fangming Li)

### 58.11 Graded rings of finite type

*Source:* `Mathlib.RingTheory.GradedAlgebra.FiniteType` (58 lines; 0 definitions/instances, 2 results; Kevin Buzzard, Harald Carlens, Andrew Yang, Jujian Zhang)

### 58.12 Homogeneous Localization

*Source:* `Mathlib.RingTheory.GradedAlgebra.HomogeneousLocalization` (1130 lines; 48 definitions/instances, 83 results; Jujian Zhang, Eric Wieser)

- 58.12.1 Main definitions and results

## 59. Coalgebra

### 59.1 Coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Basic` (591 lines; 22 definitions/instances, 49 results; Ali Ramsey, Eric Wieser)

### 59.2 Homomorphisms of `R`-coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Hom` (324 lines; 13 definitions/instances, 33 results; Kenny Lau, Yury Kudryashov, Amelia Livingston)

### 59.3 MulOpposite of coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.MulOpposite` (56 lines; 2 definitions/instances, 2 results; Monica Omar)

### 59.4 Tactic to reassociate comultiplication in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.CoassocSimps` (691 lines; 0 definitions/instances, 45 results; Andrew Yang, Yaël Dillies)

- 59.4.1 Notes

### 59.5 Isomorphisms of `R`-coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.Equiv` (337 lines; 16 definitions/instances, 33 results; Amelia Livingston)

### 59.6 Skew-primitive elements in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.Primitive` (144 lines; 2 definitions/instances, 12 results; Robert Hawkins)

### 59.7 Tensor products of coalgebras

*Source:* `Mathlib.RingTheory.Coalgebra.TensorProduct` (333 lines; 10 definitions/instances, 16 results; Amelia Livingston, Andrew Yang)

### 59.8 Convolution product on linear maps from a coalgebra to an algebra

*Source:* `Mathlib.RingTheory.Coalgebra.Convolution` (290 lines; 15 definitions/instances, 20 results; Yaël Dillies, Michał Mrugała, Yunzhou Xie)

### 59.9 Frobenius equations

*Source:* `Mathlib.RingTheory.Coalgebra.IsFrobenius` (259 lines; 6 definitions/instances, 18 results; Monica Omar)

- 59.9.1 Main definitions and results
- 59.9.2 Definition and basic properties
- 59.9.3 Unital coalgebras
- 59.9.4 The snake equations
- 59.9.5 Bialgebras and the Frobenius equations

### 59.10 Coalgebra structure on the quotient by a coideal

*Source:* `Mathlib.RingTheory.Coalgebra.Quotient` (92 lines; 4 definitions/instances, 6 results; Robert Hawkins)

### 59.11 The coalgebra structure on monoid algebras

*Source:* `Mathlib.RingTheory.Coalgebra.MonoidAlgebra` (105 lines; 4 definitions/instances, 8 results; Amelia Livingston)

### 59.12 Group-like elements in a coalgebra

*Source:* `Mathlib.RingTheory.Coalgebra.GroupLike` (164 lines; 4 definitions/instances, 8 results; Yaël Dillies, Michał Mrugała)

## 60. Bialgebra

### 60.1 Bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Basic` (215 lines; 6 definitions/instances, 14 results; Ali Ramsey, Kevin Buzzard)

### 60.2 Homomorphisms of `R`-bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Hom` (371 lines; 17 definitions/instances, 40 results; Kenny Lau, Yury Kudryashov, Amelia Livingston)

### 60.3 Isomorphisms of `R`-bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.Equiv` (344 lines; 20 definitions/instances, 39 results; Amelia Livingston)

### 60.4 Primitive elements in a bialgebra

*Source:* `Mathlib.RingTheory.Bialgebra.Primitive` (81 lines; 1 definitions/instances, 4 results; Robert Hawkins) · *cites* [GrinbergReiner2020]

### 60.5 Tensor products of bialgebras

*Source:* `Mathlib.RingTheory.Bialgebra.TensorProduct` (283 lines; 14 definitions/instances, 27 results; Amelia Livingston, Andrew Yang)

### 60.6 Convolution product on bialgebra homs

*Source:* `Mathlib.RingTheory.Bialgebra.Convolution` (174 lines; 9 definitions/instances, 21 results; Yaël Dillies, Michał Mrugała)

### 60.7 Bialgebra structure on `SymmetricAlgebra R M`

*Source:* `Mathlib.RingTheory.Bialgebra.SymmetricAlgebra` (63 lines; 2 definitions/instances, 3 results; Robert Hawkins)

### 60.8 Bialgebra structure on quotients

*Source:* `Mathlib.RingTheory.Bialgebra.Quotient` (85 lines; 4 definitions/instances, 5 results; Robert Hawkins)

### 60.9 Group-like elements in a bialgebra

*Source:* `Mathlib.RingTheory.Bialgebra.GroupLike` (96 lines; 7 definitions/instances, 9 results; Yaël Dillies, Michał Mrugała)

### 60.10 The bialgebra structure on monoid algebras

*Source:* `Mathlib.RingTheory.Bialgebra.MonoidAlgebra` (450 lines; 15 definitions/instances, 32 results; Amelia Livingston, Yaël Dillies, Michał Mrugała)

## 61. Hopf Algebra

### 61.1 Hopf algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.Basic` (183 lines; 5 definitions/instances, 10 results; Ali Ramsey) · *cites* [Kassel1995]

### 61.2 Primitive elements in a Hopf algebra

*Source:* `Mathlib.RingTheory.HopfAlgebra.Primitive` (48 lines; 0 definitions/instances, 3 results; Robert Hawkins) · *cites* [GrinbergReiner2020]

### 61.3 Tensor products of Hopf algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.TensorProduct` (60 lines; 1 definitions/instances, 1 results; Amelia Livingston, Andrew Yang)

### 61.4 Convolution product on Hopf algebra maps

*Source:* `Mathlib.RingTheory.HopfAlgebra.Convolution` (277 lines; 7 definitions/instances, 14 results; Yaël Dillies, Michał Mrugała, Yunzhou Xie)

### 61.5 Hopf algebra structure on quotients by Hopf ideals

*Source:* `Mathlib.RingTheory.HopfAlgebra.Quotient` (72 lines; 3 definitions/instances, 2 results; Robert Hawkins)

### 61.6 Group-like elements in a Hopf algebra

*Source:* `Mathlib.RingTheory.HopfAlgebra.GroupLike` (78 lines; 4 definitions/instances, 6 results; Yaël Dillies, Michał Mrugała)

### 61.7 The Hopf algebra structure on group algebras

*Source:* `Mathlib.RingTheory.HopfAlgebra.MonoidAlgebra` (92 lines; 3 definitions/instances, 4 results; Amelia Livingston)

## 62. Kaehler

### 62.1 The module of Kähler differentials

*Source:* `Mathlib.RingTheory.Kaehler.Basic` (880 lines; 23 definitions/instances, 44 results; Nicolò Cavalleri, Andrew Yang)

- 62.1.1 Future project

### 62.2 The Kähler differential module of polynomial algebras

*Source:* `Mathlib.RingTheory.Kaehler.Polynomial` (144 lines; 4 definitions/instances, 10 results; Andrew Yang)

### 62.3 Kähler differential module under base change

*Source:* `Mathlib.RingTheory.Kaehler.TensorProduct` (302 lines; 13 definitions/instances, 11 results; Andrew Yang)

### 62.4 The Jacobi-Zariski exact sequence

*Source:* `Mathlib.RingTheory.Kaehler.JacobiZariski` (565 lines; 4 definitions/instances, 32 results; Andrew Yang)

## 63. Divided Powers

### 63.1 Divided powers

*Source:* `Mathlib.RingTheory.DividedPowers.Basic` (447 lines; 7 definitions/instances, 23 results; Antoine Chambert-Loir, María-Inés de Frutos—Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 63.1.1 Discussion
- 63.1.2 Rewriting lemmas

### 63.2 Divided power morphisms

*Source:* `Mathlib.RingTheory.DividedPowers.DPMorphism` (261 lines; 10 definitions/instances, 13 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 63.2.1 Implementation remarks

### 63.3 Examples of divided power structures

*Source:* `Mathlib.RingTheory.DividedPowers.RatAlgebra` (314 lines; 7 definitions/instances, 21 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

### 63.4 Sub-divided power-ideals

*Source:* `Mathlib.RingTheory.DividedPowers.SubDPIdeal` (673 lines; 29 definitions/instances, 37 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [Berthelot-1974], [BerthelotOgus-1978], [Roby-1963], [Roby-1965]

- 63.4.1 Implementation remarks

### 63.5 Divided powers on `ℤ_[p]`

*Source:* `Mathlib.RingTheory.DividedPowers.Padic` (177 lines; 4 definitions/instances, 5 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

## 64. Noether normalization lemma

### 64.1 Noether normalization lemma

*Source:* `Mathlib.RingTheory.NoetherNormalization` (305 lines; 6 definitions/instances, 12 results; Riccardo Brasca, Sihan Su, Wan Lin, Xiaoyang Su)

- 64.1.1 Strategy of the proof

## 65. Power basis

### 65.1 Power basis

*Source:* `Mathlib.RingTheory.PowerBasis` (493 lines; 10 definitions/instances, 43 results; Anne Baanen)

## 66. Adjoining roots of polynomials

### 66.1 Adjoining roots of polynomials

*Source:* `Mathlib.RingTheory.AdjoinRoot` (1197 lines; 47 definitions/instances, 112 results; Mario Carneiro, Chris Hughes)

- 66.1.1 Main definitions and results

## 67. Derivation

### 67.1 Derivations

*Source:* `Mathlib.RingTheory.Derivation.Basic` (581 lines; 34 definitions/instances, 56 results; Nicolò Cavalleri, Andrew Yang) · *cites* [Rosenlicht_1972]

- 67.1.1 Future project

### 67.2 Differential and Algebras

*Source:* `Mathlib.RingTheory.Derivation.DifferentialRing` (100 lines; 6 definitions/instances, 3 results; Daniel Weber)

### 67.3 Derivations into Square-Zero Ideals

*Source:* `Mathlib.RingTheory.Derivation.ToSquareZero` (124 lines; 4 definitions/instances, 4 results; Nicolò Cavalleri, Andrew Yang)

### 67.4 Lie Algebra Structure on Derivations

*Source:* `Mathlib.RingTheory.Derivation.Lie` (122 lines; 7 definitions/instances, 7 results; Nicolò Cavalleri, Andrew Yang)

- 67.4.1 Lie structures

### 67.5 Coefficient-wise derivation on polynomials

*Source:* `Mathlib.RingTheory.Derivation.MapCoeffs` (196 lines; 3 definitions/instances, 19 results; Daniel Weber)

## 68. The conductor ideal

### 68.1 The conductor ideal

*Source:* `Mathlib.RingTheory.Conductor` (208 lines; 2 definitions/instances, 12 results; Paul Lezeau, Xavier Roblot, Andrew Yang) · *cites* [Neukirch1992]

## 69. Relation between norms and traces

### 69.1 Relation between norms and traces

*Source:* `Mathlib.RingTheory.NormTrace` (33 lines; 0 definitions/instances, 1 results; Andrew Yang)

## 70. Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`

### 70.1 Lemmas about `Algebra.trace` and `Algebra.norm` on `ℂ`

*Source:* `Mathlib.RingTheory.Complex` (47 lines; 0 definitions/instances, 4 results; Eric Wieser)

## 71. Adjoin

### 71.1 Adjoining elements to form subalgebras

*Source:* `Mathlib.RingTheory.Adjoin.Basic` (212 lines; 0 definitions/instances, 15 results; Kenny Lau)

### 71.2 Polynomials and adjoining roots

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Basic` (120 lines; 3 definitions/instances, 9 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker)

### 71.3 Adjoin one single element

*Source:* `Mathlib.RingTheory.Adjoin.Singleton` (64 lines; 4 definitions/instances, 2 results; Xavier Généreux, María Inés de Frutos Fernández)

### 71.4 Some results on dimensions of algebra adjoin

*Source:* `Mathlib.RingTheory.Adjoin.Dimension` (65 lines; 0 definitions/instances, 2 results; Jz Pan)

### 71.5 Adjoining elements to form subalgebras

*Source:* `Mathlib.RingTheory.Adjoin.FG` (212 lines; 2 definitions/instances, 15 results; Kenny Lau)

### 71.6 Adjoining elements and being finitely generated in an algebra tower

*Source:* `Mathlib.RingTheory.Adjoin.Tower` (158 lines; 0 definitions/instances, 5 results; Kenny Lau)

### 71.7 Finitely generated subalgebras of a base change obtained from an element

*Source:* `Mathlib.RingTheory.Adjoin.FGBaseChange` (35 lines; 0 definitions/instances, 1 results; Dion Leijnse)

### 71.8 Polynomials and adjoining transcendental elements

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Transcendental` (145 lines; 5 definitions/instances, 9 results; Xavier Généreux, María Inés de Frutos Fernández, Miriam Philipp, Justus Springer, Junyan Xu)

- 71.8.1 Instances

### 71.9 Power basis for `R[x]`

*Source:* `Mathlib.RingTheory.Adjoin.PowerBasis` (184 lines; 3 definitions/instances, 6 results; Anne Baanen)

### 71.10 Adjoining elements to a field

*Source:* `Mathlib.RingTheory.Adjoin.Field` (170 lines; 2 definitions/instances, 13 results; Chris Hughes)

### 71.11 Bivariate polynomials and adjoining transcendental elements

*Source:* `Mathlib.RingTheory.Adjoin.Polynomial.Bivariate` (81 lines; 1 definitions/instances, 4 results; Xavier Généreux, María Inés de Frutos Fernández)

## 72. Is Galois Group

### 72.1 Predicate for Galois Groups

*Source:* `Mathlib.RingTheory.IsGaloisGroup.Defs` (159 lines; 4 definitions/instances, 9 results; Thomas Browning)

### 72.2 Galois Groups of Rings

*Source:* `Mathlib.RingTheory.IsGaloisGroup.Basic` (263 lines; 11 definitions/instances, 9 results; Thomas Browning)

## 73. Support of a module

### 73.1 Support of a module

*Source:* `Mathlib.RingTheory.Support` (284 lines; 1 definitions/instances, 26 results; Andrew Yang)

## 74. Unique Factorization Domain

### 74.1 Unique factorization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Defs` (237 lines; 6 definitions/instances, 17 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.2 Basic results on unique factorization monoids

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Basic` (484 lines; 2 definitions/instances, 34 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.3 Unique factorization and normalization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.NormalizedFactors` (445 lines; 4 definitions/instances, 40 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.4 Finiteness of divisors

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Finite` (64 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.5 Multiplicative maps on unique factorization domains

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicative` (173 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.6 Set of factors

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.FactorSet` (636 lines; 12 definitions/instances, 65 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.7 Building GCD out of unique factorization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.GCDMonoid` (90 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.8 Unique factorization and multiplicity

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Multiplicity` (255 lines; 0 definitions/instances, 19 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.9 Unique factorization of natural numbers

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Nat` (71 lines; 2 definitions/instances, 2 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.10 Factors as finsupp

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Finsupp` (71 lines; 1 definitions/instances, 7 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.11 Localization

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Localization` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 74.12 Unique factorization and ascending chain condition on ideals

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Ideal` (73 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Jens Wagemaker, Aaron Anderson)

### 74.13 Kaplansky criterion for factoriality

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Kaplansky` (118 lines; 1 definitions/instances, 6 results; Riccardo Brasca, Emilie Uthaiwat)

### 74.14 The Moebius function on a unique factorization monoid

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.Moebius` (82 lines; 1 definitions/instances, 9 results; Thomas Browning)

### 74.15 The class group of a Unique Factorization Domain is trivial

*Source:* `Mathlib.RingTheory.UniqueFactorizationDomain.ClassGroup` (135 lines; 1 definitions/instances, 3 results; Boris Bilich, Alexei Piskunov, Jonathan Shneyer)

## 75. Roots Of Unity

### 75.1 Roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Basic` (342 lines; 11 definitions/instances, 28 results; Johan Commelin)

### 75.2 Primitive roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.PrimitiveRoots` (914 lines; 8 definitions/instances, 94 results; Johan Commelin)

### 75.3 Cyclotomic units.

*Source:* `Mathlib.RingTheory.RootsOfUnity.CyclotomicUnits` (170 lines; 0 definitions/instances, 12 results; Alex J. Best, Riccardo Brasca)

### 75.4 Commutative monoids with enough roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.EnoughRootsOfUnity` (128 lines; 5 definitions/instances, 6 results; Michael Stoll)

### 75.5 Complex roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Complex` (222 lines; 0 definitions/instances, 20 results; Johan Commelin, Snir Broshi)

### 75.6 Minimal polynomial of roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Minpoly` (226 lines; 0 definitions/instances, 12 results; Riccardo Brasca, Johan Commelin)

### 75.7 More results on primitive roots of unity

*Source:* `Mathlib.RingTheory.RootsOfUnity.Lemmas` (82 lines; 0 definitions/instances, 3 results; Michael Stoll)

### 75.8 Instances for HasEnoughRootsOfUnity

*Source:* `Mathlib.RingTheory.RootsOfUnity.AlgebraicallyClosed` (74 lines; 6 definitions/instances, 0 results; Michael Stoll)

## 76. Class Group

### 76.1 The ideal class group

*Source:* `Mathlib.RingTheory.ClassGroup.Basic` (515 lines; 10 definitions/instances, 36 results; Anne Baanen)

### 76.2 Class Group

*Source:* `Mathlib.RingTheory.ClassGroup` (11 lines; 0 definitions/instances, 0 results; Anne Baanen)

> ⚠ no module docstring — this section has no source narrative to start from.

### 76.3 Class group map induced by an extension of domains

*Source:* `Mathlib.RingTheory.ClassGroup.ExtendedHom` (210 lines; 4 definitions/instances, 13 results; Chris Birkbeck, Riccardo Brasca)

## 77. Linearly disjoint subalgebras

### 77.1 Linearly disjoint subalgebras

*Source:* `Mathlib.RingTheory.LinearDisjoint` (870 lines; 5 definitions/instances, 69 results; Jz Pan)

- 77.1.1 Equivalent characterization of linear disjointness
- 77.1.2 Equivalent characterization by `IsDomain` or `IsField` of tensor product
- 77.1.3 Other main results

## 78. The Hopkins–Levitzki theorem

### 78.1 The Hopkins–Levitzki theorem

*Source:* `Mathlib.RingTheory.HopkinsLevitzki` (194 lines; 1 definitions/instances, 14 results; Junyan Xu) · *cites* [Lorenz2008]

## 79. Jacobson

### 79.1 Jacobson radical of modules and rings

*Source:* `Mathlib.RingTheory.Jacobson.Radical` (212 lines; 3 definitions/instances, 27 results; Junyan Xu) · *cites* [Lorenz2008]

### 79.2 Jacobson radical

*Source:* `Mathlib.RingTheory.Jacobson.Ideal` (446 lines; 5 definitions/instances, 39 results; Kenny Lau, Devon Tuma, Wojciech Nawrocki)

### 79.3 Semiprimary rings

*Source:* `Mathlib.RingTheory.Jacobson.Semiprimary` (64 lines; 2 definitions/instances, 5 results; Junyan Xu)

### 79.4 Jacobson radical of polynomial ring

*Source:* `Mathlib.RingTheory.Jacobson.Polynomial` (78 lines; 0 definitions/instances, 4 results; Devon Tuma)

### 79.5 Jacobson Rings

*Source:* `Mathlib.RingTheory.Jacobson.Ring` (740 lines; 7 definitions/instances, 36 results; Devon Tuma)

### 79.6 Artinian rings over Jacobson rings

*Source:* `Mathlib.RingTheory.Jacobson.Artinian` (53 lines; 0 definitions/instances, 4 results; Junyan Xu, Andrew Yang)

## 80. Nullstellensatz

### 80.1 Nullstellensatz

*Source:* `Mathlib.RingTheory.Nullstellensatz` (189 lines; 5 definitions/instances, 20 results; Devon Tuma)

## 81. Mv Polynomial

### 81.1 Algebra towers for multivariate polynomial

*Source:* `Mathlib.RingTheory.MvPolynomial.Tower` (92 lines; 0 definitions/instances, 6 results; Yuyang Zhao)

### 81.2 Symmetric Polynomials and Elementary Symmetric Polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.Defs` (422 lines; 11 definitions/instances, 50 results; Hanting Zhang, Johan Commelin)

### 81.3 Newton's Identities

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.NewtonIdentities` (271 lines; 3 definitions/instances, 21 results; Michael Lee) · *cites* [zeilberger1984]

### 81.4 Constructing Ring terms from MvPolynomial

*Source:* `Mathlib.RingTheory.MvPolynomial.FreeCommRing` (101 lines; 2 definitions/instances, 2 results; Chris Hughes)

### 81.5 The Fundamental Theorem of Symmetric Polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.FundamentalTheorem` (354 lines; 5 definitions/instances, 23 results; Junyan Xu)

- 81.5.1 Proof strategy

### 81.6 Multivariate polynomials over commutative rings

*Source:* `Mathlib.RingTheory.MvPolynomial.Basic` (237 lines; 13 definitions/instances, 17 results; Johannes Hölzl)

### 81.7 Weighted homogeneous polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.WeightedHomogeneous` (738 lines; 9 definitions/instances, 62 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 81.7.1 Main definitions/lemmas
- 81.7.2 `weight`

### 81.8 Localization and multivariate polynomial rings

*Source:* `Mathlib.RingTheory.MvPolynomial.Localization` (130 lines; 4 definitions/instances, 5 results; Christian Merten)

### 81.9 Evaluating symmetric polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Symmetric.Eval` (183 lines; 2 definitions/instances, 11 results; Yuyang Zhao)

### 81.10 Determinantal ideals of a generic matrix

*Source:* `Mathlib.RingTheory.MvPolynomial.DeterminantalIdeal` (125 lines; 3 definitions/instances, 11 results; Jiabai Wang)

### 81.11 Homogeneous polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.Homogeneous` (700 lines; 6 definitions/instances, 76 results; Johan Commelin, Eric Wieser)

- 81.11.1 Main definitions/lemmas
- 81.11.2 Library notes

### 81.12 Euler's homogeneous identity

*Source:* `Mathlib.RingTheory.MvPolynomial.EulerIdentity` (81 lines; 0 definitions/instances, 4 results; Junyan Xu)

### 81.13 Degree, leading coefficient and leading term of polynomials with respect to a monomial order

*Source:* `Mathlib.RingTheory.MvPolynomial.MonomialOrder` (1461 lines; 7 definitions/instances, 177 results; Antoine Chambert-Loir) · *cites* [Becker-Weispfenning1993]

### 81.14 Division algorithm with respect to monomial orders

*Source:* `Mathlib.RingTheory.MvPolynomial.Groebner` (271 lines; 2 definitions/instances, 7 results; Antoine Chambert-Loir) · *cites* [Becker-Weispfenning1993]

### 81.15 Some lemmas about the degree lexicographic monomial order on multivariate polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.MonomialOrder.DegLex` (54 lines; 0 definitions/instances, 2 results; Antoine Chambert-Loir)

### 81.16 Multivariate polynomials over fields

*Source:* `Mathlib.RingTheory.MvPolynomial` (65 lines; 1 definitions/instances, 5 results; Johannes Hölzl)

### 81.17 Lemmas about ideals of `MvPolynomial`

*Source:* `Mathlib.RingTheory.MvPolynomial.Ideal` (232 lines; 1 definitions/instances, 23 results; Eric Wieser)

### 81.18 Irreducibility of linear and quadratic polynomials

*Source:* `Mathlib.RingTheory.MvPolynomial.IrreducibleQuadratic` (237 lines; 3 definitions/instances, 6 results; Antoine Chambert-Loir, Johan Commelin, Andrew Yang)

- 81.18.1 The quadratic polynomial $$\sum_{i=1}^n X_i Y_i$$.

### 81.19 Results on `MvPolynomial.expand`

*Source:* `Mathlib.RingTheory.MvPolynomial.Expand` (53 lines; 0 definitions/instances, 3 results; Wenrong Zou)

## 82. Simple Module

### 82.1 Simple Modules

*Source:* `Mathlib.RingTheory.SimpleModule.Basic` (592 lines; 24 definitions/instances, 58 results; Aaron Anderson) · *cites* [Lorenz2008]

### 82.2 Isotypic modules and isotypic components

*Source:* `Mathlib.RingTheory.SimpleModule.Isotypic` (508 lines; 16 definitions/instances, 47 results; Junyan Xu)

### 82.3 Modules over semisimple rings are injective and projective

*Source:* `Mathlib.RingTheory.SimpleModule.InjectiveProjective` (36 lines; 0 definitions/instances, 2 results; Sophie Morel)

### 82.4 Wedderburn–Artin Theorem

*Source:* `Mathlib.RingTheory.SimpleModule.WedderburnArtin` (257 lines; 3 definitions/instances, 22 results; Junyan Xu)

### 82.5 A module over a division ring is simple iff it has rank one

*Source:* `Mathlib.RingTheory.SimpleModule.Rank` (25 lines; 0 definitions/instances, 1 results; Junyan Xu)

### 82.6 Wedderburn–Artin Theorem over an algebraically closed field

*Source:* `Mathlib.RingTheory.SimpleModule.IsAlgClosed` (44 lines; 0 definitions/instances, 2 results; Junyan Xu)

## 83. Discrete Valuation Ring

### 83.1 Discrete valuation rings

*Source:* `Mathlib.RingTheory.DiscreteValuationRing.Basic` (715 lines; 10 definitions/instances, 49 results; Kevin Buzzard)

- 83.1.1 Important definitions
- 83.1.2 The additive valuation on a DVR

### 83.2 Equivalent conditions for DVR

*Source:* `Mathlib.RingTheory.DiscreteValuationRing.TFAE` (261 lines; 2 definitions/instances, 8 results; Andrew Yang)

## 84. Algebraic Independent

### 84.1 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Defs` (199 lines; 6 definitions/instances, 21 results; Chris Hughes)

### 84.2 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Basic` (500 lines; 3 definitions/instances, 61 results; Chris Hughes)

### 84.3 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Transcendental` (289 lines; 0 definitions/instances, 31 results; Chris Hughes)

### 84.4 Algebraic Independence

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.Adjoin` (75 lines; 2 definitions/instances, 4 results; Chris Hughes)

### 84.5 Transcendence basis

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.TranscendenceBasis` (612 lines; 3 definitions/instances, 54 results; Chris Hughes)

### 84.6 Cardinality of a transcendence basis

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.RankAndCardinality` (89 lines; 0 definitions/instances, 4 results; Chris Hughes)

### 84.7 Algebraic independence persists to the algebraic closure

*Source:* `Mathlib.RingTheory.AlgebraicIndependent.AlgebraicClosure` (149 lines; 0 definitions/instances, 15 results; Junyan Xu)

## 85. Nilpotent

### 85.1 Definition of nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Defs` (185 lines; 4 definitions/instances, 20 results; Oliver Nash)

### 85.2 Nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Basic` (234 lines; 1 definitions/instances, 29 results; Oliver Nash)

### 85.3 Exponential map on algebras

*Source:* `Mathlib.RingTheory.Nilpotent.Exp` (252 lines; 1 definitions/instances, 12 results; Janos Wolosz)

### 85.4 Nilpotent elements

*Source:* `Mathlib.RingTheory.Nilpotent.Lemmas` (168 lines; 1 definitions/instances, 18 results; Oliver Nash)

### 85.5 Geometrically reduced algebras

*Source:* `Mathlib.RingTheory.Nilpotent.GeometricallyReduced` (104 lines; 2 definitions/instances, 4 results; Dion Leijnse)

## 86. ZMod

### 86.1 `ZMod (p ^ r)` is a local ring

*Source:* `Mathlib.RingTheory.ZMod.LocalRing` (39 lines; 1 definitions/instances, 1 results; Nicola Falciola)

### 86.2 Ring-theoretic facts about `ZMod n`

*Source:* `Mathlib.RingTheory.ZMod` (55 lines; 1 definitions/instances, 3 results; Alex J. Best)

### 86.3 Torsion group of `ZMod p` for prime `p`

*Source:* `Mathlib.RingTheory.ZMod.Torsion` (38 lines; 1 definitions/instances, 1 results; Yakov Pechersky)

### 86.4 Cyclicity of the units of `ZMod n`

*Source:* `Mathlib.RingTheory.ZMod.UnitsCyclic` (452 lines; 2 definitions/instances, 27 results; Antoine Chambert-Loir, Junyan Xu) · *cites* [IrelandRosen1990]

## 87. Mv Power Series

### 87.1 Formal (multivariate) power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Basic` (1017 lines; 33 definitions/instances, 112 results; Johan Commelin, Kenny Lau) · *cites* [bourbaki1981]

- 87.1.1 Note

### 87.2 Order of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Order` (794 lines; 6 definitions/instances, 77 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 87.2.1 Weighted Order
- 87.2.2 Order
- 87.2.3 Homogeneous components

### 87.3 Gauss norm for multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.GaussNorm` (267 lines; 3 definitions/instances, 13 results; William Coram)

- 87.3.1 Main definitions and results

### 87.4 Formal (multivariate) power series - Truncation

*Source:* `Mathlib.RingTheory.MvPowerSeries.Trunc` (385 lines; 4 definitions/instances, 46 results; Johan Commelin, Kenny Lau)

### 87.5 LexOrder of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.LexOrder` (173 lines; 1 definitions/instances, 12 results; Antoine Chambert-Loir)

### 87.6 ZeroDivisors in a MvPowerSeries ring

*Source:* `Mathlib.RingTheory.MvPowerSeries.NoZeroDivisors` (207 lines; 1 definitions/instances, 11 results; Antoine Chambert-Loir) · *cites* [Fields1971]

- 87.6.1 Instance
- 87.6.2 Remark

### 87.7 Formal (multivariate) power series - Inverses

*Source:* `Mathlib.RingTheory.MvPowerSeries.Inverse` (298 lines; 6 definitions/instances, 23 results; Johan Commelin, Kenny Lau)

### 87.8 Lemmas about ideals of `MvPowerSeries`

*Source:* `Mathlib.RingTheory.MvPowerSeries.Ideal` (87 lines; 0 definitions/instances, 5 results; Wenrong Zou)

### 87.9 Product topology on multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.PiTopology` (388 lines; 1 definitions/instances, 32 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

- 87.9.1 Instances

### 87.10 Linear topology on the ring of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.LinearTopology` (175 lines; 3 definitions/instances, 6 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

- 87.10.1 Instances
- 87.10.2 Note

### 87.11 Formal partial derivatives of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Derivative` (208 lines; 2 definitions/instances, 22 results; Justus Springer)

### 87.12 Evaluation of multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Evaluation` (360 lines; 7 definitions/instances, 30 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

### 87.13 Substitutions in multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Substitution` (820 lines; 7 definitions/instances, 87 results; Antoine Chambert-Loir, María Inés de Frutos Fernández) · *cites* [bourbaki1981]

### 87.14 Renaming variables of power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Rename` (330 lines; 5 definitions/instances, 42 results; Riccardo Brasca, Bingyu Xia)

### 87.15 Multivariate restricted power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Restricted` (383 lines; 14 definitions/instances, 47 results; William Coram)

### 87.16 Equivalences related to power series rings

*Source:* `Mathlib.RingTheory.MvPowerSeries.Equiv` (442 lines; 11 definitions/instances, 36 results; Bingyu Xia, Wenrong Zou)

### 87.17 Expand multivariate power series

*Source:* `Mathlib.RingTheory.MvPowerSeries.Expand` (269 lines; 1 definitions/instances, 24 results; Wenrong Zou)

- 87.17.1 Main declaration

## 88. Extension

### 88.1 Extension of algebras

*Source:* `Mathlib.RingTheory.Extension.Basic` (572 lines; 33 definitions/instances, 36 results; Andrew Yang)

### 88.2 Generators of algebras

*Source:* `Mathlib.RingTheory.Extension.Generators` (801 lines; 38 definitions/instances, 43 results; Andrew Yang)

### 88.3 Presentations of algebras

*Source:* `Mathlib.RingTheory.Extension.Presentation.Basic` (552 lines; 19 definitions/instances, 33 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 88.3.1 Notes
- 88.3.2 Composition of presentations

### 88.4 Naive cotangent complex associated to a presentation.

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Basic` (604 lines; 22 definitions/instances, 38 results; Andrew Yang)

### 88.5 Base change for the naive cotangent complex

*Source:* `Mathlib.RingTheory.Extension.Cotangent.BaseChange` (219 lines; 5 definitions/instances, 7 results; Christian Merten)

### 88.6 Extension of Scalars for Algebra Extensions

*Source:* `Mathlib.RingTheory.Extension.ExtendScalars` (169 lines; 6 definitions/instances, 6 results; Bingyu Xia)

- 88.6.1 Main definitions and results

### 88.7 Submersive presentations

*Source:* `Mathlib.RingTheory.Extension.Presentation.Submersive` (657 lines; 26 definitions/instances, 33 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 88.7.1 Notes
- 88.7.2 Jacobian of composition

### 88.8 Presentations on subrings

*Source:* `Mathlib.RingTheory.Extension.Presentation.Core` (384 lines; 27 definitions/instances, 27 results; Christian Merten)

### 88.9 Computation of Jacobian of presentations from basis of Cotangent

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Free` (138 lines; 0 definitions/instances, 4 results; Christian Merten)

### 88.10 Cotangent and localization away

*Source:* `Mathlib.RingTheory.Extension.Cotangent.LocalizationAway` (246 lines; 3 definitions/instances, 13 results; Christian Merten)

### 88.11 Basis of cotangent space can be realized as a presentation

*Source:* `Mathlib.RingTheory.Extension.Cotangent.Basis` (432 lines; 20 definitions/instances, 14 results; Christian Merten)

## 89. Power Series

### 89.1 Formal power series (in one variable)

*Source:* `Mathlib.RingTheory.PowerSeries.Basic` (964 lines; 21 definitions/instances, 142 results; Johan Commelin, Kenny Lau, Ralf Stephan)

### 89.2 Definition of well-known power series

*Source:* `Mathlib.RingTheory.PowerSeries.WellKnown` (217 lines; 4 definitions/instances, 21 results; Yury Kudryashov)

### 89.3 Schröder Numbers Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Schroder` (113 lines; 1 definitions/instances, 5 results; Weijie Jiang)

### 89.4 Formal power series in one variable - Truncation

*Source:* `Mathlib.RingTheory.PowerSeries.Trunc` (259 lines; 2 definitions/instances, 32 results; Johan Commelin, Kenny Lau)

### 89.5 Gauss norm for power series

*Source:* `Mathlib.RingTheory.PowerSeries.GaussNorm` (111 lines; 2 definitions/instances, 7 results; Fabrizio Barroero)

- 89.5.1 Main definitions and results

### 89.6 Formal power series (in one variable) - Order

*Source:* `Mathlib.RingTheory.PowerSeries.Order` (471 lines; 4 definitions/instances, 55 results; Johan Commelin, Kenny Lau)

### 89.7 Catalan Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Catalan` (59 lines; 1 definitions/instances, 3 results; Weijie Jiang)

### 89.8 Some results on the coefficients of multiplication of two power series

*Source:* `Mathlib.RingTheory.PowerSeries.CoeffMulMem` (76 lines; 0 definitions/instances, 6 results; Jz Pan)

### 89.9 Power series over rings with no zero divisors

*Source:* `Mathlib.RingTheory.PowerSeries.NoZeroDivisors` (85 lines; 2 definitions/instances, 4 results; Johan Commelin, Kenny Lau)

- 89.9.1 Instance

### 89.10 Product topology on power series

*Source:* `Mathlib.RingTheory.PowerSeries.PiTopology` (339 lines; 0 definitions/instances, 28 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

- 89.10.1 Instances

### 89.11 Binomial Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Binomial` (103 lines; 1 definitions/instances, 6 results; Scott Carnahan)

### 89.12 Evaluation of power series

*Source:* `Mathlib.RingTheory.PowerSeries.Evaluation` (248 lines; 5 definitions/instances, 28 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández) · *cites* [bourbaki1981]

### 89.13 Univariate restricted power series

*Source:* `Mathlib.RingTheory.PowerSeries.Restricted` (96 lines; 3 definitions/instances, 11 results; William Coram)

### 89.14 Substitutions in power series

*Source:* `Mathlib.RingTheory.PowerSeries.Substitution` (672 lines; 8 definitions/instances, 84 results; Antoine Chambert-Loir, María Inés de Frutos Fernández)

### 89.15 Formal derivatives of univariate power series

*Source:* `Mathlib.RingTheory.PowerSeries.Derivative` (256 lines; 2 definitions/instances, 32 results; Richard M. Hill, Ralf Stephan)

### 89.16 Formal power series - Inverses

*Source:* `Mathlib.RingTheory.PowerSeries.Inverse` (345 lines; 10 definitions/instances, 38 results; Johan Commelin, Kenny Lau, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 89.17 Ideals in power series.

*Source:* `Mathlib.RingTheory.PowerSeries.Ideal` (215 lines; 2 definitions/instances, 8 results; Riccardo Brasca, Anthony Fernandes, Marc Robin) · *cites* [zbMATH05171613]

### 89.18 Weierstrass preparation theorem for power series over a complete local ring

*Source:* `Mathlib.RingTheory.PowerSeries.WeierstrassPreparation` (903 lines; 18 definitions/instances, 66 results; Jz Pan)

- 89.18.1 Weierstrass division
- 89.18.2 Weierstrass preparation theorem

### 89.19 Exponential module of a commutative ring

*Source:* `Mathlib.RingTheory.PowerSeries.ExponentialModule` (346 lines; 10 definitions/instances, 33 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 89.20 Exponential Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Exp` (178 lines; 1 definitions/instances, 11 results; Yuma Mizuno, Ralf Stephan)

- 89.20.1 Derivative of exp
- 89.20.2 Uniqueness characterization
- 89.20.3 Order and invertibility

### 89.21 Logarithmic Power Series

*Source:* `Mathlib.RingTheory.PowerSeries.Log` (163 lines; 2 definitions/instances, 16 results; Ralf Stephan)

- 89.21.1 Substitution
- 89.21.2 Log and exp as inverses

### 89.22 Expand power series

*Source:* `Mathlib.RingTheory.PowerSeries.Expand` (140 lines; 1 definitions/instances, 21 results; Wenrong Zou)

- 89.22.1 Main declaration

## 90. Laurent Series

### 90.1 Laurent Series

*Source:* `Mathlib.RingTheory.LaurentSeries` (1241 lines; 35 definitions/instances, 84 results; Aaron Anderson, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 90.1.1 About the `X`-Adic valuation:

## 91. Discriminant of a family of vectors

### 91.1 Discriminant of a family of vectors

*Source:* `Mathlib.RingTheory.Discriminant` (309 lines; 1 definitions/instances, 16 results; Riccardo Brasca)

## 92. Normal closure of an extension of domains

### 92.1 Normal closure of an extension of domains

*Source:* `Mathlib.RingTheory.NormalClosure` (144 lines; 14 definitions/instances, 0 results; Xavier Roblot)

- 92.1.1 Technical notes

## 93. Integral Closure

### 93.1 Integral closure of a subring.

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.Defs` (57 lines; 3 definitions/instances, 0 results; Kenny Lau)

### 93.2 Integral algebras

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Defs` (48 lines; 1 definitions/instances, 2 results; Kenny Lau)

### 93.3 Integral closure as a characteristic predicate

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Defs` (39 lines; 1 definitions/instances, 1 results; Kenny Lau)

### 93.4 Properties of integral elements.

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.Basic` (269 lines; 0 definitions/instances, 32 results; Kenny Lau)

### 93.5 Integral closure of a subring.

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Basic` (291 lines; 9 definitions/instances, 31 results; Kenny Lau)

### 93.6 Integrality over ideals

*Source:* `Mathlib.RingTheory.IntegralClosure.Algebra.Ideal` (102 lines; 0 definitions/instances, 4 results; Andrew Yang)

### 93.7 Almost integral elements

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegral.AlmostIntegral` (135 lines; 2 definitions/instances, 9 results; Andrew Yang)

### 93.8 # Integral closure as a characteristic predicate

*Source:* `Mathlib.RingTheory.IntegralClosure.IsIntegralClosure.Basic` (725 lines; 15 definitions/instances, 83 results; Kenny Lau)

### 93.9 Integrally closed rings

*Source:* `Mathlib.RingTheory.IntegralClosure.IntegrallyClosed` (404 lines; 8 definitions/instances, 32 results; Anne Baanen)

- 93.9.1 TODO Related notions

### 93.10 Going down for integrally closed domains

*Source:* `Mathlib.RingTheory.IntegralClosure.GoingDown` (91 lines; 1 definitions/instances, 1 results; Andrew Yang)

### 93.11 Restriction of various maps between fields to integrally closed subrings.

*Source:* `Mathlib.RingTheory.IntegralClosure.IntegralRestrict` (538 lines; 10 definitions/instances, 33 results; Andrew Yang)

## 94. Ring-theoretic properties of quadratic algebras

### 94.1 Ring-theoretic properties of quadratic algebras

*Source:* `Mathlib.RingTheory.QuadraticAlgebra` (80 lines; 0 definitions/instances, 5 results; Xavier Roblot)

## 95. Tensor Product

### 95.1 The tensor product of R-algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Basic` (737 lines; 31 definitions/instances, 46 results; Kim Morrison, Johan Commelin) · *cites* [Kassel1995]

- 95.1.1 The `R`-algebra structure on `A ⊗[R] B`

### 95.2 Maps between tensor products of R-algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Maps` (981 lines; 35 definitions/instances, 93 results; Kim Morrison, Johan Commelin) · *cites* [Kassel1995]

### 95.3 Tensor product and products of algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Pi` (115 lines; 4 definitions/instances, 10 results; Christian Merten)

### 95.4 Monoid algebras commute with base change

*Source:* `Mathlib.RingTheory.TensorProduct.MonoidAlgebra` (162 lines; 8 definitions/instances, 10 results; Michał Mrugała)

### 95.5 Finiteness of the tensor product of (sub)modules

*Source:* `Mathlib.RingTheory.TensorProduct.Finite` (189 lines; 3 definitions/instances, 9 results; Kim Morrison, Johan Commelin)

### 95.6 Lemmas about `IsBaseChange` under exact sequences

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeRightExact` (66 lines; 0 definitions/instances, 1 results; Jingting Wang, Nailin Guan)

### 95.7 Interaction between quotients and tensor products for algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Quotient` (198 lines; 6 definitions/instances, 11 results; Christian Merten, Yi Song, Sihan Su)

### 95.8 Tensor Product of (multivariate) polynomial rings

*Source:* `Mathlib.RingTheory.TensorProduct.MvPolynomial` (187 lines; 6 definitions/instances, 15 results; Antoine Chambert-Loir)

### 95.9 Results on bases of tensor products

*Source:* `Mathlib.RingTheory.TensorProduct.Free` (135 lines; 3 definitions/instances, 9 results; Kim Morrison, Johan Commelin)

### 95.10 Base change properties

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangePi` (152 lines; 2 definitions/instances, 6 results; Christian Merten, Antoine Chambert-Loir)

### 95.11 Base change of a free module

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeFree` (137 lines; 1 definitions/instances, 7 results; Antoine Chambert-Loir)

### 95.12 Tensor products and finitely generated submodules

*Source:* `Mathlib.RingTheory.TensorProduct.DirectLimitFG` (345 lines; 4 definitions/instances, 16 results; Antoine Chambert-Loir, María-Inés de Frutos Fernández)

### 95.13 Nontriviality of tensor product of algebras

*Source:* `Mathlib.RingTheory.TensorProduct.Nontrivial` (49 lines; 0 definitions/instances, 1 results; Jz Pan)

### 95.14 Base change properties for modules of linear maps

*Source:* `Mathlib.RingTheory.TensorProduct.IsBaseChangeHom` (239 lines; 4 definitions/instances, 13 results; Antoine Chambert-Loir)

### 95.15 Exactness properties of the difference map on tensor products

*Source:* `Mathlib.RingTheory.TensorProduct.IncludeLeftSubRight` (195 lines; 3 definitions/instances, 12 results; Yong-Gyu Choi)

## 96. Witt Vector

### 96.1 Witt polynomials

*Source:* `Mathlib.RingTheory.WittVector.WittPolynomial` (291 lines; 2 definitions/instances, 19 results; Johan Commelin, Robert Y. Lewis)

- 96.1.1 Witt polynomials as a basis of the polynomial algebra

### 96.2 Witt structure polynomials

*Source:* `Mathlib.RingTheory.WittVector.StructurePolynomial` (417 lines; 2 definitions/instances, 20 results; Johan Commelin, Robert Y. Lewis)

- 96.2.1 Special cases
- 96.2.2 Outline of the proof

### 96.3 Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Defs` (382 lines; 27 definitions/instances, 36 results; Johan Commelin, Robert Y. Lewis)

### 96.4 Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Basic` (352 lines; 10 definitions/instances, 35 results; Johan Commelin, Robert Y. Lewis)

### 96.5 Teichmüller lifts

*Source:* `Mathlib.RingTheory.WittVector.Teichmuller` (134 lines; 2 definitions/instances, 10 results; Johan Commelin)

- 96.5.1 `teichmuller` is a monoid homomorphism

### 96.6 The `IsPoly` predicate

*Source:* `Mathlib.RingTheory.WittVector.IsPoly` (481 lines; 16 definitions/instances, 13 results; Johan Commelin, Robert Y. Lewis)

- 96.6.1 On higher arity analogues
- 96.6.2 Tactics

### 96.7 `init` and `tail`

*Source:* `Mathlib.RingTheory.WittVector.InitTail` (224 lines; 5 definitions/instances, 13 results; Johan Commelin, Robert Y. Lewis)

### 96.8 Multiplication by `n` in the ring of Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.MulP` (87 lines; 1 definitions/instances, 4 results; Johan Commelin)

### 96.9 The Verschiebung operator

*Source:* `Mathlib.RingTheory.WittVector.Verschiebung` (196 lines; 4 definitions/instances, 18 results; Johan Commelin)

### 96.10 The Frobenius operator

*Source:* `Mathlib.RingTheory.WittVector.Frobenius` (314 lines; 8 definitions/instances, 18 results; Johan Commelin)

- 96.10.1 Main definitions and results

### 96.11 Truncated Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Truncated` (483 lines; 24 definitions/instances, 38 results; Johan Commelin, Robert Y. Lewis)

### 96.12 Leading terms of Witt vector multiplication

*Source:* `Mathlib.RingTheory.WittVector.MulCoeff` (287 lines; 5 definitions/instances, 16 results; Robert Y. Lewis, Heather Macbeth)

### 96.13 Identities between operations on the ring of Witt vectors

*Source:* `Mathlib.RingTheory.WittVector.Identities` (237 lines; 0 definitions/instances, 23 results; Johan Commelin)

- 96.13.1 Iteration lemmas

### 96.14 Witt vectors over a domain

*Source:* `Mathlib.RingTheory.WittVector.Domain` (117 lines; 3 definitions/instances, 4 results; Robert Y. Lewis)

- 96.14.1 The `shift` operator

### 96.15 The ring of Witt vectors is p-torsion free and p-adically complete

*Source:* `Mathlib.RingTheory.WittVector.Complete` (141 lines; 2 definitions/instances, 6 results; Jiedong Jiang)

### 96.16 Teichmuller Series

*Source:* `Mathlib.RingTheory.WittVector.TeichmullerSeries` (139 lines; 0 definitions/instances, 5 results; Jiedong Jiang)

### 96.17 Witt vectors over a perfect ring

*Source:* `Mathlib.RingTheory.WittVector.DiscreteValuationRing` (158 lines; 4 definitions/instances, 5 results; Robert Y. Lewis, Heather Macbeth, Johan Commelin)

### 96.18 Solving equations about the Frobenius map on the field of fractions of `𝕎 k`

*Source:* `Mathlib.RingTheory.WittVector.FrobeniusFractionField` (262 lines; 5 definitions/instances, 12 results; Robert Y. Lewis, Heather Macbeth) · *cites* [dupuis-lewis-macbeth2022]

- 96.18.1 The recursive case of the vector coefficients

### 96.19 F-isocrystals over a perfect field

*Source:* `Mathlib.RingTheory.WittVector.Isocrystal` (215 lines; 10 definitions/instances, 2 results; Heather Macbeth) · *cites* [dupuis-lewis-macbeth2022], [manin1963]

- 96.19.1 Frobenius-linear maps
- 96.19.2 Isocrystals
- 96.19.3 Classification of isocrystals in dimension 1

### 96.20 Comparison isomorphism between `WittVector p (ZMod p)` and `ℤ_[p]`

*Source:* `Mathlib.RingTheory.WittVector.Compare` (208 lines; 5 definitions/instances, 14 results; Johan Commelin, Robert Y. Lewis)

## 97. Fractional Ideal

### 97.1 Fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Basic` (740 lines; 35 definitions/instances, 74 results; Anne Baanen, Filippo A. E. Nuccio)

- 97.1.1 `Lattice` section

### 97.2 More operations on fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Operations` (1078 lines; 12 definitions/instances, 112 results; Anne Baanen, Filippo A. E. Nuccio)

- 97.2.1 Main statement
- 97.2.2 `IsFractionRing` section
- 97.2.3 `quotient` section

### 97.3 Inverse operator for fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Inverse` (215 lines; 2 definitions/instances, 27 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

### 97.4 Extension of fractional ideals

*Source:* `Mathlib.RingTheory.FractionalIdeal.Extended` (331 lines; 3 definitions/instances, 23 results; James Sundstrom, Xavier Roblot)

### 97.5 Fractional ideal norms

*Source:* `Mathlib.RingTheory.FractionalIdeal.Norm` (159 lines; 1 definitions/instances, 10 results; Xavier Roblot)

- 97.5.1 Main definitions and results

## 98. Local isomorphisms

### 98.1 Local isomorphisms

*Source:* `Mathlib.RingTheory.LocalIso` (186 lines; 3 definitions/instances, 8 results; Jiedong Jiang, Christian Merten)

## 99. Algebraic

### 99.1 Algebraic elements and algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Defs` (110 lines; 5 definitions/instances, 7 results; Johan Commelin)

### 99.2 Algebraic functions

*Source:* `Mathlib.RingTheory.Algebraic.Pi` (85 lines; 3 definitions/instances, 4 results; Johan Commelin)

### 99.3 Linear independence of transcendental elements

*Source:* `Mathlib.RingTheory.Algebraic.LinearIndependent` (58 lines; 0 definitions/instances, 1 results; Johan Commelin)

### 99.4 Cardinality of algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Cardinality` (79 lines; 0 definitions/instances, 4 results; Chris Hughes)

### 99.5 Algebraic elements and algebraic extensions

*Source:* `Mathlib.RingTheory.Algebraic.Basic` (698 lines; 3 definitions/instances, 83 results; Johan Commelin)

### 99.6 Transcendental elements in `MvPolynomial`

*Source:* `Mathlib.RingTheory.Algebraic.MvPolynomial` (109 lines; 0 definitions/instances, 7 results; Johan Commelin)

### 99.7 Algebraic elements and integral elements

*Source:* `Mathlib.RingTheory.Algebraic.Integral` (722 lines; 20 definitions/instances, 63 results; Johan Commelin)

### 99.8 Denominators of elements of an algebra

*Source:* `Mathlib.RingTheory.Algebraic.Denominator` (102 lines; 2 definitions/instances, 8 results; Michail Karatarakis)

### 99.9 Strongly transcendental elements

*Source:* `Mathlib.RingTheory.Algebraic.StronglyTranscendental` (143 lines; 1 definitions/instances, 11 results; Andrew Yang)

## 100. Ring Perfection and Tilt

### 100.1 Ring Perfection and Tilt

*Source:* `Mathlib.RingTheory.Perfection` (829 lines; 35 definitions/instances, 75 results; Kenny Lau)

## 101. Teichmüller map

### 101.1 Teichmüller map

*Source:* `Mathlib.RingTheory.Teichmuller` (210 lines; 6 definitions/instances, 23 results; Kenny Lau)

## 102. Finiteness

### 102.1 Finiteness conditions in commutative algebra

*Source:* `Mathlib.RingTheory.Finiteness.Defs` (197 lines; 7 definitions/instances, 11 results; Johan Commelin)

### 102.2 Finitely generated submodules and bilinear maps

*Source:* `Mathlib.RingTheory.Finiteness.Bilinear` (41 lines; 0 definitions/instances, 1 results; Johan Commelin)

### 102.3 Finitely generated product (sub)modules

*Source:* `Mathlib.RingTheory.Finiteness.Prod` (56 lines; 1 definitions/instances, 1 results; Johan Commelin)

### 102.4 Basic results on finitely generated (sub)modules

*Source:* `Mathlib.RingTheory.Finiteness.Basic` (526 lines; 22 definitions/instances, 46 results; Johan Commelin)

### 102.5 Finite suprema of finite modules

*Source:* `Mathlib.RingTheory.Finiteness.Lattice` (36 lines; 1 definitions/instances, 0 results; Johan Commelin)

### 102.6 Finiteness of (sub)modules and finitely supported functions

*Source:* `Mathlib.RingTheory.Finiteness.Finsupp` (203 lines; 6 definitions/instances, 7 results; Johan Commelin)

### 102.7 Nakayama's lemma

*Source:* `Mathlib.RingTheory.Finiteness.Nakayama` (92 lines; 0 definitions/instances, 2 results; Johan Commelin)

### 102.8 Subalgebras that are finitely generated as submodules

*Source:* `Mathlib.RingTheory.Finiteness.Subalgebra` (66 lines; 1 definitions/instances, 5 results; Johan Commelin)

### 102.9 Finitely generated ideals

*Source:* `Mathlib.RingTheory.Finiteness.Ideal` (113 lines; 0 definitions/instances, 9 results; Johan Commelin)

### 102.10 Finite modules and types with finitely many elements

*Source:* `Mathlib.RingTheory.Finiteness.Cardinality` (149 lines; 6 definitions/instances, 10 results; Johan Commelin)

### 102.11 Finite and projective modules

*Source:* `Mathlib.RingTheory.Finiteness.Projective` (40 lines; 0 definitions/instances, 1 results; Johan Commelin)

### 102.12 Co-finitely generated submodules

*Source:* `Mathlib.RingTheory.Finiteness.Cofinite` (120 lines; 1 definitions/instances, 13 results; Martin Winter)

### 102.13 Nilpotent maps on finite modules

*Source:* `Mathlib.RingTheory.Finiteness.Nilpotent` (70 lines; 0 definitions/instances, 5 results; Johan Commelin)

### 102.14 Descend finiteness along quotients by nilpotent ideals

*Source:* `Mathlib.RingTheory.Finiteness.NilpotentKer` (67 lines; 0 definitions/instances, 1 results; Andrew Yang)

### 102.15 Finiteness of quotient modules

*Source:* `Mathlib.RingTheory.Finiteness.Quotient` (43 lines; 4 definitions/instances, 0 results; Anne Baanen, Yongle Hu)

### 102.16 Smallness properties of modules and algebras

*Source:* `Mathlib.RingTheory.Finiteness.Small` (94 lines; 6 definitions/instances, 5 results; Antoine Chambert-Loir, Maria-Inés de Frutos-Fernandez)

### 102.17 Locality of `Algebra.FiniteType`

*Source:* `Mathlib.RingTheory.Finiteness.FiniteTypeLocal` (164 lines; 0 definitions/instances, 4 results; Andrew Yang)

### 102.18 `Algebra.FinitePresentation` is local

*Source:* `Mathlib.RingTheory.Finiteness.FinitePresentationLocal` (148 lines; 1 definitions/instances, 3 results; Christian Merten)

### 102.19 Finitely presented algebras and finitely presented modules

*Source:* `Mathlib.RingTheory.Finiteness.ModuleFinitePresentation` (98 lines; 1 definitions/instances, 3 results; Christian Merten)

### 102.20 Descent of finiteness conditions under faithfully flat maps

*Source:* `Mathlib.RingTheory.Finiteness.Descent` (142 lines; 0 definitions/instances, 7 results; Christian Merten)

## 103. Invariant

### 103.1 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Defs` (38 lines; 1 definitions/instances, 0 results; Thomas Browning)

### 103.2 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Basic` (597 lines; 9 definitions/instances, 31 results; Thomas Browning)

### 103.3 Invariant Extensions of Rings and Galois Theory

*Source:* `Mathlib.RingTheory.Invariant.Galois` (157 lines; 2 definitions/instances, 6 results; Thomas Browning)

### 103.4 Invariant Extensions of Rings

*Source:* `Mathlib.RingTheory.Invariant.Profinite` (223 lines; 3 definitions/instances, 4 results; Andrew Yang)

## 104. Valuation

### 104.1 The basics of valuation theory.

*Source:* `Mathlib.RingTheory.Valuation.Basic` (1423 lines; 38 definitions/instances, 186 results; Kevin Buzzard, Johan Commelin, Patrick Massot, Filippo A. E. Nuccio)

### 104.2 Ring of integers under a given valuation

*Source:* `Mathlib.RingTheory.Valuation.Integers` (461 lines; 7 definitions/instances, 47 results; Kenny Lau)

### 104.3 `multiplicity` of a prime in an integral domain as an additive valuation

*Source:* `Mathlib.RingTheory.Valuation.PrimeMultiplicity` (33 lines; 1 definitions/instances, 1 results; Robert Y. Lewis, Chris Hughes)

### 104.4 Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.ValuativeRel.Basic` (1343 lines; 60 definitions/instances, 134 results; Aaron Liu, Adam Topaz)

- 104.4.1 Remark
- 104.4.2 Projects

### 104.5 Trivial Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.ValuativeRel.Trivial` (89 lines; 1 definitions/instances, 5 results; Yakov Pechersky)

### 104.6 Extending valuations to a localization

*Source:* `Mathlib.RingTheory.Valuation.ExtendToLocalization` (64 lines; 1 definitions/instances, 2 results; Adam Topaz)

### 104.7 The valuation on a quotient ring

*Source:* `Mathlib.RingTheory.Valuation.Quotient` (123 lines; 4 definitions/instances, 11 results; Kevin Buzzard, Johan Commelin, Patrick Massot)

### 104.8 Valuation Rings

*Source:* `Mathlib.RingTheory.Valuation.ValuationRing` (507 lines; 23 definitions/instances, 22 results; Adam Topaz)

### 104.9 Ring of integers under a given valuation in a multiplicatively archimedean codomain

*Source:* `Mathlib.RingTheory.Valuation.Archimedean` (94 lines; 2 definitions/instances, 4 results; Yakov Pechersky)

### 104.10 Basic lemmas on valuations that are trivial over a base ring

*Source:* `Mathlib.RingTheory.Valuation.IsTrivialOn` (92 lines; 0 definitions/instances, 3 results; Xavier Généreux, María Inés de Frutos-Fernández)

### 104.11 Rank one valuations

*Source:* `Mathlib.RingTheory.Valuation.RankOne` (278 lines; 12 definitions/instances, 13 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 104.12 Discrete Valuative Relations

*Source:* `Mathlib.RingTheory.Valuation.DiscreteValuativeRel` (80 lines; 0 definitions/instances, 2 results; Yakov Pechersky)

### 104.13 Valuation of an algebraic element

*Source:* `Mathlib.RingTheory.Valuation.Algebraic` (55 lines; 0 definitions/instances, 1 results; Aaron Liu)

### 104.14 Minimal polynomials.

*Source:* `Mathlib.RingTheory.Valuation.Minpoly` (61 lines; 0 definitions/instances, 2 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 104.15 Integral elements over the ring of integers of a valuation

*Source:* `Mathlib.RingTheory.Valuation.Integral` (93 lines; 1 definitions/instances, 4 results; Kenny Lau, Yakov Pechersky)

### 104.16 Valuation subrings of a field

*Source:* `Mathlib.RingTheory.Valuation.ValuationSubring` (921 lines; 52 definitions/instances, 107 results; Adam Topaz, Junyan Xu, Jack McKoen)

- 104.16.1 Projects
- 104.16.2 Pointwise actions

### 104.17 Algebra instances

*Source:* `Mathlib.RingTheory.Valuation.AlgebraInstances` (86 lines; 4 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 104.18 Extension of Valuations

*Source:* `Mathlib.RingTheory.Valuation.Extension` (330 lines; 11 definitions/instances, 26 results; Jiedong Jiang, Bichang Lei, María Inés de Frutos-Fernández, Filippo A. E. Nuccio) · *cites* [bourbaki1989b]

### 104.19 Ramification groups

*Source:* `Mathlib.RingTheory.Valuation.RamificationGroup` (57 lines; 4 definitions/instances, 0 results; Michail Karatarakis)

### 104.20 Valuation subrings are exactly the maximal local subrings

*Source:* `Mathlib.RingTheory.Valuation.LocalSubring` (253 lines; 3 definitions/instances, 15 results; Andrew Yang, Yaël Dillies, Javier López-Contreras, Daniel Funck, Junyan Xu)

### 104.21 Discrete Valuations

*Source:* `Mathlib.RingTheory.Valuation.Discrete.Basic` (474 lines; 12 definitions/instances, 36 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio) · *cites* [serre1968]

### 104.22 Discrete valuations have rank one

*Source:* `Mathlib.RingTheory.Valuation.Discrete.RankOne` (103 lines; 2 definitions/instances, 4 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 104.22.1 Main definitions and results

### 104.23 Valuations associated to discrete valuation rings

*Source:* `Mathlib.RingTheory.Valuation.Discrete.IsDiscreteValuationRing` (190 lines; 4 definitions/instances, 6 results; María Inés de Frutos-Fernández)

## 105. Order Of Vanishing

### 105.1 Order of vanishing

*Source:* `Mathlib.RingTheory.OrderOfVanishing.Basic` (346 lines; 5 definitions/instances, 28 results; Raphael Douglas Giles)

### 105.2 Order of vanishing in Noetherian rings.

*Source:* `Mathlib.RingTheory.OrderOfVanishing.Noetherian` (227 lines; 1 definitions/instances, 19 results; Raphael Douglas Giles)

## 106. Perfectoid

### 106.1 Untilt Function

*Source:* `Mathlib.RingTheory.Perfectoid.Untilt` (83 lines; 1 definitions/instances, 3 results; Jiedong Jiang) · *cites* [MR4446467]

- 106.1.1 Main theorem

### 106.2 Fontaine's θ map

*Source:* `Mathlib.RingTheory.Perfectoid.FontaineTheta` (218 lines; 3 definitions/instances, 11 results; Jiedong Jiang)

- 106.2.1 θ as a ring homomorphism

### 106.3 The de Rham Period Ring $\mathbb{B}_{dR}^+$ and $\mathbb{B}_{dR}$

*Source:* `Mathlib.RingTheory.Perfectoid.BDeRham` (97 lines; 3 definitions/instances, 0 results; Jiedong Jiang)

## 107. Spectrum

### 107.1 Prime spectrum of a commutative (semi)ring as a type

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Defs` (75 lines; 4 definitions/instances, 2 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang)

- 107.1.1 The specialization order

### 107.2 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Defs` (38 lines; 2 definitions/instances, 0 results; David Kurniadi Angdinata)

### 107.3 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Basic` (58 lines; 3 definitions/instances, 3 results; David Kurniadi Angdinata)

### 107.4 Prime spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Basic` (523 lines; 9 definitions/instances, 64 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang) · *cites* [samuel1967]

- 107.4.1 Conventions
- 107.4.2 Inspiration/contributors

### 107.5 Functoriality of the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.RingHom` (323 lines; 6 definitions/instances, 22 results; Johan Commelin, Filippo A. E. Nuccio, Andrew Yang)

### 107.6 Maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Localization` (284 lines; 8 definitions/instances, 23 results; David Kurniadi Angdinata)

### 107.7 The Zariski topology on the prime spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Topology` (1455 lines; 27 definitions/instances, 141 results; Johan Commelin)

- 107.7.1 Conventions
- 107.7.2 Inspiration/contributors
- 107.7.3 The specialization order

### 107.8 The Zariski topology on the maximal spectrum of a commutative (semi)ring

*Source:* `Mathlib.RingTheory.Spectrum.Maximal.Topology` (57 lines; 2 definitions/instances, 2 results; David Kurniadi Angdinata)

### 107.9 Constructible sets in the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.ConstructibleSet` (173 lines; 8 definitions/instances, 13 results; Yaël Dillies, Andrew Yang)

### 107.10 `Spec R[X] → Spec R` is an open map

*Source:* `Mathlib.RingTheory.Spectrum.Prime.IsOpenComapC` (82 lines; 1 definitions/instances, 4 results; Damiano Testa)

### 107.11 Lemmas regarding the prime spectrum of tensor products

*Source:* `Mathlib.RingTheory.Spectrum.Prime.TensorProduct` (85 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 107.12 Prime spectra of Noetherian and Artinian rings

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Noetherian` (96 lines; 3 definitions/instances, 3 results; Filippo A. E. Nuccio, Andrew Yang)

### 107.13 The prime spectrum of a Jacobson ring

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Jacobson` (114 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 107.14 Lemmas about `LTSeries` in the prime spectrum

*Source:* `Mathlib.RingTheory.Spectrum.Prime.LTSeries` (109 lines; 0 definitions/instances, 3 results; Yongle Hu)

### 107.15 Prime spectrum of (multivariate) polynomials

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Polynomial` (235 lines; 0 definitions/instances, 15 results; Andrew Yang)

### 107.16 Chevalley's theorem with complexity bound

*Source:* `Mathlib.RingTheory.Spectrum.Prime.ChevalleyComplexity` (906 lines; 12 definitions/instances, 22 results; Yaël Dillies, Andrew Yang)

- 107.16.1 Sketch proof
- 107.16.2 Main reference
- 107.16.3 The `C : R → R[X]` case
- 107.16.4 The `C : R → R[X₁, ..., Xₘ]` case
- 107.16.5 The general `f : R[Y₁, ..., Yₙ] → R[X₁, ..., Xₘ]` case

### 107.17 Chevalley's theorem

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Chevalley` (109 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 107.18 Purely inseparable extensions are universal homeomorphisms

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Homeomorph` (93 lines; 0 definitions/instances, 3 results; Christian Merten, Junyan Xu)

### 107.19 Subsets of prime spectra related to modules

*Source:* `Mathlib.RingTheory.Spectrum.Prime.Module` (57 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 107.20 The free locus of a module

*Source:* `Mathlib.RingTheory.Spectrum.Prime.FreeLocus` (399 lines; 2 definitions/instances, 32 results; Andrew Yang)

- 107.20.1 Main definitions and results

## 108. Grassmannians

### 108.1 Grassmannians

*Source:* `Mathlib.RingTheory.Grassmannian` (198 lines; 6 definitions/instances, 5 results; Kenny Lau) · *cites* [grothendieck-1971]

## 109. Adic Completion

### 109.1 Completion of a module with respect to an ideal.

*Source:* `Mathlib.RingTheory.AdicCompletion.Basic` (920 lines; 51 definitions/instances, 82 results; Kenny Lau, Judith Ludwig, Christian Merten, Jiedong Jiang)

### 109.2 Connection between adic properties and topological properties

*Source:* `Mathlib.RingTheory.AdicCompletion.Topology` (102 lines; 0 definitions/instances, 6 results; Andrew Yang)

### 109.3 Algebra instance on adic completion

*Source:* `Mathlib.RingTheory.AdicCompletion.Algebra` (492 lines; 32 definitions/instances, 38 results; Judith Ludwig, Christian Merten)

### 109.4 Lift of ring homomorphisms to adic completions

*Source:* `Mathlib.RingTheory.AdicCompletion.RingHom` (194 lines; 3 definitions/instances, 12 results; Jiedong Jiang)

### 109.5 Functoriality of adic completions

*Source:* `Mathlib.RingTheory.AdicCompletion.Functoriality` (468 lines; 10 definitions/instances, 34 results; Judith Ludwig, Christian Merten)

- 109.5.1 Adic completion in families

### 109.6 Exactness of adic completion

*Source:* `Mathlib.RingTheory.AdicCompletion.Exactness` (206 lines; 4 definitions/instances, 3 results; Judith Ludwig, Christian Merten)

### 109.7 Completeness of the Adic Completion for Finitely Generated Ideals

*Source:* `Mathlib.RingTheory.AdicCompletion.Completeness` (231 lines; 5 definitions/instances, 11 results; Bingyu Xia)

### 109.8 Adic completion as tensor product

*Source:* `Mathlib.RingTheory.AdicCompletion.AsTensorProduct` (382 lines; 7 definitions/instances, 19 results; Judith Ludwig, Christian Merten)

- 109.8.1 Noetherian case

### 109.9 Hausdorff-ness for Noetherian rings

*Source:* `Mathlib.RingTheory.AdicCompletion.Noetherian` (52 lines; 2 definitions/instances, 4 results; Andrew Yang)

### 109.10 Basic Properties of Complete Local Ring

*Source:* `Mathlib.RingTheory.AdicCompletion.LocalRing` (203 lines; 3 definitions/instances, 12 results; Nailin Guan)

## 110. Flat

### 110.1 Flat modules

*Source:* `Mathlib.RingTheory.Flat.Basic` (665 lines; 12 definitions/instances, 53 results; Johan Commelin, Jujian Zhang, Yongle Hu) · *cites* [Katsov2004], [KatsovNam2011]

- 110.1.1 Main declaration
- 110.1.2 Flatness over a semiring
- 110.1.3 Flatness over a ring

### 110.2 Base change along flat modules preserves equalizers

*Source:* `Mathlib.RingTheory.Flat.Equalizer` (382 lines; 14 definitions/instances, 21 results; Christian Merten)

### 110.3 Lemmas about `IsBaseChange` under exact sequences

*Source:* `Mathlib.RingTheory.Flat.IsBaseChange` (64 lines; 0 definitions/instances, 1 results; Jingting Wang, Nailin Guan)

### 110.4 Flatness is stable under composition and base change

*Source:* `Mathlib.RingTheory.Flat.Stability` (131 lines; 3 definitions/instances, 5 results; Christian Merten)

- 110.4.1 Composition
- 110.4.2 Base change

### 110.5 Faithfully flat modules

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Basic` (676 lines; 9 definitions/instances, 42 results; Judith Ludwig, Florent Schaffhauser, Yunzhou Xie, Jujian Zhang)

- 110.5.1 Main declaration
- 110.5.2 Faithfully flat modules and exact sequences
- 110.5.3 Faithfully flat modules and linear maps

### 110.6 Flatness and localization

*Source:* `Mathlib.RingTheory.Flat.Localization` (135 lines; 2 definitions/instances, 8 results; Junyan Xu)

### 110.7 Flat modules in domains

*Source:* `Mathlib.RingTheory.Flat.Domain` (83 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 110.8 Flat modules

*Source:* `Mathlib.RingTheory.Flat.Tensor` (100 lines; 0 definitions/instances, 8 results; Johan Commelin, Jujian Zhang) · *cites* [Lambek_1964]

### 110.9 The equational criterion for flatness

*Source:* `Mathlib.RingTheory.Flat.EquationalCriterion` (291 lines; 1 definitions/instances, 14 results; Mitchell Lee, Junyan Xu)

### 110.10 Properties of faithfully flat algebras

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Algebra` (170 lines; 4 definitions/instances, 9 results; Christian Merten, Yi Song, Sihan Su)

### 110.11 Tensoring with a flat module is an exact functor

*Source:* `Mathlib.RingTheory.Flat.CategoryTheory` (93 lines; 2 definitions/instances, 6 results; Jujian Zhang)

### 110.12 Properties satisfying faithfully flat descent for rings

*Source:* `Mathlib.RingTheory.Flat.FaithfullyFlat.Descent` (76 lines; 0 definitions/instances, 6 results; Christian Merten)

### 110.13 A finite flat module `M` is locally free if `rankAtStalk M` is constant

*Source:* `Mathlib.RingTheory.Flat.LocallyFree` (68 lines; 0 definitions/instances, 2 results; Yongle Hu)

### 110.14 Relationships between flatness and torsionfreeness.

*Source:* `Mathlib.RingTheory.Flat.TorsionFree` (153 lines; 2 definitions/instances, 6 results; Matthew Jasper, Kevin Buzzard)

### 110.15 Results for the rank of a finite flat algebra

*Source:* `Mathlib.RingTheory.Flat.Rank` (188 lines; 1 definitions/instances, 13 results; Christian Merten)

## 111. The Picard group of a commutative ring

### 111.1 The Picard group of a commutative ring

*Source:* `Mathlib.RingTheory.PicardGroup` (933 lines; 56 definitions/instances, 67 results; Junyan Xu) · *cites* [RobertsSingh1993], [Weibel2013], [BorgerJun2024]

## 112. Frobenius elements

### 112.1 Frobenius elements

*Source:* `Mathlib.RingTheory.Frobenius` (288 lines; 5 definitions/instances, 20 results; Andrew Yang)

## 113. Krull Dimension

### 113.1 Krull dimensions of (commutative) rings

*Source:* `Mathlib.RingTheory.KrullDimension.Basic` (211 lines; 5 definitions/instances, 32 results; Fangming Li, Jujian Zhang)

### 113.2 The Krull dimension of a field

*Source:* `Mathlib.RingTheory.KrullDimension.Field` (30 lines; 0 definitions/instances, 2 results; Fangming Li, Jujian Zhang)

### 113.3 Krull dimension and non-zero-divisors

*Source:* `Mathlib.RingTheory.KrullDimension.NonZeroDivisors` (132 lines; 0 definitions/instances, 9 results; Andrew Yang)

### 113.4 Zero-dimensional rings

*Source:* `Mathlib.RingTheory.KrullDimension.Zero` (206 lines; 2 definitions/instances, 22 results; Andrew Yang)

### 113.5 The Krull dimension of a local ring

*Source:* `Mathlib.RingTheory.KrullDimension.LocalRing` (51 lines; 0 definitions/instances, 1 results; Jingting Wang)

### 113.6 The Krull dimension of a principal ideal domain

*Source:* `Mathlib.RingTheory.KrullDimension.PID` (59 lines; 1 definitions/instances, 2 results; Jingting Wang)

### 113.7 Krull dimension of polynomial ring

*Source:* `Mathlib.RingTheory.KrullDimension.Polynomial` (142 lines; 0 definitions/instances, 7 results; Jingting Wang, Sihan Su, Yi Song, Christian Merten)

### 113.8 Krull Dimension of Module

*Source:* `Mathlib.RingTheory.KrullDimension.Module` (107 lines; 1 definitions/instances, 12 results; Nailin Guan)

### 113.9 Krull Dimension of quotient regular sequence

*Source:* `Mathlib.RingTheory.KrullDimension.Regular` (204 lines; 0 definitions/instances, 17 results; Nailin Guan, Yongle Hu)

## 114. Regular Local Ring

### 114.1 Regular local rings

*Source:* `Mathlib.RingTheory.RegularLocalRing.Defs` (133 lines; 4 definitions/instances, 7 results; Nailin Guan)

- 114.1.1 Main definitions and results

### 114.2 Polynomial over Regular Ring

*Source:* `Mathlib.RingTheory.RegularLocalRing.Polynomial` (113 lines; 2 definitions/instances, 1 results; Nailin Guan)

## 115. Local Properties

### 115.1 Local properties of modules and submodules

*Source:* `Mathlib.RingTheory.LocalProperties.Submodule` (215 lines; 0 definitions/instances, 22 results; Andrew Yang, David Swinarski)

### 115.2 Local properties about linear maps

*Source:* `Mathlib.RingTheory.LocalProperties.Exactness` (334 lines; 0 definitions/instances, 24 results; Sihan Su, Yongle Hu, Yi Song)

### 115.3 `Module.FinitePresentation` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.FinitePresentation` (58 lines; 0 definitions/instances, 2 results; Sihan Su, Yongle Hu, Yi Song)

### 115.4 Being projective is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Projective` (185 lines; 2 definitions/instances, 7 results; Andrew Yang, David Swinarski)

### 115.5 Local properties of commutative rings

*Source:* `Mathlib.RingTheory.LocalProperties.Basic` (589 lines; 16 definitions/instances, 36 results; Andrew Yang)

- 115.5.1 Naming Conventions

### 115.6 `IsReduced` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Reduced` (60 lines; 1 definitions/instances, 2 results; Andrew Yang)

### 115.7 Being injective is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Injective` (135 lines; 0 definitions/instances, 3 results; Nailin Guan)

### 115.8 `IsIntegrallyClosed` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.IntegrallyClosed` (95 lines; 0 definitions/instances, 7 results; Yongle Hu)

### 115.9 The Projective Dimension Equal to Supremum over Localizations

*Source:* `Mathlib.RingTheory.LocalProperties.ProjectiveDimension` (175 lines; 1 definitions/instances, 6 results; Nailin Guan)

### 115.10 Local properties for semilocal rings

*Source:* `Mathlib.RingTheory.LocalProperties.Semilocal` (145 lines; 0 definitions/instances, 6 results; Yiming Fu)

### 115.11 Relation of Injective Dimension with Localizations

*Source:* `Mathlib.RingTheory.LocalProperties.InjectiveDimension` (179 lines; 1 definitions/instances, 6 results; Nailin Guan)

### 115.12 `Module.Invertible` is a local property

*Source:* `Mathlib.RingTheory.LocalProperties.Invertible` (112 lines; 0 definitions/instances, 3 results; Yongle Hu)

## 116. Trace

### 116.1 Trace for (finite) ring extensions.

*Source:* `Mathlib.RingTheory.Trace.Defs` (189 lines; 2 definitions/instances, 16 results; Anne Baanen)

### 116.2 Trace for (finite) ring extensions.

*Source:* `Mathlib.RingTheory.Trace.Basic` (649 lines; 4 definitions/instances, 47 results; Anne Baanen)

### 116.3 The trace map on quotients and localizations

*Source:* `Mathlib.RingTheory.Trace.Quotient` (110 lines; 0 definitions/instances, 3 results; Andrew Yang, Riccardo Brasca)

## 117. Regular

### 117.1 Categorical constructions for `IsSMulRegular`

*Source:* `Mathlib.RingTheory.Regular.Category` (54 lines; 2 definitions/instances, 4 results; Jingting Wang, Wanyi He, Nailin Guan)

### 117.2 Lemmas about the `IsSMulRegular` Predicate

*Source:* `Mathlib.RingTheory.Regular.IsSMulRegular` (187 lines; 0 definitions/instances, 19 results; Brendan Murphy)

### 117.3 Freeness of `QuotSMulTop` by a regular element

*Source:* `Mathlib.RingTheory.Regular.Free` (70 lines; 1 definitions/instances, 1 results; Nailin Guan)

### 117.4 Regular sequences and weakly regular sequences

*Source:* `Mathlib.RingTheory.Regular.RegularSequence` (727 lines; 13 definitions/instances, 46 results; Brendan Murphy)

### 117.5 `RingTheory.Sequence.IsWeaklyRegular` is stable under flat base change

*Source:* `Mathlib.RingTheory.Regular.Flat` (101 lines; 0 definitions/instances, 8 results; Yongle Hu, Nailin Guan)

### 117.6 Hom(N,M) is subsingleton iff there exists a smul regular element of M in ann(N)

*Source:* `Mathlib.RingTheory.Regular.LinearMap` (113 lines; 0 definitions/instances, 2 results; Nailin Guan, Yi Song)

### 117.7 ProjectiveDimension of quotient by regular element

*Source:* `Mathlib.RingTheory.Regular.ProjectiveDimension` (184 lines; 0 definitions/instances, 4 results; Nailin Guan)

## 118. Depth

### 118.1 The Rees theorem

*Source:* `Mathlib.RingTheory.Depth.Rees` (185 lines; 0 definitions/instances, 4 results; Nailin Guan)

### 118.2 The Definition of Depth

*Source:* `Mathlib.RingTheory.Depth.Basic` (426 lines; 3 definitions/instances, 32 results; Nailin Guan) · *cites* [brunsHerzog1998]

- 118.2.1 Main definition and results

## 119. Quasi Finite

### 119.1 Quasi-finite algebras

*Source:* `Mathlib.RingTheory.QuasiFinite.Basic` (591 lines; 14 definitions/instances, 30 results; Andrew Yang)

- 119.1.1 Main definition and results

### 119.2 Weakly Quasi-finite primes

*Source:* `Mathlib.RingTheory.QuasiFinite.Weakly` (272 lines; 3 definitions/instances, 9 results; Andrew Yang)

### 119.3 Quasi-finite primes in polynomial algebras

*Source:* `Mathlib.RingTheory.QuasiFinite.Polynomial` (97 lines; 0 definitions/instances, 6 results; Andrew Yang)

## 120. Algebraic Zariski's Main Theorem

### 120.1 Algebraic Zariski's Main Theorem

*Source:* `Mathlib.RingTheory.ZariskisMainTheorem` (772 lines; 1 definitions/instances, 28 results; Andrew Yang)

- 120.1.1 Main definitions and statements

## 121. Local Ring

### 121.1 Local rings

*Source:* `Mathlib.RingTheory.LocalRing.Defs` (36 lines; 1 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.2 Subrings of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Subring` (52 lines; 0 definitions/instances, 3 results; Michal Staromiejski)

### 121.3 Local rings

*Source:* `Mathlib.RingTheory.LocalRing.Basic` (142 lines; 3 definitions/instances, 12 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.4 Maximal ideal of local rings

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Defs` (36 lines; 1 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.5 Maximal ideal of local rings

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Basic` (140 lines; 2 definitions/instances, 16 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.6 Residue Field of local rings

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Defs` (42 lines; 3 definitions/instances, 0 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.7 Non-local rings

*Source:* `Mathlib.RingTheory.LocalRing.NonLocalRing` (94 lines; 0 definitions/instances, 5 results; Michal Staromiejski)

### 121.8 Local rings homomorphisms

*Source:* `Mathlib.RingTheory.LocalRing.RingHom.Basic` (170 lines; 2 definitions/instances, 16 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.9 Local Ring Properties of Equalizers and Pullbacks

*Source:* `Mathlib.RingTheory.LocalRing.Pullback` (156 lines; 8 definitions/instances, 12 results; Bingyu Xia)

### 121.10 Residue Field of local rings

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Basic` (279 lines; 21 definitions/instances, 24 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 121.11 Lemmas about square of maximal ideal of local ring

*Source:* `Mathlib.RingTheory.LocalRing.MaximalIdeal.Square` (45 lines; 0 definitions/instances, 3 results; Nailin Guan)

### 121.12 Local subrings of fields

*Source:* `Mathlib.RingTheory.LocalRing.LocalSubring` (129 lines; 12 definitions/instances, 4 results; Andrew Yang, Yaël Dillies, Javier López-Contreras)

### 121.13 The residue field of a prime ideal

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Ideal` (257 lines; 19 definitions/instances, 17 results; Andrew Yang)

### 121.14 Quotients of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Quotient` (140 lines; 2 definitions/instances, 6 results; Andrew Yang, Riccardo Brasca)

### 121.15 Instances on residue fields

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Instances` (105 lines; 7 definitions/instances, 1 results; Andrew Yang)

### 121.16 Lengths along extensions of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Length` (130 lines; 0 definitions/instances, 4 results; Thomas Browning)

### 121.17 The fiber of a ring homomorphism at a prime ideal

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Fiber` (231 lines; 11 definitions/instances, 3 results; Jingting Wang, Junyan Xu, Andrew Yang)

### 121.18 Separable residue field extensions

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Separable` (137 lines; 5 definitions/instances, 2 results; Xavier Roblot)

### 121.19 Finite modules over local rings

*Source:* `Mathlib.RingTheory.LocalRing.Module` (425 lines; 0 definitions/instances, 18 results; Andrew Yang)

### 121.20 Residue field of primes in polynomial algebras

*Source:* `Mathlib.RingTheory.LocalRing.ResidueField.Polynomial` (156 lines; 2 definitions/instances, 5 results; Andrew Yang)

### 121.21 Étale extensions of local rings

*Source:* `Mathlib.RingTheory.LocalRing.Etale` (151 lines; 0 definitions/instances, 5 results; Bianca Viray, Bryan Boehnke, Grant Yang, George Peykanu, Tianshuo Wang)

- 121.21.1 Key intermediate results

## 122. Totally split algebras

### 122.1 Totally split algebras

*Source:* `Mathlib.RingTheory.TotallySplit` (215 lines; 9 definitions/instances, 6 results; Christian Merten)

## 123. Ring Hom

### 123.1 Meta properties of injective ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Injective` (28 lines; 0 definitions/instances, 2 results; Andrew Yang, Qi Ge, Christian Merten)

### 123.2 Standard Open Immersion

*Source:* `Mathlib.RingTheory.RingHom.OpenImmersion` (148 lines; 5 definitions/instances, 16 results; Kenny Lau)

### 123.3 The meta properties of surjective ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Surjective` (96 lines; 0 definitions/instances, 6 results; Andrew Yang)

### 123.4 Target local closure of ring homomorphism properties

*Source:* `Mathlib.RingTheory.RingHom.Locally` (379 lines; 1 definitions/instances, 18 results; Christian Merten)

### 123.5 Meta properties of essentially of finite type ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.EssFiniteType` (63 lines; 0 definitions/instances, 8 results; Christian Merten)

### 123.6 Meta properties of bijective ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Bijective` (50 lines; 0 definitions/instances, 5 results; Christian Merten)

### 123.7 The meta properties of finite ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Finite` (130 lines; 0 definitions/instances, 7 results; Andrew Yang)

### 123.8 The meta properties of finite-type ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.FiniteType` (100 lines; 0 definitions/instances, 9 results; Andrew Yang)

### 123.9 The meta properties of integral ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Integral` (71 lines; 0 definitions/instances, 4 results; Andrew Yang)

### 123.10 The meta properties of finitely-presented ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.FinitePresentation` (81 lines; 0 definitions/instances, 7 results; Christian Merten)

### 123.11 Flat ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Flat` (275 lines; 3 definitions/instances, 25 results; Christian Merten)

### 123.12 Faithfully flat ring maps

*Source:* `Mathlib.RingTheory.RingHom.FaithfullyFlat` (84 lines; 1 definitions/instances, 9 results; Christian Merten, Joël Riou)

### 123.13 The meta properties of quasi-finite ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.QuasiFinite` (136 lines; 2 definitions/instances, 13 results; Andrew Yang)

### 123.14 Purely inseparable ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.PurelyInseparable` (60 lines; 1 definitions/instances, 4 results; Justus Springer)

### 123.15 The meta properties of unramified ring homomorphisms.

*Source:* `Mathlib.RingTheory.RingHom.Unramified` (129 lines; 1 definitions/instances, 13 results; Andrew Yang)

### 123.16 Smooth ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Smooth` (161 lines; 2 definitions/instances, 23 results; Andrew Yang)

### 123.17 Étale ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.Etale` (95 lines; 1 definitions/instances, 14 results; Christian Merten)

### 123.18 Standard smooth ring homomorphisms

*Source:* `Mathlib.RingTheory.RingHom.StandardSmooth` (265 lines; 2 definitions/instances, 24 results; Christian Merten)

- 123.18.1 Notes

### 123.19 Smooth is locally standard smooth

*Source:* `Mathlib.RingTheory.RingHom.LocallyStandardSmooth` (59 lines; 0 definitions/instances, 4 results; Christian Merten)

## 124. Localization

### 124.1 Localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Defs` (945 lines; 16 definitions/instances, 126 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

- 124.1.1 Constructing a localization at a given submonoid

### 124.2 Integer elements of a localization

*Source:* `Mathlib.RingTheory.Localization.Integer` (169 lines; 5 definitions/instances, 14 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.3 Localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Basic` (722 lines; 17 definitions/instances, 49 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.4 Localization and submonoid saturation

*Source:* `Mathlib.RingTheory.Localization.Saturation` (52 lines; 0 definitions/instances, 5 results; Kenny Lau)

### 124.5 Fraction ring / fraction field Frac(R) as localization

*Source:* `Mathlib.RingTheory.Localization.FractionRing` (828 lines; 32 definitions/instances, 69 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.6 Modules / vector spaces over localizations / fraction fields

*Source:* `Mathlib.RingTheory.Localization.Module` (371 lines; 9 definitions/instances, 26 results; Junyan Xu, Anne Baanen)

### 124.7 Numerator and denominator in a localization

*Source:* `Mathlib.RingTheory.Localization.NumDen` (174 lines; 2 definitions/instances, 17 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.8 Cardinality of localizations

*Source:* `Mathlib.RingTheory.Localization.Cardinality` (105 lines; 0 definitions/instances, 8 results; Eric Rodriguez)

### 124.9 Localizations away from an element

*Source:* `Mathlib.RingTheory.Localization.Away.Basic` (755 lines; 21 definitions/instances, 59 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.10 Ideals in localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Ideal` (408 lines; 7 definitions/instances, 25 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.11 Ring-theoretic fractions in `ℚ`

*Source:* `Mathlib.RingTheory.Localization.Rat` (41 lines; 0 definitions/instances, 4 results; Ruben Van de Velde)

### 124.12 Localized Module

*Source:* `Mathlib.RingTheory.Localization.BaseChange` (482 lines; 22 definitions/instances, 26 results; Andrew Yang, Jujian Zhang)

### 124.13 Localization of algebra maps

*Source:* `Mathlib.RingTheory.Localization.Algebra` (188 lines; 5 definitions/instances, 12 results; Christian Merten)

- 124.13.1 Implementation detail

### 124.14 Localizations of commutative rings at the complement of a prime ideal

*Source:* `Mathlib.RingTheory.Localization.AtPrime.Basic` (704 lines; 25 definitions/instances, 42 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.15 Localizations of localizations

*Source:* `Mathlib.RingTheory.Localization.LocalizationLocalization` (301 lines; 9 definitions/instances, 13 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.16 Localizations of domains as subalgebras of the fraction field.

*Source:* `Mathlib.RingTheory.Localization.AsSubring` (150 lines; 10 definitions/instances, 5 results; Adam Topaz, Junyan Xu)

### 124.17 Submonoid of inverses

*Source:* `Mathlib.RingTheory.Localization.InvSubmonoid` (129 lines; 4 definitions/instances, 10 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.18 Finiteness properties under localization

*Source:* `Mathlib.RingTheory.Localization.Finiteness` (336 lines; 3 definitions/instances, 15 results; Christian Merten)

### 124.19 Submodules in localizations of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Submodule` (207 lines; 2 definitions/instances, 21 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.20 More lemmas on localization away

*Source:* `Mathlib.RingTheory.Localization.Away.Lemmas` (97 lines; 1 definitions/instances, 4 results; Christian Merten)

### 124.21 Free modules and localization

*Source:* `Mathlib.RingTheory.Localization.Free` (94 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 124.22 Integral and algebraic elements of a fraction field

*Source:* `Mathlib.RingTheory.Localization.Integral` (589 lines; 1 definitions/instances, 32 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.23 Localization away from `r` and adjoining an inverse

*Source:* `Mathlib.RingTheory.Localization.Away.AdjoinRoot` (63 lines; 3 definitions/instances, 3 results; Kenny Lau, Mario Carneiro, Johan Commelin, Amelia Livingston, Anne Baanen)

### 124.24 Localizing a product of commutative rings

*Source:* `Mathlib.RingTheory.Localization.Pi` (110 lines; 1 definitions/instances, 5 results; Madison Crim)

### 124.25 Field/algebra norm / trace and localization

*Source:* `Mathlib.RingTheory.Localization.NormTrace` (120 lines; 0 definitions/instances, 6 results; Anne Baanen)

### 124.26 Primes in an extension of localization at prime

*Source:* `Mathlib.RingTheory.Localization.AtPrime.Extension` (254 lines; 2 definitions/instances, 13 results; Xavier Roblot)

- 124.26.1 Main definitions and results

## 125. Etale

### 125.1 Étale morphisms

*Source:* `Mathlib.RingTheory.Etale.Basic` (297 lines; 15 definitions/instances, 21 results; Andrew Yang)

### 125.2 Formal-étaleness of finite products of rings

*Source:* `Mathlib.RingTheory.Etale.Pi` (41 lines; 2 definitions/instances, 1 results; Andrew Yang)

### 125.3 The differential module and étale algebras

*Source:* `Mathlib.RingTheory.Etale.Kaehler` (389 lines; 8 definitions/instances, 5 results; Andrew Yang)

### 125.4 Standard etale maps

*Source:* `Mathlib.RingTheory.Etale.StandardEtale` (451 lines; 24 definitions/instances, 20 results; Andrew Yang)

### 125.5 Etale locus of an algebra

*Source:* `Mathlib.RingTheory.Etale.Locus` (117 lines; 2 definitions/instances, 10 results; Andrew Yang)

### 125.6 Étale algebras over fields

*Source:* `Mathlib.RingTheory.Etale.Field` (287 lines; 2 definitions/instances, 9 results; Andrew Yang)

### 125.7 Weakly étale algebras

*Source:* `Mathlib.RingTheory.Etale.Weakly` (99 lines; 3 definitions/instances, 2 results; Christian Merten)

### 125.8 Etale descends along faithfully flat ring maps

*Source:* `Mathlib.RingTheory.Etale.Descent` (109 lines; 0 definitions/instances, 7 results; Christian Merten)

### 125.9 Category of finite étale `R`-algebras

*Source:* `Mathlib.RingTheory.Etale.Finite` (194 lines; 21 definitions/instances, 0 results; Christian Merten)

### 125.10 Etale local structure of finite maps

*Source:* `Mathlib.RingTheory.Etale.QuasiFinite` (632 lines; 1 definitions/instances, 11 results; Andrew Yang)

## 126. Ramification Inertia

### 126.1 Inertia degree

*Source:* `Mathlib.RingTheory.RamificationInertia.Inertia` (223 lines; 1 definitions/instances, 17 results; Thomas Browning)

### 126.2 Ramification index

*Source:* `Mathlib.RingTheory.RamificationInertia.Ramification` (353 lines; 1 definitions/instances, 24 results; Thomas Browning)

### 126.3 Ramification index and inertia degree

*Source:* `Mathlib.RingTheory.RamificationInertia.Basic` (93 lines; 0 definitions/instances, 3 results; Thomas Browning)

## 127. Ideal

### 127.1 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Defs` (176 lines; 6 definitions/instances, 18 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.2 Big operators for ideals

*Source:* `Mathlib.RingTheory.Ideal.BigOperators` (36 lines; 0 definitions/instances, 1 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.3 The lattice of ideals in a ring

*Source:* `Mathlib.RingTheory.Ideal.Lattice` (121 lines; 3 definitions/instances, 13 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.4 Ideal quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Defs` (231 lines; 16 definitions/instances, 21 results; Kenny Lau, Chris Hughes, Mario Carneiro, Anne Baanen)

### 127.5 Prime ideals

*Source:* `Mathlib.RingTheory.Ideal.Prime` (195 lines; 4 definitions/instances, 25 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.6 Ideals generated by a set of elements

*Source:* `Mathlib.RingTheory.Ideal.Span` (379 lines; 4 definitions/instances, 74 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.7 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Maximal` (298 lines; 4 definitions/instances, 26 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.8 The set of non-invertible elements of a monoid

*Source:* `Mathlib.RingTheory.Ideal.Nonunits` (115 lines; 1 definitions/instances, 15 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.9 Ideals over a ring

*Source:* `Mathlib.RingTheory.Ideal.Basic` (318 lines; 5 definitions/instances, 23 results; Kenny Lau, Chris Hughes, Mario Carneiro)

### 127.10 Ideal quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Basic` (227 lines; 11 definitions/instances, 15 results; Kenny Lau, Chris Hughes, Mario Carneiro, Anne Baanen)

### 127.11 More operations on modules and ideals

*Source:* `Mathlib.RingTheory.Ideal.Operations` (1388 lines; 17 definitions/instances, 199 results; Kenny Lau)

### 127.12 Augmentation ideals

*Source:* `Mathlib.RingTheory.Ideal.IsAugmentation` (47 lines; 1 definitions/instances, 2 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 127.13 Lemmas for action of ideals on submodules of `Finsupp`

*Source:* `Mathlib.RingTheory.Ideal.Finsupp` (26 lines; 0 definitions/instances, 1 results; Nailin Guan)

### 127.14 The basis of ideals

*Source:* `Mathlib.RingTheory.Ideal.Basis` (68 lines; 1 definitions/instances, 4 results; Anne Baanen)

### 127.15 Quotients of powers of principal ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrincipalPowQuotient` (93 lines; 2 definitions/instances, 0 results; Yakov Pechersky)

- 127.15.1 Main definitions and results

### 127.16 Maps on modules and ideals

*Source:* `Mathlib.RingTheory.Ideal.Maps` (1358 lines; 26 definitions/instances, 180 results; Kenny Lau)

### 127.17 Ideals in product rings

*Source:* `Mathlib.RingTheory.Ideal.Prod` (218 lines; 3 definitions/instances, 24 results; Markus Himmel)

### 127.18 Pointwise instances on `Ideal`s

*Source:* `Mathlib.RingTheory.Ideal.Pointwise` (245 lines; 9 definitions/instances, 23 results; Eric Wieser)

### 127.19 Lemmas on idempotent finitely generated ideals

*Source:* `Mathlib.RingTheory.Ideal.IdempotentFG` (52 lines; 0 definitions/instances, 2 results; Mario Carneiro, Kevin Buzzard)

### 127.20 The colon ideal

*Source:* `Mathlib.RingTheory.Ideal.Colon` (185 lines; 2 definitions/instances, 28 results; Kenny Lau)

### 127.21 Oka predicates

*Source:* `Mathlib.RingTheory.Ideal.Oka` (84 lines; 1 definitions/instances, 3 results; Anthony Fernandes, Marc Robin) · *cites* [lam_reyes_2009]

### 127.22 The quotient map from `R ⧸ I ^ m` to `R ⧸ I ^ n` where `m ≥ n`

*Source:* `Mathlib.RingTheory.Ideal.Quotient.PowTransition` (218 lines; 5 definitions/instances, 13 results; Nailin Guan, Jiedong Jiang)

### 127.23 Primary ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrimary` (80 lines; 1 definitions/instances, 7 results; Kenny Lau, Yakov Pechersky)

### 127.24 Principal Ideals

*Source:* `Mathlib.RingTheory.Ideal.IsPrincipal` (212 lines; 8 definitions/instances, 17 results; Xavier Roblot)

- 127.24.1 Main definitions and results

### 127.25 More operations on modules and ideals related to quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Operations` (1207 lines; 46 definitions/instances, 126 results; Kenny Lau, Patrick Massot)

### 127.26 Ideals over/under ideals

*Source:* `Mathlib.RingTheory.Ideal.Over` (402 lines; 26 definitions/instances, 33 results; Anne Baanen, Yongle Hu)

### 127.27 Lemmas about `primesOver` in quotient rings.

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Over` (38 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 127.28 Minimal primes

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Basic` (215 lines; 4 definitions/instances, 18 results; Andrew Yang)

### 127.29 Finiteness of minimal primes

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Noetherian` (46 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 127.30 Module version of Chinese remainder theorem

*Source:* `Mathlib.RingTheory.Ideal.Quotient.ChineseRemainder` (64 lines; 0 definitions/instances, 3 results; Junyan Xu)

### 127.31 Noetherian quotient rings and quotient modules

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Noetherian` (23 lines; 1 definitions/instances, 0 results; Anne Baanen)

### 127.32 Minimal primes over a colon ideal

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Colon` (103 lines; 0 definitions/instances, 1 results; Thomas Browning)

### 127.33 Associated primes of a module

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Basic` (300 lines; 6 definitions/instances, 22 results; Andrew Yang)

### 127.34 Nilpotent elements in quotient rings

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Nilpotent` (102 lines; 0 definitions/instances, 6 results; Oliver Nash)

### 127.35 Indices of ideals

*Source:* `Mathlib.RingTheory.Ideal.Quotient.Index` (122 lines; 0 definitions/instances, 5 results; Andrew Yang)

### 127.36 Finitely generated module over Noetherian ring have finitely many associated primes.

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Finiteness` (208 lines; 2 definitions/instances, 7 results; Jinzhao Pan)

### 127.37 Minimal primes and localization

*Source:* `Mathlib.RingTheory.Ideal.MinimalPrime.Localization` (225 lines; 0 definitions/instances, 16 results; Andrew Yang)

### 127.38 Prime ideals in ℕ and ℤ

*Source:* `Mathlib.RingTheory.Ideal.NatInt` (111 lines; 1 definitions/instances, 9 results; Junyan Xu)

### 127.39 Lemmas for ideal in polynomial span by monic polynomial

*Source:* `Mathlib.RingTheory.Ideal.MonicSpan` (57 lines; 0 definitions/instances, 2 results; Nailin Guan)

### 127.40 The module `I ⧸ I ^ 2`

*Source:* `Mathlib.RingTheory.Ideal.Cotangent` (444 lines; 17 definitions/instances, 38 results; Andrew Yang)

### 127.41 Base change of cotangent spaces

*Source:* `Mathlib.RingTheory.Ideal.CotangentBaseChange` (123 lines; 2 definitions/instances, 4 results; Christian Merten)

### 127.42 Ideals over/under ideals in integral extensions

*Source:* `Mathlib.RingTheory.Ideal.GoingUp` (473 lines; 4 definitions/instances, 38 results; Anne Baanen, Yongle Hu)

### 127.43 Associated primes of localized module

*Source:* `Mathlib.RingTheory.Ideal.AssociatedPrime.Localization` (149 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 127.44 Going up

*Source:* `Mathlib.RingTheory.Ideal.HasGoingUp` (134 lines; 2 definitions/instances, 5 results; Robert Shlyakhtenko)

### 127.45 The Height of an Ideal

*Source:* `Mathlib.RingTheory.Ideal.Height` (510 lines; 4 definitions/instances, 50 results; Wanyi He, Jiedong Jiang, Jingting Wang, Andrew Yang, Shouxin Zhang)

### 127.46 Going down

*Source:* `Mathlib.RingTheory.Ideal.GoingDown` (163 lines; 2 definitions/instances, 6 results; Christian Merten, Yi Song, Sihan Su)

- 127.46.1 Note

### 127.47 Rings with finite quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Basic` (125 lines; 7 definitions/instances, 4 results; Xavier Roblot)

### 127.48 Krull's Height Theorem

*Source:* `Mathlib.RingTheory.Ideal.KrullsHeightTheorem` (520 lines; 2 definitions/instances, 32 results; Wanyi He, Jiedong Jiang, Christian Merten, Jingting Wang, Andrew Yang, Shouxin Zhang)

### 127.49 UFD criteria via height `1` prime ideals and localization

*Source:* `Mathlib.RingTheory.Ideal.UFD` (116 lines; 0 definitions/instances, 7 results; Yongle Hu)

### 127.50 Pure ideals

*Source:* `Mathlib.RingTheory.Ideal.Pure` (136 lines; 1 definitions/instances, 9 results; Christian Merten)

- 127.50.1 Main results and definitions

### 127.51 Ideal norms

*Source:* `Mathlib.RingTheory.Ideal.Norm.AbsNorm` (626 lines; 2 definitions/instances, 52 results; Anne Baanen, Alex J. Best)

### 127.52 Ideal of `ℤ`

*Source:* `Mathlib.RingTheory.Ideal.Int` (130 lines; 2 definitions/instances, 8 results; Xavier Roblot)

- 127.52.1 Main definitions and results

### 127.53 Northcott property for the norm of ideals in rings with finite quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients.Norm` (35 lines; 3 definitions/instances, 0 results; Thomas Browning)

### 127.54 Has Finite Quotients

*Source:* `Mathlib.RingTheory.Ideal.Quotient.HasFiniteQuotients` (7 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 127.55 Ideal norms

*Source:* `Mathlib.RingTheory.Ideal.Norm.RelNorm` (496 lines; 2 definitions/instances, 39 results; Anne Baanen, Alex J. Best)

## 128. Unramified

### 128.1 Unramified morphisms

*Source:* `Mathlib.RingTheory.Unramified.Basic` (399 lines; 8 definitions/instances, 21 results; Andrew Yang)

### 128.2 Formal-unramification of finite products of rings

*Source:* `Mathlib.RingTheory.Unramified.Pi` (102 lines; 1 definitions/instances, 1 results; Andrew Yang)

### 128.3 Various results about unramified algebras

*Source:* `Mathlib.RingTheory.Unramified.Finite` (545 lines; 6 definitions/instances, 45 results; Andrew Yang)

### 128.4 Unramified locus of an algebra

*Source:* `Mathlib.RingTheory.Unramified.Locus` (164 lines; 4 definitions/instances, 12 results; Andrew Yang)

### 128.5 Unramified algebras over fields

*Source:* `Mathlib.RingTheory.Unramified.Field` (250 lines; 0 definitions/instances, 9 results; Andrew Yang)

### 128.6 Unramified algebras over Dedekind domains

*Source:* `Mathlib.RingTheory.Unramified.Dedekind` (58 lines; 0 definitions/instances, 1 results; Thomas Browning)

### 128.7 Unramified algebras over local rings

*Source:* `Mathlib.RingTheory.Unramified.LocalRing` (312 lines; 6 definitions/instances, 12 results; Andrew Yang)

### 128.8 Local structure of unramified algebras

*Source:* `Mathlib.RingTheory.Unramified.LocalStructure` (428 lines; 2 definitions/instances, 12 results; Andrew Yang)

- 128.8.1 Main definition and results

## 129. Smooth

### 129.1 Relation of smoothness and `Ω[S⁄R]`

*Source:* `Mathlib.RingTheory.Smooth.Kaehler` (422 lines; 8 definitions/instances, 14 results; Andrew Yang)

- 129.1.1 Future projects

### 129.2 Standard smooth algebras

*Source:* `Mathlib.RingTheory.Smooth.StandardSmooth` (222 lines; 11 definitions/instances, 11 results; Jung Tao Cheng, Christian Merten, Andrew Yang)

- 129.2.1 Notes

### 129.3 Smooth morphisms

*Source:* `Mathlib.RingTheory.Smooth.Basic` (579 lines; 14 definitions/instances, 28 results; Andrew Yang)

### 129.4 Formal-smoothness of finite products of rings

*Source:* `Mathlib.RingTheory.Smooth.Pi` (123 lines; 1 definitions/instances, 2 results; Andrew Yang)

### 129.5 Formally smooth algebras and adic completion

*Source:* `Mathlib.RingTheory.Smooth.AdicCompletion` (119 lines; 1 definitions/instances, 5 results; Judith Ludwig, Christian Merten)

### 129.6 Cotangent complex of a submersive presentation

*Source:* `Mathlib.RingTheory.Smooth.StandardSmoothCotangent` (356 lines; 16 definitions/instances, 18 results; Christian Merten)

### 129.7 Formally smooth local algebras

*Source:* `Mathlib.RingTheory.Smooth.Local` (106 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 129.8 Smooth locus of an algebra

*Source:* `Mathlib.RingTheory.Smooth.Locus` (159 lines; 2 definitions/instances, 8 results; Andrew Yang)

### 129.9 Some lemmas about formally smooth under quotient

*Source:* `Mathlib.RingTheory.Smooth.Quotient` (223 lines; 0 definitions/instances, 5 results; Nailin Guan)

### 129.10 Standard smooth of free Kaehler differentials

*Source:* `Mathlib.RingTheory.Smooth.StandardSmoothOfFree` (170 lines; 0 definitions/instances, 5 results; Christian Merten)

- 129.10.1 Notes

### 129.11 Smooth algebras have Noetherian models

*Source:* `Mathlib.RingTheory.Smooth.NoetherianDescent` (295 lines; 9 definitions/instances, 9 results; Judith Ludwig, Christian Merten)

### 129.12 Smooth algebras over fields

*Source:* `Mathlib.RingTheory.Smooth.Field` (60 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 129.13 Smooth algebras are flat

*Source:* `Mathlib.RingTheory.Smooth.Flat` (70 lines; 1 definitions/instances, 3 results; Judith Ludwig, Christian Merten)

### 129.14 Flat and smooth fibers imply smooth

*Source:* `Mathlib.RingTheory.Smooth.Fiber` (261 lines; 0 definitions/instances, 6 results; Andrew Yang)

- 129.14.1 Note

### 129.15 Smooth base change commutes with integral closure

*Source:* `Mathlib.RingTheory.Smooth.IntegralClosure` (393 lines; 1 definitions/instances, 9 results; Andrew Yang)

## 130. Polynomial

### 130.1 Polynomials over subrings

*Source:* `Mathlib.RingTheory.Polynomial.Subring` (123 lines; 2 definitions/instances, 11 results; Kenny Lau, María Inés de Frutos-Fernández)

### 130.2 Hermite polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Hermite.Basic` (202 lines; 1 definitions/instances, 16 results; Luke Mantle)

- 130.2.1 Lemmas about `Polynomial.coeff`

### 130.3 The Pochhammer polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Pochhammer` (542 lines; 2 definitions/instances, 57 results; Kim Morrison)

- 130.3.1 Implementation

### 130.4 Interactions between `R[X]` and `Rᵐᵒᵖ[X]`

*Source:* `Mathlib.RingTheory.Polynomial.Opposites` (132 lines; 1 definitions/instances, 16 results; Damiano Testa)

### 130.5 Algebra towers for polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Tower` (99 lines; 0 definitions/instances, 6 results; Kenny Lau, Yuyang Zhao)

### 130.6 shifted Legendre Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.ShiftedLegendre` (116 lines; 1 definitions/instances, 6 results; Junqi Liu, Jinzhao Pan)

### 130.7 Wronskian of a pair of polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Wronskian` (143 lines; 2 definitions/instances, 14 results; Jineon Baek, Seewoo Lee)

### 130.8 Ideals in polynomial rings

*Source:* `Mathlib.RingTheory.Polynomial.Ideal` (128 lines; 0 definitions/instances, 7 results; Kenny Lau)

### 130.9 Gauss norm for polynomials

*Source:* `Mathlib.RingTheory.Polynomial.GaussNorm` (315 lines; 1 definitions/instances, 19 results; Fabrizio Barroero)

- 130.9.1 Main definitions and results

### 130.10 Bernstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Bernstein` (394 lines; 1 definitions/instances, 22 results; Kim Morrison)

- 130.10.1 Notes

### 130.11 Hilbert polynomials

*Source:* `Mathlib.RingTheory.Polynomial.HilbertPoly` (291 lines; 3 definitions/instances, 18 results; Fangming Li, Jujian Zhang)

### 130.12 GCD structures on polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Content` (498 lines; 6 definitions/instances, 50 results; Aaron Anderson)

- 130.12.1 Note

### 130.13 Scaling the roots of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.ScaleRoots` (367 lines; 1 definitions/instances, 39 results; Anne Baanen, Devon Tuma)

### 130.14 Theory of monic polynomials

*Source:* `Mathlib.RingTheory.Polynomial.IntegralNormalization` (211 lines; 1 definitions/instances, 22 results; Chris Hughes, Johannes Hölzl, Kim Morrison, Jens Wagemaker, Andrew Yang, Yuyang Zhao)

### 130.15 The content ideal of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.ContentIdeal` (226 lines; 1 definitions/instances, 22 results; Fabrizio Barroero)

### 130.16 The Eisenstein criterion

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Criterion` (210 lines; 0 definitions/instances, 3 results; Chris Hughes, Antoine Chambert-Loir)

### 130.17 Radical of a polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Radical` (77 lines; 0 definitions/instances, 5 results; Jineon Baek, Seewoo Lee)

### 130.18 Ring-theoretic supplement of Algebra.Polynomial.

*Source:* `Mathlib.RingTheory.Polynomial.Basic` (1005 lines; 13 definitions/instances, 70 results; Kenny Lau)

### 130.19 Galois Groups of Morse Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Morse` (98 lines; 0 definitions/instances, 2 results; Thomas Browning)

### 130.20 Eisenstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Basic` (242 lines; 2 definitions/instances, 14 results; Riccardo Brasca)

### 130.21 Vieta's Formula

*Source:* `Mathlib.RingTheory.Polynomial.Vieta` (166 lines; 0 definitions/instances, 11 results; Hanting Zhang)

### 130.22 Vieta's Formula for polynomial of small degrees.

*Source:* `Mathlib.RingTheory.Polynomial.SmallDegreeVieta` (117 lines; 0 definitions/instances, 9 results; Qinchuan Zhang)

### 130.23 Nilpotency in polynomial rings.

*Source:* `Mathlib.RingTheory.Polynomial.Nilpotent` (219 lines; 1 definitions/instances, 18 results; Emilie Uthaiwat, Oliver Nash)

### 130.24 Polynomials over an irreducible ring

*Source:* `Mathlib.RingTheory.Polynomial.IrreducibleRing` (61 lines; 0 definitions/instances, 1 results; Jz Pan)

### 130.25 Distinguished polynomial

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.Distinguished` (88 lines; 1 definitions/instances, 5 results; Nailin Guan)

### 130.26 Quotients of polynomial rings

*Source:* `Mathlib.RingTheory.Polynomial.Quotient` (278 lines; 5 definitions/instances, 14 results; Kenny Lau, David Kurniadi Angdinata, Devon Tuma, Riccardo Brasca)

### 130.27 Chebyshev polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Chebyshev` (1147 lines; 5 definitions/instances, 141 results; Johan Commelin, Julian Kuelshammer, Heather Macbeth, Mitchell Lee)

### 130.28 Unique factorization for univariate and multivariate polynomials

*Source:* `Mathlib.RingTheory.Polynomial.UniqueFactorization` (151 lines; 4 definitions/instances, 4 results; Kenny Lau)

### 130.29 Dickson polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Dickson` (277 lines; 1 definitions/instances, 20 results; Julian Kuelshammer) · *cites* [MR1237403]

- 130.29.1 A Lambda structure on `ℤ[X]`

### 130.30 Polynomials with degree strictly less than `n`

*Source:* `Mathlib.RingTheory.Polynomial.DegreeLT` (197 lines; 6 definitions/instances, 22 results; Anne Baanen, Kenny Lau)

- 130.30.1 Main definitions/lemmas

### 130.31 Separable degree

*Source:* `Mathlib.RingTheory.Polynomial.SeparableDegree` (139 lines; 4 definitions/instances, 8 results; Jakob Scholbach)

### 130.32 Rational root theorem and integral root theorem

*Source:* `Mathlib.RingTheory.Polynomial.RationalRoot` (150 lines; 1 definitions/instances, 8 results; Anne Baanen)

### 130.33 Results about coefficients of polynomials being integral

*Source:* `Mathlib.RingTheory.Polynomial.IsIntegral` (248 lines; 1 definitions/instances, 8 results; Andrew Yang)

### 130.34 Gauss's Lemma

*Source:* `Mathlib.RingTheory.Polynomial.GaussLemma` (326 lines; 0 definitions/instances, 17 results; Aaron Anderson)

### 130.35 Hermite polynomials and Gaussians

*Source:* `Mathlib.RingTheory.Polynomial.Hermite.Gaussian` (72 lines; 0 definitions/instances, 3 results; Luke Mantle, Jake Levinson)

### 130.36 Resultant of two polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Resultant.Basic` (1032 lines; 6 definitions/instances, 63 results; Kenny Lau, Anne Baanen, Andrew Yang)

### 130.37 Universal factorization ring

*Source:* `Mathlib.RingTheory.Polynomial.UniversalFactorizationRing` (709 lines; 20 definitions/instances, 28 results; Andrew Yang)

### 130.38 Cyclotomic polynomials.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Basic` (665 lines; 2 definitions/instances, 57 results; Riccardo Brasca)

### 130.39 Roots of cyclotomic polynomials.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Roots` (247 lines; 0 definitions/instances, 19 results; Riccardo Brasca)

### 130.40 Cyclotomic polynomials and `expand`.

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Expand` (192 lines; 0 definitions/instances, 9 results; Riccardo Brasca)

### 130.41 Factorization of cyclotomic polynomials over finite fields

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Factorization` (178 lines; 0 definitions/instances, 7 results; Riccardo Brasca)

### 130.42 Eisenstein polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Eisenstein.IsIntegral` (376 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

### 130.43 Evaluating cyclotomic polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Cyclotomic.Eval` (315 lines; 0 definitions/instances, 16 results; Eric Rodriguez)

### 130.44 Irreducibility of Selmer Polynomials

*Source:* `Mathlib.RingTheory.Polynomial.Selmer` (83 lines; 0 definitions/instances, 3 results; Thomas Browning)

## 131. Wedderburn's Little Theorem

### 131.1 Wedderburn's Little Theorem

*Source:* `Mathlib.RingTheory.LittleWedderburn` (182 lines; 3 definitions/instances, 3 results; Johan Commelin, Eric Rodriguez) · *cites* [chintala2020], [dolan1976]

## 132. Dedekind Domain

### 132.1 Dedekind rings and domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Basic` (190 lines; 8 definitions/instances, 9 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

### 132.2 Dedekind domains and invertible ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.Ideal.Basic` (457 lines; 15 definitions/instances, 18 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

### 132.3 Dedekind domains and ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.Ideal.Lemmas` (1170 lines; 20 definitions/instances, 87 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

- 132.3.1 GCD and LCM of ideals in a Dedekind domain
- 132.3.2 Height one spectrum of a Dedekind domain

### 132.4 Integral closure of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.IntegralClosure` (251 lines; 1 definitions/instances, 14 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio) · *cites* [Neukirch1992]

- 132.4.1 `IsIntegralClosure` section

### 132.5 Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Dvr` (161 lines; 1 definitions/instances, 6 results; Kenji Nakagawa, Anne Baanen, Filippo A. E. Nuccio, Yongle Hu) · *cites* [Neukirch1992]

### 132.6 Criteria under which a Dedekind domain is a PID

*Source:* `Mathlib.RingTheory.DedekindDomain.PID` (253 lines; 0 definitions/instances, 9 results; Anne Baanen, Kenny Lau)

### 132.7 Adic valuations on Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Valuation` (697 lines; 16 definitions/instances, 63 results; María Inés de Frutos-Fernández) · *cites* [janusz1996], [Neukirch1992]

- 132.7.1 Adic valuations on the Dedekind domain R
- 132.7.2 Adic valuations on the field of fractions `K`

### 132.8 Instances for Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Instances` (219 lines; 22 definitions/instances, 2 results; Riccardo Brasca)

### 132.9 `S`-integers and `S`-units of fraction fields of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.SInteger` (225 lines; 7 definitions/instances, 10 results; David Kurniadi Angdinata) · *cites* [Neukirch1992]

- 132.9.1 `S`-integers
- 132.9.2 `S`-units

### 132.10 Selmer groups of fraction fields of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.SelmerGroup` (241 lines; 8 definitions/instances, 9 results; David Kurniadi Angdinata)

- 132.10.1 Valuations of non-zero elements
- 132.10.2 Selmer groups

### 132.11 Gauss's Lemma for Dedekind Domains

*Source:* `Mathlib.RingTheory.DedekindDomain.GaussLemma` (76 lines; 0 definitions/instances, 4 results; Fabrizio Barroero)

### 132.12 Completions of Dedekind domains with respect to adic valuations

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Completion` (505 lines; 32 definitions/instances, 48 results; María Inés de Frutos-Fernández)

### 132.13 Adic Valuation

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation` (12 lines; 0 definitions/instances, 0 results; María Inés de Frutos-Fernández)

> ⚠ no module docstring — this section has no source narrative to start from.

### 132.14 Factorization of ideals and fractional ideals of Dedekind domains

*Source:* `Mathlib.RingTheory.DedekindDomain.Factorization` (994 lines; 4 definitions/instances, 60 results; María Inés de Frutos-Fernández)

- 132.14.1 Factorization of ideals of Dedekind domains
- 132.14.2 Factorization of fractional ideals of Dedekind domains
- 132.14.3 Conversion between various multiplicities
- 132.14.4 Lemmas about multiplicities

### 132.15 The different ideal

*Source:* `Mathlib.RingTheory.DedekindDomain.Different` (979 lines; 3 definitions/instances, 57 results; Andrew Yang)

### 132.16 Disjoint extensions with coprime different ideals

*Source:* `Mathlib.RingTheory.DedekindDomain.LinearDisjoint` (289 lines; 1 definitions/instances, 10 results; Xavier Roblot)

- 132.16.1 Main results and definitions

### 132.17 The finite adèle ring of a Dedekind domain

*Source:* `Mathlib.RingTheory.DedekindDomain.FiniteAdeleRing` (220 lines; 12 definitions/instances, 10 results; María Inés de Frutos-Fernández)

### 132.18 Ramification theory for valuations

*Source:* `Mathlib.RingTheory.DedekindDomain.AdicValuation.Ramification` (118 lines; 0 definitions/instances, 3 results; Salvatore Mercuri)


# Field Theory — narrative outline

> Linearised from the import graph of `Mathlib/FieldTheory` at revision `76aee2b` by `lean-library-ingest`. 86 modules, 2973 declarations (999 with docstrings), in 15 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Prime fields, and 10 further short topics

## 1. Prime fields

### 1.1 Prime fields

*Source:* `Mathlib.FieldTheory.PrimeField` (92 lines; 4 definitions/instances, 4 results; Xavier Roblot, Kenny Lau)

## 2. Finiteness of `IsScalarTower`

### 2.1 Finiteness of `IsScalarTower`

*Source:* `Mathlib.FieldTheory.Tower` (64 lines; 0 definitions/instances, 2 results; Kenny Lau)

## 3. A module over a division ring is Noetherian if and only if it is finite.

### 3.1 A module over a division ring is Noetherian if and only if it is finite.

*Source:* `Mathlib.FieldTheory.Finiteness` (110 lines; 4 definitions/instances, 8 results; Chris Hughes)

## 4. Rank of multivariate rational function field

### 4.1 Rank of multivariate rational function field

*Source:* `Mathlib.FieldTheory.MvRatFunc.Rank` (43 lines; 0 definitions/instances, 1 results; Jz Pan)

## 5. Is Real Closed

### 5.1 Real Closed Field

*Source:* `Mathlib.FieldTheory.IsRealClosed.Basic` (131 lines; 1 definitions/instances, 10 results; Artie Khovanov)

### 5.2 The real numbers form a real closed field

*Source:* `Mathlib.FieldTheory.IsRealClosed.Real` (27 lines; 1 definitions/instances, 0 results; Angus Joshi)

## 6. Irreducibility of X ^ p - a

### 6.1 Irreducibility of X ^ p - a

*Source:* `Mathlib.FieldTheory.KummerPolynomial` (135 lines; 0 definitions/instances, 10 results; Andrew Yang)

## 7. Normalized trace

### 7.1 Normalized trace

*Source:* `Mathlib.FieldTheory.NormalizedTrace` (250 lines; 2 definitions/instances, 23 results; Michal Staromiejski)

## 8. Ax-Grothendieck

### 8.1 Ax-Grothendieck

*Source:* `Mathlib.FieldTheory.AxGrothendieck` (243 lines; 1 definitions/instances, 7 results; Chris Hughes)

## 9. Separable polynomials

### 9.1 Separable polynomials

*Source:* `Mathlib.FieldTheory.Separable` (769 lines; 8 definitions/instances, 82 results; Kenny Lau)

## 10. Perfect fields and rings

### 10.1 Perfect fields and rings

*Source:* `Mathlib.FieldTheory.Perfect` (495 lines; 18 definitions/instances, 63 results; Oliver Nash)

- 10.1.1 Main definitions / results

## 11. The perfect closure of a characteristic `p` ring

### 11.1 The perfect closure of a characteristic `p` ring

*Source:* `Mathlib.FieldTheory.PerfectClosure` (505 lines; 22 definitions/instances, 27 results; Kenny Lau, Yury Kudryashov)

# Part II. Finite

## 12. Finite fields

### 12.1 Finite fields

*Source:* `Mathlib.FieldTheory.Finite.Basic` (856 lines; 8 definitions/instances, 75 results; Chris Hughes, Joey van Langen, Casper Putz)

## 13. Valuations on an algebra over a finite field.

### 13.1 Valuations on an algebra over a finite field.

*Source:* `Mathlib.FieldTheory.Finite.Valuation` (42 lines; 1 definitions/instances, 2 results; María Inés de Frutos-Fernández, Xavier Généreux)

## 14. Polynomials over finite fields

### 14.1 Polynomials over finite fields

*Source:* `Mathlib.FieldTheory.Finite.Polynomial` (230 lines; 9 definitions/instances, 13 results; Johan Commelin)

## 15. Galois fields

### 15.1 Galois fields

*Source:* `Mathlib.FieldTheory.Finite.GaloisField` (320 lines; 8 definitions/instances, 18 results; Aaron Anderson, Alex J. Best, Johan Commelin, Eric Rodriguez, Ruben Van de Velde)

## 16. Extensions of finite fields

### 16.1 Extensions of finite fields

*Source:* `Mathlib.FieldTheory.Finite.Extension` (235 lines; 7 definitions/instances, 14 results; Kenny Lau, Kevin Buzzard)

## 17. The trace and norm maps for finite fields

### 17.1 The trace and norm maps for finite fields

*Source:* `Mathlib.FieldTheory.Finite.Trace` (76 lines; 0 definitions/instances, 4 results; Michael Stoll)

# Part III. The Chevalley–Warning theorem, and 3 further short topics

## 18. The Chevalley–Warning theorem

### 18.1 The Chevalley–Warning theorem

*Source:* `Mathlib.FieldTheory.ChevalleyWarning` (198 lines; 0 definitions/instances, 5 results; Johan Commelin)

## 19. Cardinality of Fields

### 19.1 Cardinality of Fields

*Source:* `Mathlib.FieldTheory.Cardinality` (73 lines; 0 definitions/instances, 5 results; Eric Rodriguez)

## 20. Fixed field under a group action.

### 20.1 Fixed field under a group action.

*Source:* `Mathlib.FieldTheory.Fixed` (398 lines; 17 definitions/instances, 26 results; Kenny Lau)

## 21. Splitting Field

### 21.1 Splitting fields

*Source:* `Mathlib.FieldTheory.SplittingField.IsSplittingField` (205 lines; 3 definitions/instances, 16 results; Chris Hughes)

### 21.2 Splitting fields

*Source:* `Mathlib.FieldTheory.SplittingField.Construction` (313 lines; 27 definitions/instances, 15 results; Chris Hughes)

# Part IV. Intermediate Field

## 22. Intermediate fields

### 22.1 Intermediate fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Basic` (964 lines; 58 definitions/instances, 125 results; Anne Baanen)

- 22.1.1 Lemmas inherited from more general structures

## 23. Extending intermediate fields to a larger extension

### 23.1 Extending intermediate fields to a larger extension

*Source:* `Mathlib.FieldTheory.IntermediateField.ExtendRight` (142 lines; 10 definitions/instances, 8 results; Xavier Roblot)

- 23.1.1 Main instances

## 24. Results on finite dimensionality and algebraicity of intermediate fields.

### 24.1 Results on finite dimensionality and algebraicity of intermediate fields.

*Source:* `Mathlib.FieldTheory.IntermediateField.Algebraic` (178 lines; 8 definitions/instances, 20 results; Anne Baanen)

## 25. Adjoin

### 25.1 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Defs` (847 lines; 18 definitions/instances, 129 results; Thomas Browning, Patrick Lutz)

### 25.2 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Algebra` (367 lines; 4 definitions/instances, 34 results; Thomas Browning, Patrick Lutz)

### 25.3 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Basic` (846 lines; 19 definitions/instances, 84 results; Thomas Browning, Patrick Lutz)

# Part V. Extension of field embeddings; Relative rank of subfields and intermediate fields; Extensions with Finite Transcendence Degree

## 26. Extension of field embeddings

### 26.1 Extension of field embeddings

*Source:* `Mathlib.FieldTheory.Extension` (378 lines; 6 definitions/instances, 27 results; Thomas Browning, Junyan Xu) · *cites* [Isaacs1980]

## 27. Relative rank of subfields and intermediate fields

### 27.1 Relative rank of subfields and intermediate fields

*Source:* `Mathlib.FieldTheory.Relrank` (618 lines; 4 definitions/instances, 122 results; Jz Pan)

## 28. Extensions with Finite Transcendence Degree

### 28.1 Extensions with Finite Transcendence Degree

*Source:* `Mathlib.FieldTheory.FinTrdeg` (95 lines; 3 definitions/instances, 7 results; Aaron Liu)

# Part VI. Is Alg Closed

## 29. Algebraically Closed Field

### 29.1 Algebraically Closed Field

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Basic` (582 lines; 18 definitions/instances, 43 results; Kenny Lau)

## 30. Algebraic Closure

### 30.1 Algebraic Closure

*Source:* `Mathlib.FieldTheory.IsAlgClosed.AlgebraicClosure` (236 lines; 22 definitions/instances, 7 results; Kenny Lau)

## 31. Spectrum mapping theorem

### 31.1 Spectrum mapping theorem

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Spectrum` (186 lines; 0 definitions/instances, 13 results; Jireh Loreaux)

## 32. Classification of Algebraically closed fields

### 32.1 Classification of Algebraically closed fields

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Classification` (205 lines; 1 definitions/instances, 8 results; Chris Hughes)

# Part VII. Primitive Element Theorem; Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism

## 33. Primitive Element Theorem

### 33.1 Primitive Element Theorem

*Source:* `Mathlib.FieldTheory.PrimitiveElement` (409 lines; 1 definitions/instances, 20 results; Thomas Browning, Patrick Lutz)

- 33.1.1 Primitive element theorem for finite fields
- 33.1.2 Primitive element theorem for infinite fields

## 34. Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism

### 34.1 Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism

*Source:* `Mathlib.FieldTheory.Isaacs` (123 lines; 0 definitions/instances, 7 results; Junyan Xu) · *cites* [Isaacs1980]

# Part VIII. Minpoly

## 35. Minimal polynomials

### 35.1 Minimal polynomials

*Source:* `Mathlib.FieldTheory.Minpoly.Basic` (287 lines; 1 definitions/instances, 27 results; Chris Hughes, Johan Commelin)

## 36. Minimal polynomials on a finite algebra

### 36.1 Minimal polynomials on a finite algebra

*Source:* `Mathlib.FieldTheory.Minpoly.Finite` (48 lines; 0 definitions/instances, 3 results; Artie Khovanov)

## 37. Minimal polynomials on an algebra over a field

### 37.1 Minimal polynomials on an algebra over a field

*Source:* `Mathlib.FieldTheory.Minpoly.Field` (360 lines; 3 definitions/instances, 33 results; Riccardo Brasca, Johan Commelin)

## 38. Minimal polynomials over a GCD monoid

### 38.1 Minimal polynomials over a GCD monoid

*Source:* `Mathlib.FieldTheory.Minpoly.IsIntegrallyClosed` (286 lines; 6 definitions/instances, 20 results; Riccardo Brasca, Paul Lezeau, Junyan Xu)

## 39. Conjugate roots

### 39.1 Conjugate roots

*Source:* `Mathlib.FieldTheory.Minpoly.IsConjRoot` (394 lines; 4 definitions/instances, 37 results; Jiedong Jiang)

## 40. Conjugate root classes

### 40.1 Conjugate root classes

*Source:* `Mathlib.FieldTheory.Minpoly.ConjRootClass` (212 lines; 10 definitions/instances, 26 results; Yuyang Zhao)

## 41. Results about `minpoly R x / (X - C x)`

### 41.1 Results about `minpoly R x / (X - C x)`

*Source:* `Mathlib.FieldTheory.Minpoly.MinpolyDiv` (227 lines; 1 definitions/instances, 18 results; Andrew Yang)

# Part IX. Normal, and 5 further short topics

## 42. Normal

### 42.1 Normal field extensions

*Source:* `Mathlib.FieldTheory.Normal.Defs` (269 lines; 9 definitions/instances, 20 results; Kenny Lau, Thomas Browning, Patrick Lutz)

### 42.2 Normal field extensions

*Source:* `Mathlib.FieldTheory.Normal.Basic` (301 lines; 8 definitions/instances, 13 results; Kenny Lau, Thomas Browning, Patrick Lutz)

- 42.2.1 Additional Results

### 42.3 Normal closures

*Source:* `Mathlib.FieldTheory.Normal.Closure` (315 lines; 13 definitions/instances, 26 results; Thomas Browning)

## 43. Relative Algebraic Closure

### 43.1 Relative Algebraic Closure

*Source:* `Mathlib.FieldTheory.AlgebraicClosure` (221 lines; 5 definitions/instances, 21 results; Junyan Xu, Jiedong Jiang)

## 44. Separable degree

### 44.1 Separable degree

*Source:* `Mathlib.FieldTheory.SeparableDegree` (918 lines; 10 definitions/instances, 73 results; Jz Pan)

## 45. Separable closure

### 45.1 Separable closure

*Source:* `Mathlib.FieldTheory.SeparableClosure` (486 lines; 14 definitions/instances, 51 results; Jz Pan)

## 46. Separably generated extensions

### 46.1 Separably generated extensions

*Source:* `Mathlib.FieldTheory.SeparablyGenerated` (334 lines; 1 definitions/instances, 11 results; Andrew Yang, Christian Merten, Junyan Xu)

## 47. Transcendental separable extensions

### 47.1 Transcendental separable extensions

*Source:* `Mathlib.FieldTheory.TranscendentalSeparable` (94 lines; 6 definitions/instances, 3 results; Nailin Guan)

- 47.1.1 Main definitions and results

# Part X. Rat Func

## 48. The field of rational functions

### 48.1 The field of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Defs` (235 lines; 4 definitions/instances, 17 results; Anne Baanen) · *cites* [kleiman1979]

- 48.1.1 Constructing `RatFunc`s and their induction principles

## 49. The field structure of rational functions

### 49.1 The field structure of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Basic` (1134 lines; 49 definitions/instances, 90 results; Anne Baanen)

- 49.1.1 `RatFunc` as field of fractions of `Polynomial`
- 49.1.2 Numerator and denominator

## 50. Generalities on the polynomial structure of rational functions

### 50.1 Generalities on the polynomial structure of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.AsPolynomial` (384 lines; 7 definitions/instances, 41 results; Anne Baanen, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 50.1.1 Polynomial structure: `C`, `X`, `eval`

## 51. The degree of rational functions

### 51.1 The degree of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Degree` (127 lines; 1 definitions/instances, 12 results; Anne Baanen)

## 52. Valuations on F(t)

### 52.1 Valuations on F(t)

*Source:* `Mathlib.FieldTheory.RatFunc.Valuation` (157 lines; 7 definitions/instances, 13 results; Anne Baanen, Ashvni Narayanan) · *cites* [samuel1967]

- 52.1.1 The place at infinity on F(t)

## 53. Intermediate Fields of Rational Function Fields

### 53.1 Intermediate Fields of Rational Function Fields

*Source:* `Mathlib.FieldTheory.RatFunc.IntermediateField` (189 lines; 2 definitions/instances, 17 results; Miriam Philipp, Justus Springer, Junyan Xu)

## 54. Lüroth's theorem

### 54.1 Lüroth's theorem

*Source:* `Mathlib.FieldTheory.RatFunc.Luroth` (516 lines; 18 definitions/instances, 53 results; Miriam Philipp, Justus Springer, Junyan Xu) · *cites* [cohn_2003], [jacobson1989]

# Part XI. Laurent expansions of rational functions, and 6 further short topics

## 55. Laurent expansions of rational functions

### 55.1 Laurent expansions of rational functions

*Source:* `Mathlib.FieldTheory.Laurent` (111 lines; 2 definitions/instances, 11 results; Yakov Pechersky)

## 56. Separably Closed Field

### 56.1 Separably Closed Field

*Source:* `Mathlib.FieldTheory.IsSepClosed` (353 lines; 16 definitions/instances, 19 results; Jz Pan)

- 56.1.1 Related

## 57. Galois Groups of Polynomials

### 57.1 Galois Groups of Polynomials

*Source:* `Mathlib.FieldTheory.PolynomialGaloisGroup` (391 lines; 22 definitions/instances, 17 results; Thomas Browning, Patrick Lutz)

## 58. The Abel-Ruffini Theorem

### 58.1 The Abel-Ruffini Theorem

*Source:* `Mathlib.FieldTheory.AbelRuffini` (323 lines; 1 definitions/instances, 24 results; Thomas Browning, Patrick Lutz)

## 59. `IsPerfectClosure` predicate

### 59.1 `IsPerfectClosure` predicate

*Source:* `Mathlib.FieldTheory.IsPerfectClosure` (547 lines; 10 definitions/instances, 61 results; Jz Pan)

## 60. Krull topology

### 60.1 Krull topology

*Source:* `Mathlib.FieldTheory.KrullTopology` (271 lines; 8 definitions/instances, 9 results; Sebastian Monnet)

## 61. The topological abelianization of the absolute Galois group.

### 61.1 The topological abelianization of the absolute Galois group.

*Source:* `Mathlib.FieldTheory.AbsoluteGaloisGroup` (108 lines; 5 definitions/instances, 0 results; María Inés de Frutos-Fernández)

- 61.1.1 The absolute Galois group
- 61.1.2 The topological abelianization of the absolute Galois group

# Part XII. Galois

## 62. Galois Extensions

### 62.1 Galois Extensions

*Source:* `Mathlib.FieldTheory.Galois.Basic` (815 lines; 26 definitions/instances, 59 results; Thomas Browning, Patrick Lutz, Yongle Hu, Jingting Wang)

- 62.1.1 Additional results

## 63. Main definitions and results

### 63.1 Main definitions and results

*Source:* `Mathlib.FieldTheory.Galois.GaloisClosure` (154 lines; 17 definitions/instances, 9 results; Nailin Guan, Yuyang Zhao)

## 64. Existence of prime-power-index intermediate fields

### 64.1 Existence of prime-power-index intermediate fields

*Source:* `Mathlib.FieldTheory.Galois.Sylow` (57 lines; 0 definitions/instances, 4 results; Artie Khovanov)

## 65. The Fundamental Theorem of Infinite Galois Theory

### 65.1 The Fundamental Theorem of Infinite Galois Theory

*Source:* `Mathlib.FieldTheory.Galois.Infinite` (294 lines; 4 definitions/instances, 11 results; Nailin Guan)

- 65.1.1 Main definitions and results

## 66. Abelian extensions

### 66.1 Abelian extensions

*Source:* `Mathlib.FieldTheory.Galois.Abelian` (81 lines; 6 definitions/instances, 4 results; Andrew Yang)

## 67. Galois Groups of Fields

### 67.1 Galois Groups of Fields

*Source:* `Mathlib.FieldTheory.Galois.IsGaloisGroup` (587 lines; 11 definitions/instances, 43 results; Thomas Browning)

## 68. Galois Group as a profinite group

### 68.1 Galois Group as a profinite group

*Source:* `Mathlib.FieldTheory.Galois.Profinite` (353 lines; 13 definitions/instances, 13 results; Nailin Guan, Yuyang Zhao, Jujian Zhang)

- 68.1.1 Main definitions and results

## 69. The normal basis theorem

### 69.1 The normal basis theorem

*Source:* `Mathlib.FieldTheory.Galois.NormalBasis` (131 lines; 1 definitions/instances, 4 results; Madison Crim, Aaron Liu, Justus Springer, Junyan Xu)

# Part XIII. Kummer Extensions; Differential; Linearly disjoint fields

## 70. Kummer Extensions

### 70.1 Kummer Extensions

*Source:* `Mathlib.FieldTheory.KummerExtension` (601 lines; 8 definitions/instances, 31 results; Andrew Yang)

- 70.1.1 Other results
- 70.1.2 Galois Group of `K[n√a]`
- 70.1.3 Galois Group of `IsSplittingField K L (X ^ n - C a)`
- 70.1.4 Cyclic extensions of order `n` when `K` has all `n`-th roots of unity.

## 71. Differential

### 71.1 Differential Fields

*Source:* `Mathlib.FieldTheory.Differential.Basic` (198 lines; 8 definitions/instances, 12 results; Daniel Weber)

### 71.2 Liouville's theorem

*Source:* `Mathlib.FieldTheory.Differential.Liouville` (212 lines; 4 definitions/instances, 2 results; Daniel Weber) · *cites* [Rosenlicht_1972]

- 71.2.1 Liouville field extension

## 72. Linearly disjoint fields

### 72.1 Linearly disjoint fields

*Source:* `Mathlib.FieldTheory.LinearDisjoint` (763 lines; 3 definitions/instances, 69 results; Jz Pan)

- 72.1.1 Equivalent characterization of linear disjointness
- 72.1.2 Equivalent characterization by `IsDomain` or `IsField` of tensor product
- 72.1.3 Other main results

# Part XIV. Purely Inseparable

## 73. Basic results about purely inseparable extensions

### 73.1 Basic results about purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Basic` (701 lines; 13 definitions/instances, 53 results; Jz Pan)

## 74. The extension adjoining all `p`-th roots to a field of characteristic `p`

### 74.1 The extension adjoining all `p`-th roots to a field of characteristic `p`

*Source:* `Mathlib.FieldTheory.PurelyInseparable.AdjoinPthRoots` (69 lines; 6 definitions/instances, 2 results; Nailin Guan)

- 74.1.1 Main definitions and results

## 75. The exponent of purely inseparable extensions

### 75.1 The exponent of purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Exponent` (351 lines; 9 definitions/instances, 26 results; Michal Staromiejski)

## 76. Basic results about relative perfect closure

### 76.1 Basic results about relative perfect closure

*Source:* `Mathlib.FieldTheory.PurelyInseparable.PerfectClosure` (431 lines; 9 definitions/instances, 32 results; Jz Pan)

## 77. Tower law for purely inseparable extensions

### 77.1 Tower law for purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Tower` (295 lines; 0 definitions/instances, 18 results; Jz Pan)

# Part XV. Number of embeddings of an algebraic extension of infinite separable degree; The Jacobson-Noether theorem

## 78. Number of embeddings of an algebraic extension of infinite separable degree

### 78.1 Number of embeddings of an algebraic extension of infinite separable degree

*Source:* `Mathlib.FieldTheory.CardinalEmb` (349 lines; 12 definitions/instances, 20 results; Junyan Xu)

- 78.1.1 Sketch of the proof

## 79. The Jacobson-Noether theorem

### 79.1 The Jacobson-Noether theorem

*Source:* `Mathlib.FieldTheory.JacobsonNoether` (204 lines; 0 definitions/instances, 5 results; Filippo A. E. Nuccio, Huanyu Zheng, Sihan Wu, Wanyi He, Weichen Jiao, Yi Yuan)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.FieldTheory.Galois.Notation`.

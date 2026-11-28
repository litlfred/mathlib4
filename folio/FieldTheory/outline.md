# Field Theory — narrative outline

> Linearised from the import graph of `Mathlib/FieldTheory` at revision `c3e54ab` by `lean-library-ingest`. 87 modules, 2973 declarations (999 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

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

## 12. Fixed field under a group action.

### 12.1 Fixed field under a group action.

*Source:* `Mathlib.FieldTheory.Fixed` (398 lines; 17 definitions/instances, 26 results; Kenny Lau)

## 13. Splitting Field

### 13.1 Splitting fields

*Source:* `Mathlib.FieldTheory.SplittingField.IsSplittingField` (205 lines; 3 definitions/instances, 16 results; Chris Hughes)

### 13.2 Splitting fields

*Source:* `Mathlib.FieldTheory.SplittingField.Construction` (313 lines; 27 definitions/instances, 15 results; Chris Hughes)

## 14. Intermediate Field

### 14.1 Intermediate fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Basic` (964 lines; 58 definitions/instances, 125 results; Anne Baanen)

- 14.1.1 Lemmas inherited from more general structures

### 14.2 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Defs` (847 lines; 18 definitions/instances, 129 results; Thomas Browning, Patrick Lutz)

### 14.3 Extending intermediate fields to a larger extension

*Source:* `Mathlib.FieldTheory.IntermediateField.ExtendRight` (142 lines; 10 definitions/instances, 8 results; Xavier Roblot)

- 14.3.1 Main instances

### 14.4 Results on finite dimensionality and algebraicity of intermediate fields.

*Source:* `Mathlib.FieldTheory.IntermediateField.Algebraic` (178 lines; 8 definitions/instances, 20 results; Anne Baanen)

### 14.5 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Algebra` (367 lines; 4 definitions/instances, 34 results; Thomas Browning, Patrick Lutz)

### 14.6 Adjoining Elements to Fields

*Source:* `Mathlib.FieldTheory.IntermediateField.Adjoin.Basic` (846 lines; 19 definitions/instances, 84 results; Thomas Browning, Patrick Lutz)

## 15. Extension of field embeddings

### 15.1 Extension of field embeddings

*Source:* `Mathlib.FieldTheory.Extension` (378 lines; 6 definitions/instances, 27 results; Thomas Browning, Junyan Xu) · *cites* [Isaacs1980]

## 16. Relative rank of subfields and intermediate fields

### 16.1 Relative rank of subfields and intermediate fields

*Source:* `Mathlib.FieldTheory.Relrank` (618 lines; 4 definitions/instances, 122 results; Jz Pan)

## 17. Extensions with Finite Transcendence Degree

### 17.1 Extensions with Finite Transcendence Degree

*Source:* `Mathlib.FieldTheory.FinTrdeg` (95 lines; 3 definitions/instances, 7 results; Aaron Liu)

## 18. Is Alg Closed

### 18.1 Algebraically Closed Field

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Basic` (582 lines; 18 definitions/instances, 43 results; Kenny Lau)

### 18.2 Algebraic Closure

*Source:* `Mathlib.FieldTheory.IsAlgClosed.AlgebraicClosure` (236 lines; 22 definitions/instances, 7 results; Kenny Lau)

### 18.3 Spectrum mapping theorem

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Spectrum` (186 lines; 0 definitions/instances, 13 results; Jireh Loreaux)

### 18.4 Classification of Algebraically closed fields

*Source:* `Mathlib.FieldTheory.IsAlgClosed.Classification` (205 lines; 1 definitions/instances, 8 results; Chris Hughes)

## 19. Primitive Element Theorem

### 19.1 Primitive Element Theorem

*Source:* `Mathlib.FieldTheory.PrimitiveElement` (409 lines; 1 definitions/instances, 20 results; Thomas Browning, Patrick Lutz)

- 19.1.1 Primitive element theorem for finite fields
- 19.1.2 Primitive element theorem for infinite fields

## 20. Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism

### 20.1 Algebraic extensions are determined by their sets of minimal polynomials up to isomorphism

*Source:* `Mathlib.FieldTheory.Isaacs` (123 lines; 0 definitions/instances, 7 results; Junyan Xu) · *cites* [Isaacs1980]

## 21. Minpoly

### 21.1 Minimal polynomials

*Source:* `Mathlib.FieldTheory.Minpoly.Basic` (287 lines; 1 definitions/instances, 27 results; Chris Hughes, Johan Commelin)

### 21.2 Minimal polynomials on a finite algebra

*Source:* `Mathlib.FieldTheory.Minpoly.Finite` (48 lines; 0 definitions/instances, 3 results; Artie Khovanov)

### 21.3 Minimal polynomials on an algebra over a field

*Source:* `Mathlib.FieldTheory.Minpoly.Field` (360 lines; 3 definitions/instances, 33 results; Riccardo Brasca, Johan Commelin)

### 21.4 Minimal polynomials over a GCD monoid

*Source:* `Mathlib.FieldTheory.Minpoly.IsIntegrallyClosed` (286 lines; 6 definitions/instances, 20 results; Riccardo Brasca, Paul Lezeau, Junyan Xu)

### 21.5 Conjugate roots

*Source:* `Mathlib.FieldTheory.Minpoly.IsConjRoot` (394 lines; 4 definitions/instances, 37 results; Jiedong Jiang)

### 21.6 Conjugate root classes

*Source:* `Mathlib.FieldTheory.Minpoly.ConjRootClass` (212 lines; 10 definitions/instances, 26 results; Yuyang Zhao)

### 21.7 Results about `minpoly R x / (X - C x)`

*Source:* `Mathlib.FieldTheory.Minpoly.MinpolyDiv` (227 lines; 1 definitions/instances, 18 results; Andrew Yang)

## 22. Rat Func

### 22.1 The field of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Defs` (235 lines; 4 definitions/instances, 17 results; Anne Baanen) · *cites* [kleiman1979]

- 22.1.1 Constructing `RatFunc`s and their induction principles

### 22.2 The field structure of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Basic` (1134 lines; 49 definitions/instances, 90 results; Anne Baanen)

- 22.2.1 `RatFunc` as field of fractions of `Polynomial`
- 22.2.2 Numerator and denominator

### 22.3 Generalities on the polynomial structure of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.AsPolynomial` (384 lines; 7 definitions/instances, 41 results; Anne Baanen, María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

- 22.3.1 Polynomial structure: `C`, `X`, `eval`

### 22.4 The degree of rational functions

*Source:* `Mathlib.FieldTheory.RatFunc.Degree` (127 lines; 1 definitions/instances, 12 results; Anne Baanen)

### 22.5 Valuations on F(t)

*Source:* `Mathlib.FieldTheory.RatFunc.Valuation` (157 lines; 7 definitions/instances, 13 results; Anne Baanen, Ashvni Narayanan) · *cites* [samuel1967]

- 22.5.1 The place at infinity on F(t)

### 22.6 Intermediate Fields of Rational Function Fields

*Source:* `Mathlib.FieldTheory.RatFunc.IntermediateField` (189 lines; 2 definitions/instances, 17 results; Miriam Philipp, Justus Springer, Junyan Xu)

### 22.7 Lüroth's theorem

*Source:* `Mathlib.FieldTheory.RatFunc.Luroth` (516 lines; 18 definitions/instances, 53 results; Miriam Philipp, Justus Springer, Junyan Xu) · *cites* [cohn_2003], [jacobson1989]

## 23. Laurent expansions of rational functions

### 23.1 Laurent expansions of rational functions

*Source:* `Mathlib.FieldTheory.Laurent` (111 lines; 2 definitions/instances, 11 results; Yakov Pechersky)

## 24. Normal

### 24.1 Normal field extensions

*Source:* `Mathlib.FieldTheory.Normal.Defs` (269 lines; 9 definitions/instances, 20 results; Kenny Lau, Thomas Browning, Patrick Lutz)

### 24.2 Normal field extensions

*Source:* `Mathlib.FieldTheory.Normal.Basic` (301 lines; 8 definitions/instances, 13 results; Kenny Lau, Thomas Browning, Patrick Lutz)

- 24.2.1 Additional Results

### 24.3 Normal closures

*Source:* `Mathlib.FieldTheory.Normal.Closure` (315 lines; 13 definitions/instances, 26 results; Thomas Browning)

## 25. Relative Algebraic Closure

### 25.1 Relative Algebraic Closure

*Source:* `Mathlib.FieldTheory.AlgebraicClosure` (221 lines; 5 definitions/instances, 21 results; Junyan Xu, Jiedong Jiang)

## 26. Separable degree

### 26.1 Separable degree

*Source:* `Mathlib.FieldTheory.SeparableDegree` (918 lines; 10 definitions/instances, 73 results; Jz Pan)

## 27. Separable closure

### 27.1 Separable closure

*Source:* `Mathlib.FieldTheory.SeparableClosure` (486 lines; 14 definitions/instances, 51 results; Jz Pan)

## 28. Separably generated extensions

### 28.1 Separably generated extensions

*Source:* `Mathlib.FieldTheory.SeparablyGenerated` (334 lines; 1 definitions/instances, 11 results; Andrew Yang, Christian Merten, Junyan Xu)

## 29. Transcendental separable extensions

### 29.1 Transcendental separable extensions

*Source:* `Mathlib.FieldTheory.TranscendentalSeparable` (94 lines; 6 definitions/instances, 3 results; Nailin Guan)

- 29.1.1 Main definitions and results

## 30. The Chevalley–Warning theorem

### 30.1 The Chevalley–Warning theorem

*Source:* `Mathlib.FieldTheory.ChevalleyWarning` (198 lines; 0 definitions/instances, 5 results; Johan Commelin)

## 31. Separably Closed Field

### 31.1 Separably Closed Field

*Source:* `Mathlib.FieldTheory.IsSepClosed` (353 lines; 16 definitions/instances, 19 results; Jz Pan)

- 31.1.1 Related

## 32. Galois Groups of Polynomials

### 32.1 Galois Groups of Polynomials

*Source:* `Mathlib.FieldTheory.PolynomialGaloisGroup` (391 lines; 22 definitions/instances, 17 results; Thomas Browning, Patrick Lutz)

## 33. The Abel-Ruffini Theorem

### 33.1 The Abel-Ruffini Theorem

*Source:* `Mathlib.FieldTheory.AbelRuffini` (323 lines; 1 definitions/instances, 24 results; Thomas Browning, Patrick Lutz)

## 34. `IsPerfectClosure` predicate

### 34.1 `IsPerfectClosure` predicate

*Source:* `Mathlib.FieldTheory.IsPerfectClosure` (547 lines; 10 definitions/instances, 61 results; Jz Pan)

## 35. Krull topology

### 35.1 Krull topology

*Source:* `Mathlib.FieldTheory.KrullTopology` (271 lines; 8 definitions/instances, 9 results; Sebastian Monnet)

## 36. The topological abelianization of the absolute Galois group.

### 36.1 The topological abelianization of the absolute Galois group.

*Source:* `Mathlib.FieldTheory.AbsoluteGaloisGroup` (108 lines; 5 definitions/instances, 0 results; María Inés de Frutos-Fernández)

- 36.1.1 The absolute Galois group
- 36.1.2 The topological abelianization of the absolute Galois group

## 37. Kummer Extensions

### 37.1 Kummer Extensions

*Source:* `Mathlib.FieldTheory.KummerExtension` (601 lines; 8 definitions/instances, 31 results; Andrew Yang)

- 37.1.1 Other results
- 37.1.2 Galois Group of `K[n√a]`
- 37.1.3 Galois Group of `IsSplittingField K L (X ^ n - C a)`
- 37.1.4 Cyclic extensions of order `n` when `K` has all `n`-th roots of unity.

## 38. Differential

### 38.1 Differential Fields

*Source:* `Mathlib.FieldTheory.Differential.Basic` (198 lines; 8 definitions/instances, 12 results; Daniel Weber)

### 38.2 Liouville's theorem

*Source:* `Mathlib.FieldTheory.Differential.Liouville` (212 lines; 4 definitions/instances, 2 results; Daniel Weber) · *cites* [Rosenlicht_1972]

- 38.2.1 Liouville field extension

## 39. Number of embeddings of an algebraic extension of infinite separable degree

### 39.1 Number of embeddings of an algebraic extension of infinite separable degree

*Source:* `Mathlib.FieldTheory.CardinalEmb` (349 lines; 12 definitions/instances, 20 results; Junyan Xu)

- 39.1.1 Sketch of the proof

## 40. Cardinality of Fields

### 40.1 Cardinality of Fields

*Source:* `Mathlib.FieldTheory.Cardinality` (73 lines; 0 definitions/instances, 5 results; Eric Rodriguez)

## 41. The Jacobson-Noether theorem

### 41.1 The Jacobson-Noether theorem

*Source:* `Mathlib.FieldTheory.JacobsonNoether` (204 lines; 0 definitions/instances, 5 results; Filippo A. E. Nuccio, Huanyu Zheng, Sihan Wu, Wanyi He, Weichen Jiao, Yi Yuan)

## 42. Finite

### 42.1 Finite fields

*Source:* `Mathlib.FieldTheory.Finite.Basic` (856 lines; 8 definitions/instances, 75 results; Chris Hughes, Joey van Langen, Casper Putz)

### 42.2 Valuations on an algebra over a finite field.

*Source:* `Mathlib.FieldTheory.Finite.Valuation` (42 lines; 1 definitions/instances, 2 results; María Inés de Frutos-Fernández, Xavier Généreux)

### 42.3 Polynomials over finite fields

*Source:* `Mathlib.FieldTheory.Finite.Polynomial` (230 lines; 9 definitions/instances, 13 results; Johan Commelin)

### 42.4 Galois fields

*Source:* `Mathlib.FieldTheory.Finite.GaloisField` (320 lines; 8 definitions/instances, 18 results; Aaron Anderson, Alex J. Best, Johan Commelin, Eric Rodriguez, Ruben Van de Velde)

### 42.5 Extensions of finite fields

*Source:* `Mathlib.FieldTheory.Finite.Extension` (235 lines; 7 definitions/instances, 14 results; Kenny Lau, Kevin Buzzard)

### 42.6 The trace and norm maps for finite fields

*Source:* `Mathlib.FieldTheory.Finite.Trace` (76 lines; 0 definitions/instances, 4 results; Michael Stoll)

## 43. Galois

### 43.1 Notation for Galois group

*Source:* `Mathlib.FieldTheory.Galois.Notation` (58 lines; 0 definitions/instances, 0 results; Andrew Yang)

### 43.2 Galois Extensions

*Source:* `Mathlib.FieldTheory.Galois.Basic` (815 lines; 26 definitions/instances, 59 results; Thomas Browning, Patrick Lutz, Yongle Hu, Jingting Wang)

- 43.2.1 Additional results

### 43.3 Main definitions and results

*Source:* `Mathlib.FieldTheory.Galois.GaloisClosure` (154 lines; 17 definitions/instances, 9 results; Nailin Guan, Yuyang Zhao)

### 43.4 Existence of prime-power-index intermediate fields

*Source:* `Mathlib.FieldTheory.Galois.Sylow` (57 lines; 0 definitions/instances, 4 results; Artie Khovanov)

### 43.5 The Fundamental Theorem of Infinite Galois Theory

*Source:* `Mathlib.FieldTheory.Galois.Infinite` (294 lines; 4 definitions/instances, 11 results; Nailin Guan)

- 43.5.1 Main definitions and results

### 43.6 Abelian extensions

*Source:* `Mathlib.FieldTheory.Galois.Abelian` (81 lines; 6 definitions/instances, 4 results; Andrew Yang)

### 43.7 Galois Groups of Fields

*Source:* `Mathlib.FieldTheory.Galois.IsGaloisGroup` (587 lines; 11 definitions/instances, 43 results; Thomas Browning)

### 43.8 Galois Group as a profinite group

*Source:* `Mathlib.FieldTheory.Galois.Profinite` (353 lines; 13 definitions/instances, 13 results; Nailin Guan, Yuyang Zhao, Jujian Zhang)

- 43.8.1 Main definitions and results

### 43.9 The normal basis theorem

*Source:* `Mathlib.FieldTheory.Galois.NormalBasis` (131 lines; 1 definitions/instances, 4 results; Madison Crim, Aaron Liu, Justus Springer, Junyan Xu)

## 44. Linearly disjoint fields

### 44.1 Linearly disjoint fields

*Source:* `Mathlib.FieldTheory.LinearDisjoint` (763 lines; 3 definitions/instances, 69 results; Jz Pan)

- 44.1.1 Equivalent characterization of linear disjointness
- 44.1.2 Equivalent characterization by `IsDomain` or `IsField` of tensor product
- 44.1.3 Other main results

## 45. Purely Inseparable

### 45.1 Basic results about purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Basic` (701 lines; 13 definitions/instances, 53 results; Jz Pan)

### 45.2 The extension adjoining all `p`-th roots to a field of characteristic `p`

*Source:* `Mathlib.FieldTheory.PurelyInseparable.AdjoinPthRoots` (69 lines; 6 definitions/instances, 2 results; Nailin Guan)

- 45.2.1 Main definitions and results

### 45.3 The exponent of purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Exponent` (351 lines; 9 definitions/instances, 26 results; Michal Staromiejski)

### 45.4 Basic results about relative perfect closure

*Source:* `Mathlib.FieldTheory.PurelyInseparable.PerfectClosure` (431 lines; 9 definitions/instances, 32 results; Jz Pan)

### 45.5 Tower law for purely inseparable extensions

*Source:* `Mathlib.FieldTheory.PurelyInseparable.Tower` (295 lines; 0 definitions/instances, 18 results; Jz Pan)


# Algebraic Geometry — narrative outline

> Linearised from the import graph of `Mathlib/AlgebraicGeometry` at revision `76aee2b` by `lean-library-ingest`. 140 modules, 5255 declarations (1215 with docstrings), in 16 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. The structure sheaf on `PrimeSpectrum R`, and 4 further short topics

## 1. The structure sheaf on `PrimeSpectrum R`.

### 1.1 The structure sheaf on `PrimeSpectrum R`.

*Source:* `Mathlib.AlgebraicGeometry.StructureSheaf` (1186 lines; 56 definitions/instances, 55 results; Johan Commelin, Kim Morrison, Andrew Yang)

## 2. $Spec$ as a functor to locally ringed spaces.

### 2.1 $Spec$ as a functor to locally ringed spaces.

*Source:* `Mathlib.AlgebraicGeometry.Spec` (432 lines; 17 definitions/instances, 24 results; Kim Morrison, Justus Springer)

- 2.1.1 Related results

## 3. The category of schemes

### 3.1 The category of schemes

*Source:* `Mathlib.AlgebraicGeometry.Scheme` (1011 lines; 48 definitions/instances, 133 results; Kim Morrison)

## 4. Typeclasses for `S`-schemes and `S`-morphisms

### 4.1 Typeclasses for `S`-schemes and `S`-morphisms

*Source:* `Mathlib.AlgebraicGeometry.Over` (62 lines; 5 definitions/instances, 1 results; Andrew Yang)

## 5. Open immersions of schemes

### 5.1 Open immersions of schemes

*Source:* `Mathlib.AlgebraicGeometry.OpenImmersion` (889 lines; 56 definitions/instances, 80 results; Andrew Yang)

# Part II. Elliptic Curve

## 6. Weierstrass equations of elliptic curves

### 6.1 Weierstrass equations of elliptic curves

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Weierstrass` (483 lines; 16 definitions/instances, 59 results; Kevin Buzzard, David Kurniadi Angdinata) · *cites* [silverman2009]

- 6.1.1 Mathematical background
- 6.1.2 Weierstrass curves
- 6.1.3 Standard quantities
- 6.1.4 Maps and base changes
- 6.1.5 2-torsion polynomials
- 6.1.6 Elliptic curves
- 6.1.7 Maps and base changes

## 7. Models of elliptic curves with prescribed j-invariant

### 7.1 Models of elliptic curves with prescribed j-invariant

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.ModelsWithJ` (203 lines; 9 definitions/instances, 17 results; Kevin Buzzard, David Kurniadi Angdinata) · *cites* [silverman2009]

## 8. Change of variables of Weierstrass curves

### 8.1 Change of variables of Weierstrass curves

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.VariableChange` (312 lines; 11 definitions/instances, 26 results; Kevin Buzzard, David Kurniadi Angdinata, Jz Pan) · *cites* [silverman2009]

- 8.1.1 Variable changes
- 8.1.2 Maps and base changes

## 9. Some normal forms of elliptic curves

### 9.1 Some normal forms of elliptic curves

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.NormalForms` (699 lines; 25 definitions/instances, 86 results; Jz Pan) · *cites* [silverman2009]

- 9.1.1 Main definitions and results
- 9.1.2 Normal forms of characteristic ≠ 2
- 9.1.3 Short normal form
- 9.1.4 Normal forms of characteristic = 3 and j ≠ 0
- 9.1.5 Normal forms of characteristic = 3
- 9.1.6 Normal forms of characteristic = 2 and j ≠ 0
- 9.1.7 Normal forms of characteristic = 2 and j = 0
- 9.1.8 Normal forms of characteristic = 2

## 10. Affine

### 10.1 Weierstrass equations and the nonsingular condition in affine coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Basic` (330 lines; 9 definitions/instances, 36 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 10.1.1 Affine coordinates
- 10.1.2 Weierstrass equations in affine coordinates
- 10.1.3 The nonsingular condition in affine coordinates
- 10.1.4 Maps and base changes

### 10.2 Negation and addition formulae for nonsingular points in affine coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Formula` (540 lines; 8 definitions/instances, 47 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 10.2.1 Negation formulae in affine coordinates
- 10.2.2 Slope formulae in affine coordinates
- 10.2.3 Addition formulae in affine coordinates
- 10.2.4 Some statements about the numerator and denominator of the x-coordinate of 2*P
- 10.2.5 Maps and base changes

### 10.3 Nonsingular points and the group law in affine coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Point` (974 lines; 42 definitions/instances, 86 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 10.3.1 The affine coordinate ring
- 10.3.2 Ideals in the affine coordinate ring
- 10.3.3 Norms on the affine coordinate ring
- 10.3.4 Nonsingular points in affine coordinates
- 10.3.5 Group law in affine coordinates
- 10.3.6 Maps and base changes
- 10.3.7 The x-coordinate map to ℙ¹

### 10.4 The addition-and-subtraction map on x-coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.AddSubMap` (271 lines; 3 definitions/instances, 20 results; Michael Stoll)

- 10.4.1 The symmetric square of the x-coordinate map

## 11. Jacobian

### 11.1 Weierstrass equations and the nonsingular condition in Jacobian coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Basic` (590 lines; 13 definitions/instances, 73 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 11.1.1 Jacobian coordinates
- 11.1.2 Weierstrass equations in Jacobian coordinates
- 11.1.3 The nonsingular condition in Jacobian coordinates
- 11.1.4 Maps and base changes

### 11.2 Negation and addition formulae for nonsingular points in Jacobian coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Formula` (811 lines; 13 definitions/instances, 121 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 11.2.1 Negation formulae in Jacobian coordinates
- 11.2.2 Doubling formulae in Jacobian coordinates
- 11.2.3 Addition formulae in Jacobian coordinates
- 11.2.4 Maps and base changes

### 11.3 Nonsingular points and the group law in Jacobian coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Point` (646 lines; 16 definitions/instances, 75 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 11.3.1 Negation on Jacobian point representatives
- 11.3.2 Addition on Jacobian point representatives
- 11.3.3 Nonsingular Jacobian points
- 11.3.4 Equivalence between Jacobian and affine coordinates
- 11.3.5 Maps and base changes

## 12. Projective

### 12.1 Weierstrass equations and the nonsingular condition in projective coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Basic` (565 lines; 13 definitions/instances, 72 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 12.1.1 Projective coordinates
- 12.1.2 Weierstrass equations in projective coordinates
- 12.1.3 The nonsingular condition in projective coordinates
- 12.1.4 Maps and base changes

### 12.2 Negation and addition formulae for nonsingular points in projective coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Formula` (909 lines; 13 definitions/instances, 127 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 12.2.1 Negation formulae in projective coordinates
- 12.2.2 Doubling formulae in projective coordinates
- 12.2.3 Addition formulae in projective coordinates
- 12.2.4 Maps and base changes

### 12.3 Nonsingular points and the group law in projective coordinates

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Point` (631 lines; 16 definitions/instances, 74 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 12.3.1 Negation on projective point representatives
- 12.3.2 Addition on projective point representatives
- 12.3.3 Nonsingular projective points
- 12.3.4 Equivalence between projective and affine coordinates
- 12.3.5 Maps and base changes

## 13. Division Polynomial

### 13.1 Division polynomials of Weierstrass curves

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.DivisionPolynomial.Basic` (589 lines; 11 definitions/instances, 84 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 13.1.1 Mathematical background
- 13.1.2 The univariate polynomial `Ψ₂Sq`
- 13.1.3 The univariate polynomials `preΨₙ` for `n ∈ ℕ`
- 13.1.4 The univariate polynomials `preΨₙ` for `n ∈ ℤ`
- 13.1.5 The univariate polynomials `ΨSqₙ`
- 13.1.6 The bivariate polynomials `Ψₙ`
- 13.1.7 The univariate polynomials `Φₙ`
- 13.1.8 The bivariate polynomials `ψₙ`
- 13.1.9 The bivariate polynomials `φₙ`
- 13.1.10 Maps across ring homomorphisms
- 13.1.11 Base changes across algebra homomorphisms

### 13.2 Division polynomials of Weierstrass curves

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.DivisionPolynomial.Degree` (456 lines; 2 definitions/instances, 56 results; David Kurniadi Angdinata) · *cites* [silverman2009]

- 13.2.1 Mathematical background

## 14. Elliptic curves with same j-invariants are isomorphic

### 14.1 Elliptic curves with same j-invariants are isomorphic

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.IsomOfJ` (340 lines; 0 definitions/instances, 8 results; Jz Pan)

## 15. Reduction of Weierstrass curves over local fields

### 15.1 Reduction of Weierstrass curves over local fields

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.Reduction` (401 lines; 12 definitions/instances, 30 results; Bryan Wang) · *cites* [silverman2009]

## 16. The L-function of a Weierstrass curve

### 16.1 The L-function of a Weierstrass curve

*Source:* `Mathlib.AlgebraicGeometry.EllipticCurve.LFunction` (90 lines; 5 definitions/instances, 0 results; Thomas Browning) · *cites* [silverman2009]

# Part III. Restriction of Schemes and Morphisms, and 14 further short topics

## 17. Restriction of Schemes and Morphisms

### 17.1 Restriction of Schemes and Morphisms

*Source:* `Mathlib.AlgebraicGeometry.Restrict` (905 lines; 40 definitions/instances, 95 results; Andrew Yang)

## 18. Adjunction between `Γ` and `Spec`

### 18.1 Adjunction between `Γ` and `Spec`

*Source:* `Mathlib.AlgebraicGeometry.GammaSpecAdjunction` (632 lines; 28 definitions/instances, 51 results; Junyan Xu)

## 19. Gluing Schemes

### 19.1 Gluing Schemes

*Source:* `Mathlib.AlgebraicGeometry.Gluing` (870 lines; 42 definitions/instances, 28 results; Andrew Yang)

- 19.1.1 Locally directed gluing

## 20. Affine schemes

### 20.1 Affine schemes

*Source:* `Mathlib.AlgebraicGeometry.AffineScheme` (1352 lines; 67 definitions/instances, 105 results; Andrew Yang)

## 21. Fibred products of schemes

### 21.1 Fibred products of schemes

*Source:* `Mathlib.AlgebraicGeometry.Pullbacks` (837 lines; 36 definitions/instances, 46 results; Andrew Yang)

## 22. (Co)Limits of Schemes

### 22.1 (Co)Limits of Schemes

*Source:* `Mathlib.AlgebraicGeometry.Limits` (727 lines; 56 definitions/instances, 38 results; Andrew Yang)

## 23. Basic properties of schemes

### 23.1 Basic properties of schemes

*Source:* `Mathlib.AlgebraicGeometry.Properties` (408 lines; 19 definitions/instances, 23 results; Andrew Yang)

## 24. Function field of integral schemes

### 24.1 Function field of integral schemes

*Source:* `Mathlib.AlgebraicGeometry.FunctionField` (215 lines; 14 definitions/instances, 8 results; Andrew Yang)

## 25. Modules

### 25.1 The category of presheaves of modules over a scheme

*Source:* `Mathlib.AlgebraicGeometry.Modules.Presheaf` (48 lines; 3 definitions/instances, 0 results; Joël Riou)

### 25.2 The category of sheaves of modules over a scheme

*Source:* `Mathlib.AlgebraicGeometry.Modules.Sheaf` (604 lines; 55 definitions/instances, 46 results; Joël Riou, Andrew Yang)

### 25.3 Construction of M^~

*Source:* `Mathlib.AlgebraicGeometry.Modules.Tilde` (903 lines; 42 definitions/instances, 31 results; Kevin Buzzard, Johan Commelin, Amelia Livingston, Sophie Morel, Jujian Zhang, Weihong Xu,) · *cites* [grothendieck-1971]

## 26. Stalks of a Scheme

### 26.1 Stalks of a Scheme

*Source:* `Mathlib.AlgebraicGeometry.Stalk` (406 lines; 15 definitions/instances, 26 results; Andrew Yang, Fangming Li)

- 26.1.1 Main definitions and results

## 27. Residue fields of points

### 27.1 Residue fields of points

*Source:* `Mathlib.AlgebraicGeometry.ResidueField` (432 lines; 23 definitions/instances, 38 results; Andrew Yang)

## 28. Underlying topological space of fibre product of schemes

### 28.1 Underlying topological space of fibre product of schemes

*Source:* `Mathlib.AlgebraicGeometry.PullbackCarrier` (450 lines; 18 definitions/instances, 32 results; Qi Ge, Christian Merten, Andrew Yang)

## 29. (Co)limits in over categories

### 29.1 (Co)limits in over categories

*Source:* `Mathlib.AlgebraicGeometry.LimitsOver` (146 lines; 12 definitions/instances, 0 results; Christian Merten)

## 30. Algebraic Cycles

### 30.1 Algebraic Cycles

*Source:* `Mathlib.AlgebraicGeometry.AlgebraicCycle.Basic` (191 lines; 6 definitions/instances, 13 results; Raphael Douglas Giles)

## 31. The 1-hypercover of a glue data

### 31.1 The 1-hypercover of a glue data

*Source:* `Mathlib.AlgebraicGeometry.GluingOneHypercover` (82 lines; 2 definitions/instances, 1 results; Calle Sönne, Joël Riou, Ravi Vakil)

- 31.1.1 Notes

# Part IV. Cover

## 32. Covers of schemes

### 32.1 Covers of schemes

*Source:* `Mathlib.AlgebraicGeometry.Cover.MorphismProperty` (256 lines; 17 definitions/instances, 6 results; Christian Merten, Andrew Yang)

## 33. Open covers of schemes

### 33.1 Open covers of schemes

*Source:* `Mathlib.AlgebraicGeometry.Cover.Open` (330 lines; 19 definitions/instances, 12 results; Andrew Yang)

## 34. Collapsing covers

### 34.1 Collapsing covers

*Source:* `Mathlib.AlgebraicGeometry.Cover.Sigma` (88 lines; 5 definitions/instances, 1 results; Christian Merten)

## 35. Locally directed covers

### 35.1 Locally directed covers

*Source:* `Mathlib.AlgebraicGeometry.Cover.Directed` (336 lines; 18 definitions/instances, 12 results; Christian Merten)

## 36. Covers of schemes over a base

### 36.1 Covers of schemes over a base

*Source:* `Mathlib.AlgebraicGeometry.Cover.Over` (214 lines; 18 definitions/instances, 0 results; Christian Merten)

## 37. Quasi-compact covers

### 37.1 Quasi-compact covers

*Source:* `Mathlib.AlgebraicGeometry.Cover.QuasiCompact` (262 lines; 18 definitions/instances, 7 results; Christian Merten)

# Part V. Scheme-theoretic fiber, and 4 further short topics

## 38. Scheme-theoretic fiber

### 38.1 Scheme-theoretic fiber

*Source:* `Mathlib.AlgebraicGeometry.Fiber` (171 lines; 14 definitions/instances, 12 results; Andrew Yang)

## 39. Effective epimorphisms in the category of schemes

### 39.1 Effective epimorphisms in the category of schemes

*Source:* `Mathlib.AlgebraicGeometry.EffectiveEpi` (147 lines; 1 definitions/instances, 3 results; Yong-Gyu Choi)

## 40. `Π Rᵢ`-Points of Schemes

### 40.1 `Π Rᵢ`-Points of Schemes

*Source:* `Mathlib.AlgebraicGeometry.PointsPi` (150 lines; 1 definitions/instances, 7 results; Andrew Yang)

## 41. Quasi-affine schemes

### 41.1 Quasi-affine schemes

*Source:* `Mathlib.AlgebraicGeometry.QuasiAffine` (153 lines; 5 definitions/instances, 6 results; Andrew Yang)

## 42. Valuative criterion

### 42.1 Valuative criterion

*Source:* `Mathlib.AlgebraicGeometry.ValuativeCriterion` (348 lines; 6 definitions/instances, 14 results; Andrew Yang, Qi Ge, Christian Merten)

# Part VI. Projective Spectrum

## 43. Projective spectrum of a graded ring

### 43.1 Projective spectrum of a graded ring

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Topology` (438 lines; 8 definitions/instances, 62 results; Jujian Zhang, Johan Commelin)

- 43.1.1 The specialization order

## 44. The structure sheaf on `ProjectiveSpectrum 𝒜`.

### 44.1 The structure sheaf on `ProjectiveSpectrum 𝒜`.

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.StructureSheaf` (371 lines; 16 definitions/instances, 20 results; Jujian Zhang)

- 44.1.1 Main definitions and results

## 45. Proj as a scheme

### 45.1 Proj as a scheme

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Scheme` (879 lines; 16 definitions/instances, 37 results; Jujian Zhang, Andrew Yang)

- 45.1.1 Implementation
- 45.1.2 Main Definitions and Statements

## 46. Basic properties of the scheme `Proj A`

### 46.1 Basic properties of the scheme `Proj A`

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Basic` (534 lines; 15 definitions/instances, 29 results; Andrew Yang)

## 47. Functoriality of Proj

### 47.1 Functoriality of Proj

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Functor` (225 lines; 7 definitions/instances, 10 results; Kenny Lau)

## 48. Properness of `Proj A`

### 48.1 Properness of `Proj A`

*Source:* `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Proper` (384 lines; 6 definitions/instances, 3 results; Patience Ablett, Kevin Buzzard, Harald Carlens, Wayne Ng Kwing King, Michael Schlößer,)

- 48.1.1 Notes

# Part VII. Noetherian and Locally Noetherian Schemes; Spreading out morphisms; Order Of Vanishing

## 49. Noetherian and Locally Noetherian Schemes

### 49.1 Noetherian and Locally Noetherian Schemes

*Source:* `Mathlib.AlgebraicGeometry.Noetherian` (364 lines; 16 definitions/instances, 15 results; Geno Racklin Asher)

## 50. Spreading out morphisms

### 50.1 Spreading out morphisms

*Source:* `Mathlib.AlgebraicGeometry.SpreadingOut` (388 lines; 5 definitions/instances, 12 results; Andrew Yang)

## 51. Order Of Vanishing

### 51.1 Order of vanishing in a scheme

*Source:* `Mathlib.AlgebraicGeometry.OrderOfVanishing.Basic` (238 lines; 2 definitions/instances, 23 results; Raphael Douglas Giles)

### 51.2 Order of vanishing at a point whose local ring is a discrete valuation ring

*Source:* `Mathlib.AlgebraicGeometry.OrderOfVanishing.DVR` (125 lines; 0 definitions/instances, 8 results; Raphael Douglas Giles)

# Part VIII. Ideal Sheaf

## 52. Ideal sheaves on schemes

### 52.1 Ideal sheaves on schemes

*Source:* `Mathlib.AlgebraicGeometry.IdealSheaf.Basic` (910 lines; 26 definitions/instances, 93 results; Andrew Yang)

- 52.1.1 Implementation detail

## 53. Subscheme associated to an ideal sheaf

### 53.1 Subscheme associated to an ideal sheaf

*Source:* `Mathlib.AlgebraicGeometry.IdealSheaf.Subscheme` (785 lines; 35 definitions/instances, 44 results; Andrew Yang)

- 53.1.1 Note

## 54. Functorial constructions of ideal sheaves

### 54.1 Functorial constructions of ideal sheaves

*Source:* `Mathlib.AlgebraicGeometry.IdealSheaf.Functorial` (224 lines; 4 definitions/instances, 30 results; Andrew Yang)

## 55. Subscheme structure on an irreducible component

### 55.1 Subscheme structure on an irreducible component

*Source:* `Mathlib.AlgebraicGeometry.IdealSheaf.IrreducibleComponent` (99 lines; 7 definitions/instances, 3 results; Thomas Browning, Andrew Yang)

# Part IX. Relative gluing, and 3 further short topics

## 56. Relative gluing

### 56.1 Relative gluing

*Source:* `Mathlib.AlgebraicGeometry.RelativeGluing` (196 lines; 8 definitions/instances, 5 results; Christian Merten)

## 57. Colimits in `P.Over ⊤ S`

### 57.1 Colimits in `P.Over ⊤ S`

*Source:* `Mathlib.AlgebraicGeometry.ColimitsOver` (301 lines; 10 definitions/instances, 8 results; Christian Merten)

## 58. Schemes over algebraically closed fields

### 58.1 Schemes over algebraically closed fields

*Source:* `Mathlib.AlgebraicGeometry.AlgClosed.Basic` (117 lines; 3 definitions/instances, 5 results; Andrew Yang)

## 59. Artinian and Locally Artinian Schemes

### 59.1 Artinian and Locally Artinian Schemes

*Source:* `Mathlib.AlgebraicGeometry.Artinian` (191 lines; 13 definitions/instances, 10 results; Brian Nugent)

# Part X. Morphisms

## 60. Properties of morphisms between Schemes, and 37 further short topics

### 60.1 Properties of morphisms between Schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Basic` (683 lines; 17 definitions/instances, 45 results; Andrew Yang)

- 60.1.1 `IsZariskiLocalAtTarget`
- 60.1.2 `IsZariskiLocalAtSource`
- 60.1.3 `AffineTargetMorphismProperty`
- 60.1.4 `HasAffineProperty`

### 60.2 Constructors for properties of morphisms between schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Constructors` (430 lines; 8 definitions/instances, 19 results; Andrew Yang)

### 60.3 Local closure of morphism properties

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.LocalClosure` (117 lines; 10 definitions/instances, 3 results; Christian Merten)

### 60.4 Local isomorphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.LocalIso` (78 lines; 4 definitions/instances, 3 results; Christian Merten)

### 60.5 Properties on the underlying functions of morphisms of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.UnderlyingMap` (329 lines; 36 definitions/instances, 17 results; Andrew Yang)

### 60.6 Open immersions

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.OpenImmersion` (116 lines; 3 definitions/instances, 4 results; Andrew Yang)

### 60.7 Quasi-compact morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.QuasiCompact` (339 lines; 13 definitions/instances, 20 results; Andrew Yang)

### 60.8 Being an isomorphism is local at the target

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.IsIso` (68 lines; 2 definitions/instances, 4 results; Andrew Yang)

### 60.9 Quasi-separated morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.QuasiSeparated` (463 lines; 21 definitions/instances, 22 results; Andrew Yang)

### 60.10 Properties of morphisms from properties of ring homs.

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.RingHomProperties` (763 lines; 5 definitions/instances, 42 results; Andrew Yang)

- 60.10.1 `HasRingHomProperty`

### 60.11 Morphisms surjective on stalks

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.SurjectiveOnStalks` (207 lines; 8 definitions/instances, 6 results; Andrew Yang)

### 60.12 Preimmersions of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Preimmersion` (129 lines; 10 definitions/instances, 6 results; Andrew Yang)

### 60.13 Morphisms of finite type

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FiniteType` (187 lines; 13 definitions/instances, 4 results; Andrew Yang)

### 60.14 Affine morphisms of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Affine` (350 lines; 12 definitions/instances, 17 results; Andrew Yang)

### 60.15 Affine morphisms with additional ring hom property

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.AffineAnd` (319 lines; 1 definitions/instances, 19 results; Christian Merten)

### 60.16 Descent of morphism properties

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Descent` (213 lines; 0 definitions/instances, 7 results; Christian Merten)

### 60.17 Flat morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Flat` (515 lines; 15 definitions/instances, 20 results; Christian Merten, Andrew Yang)

- 60.17.1 Sections of fibered products

### 60.18 Closed immersions of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.ClosedImmersion` (467 lines; 24 definitions/instances, 20 results; Amelia Livingston, Christian Merten, Jonas van der Schaaf)

### 60.19 Universally closed morphism

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.UniversallyClosed` (187 lines; 13 definitions/instances, 7 results; Andrew Yang)

### 60.20 Scheme-theoretically dominant morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.SchemeTheoreticallyDominant` (125 lines; 7 definitions/instances, 5 results; Andrew Yang)

### 60.21 Separated morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Separated` (380 lines; 28 definitions/instances, 17 results; Christian Merten, Andrew Yang)

### 60.22 Immersions of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Immersion` (274 lines; 23 definitions/instances, 10 results; Andrew Yang)

### 60.23 Integral morphisms of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Integral` (165 lines; 13 definitions/instances, 5 results; Andrew Yang)

### 60.24 Finite morphisms of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Finite` (236 lines; 16 definitions/instances, 11 results; Christian Merten, Andrew Yang)

### 60.25 Proper morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Proper` (176 lines; 15 definitions/instances, 9 results; Christian Merten, Andrew Yang)

### 60.26 Morphisms of finite presentation

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FinitePresentation` (179 lines; 11 definitions/instances, 5 results; Christian Merten)

### 60.27 Universally open morphism

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.UniversallyOpen` (175 lines; 14 definitions/instances, 4 results; Christian Merten)

### 60.28 Universally injective morphism

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.UniversallyInjective` (182 lines; 6 definitions/instances, 6 results; Andrew Yang, Justus Springer)

### 60.29 Properties of morphisms satisfying fpqc descent

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FlatDescent` (207 lines; 9 definitions/instances, 1 results; Christian Merten)

### 60.30 Flat monomorphisms of finite presentation are open immersions

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FlatMono` (64 lines; 0 definitions/instances, 2 results; Christian Merten)

### 60.31 Rank of a finite flat morphism of schemes

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FlatRank` (302 lines; 2 definitions/instances, 16 results; Christian Merten)

### 60.32 Formally unramified morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.FormallyUnramified` (262 lines; 9 definitions/instances, 4 results; Andrew Yang)

### 60.33 Smooth morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Smooth` (396 lines; 23 definitions/instances, 12 results; Christian Merten)

- 60.33.1 Notes

### 60.34 Smooth morphisms and their fibers

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.SmoothFiber` (66 lines; 0 definitions/instances, 1 results; Christian Merten)

### 60.35 Étale morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.Etale` (214 lines; 26 definitions/instances, 8 results; Christian Merten)

### 60.36 Quasi-finite morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.QuasiFinite` (444 lines; 19 definitions/instances, 22 results; Andrew Yang)

### 60.37 Weakly étale morphisms

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.WeaklyEtale` (126 lines; 14 definitions/instances, 3 results; Jiedong Jiang, Christian Merten)

### 60.38 Local properties satisfying fpqc descent

*Source:* `Mathlib.AlgebraicGeometry.Morphisms.LocalFlatDescent` (50 lines; 5 definitions/instances, 0 results; Christian Merten)

# Part XI. Inverse limits of schemes with affine transition maps

## 61. Inverse limits of schemes with affine transition maps

### 61.1 Inverse limits of schemes with affine transition maps

*Source:* `Mathlib.AlgebraicGeometry.AffineTransitionLimit` (1349 lines; 17 definitions/instances, 31 results; Andrew Yang, Christian Merten)

- 61.1.1 Cofiltered Limits and Schemes of Finite Type
- 61.1.2 Sections of the limit

# Part XII. Geometrically

## 62. Geometrically-`P` schemes over a field

### 62.1 Geometrically-`P` schemes over a field

*Source:* `Mathlib.AlgebraicGeometry.Geometrically.Basic` (151 lines; 3 definitions/instances, 10 results; Timo Kraenzle, Judith Ludwig, Bryan Wang, Christian Merten,)

- 62.1.1 Main definitions and results
- 62.1.2 Notes

## 63. Geometrically connected schemes

### 63.1 Geometrically connected schemes

*Source:* `Mathlib.AlgebraicGeometry.Geometrically.Connected` (123 lines; 11 definitions/instances, 7 results; Timo Kraenzle, Judith Ludwig, Bryan Wang, Christian Merten,)

## 64. Geometrically Irreducible Schemes

### 64.1 Geometrically Irreducible Schemes

*Source:* `Mathlib.AlgebraicGeometry.Geometrically.Irreducible` (152 lines; 12 definitions/instances, 6 results; Andrew Yang)

## 65. Geometrically Reduced Schemes

### 65.1 Geometrically Reduced Schemes

*Source:* `Mathlib.AlgebraicGeometry.Geometrically.Reduced` (135 lines; 9 definitions/instances, 3 results; Andrew Yang)

## 66. Geometrically Integral Schemes

### 66.1 Geometrically Integral Schemes

*Source:* `Mathlib.AlgebraicGeometry.Geometrically.Integral` (123 lines; 12 definitions/instances, 6 results; Andrew Yang)

# Part XIII. Affine space

## 67. Affine space

### 67.1 Affine space

*Source:* `Mathlib.AlgebraicGeometry.AffineSpace` (509 lines; 27 definitions/instances, 30 results; Andrew Yang)

# Part XIV. Birational

## 68. Rational maps between schemes

### 68.1 Rational maps between schemes

*Source:* `Mathlib.AlgebraicGeometry.Birational.RationalMap` (678 lines; 30 definitions/instances, 53 results; Andrew Yang)

## 69. Dominant rational maps

### 69.1 Dominant rational maps

*Source:* `Mathlib.AlgebraicGeometry.Birational.Dominant` (92 lines; 4 definitions/instances, 4 results; Justus Springer)

## 70. Composition of rational maps

### 70.1 Composition of rational maps

*Source:* `Mathlib.AlgebraicGeometry.Birational.Composition` (221 lines; 4 definitions/instances, 16 results; Justus Springer)

## 71. Birationality and Rationality of schemes.

### 71.1 Birationality and Rationality of schemes.

*Source:* `Mathlib.AlgebraicGeometry.Birational.Birational` (296 lines; 19 definitions/instances, 20 results; Justus Springer)

# Part XV. Sites

## 72. Site defined by a morphism property

### 72.1 Site defined by a morphism property

*Source:* `Mathlib.AlgebraicGeometry.Sites.MorphismProperty` (125 lines; 9 definitions/instances, 5 results; Christian Merten, Joël Riou, Adam Topaz)

## 73. Grothendieck topology defined by a morphism property

### 73.1 Grothendieck topology defined by a morphism property

*Source:* `Mathlib.AlgebraicGeometry.Sites.Pretopology` (151 lines; 5 definitions/instances, 11 results; Christian Merten)

## 74. The big Zariski site of schemes

### 74.1 The big Zariski site of schemes

*Source:* `Mathlib.AlgebraicGeometry.Sites.BigZariski` (160 lines; 5 definitions/instances, 4 results; Joël Riou, Adam Topaz)

## 75. Representability of schemes is a local property

### 75.1 Representability of schemes is a local property

*Source:* `Mathlib.AlgebraicGeometry.Sites.Representability` (212 lines; 9 definitions/instances, 6 results; Calle Sönne, Joël Riou, Ravi Vakil)

## 76. Quasi-compact precoverage

### 76.1 Quasi-compact precoverage

*Source:* `Mathlib.AlgebraicGeometry.Sites.QuasiCompact` (230 lines; 15 definitions/instances, 16 results; Christian Merten)

## 77. Sheaves for the quasi-compact topology

### 77.1 Sheaves for the quasi-compact topology

*Source:* `Mathlib.AlgebraicGeometry.Sites.SheafQuasiCompact` (113 lines; 0 definitions/instances, 2 results; Christian Merten)

## 78. Small sites

### 78.1 Small sites

*Source:* `Mathlib.AlgebraicGeometry.Sites.Small` (189 lines; 7 definitions/instances, 9 results; Christian Merten)

## 79. Small affine site induced by a morphism property

### 79.1 Small affine site induced by a morphism property

*Source:* `Mathlib.AlgebraicGeometry.Sites.Affine` (90 lines; 3 definitions/instances, 0 results; Christian Merten, Joël Riou)

## 80. The small affine Zariski site

### 80.1 The small affine Zariski site

*Source:* `Mathlib.AlgebraicGeometry.Sites.SmallAffineZariski` (347 lines; 20 definitions/instances, 12 results; Andrew Yang)

- 80.1.1 "Quasi-coherent `𝒪ₓ`-algebras"

## 81. Fpqc topology

### 81.1 Fpqc topology

*Source:* `Mathlib.AlgebraicGeometry.Sites.Fpqc` (133 lines; 8 definitions/instances, 9 results; Christian Merten)

## 82. Sheaf of continuous maps associated to topological space

### 82.1 Sheaf of continuous maps associated to topological space

*Source:* `Mathlib.AlgebraicGeometry.Sites.ConstantSheaf` (120 lines; 5 definitions/instances, 3 results; Christian Merten)

## 83. The étale site

### 83.1 The étale site

*Source:* `Mathlib.AlgebraicGeometry.Sites.Etale` (117 lines; 7 definitions/instances, 2 results; Christian Merten)

## 84. The pro-étale site

### 84.1 The pro-étale site

*Source:* `Mathlib.AlgebraicGeometry.Sites.Proetale` (189 lines; 20 definitions/instances, 9 results; Jiedong Jiang, Christian Merten) · *cites* [proetale2015]

## 85. Affine étale site

### 85.1 Affine étale site

*Source:* `Mathlib.AlgebraicGeometry.Sites.AffineEtale` (156 lines; 20 definitions/instances, 0 results; Christian Merten, Joël Riou)

## 86. Points of the étale site

### 86.1 Points of the étale site

*Source:* `Mathlib.AlgebraicGeometry.Sites.EtalePoint` (163 lines; 5 definitions/instances, 4 results; Christian Merten, Joël Riou)

## 87. `ℓ`-adic cohomology of a scheme

### 87.1 `ℓ`-adic cohomology of a scheme

*Source:* `Mathlib.AlgebraicGeometry.Sites.ElladicCohomology` (87 lines; 5 definitions/instances, 1 results; Jiedong Jiang, Christian Merten) · *cites* [proetale2015]

# Part XVI. Relative Normalization; Zariski's Main Theorem; Group

## 88. Relative Normalization

### 88.1 Relative Normalization

*Source:* `Mathlib.AlgebraicGeometry.Normalization` (692 lines; 22 definitions/instances, 21 results; Andrew Yang)

## 89. Zariski's Main Theorem

### 89.1 Zariski's Main Theorem

*Source:* `Mathlib.AlgebraicGeometry.ZariskisMainTheorem` (443 lines; 5 definitions/instances, 15 results; Andrew Yang)

## 90. Group

### 90.1 The equivalence between Hopf algebras and affine group schemes

*Source:* `Mathlib.AlgebraicGeometry.Group.Affine` (487 lines; 33 definitions/instances, 19 results; Yaël Dillies, Christian Merten, Michał Mrugała, Andrew Yang)

- 90.1.1 Left edge: `R`-Hopf algebras correspond to cogroup objects under `R`
- 90.1.2 Top edge: `Spec` as a functor on Hopf algebras
- 90.1.3 Right edge: The essential image of `Spec` on Hopf algebras

### 90.2 Smoothness of group schemes

*Source:* `Mathlib.AlgebraicGeometry.Group.Smooth` (73 lines; 0 definitions/instances, 2 results; Andrew Yang)

### 90.3 Abelian varieties

*Source:* `Mathlib.AlgebraicGeometry.Group.Abelian` (148 lines; 1 definitions/instances, 2 results; Andrew Yang, Christian Merten)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.AlgebraicGeometry.RationalMap`.

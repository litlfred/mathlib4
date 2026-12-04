# AlgebraicGeometry — volume structure

> Mathlib library `Mathlib.AlgebraicGeometry` at revision `22d79a1`. 141 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **STACKS**: The Stacks Project (stacks.math.columbia.edu, GFDL)
- **VAKIL**: R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Schemes

## 1. Spectra and the structure sheaf

*Source:* R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 4 · 13 modules

- `Mathlib.AlgebraicGeometry.AffineScheme` — Affine schemes
- `Mathlib.AlgebraicGeometry.AffineSpace` — Affine space
- `Mathlib.AlgebraicGeometry.GammaSpecAdjunction` — Adjunction between `Γ` and `Spec`
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Basic` — Basic properties of the scheme `Proj A`
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Functor` — Functoriality of Proj
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Proper` — Properness of `Proj A`
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Scheme` — Proj as a scheme
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.StructureSheaf` — The structure sheaf on `ProjectiveSpectrum 𝒜`.
- `Mathlib.AlgebraicGeometry.ProjectiveSpectrum.Topology` — Projective spectrum of a graded ring
- `Mathlib.AlgebraicGeometry.ResidueField` — Residue fields of points
- `Mathlib.AlgebraicGeometry.Spec` — $Spec$ as a functor to locally ringed spaces.
- `Mathlib.AlgebraicGeometry.Stalk` — Stalks of a Scheme
- `Mathlib.AlgebraicGeometry.StructureSheaf` — The structure sheaf on `PrimeSpectrum R`.

## 2. Schemes and gluing

*Source:* R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 4–6 · 22 modules

- `Mathlib.AlgebraicGeometry.AffineTransitionLimit` — Inverse limits of schemes with affine transition maps
- `Mathlib.AlgebraicGeometry.ColimitsOver` — Colimits in `P.Over ⊤ S`
- `Mathlib.AlgebraicGeometry.Cover.Directed` — Locally directed covers
- `Mathlib.AlgebraicGeometry.Cover.MorphismProperty` — Covers of schemes
- `Mathlib.AlgebraicGeometry.Cover.Open` — Open covers of schemes
- `Mathlib.AlgebraicGeometry.Cover.Over` — Covers of schemes over a base
- `Mathlib.AlgebraicGeometry.Cover.QuasiCompact` — Quasi-compact covers
- `Mathlib.AlgebraicGeometry.Cover.Sigma` — Collapsing covers
- `Mathlib.AlgebraicGeometry.EffectiveEpi` — Effective epimorphisms in the category of schemes
- `Mathlib.AlgebraicGeometry.Fiber` — Scheme-theoretic fiber
- `Mathlib.AlgebraicGeometry.Gluing` — Gluing Schemes
- `Mathlib.AlgebraicGeometry.GluingOneHypercover` — The 1-hypercover of a glue data
- `Mathlib.AlgebraicGeometry.Limits` — (Co)Limits of Schemes
- `Mathlib.AlgebraicGeometry.LimitsOver` — (Co)limits in over categories
- `Mathlib.AlgebraicGeometry.OpenImmersion` — Open immersions of schemes
- `Mathlib.AlgebraicGeometry.Over` — Typeclasses for `S`-schemes and `S`-morphisms
- `Mathlib.AlgebraicGeometry.PointsPi` — `Π Rᵢ`-Points of Schemes
- `Mathlib.AlgebraicGeometry.PullbackCarrier` — Underlying topological space of fibre product of schemes
- `Mathlib.AlgebraicGeometry.Pullbacks` — Fibred products of schemes
- `Mathlib.AlgebraicGeometry.RelativeGluing` — Relative gluing
- `Mathlib.AlgebraicGeometry.Restrict` — Restriction of Schemes and Morphisms
- `Mathlib.AlgebraicGeometry.Scheme` — The category of schemes

## 3. Properties of schemes

*Source:* R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 5 · 16 modules

- `Mathlib.AlgebraicGeometry.AlgClosed.Basic` — Schemes over algebraically closed fields
- `Mathlib.AlgebraicGeometry.Artinian` — Artinian and Locally Artinian Schemes
- `Mathlib.AlgebraicGeometry.FunctionField` — Function field of integral schemes
- `Mathlib.AlgebraicGeometry.Geometrically.Basic` — Geometrically-`P` schemes over a field
- `Mathlib.AlgebraicGeometry.Geometrically.Connected` — Geometrically connected schemes
- `Mathlib.AlgebraicGeometry.Geometrically.Integral` — Geometrically Integral Schemes
- `Mathlib.AlgebraicGeometry.Geometrically.Irreducible` — Geometrically Irreducible Schemes
- `Mathlib.AlgebraicGeometry.Geometrically.Reduced` — Geometrically Reduced Schemes
- `Mathlib.AlgebraicGeometry.IdealSheaf.Basic` — Ideal sheaves on schemes
- `Mathlib.AlgebraicGeometry.IdealSheaf.Functorial` — Functorial constructions of ideal sheaves
- `Mathlib.AlgebraicGeometry.IdealSheaf.IrreducibleComponent` — Subscheme structure on an irreducible component
- `Mathlib.AlgebraicGeometry.IdealSheaf.Subscheme` — Subscheme associated to an ideal sheaf
- `Mathlib.AlgebraicGeometry.Noetherian` — Noetherian and Locally Noetherian Schemes
- `Mathlib.AlgebraicGeometry.Normalization` — Relative Normalization
- `Mathlib.AlgebraicGeometry.Properties` — Basic properties of schemes
- `Mathlib.AlgebraicGeometry.QuasiAffine` — Quasi-affine schemes

## 4. Morphisms of schemes

*Source:* R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 7–12 · 46 modules

- `Mathlib.AlgebraicGeometry.Birational.Birational` — Birationality and Rationality of schemes.
- `Mathlib.AlgebraicGeometry.Birational.Composition` — Composition of rational maps
- `Mathlib.AlgebraicGeometry.Birational.Dominant` — Dominant rational maps
- `Mathlib.AlgebraicGeometry.Birational.RationalMap` — Rational maps between schemes
- `Mathlib.AlgebraicGeometry.Morphisms.Affine` — Affine morphisms of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.AffineAnd` — Affine morphisms with additional ring hom property
- `Mathlib.AlgebraicGeometry.Morphisms.Basic` — Properties of morphisms between Schemes
- `Mathlib.AlgebraicGeometry.Morphisms.ClosedImmersion` — Closed immersions of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.Constructors` — Constructors for properties of morphisms between schemes
- `Mathlib.AlgebraicGeometry.Morphisms.Descent` — Descent of morphism properties
- `Mathlib.AlgebraicGeometry.Morphisms.Etale` — Étale morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.Finite` — Finite morphisms of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.FinitePresentation` — Morphisms of finite presentation
- `Mathlib.AlgebraicGeometry.Morphisms.FiniteType` — Morphisms of finite type
- `Mathlib.AlgebraicGeometry.Morphisms.Flat` — Flat morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.FlatDescent` — Properties of morphisms satisfying fpqc descent
- `Mathlib.AlgebraicGeometry.Morphisms.FlatMono` — Flat monomorphisms of finite presentation are open immersions
- `Mathlib.AlgebraicGeometry.Morphisms.FlatRank` — Rank of a finite flat morphism of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.FormallyUnramified` — Formally unramified morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.Immersion` — Immersions of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.Integral` — Integral morphisms of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.IsIso` — Being an isomorphism is local at the target
- `Mathlib.AlgebraicGeometry.Morphisms.LocalClosure` — Local closure of morphism properties
- `Mathlib.AlgebraicGeometry.Morphisms.LocalFlatDescent` — Local properties satisfying fpqc descent
- `Mathlib.AlgebraicGeometry.Morphisms.LocalIso` — Local isomorphisms
- `Mathlib.AlgebraicGeometry.Morphisms.OpenImmersion` — Open immersions
- `Mathlib.AlgebraicGeometry.Morphisms.Preimmersion` — Preimmersions of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.Proper` — Proper morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.QuasiCompact` — Quasi-compact morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.QuasiFinite` — Quasi-finite morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.QuasiSeparated` — Quasi-separated morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.RingHomProperties` — Properties of morphisms from properties of ring homs.
- `Mathlib.AlgebraicGeometry.Morphisms.SchemeTheoreticallyDominant` — Scheme-theoretically dominant morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.Separated` — Separated morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.Smooth` — Smooth morphisms
- `Mathlib.AlgebraicGeometry.Morphisms.SmoothFiber` — Smooth morphisms and their fibers
- `Mathlib.AlgebraicGeometry.Morphisms.SurjectiveOnStalks` — Morphisms surjective on stalks
- `Mathlib.AlgebraicGeometry.Morphisms.UnderlyingMap` — Properties on the underlying functions of morphisms of schemes
- `Mathlib.AlgebraicGeometry.Morphisms.UniversallyClosed` — Universally closed morphism
- `Mathlib.AlgebraicGeometry.Morphisms.UniversallyInjective` — Universally injective morphism
- `Mathlib.AlgebraicGeometry.Morphisms.UniversallyOpen` — Universally open morphism
- `Mathlib.AlgebraicGeometry.Morphisms.WeaklyEtale` — Weakly étale morphisms
- `Mathlib.AlgebraicGeometry.RationalMap`
- `Mathlib.AlgebraicGeometry.SpreadingOut` — Spreading out morphisms
- `Mathlib.AlgebraicGeometry.ValuativeCriterion` — Valuative criterion
- `Mathlib.AlgebraicGeometry.ZariskisMainTheorem` — Zariski's Main Theorem

## 5. Modules, cycles and orders of vanishing

*Source:* R. Vakil, *The Rising Sea: Foundations of Algebraic Geometry* (author's free edition), chap. 13–14 · 6 modules

- `Mathlib.AlgebraicGeometry.AlgebraicCycle.Basic` — Algebraic Cycles
- `Mathlib.AlgebraicGeometry.Modules.Presheaf` — The category of presheaves of modules over a scheme
- `Mathlib.AlgebraicGeometry.Modules.Sheaf` — The category of sheaves of modules over a scheme
- `Mathlib.AlgebraicGeometry.Modules.Tilde` — Construction of M^~
- `Mathlib.AlgebraicGeometry.OrderOfVanishing.Basic` — Order of vanishing in a scheme
- `Mathlib.AlgebraicGeometry.OrderOfVanishing.DVR` — Order of vanishing at a point whose local ring is a discrete valuation ring

## 6. Sites and group schemes

*Source:* The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 020K (topologies on schemes) · 19 modules

- `Mathlib.AlgebraicGeometry.Group.Abelian` — Abelian varieties
- `Mathlib.AlgebraicGeometry.Group.Affine` — The equivalence between Hopf algebras and affine group schemes
- `Mathlib.AlgebraicGeometry.Group.Smooth` — Smoothness of group schemes
- `Mathlib.AlgebraicGeometry.Sites.Affine` — Small affine site induced by a morphism property
- `Mathlib.AlgebraicGeometry.Sites.AffineEtale` — Affine étale site
- `Mathlib.AlgebraicGeometry.Sites.BigZariski` — The big Zariski site of schemes
- `Mathlib.AlgebraicGeometry.Sites.ConstantSheaf` — Sheaf of continuous maps associated to topological space
- `Mathlib.AlgebraicGeometry.Sites.ElladicCohomology` — `ℓ`-adic cohomology of a scheme
- `Mathlib.AlgebraicGeometry.Sites.Etale` — The étale site
- `Mathlib.AlgebraicGeometry.Sites.EtalePoint` — Points of the étale site
- `Mathlib.AlgebraicGeometry.Sites.Fpqc` — Fpqc topology
- `Mathlib.AlgebraicGeometry.Sites.MorphismProperty` — Site defined by a morphism property
- `Mathlib.AlgebraicGeometry.Sites.Pretopology` — Grothendieck topology defined by a morphism property
- `Mathlib.AlgebraicGeometry.Sites.Proetale` — The pro-étale site
- `Mathlib.AlgebraicGeometry.Sites.QuasiCompact` — Quasi-compact precoverage
- `Mathlib.AlgebraicGeometry.Sites.Representability` — Representability of schemes is a local property
- `Mathlib.AlgebraicGeometry.Sites.SheafQuasiCompact` — Sheaves for the quasi-compact topology
- `Mathlib.AlgebraicGeometry.Sites.Small` — Small sites
- `Mathlib.AlgebraicGeometry.Sites.SmallAffineZariski` — The small affine Zariski site

## 7. Elliptic curves

*Source:* best practice (definitions before use; one subject per chapter) · 19 modules

- `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.AddSubMap` — The addition-and-subtraction map on x-coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Basic` — Weierstrass equations and the nonsingular condition in affine coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Formula` — Negation and addition formulae for nonsingular points in affine coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Affine.Point` — Nonsingular points and the group law in affine coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.DivisionPolynomial.Basic` — Division polynomials of Weierstrass curves
- `Mathlib.AlgebraicGeometry.EllipticCurve.DivisionPolynomial.Degree` — Division polynomials of Weierstrass curves
- `Mathlib.AlgebraicGeometry.EllipticCurve.IsomOfJ` — Elliptic curves with same j-invariants are isomorphic
- `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Basic` — Weierstrass equations and the nonsingular condition in Jacobian coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Formula` — Negation and addition formulae for nonsingular points in Jacobian coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Jacobian.Point` — Nonsingular points and the group law in Jacobian coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.LFunction` — The L-function of a Weierstrass curve
- `Mathlib.AlgebraicGeometry.EllipticCurve.ModelsWithJ` — Models of elliptic curves with prescribed j-invariant
- `Mathlib.AlgebraicGeometry.EllipticCurve.NormalForms` — Some normal forms of elliptic curves
- `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Basic` — Weierstrass equations and the nonsingular condition in projective coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Formula` — Negation and addition formulae for nonsingular points in projective coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Projective.Point` — Nonsingular points and the group law in projective coordinates
- `Mathlib.AlgebraicGeometry.EllipticCurve.Reduction` — Reduction of Weierstrass curves over local fields
- `Mathlib.AlgebraicGeometry.EllipticCurve.VariableChange` — Change of variables of Weierstrass curves
- `Mathlib.AlgebraicGeometry.EllipticCurve.Weierstrass` — Weierstrass equations of elliptic curves

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


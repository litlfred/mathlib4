# Geometry — narrative outline

> Linearised from the import graph of `Mathlib/Geometry` at revision `c3e54ab` by `lean-library-ingest`. 170 modules, 6125 declarations (2449 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Group

### 1.1 Growth in the quotient and intersection with a subgroup

*Source:* `Mathlib.Geometry.Group.Growth.QuotientInter` (84 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 1.2 Linear lower bound on the growth of a generating set

*Source:* `Mathlib.Geometry.Group.Growth.LinearLowerBound` (99 lines; 0 definitions/instances, 4 results; Yaël Dillies, Patrick Luo, Eric Rodriguez)

### 1.3 Evaluation of words

*Source:* `Mathlib.Geometry.Group.WordProd` (76 lines; 1 definitions/instances, 6 results; Hang Lu Su)

### 1.4 The word metric

*Source:* `Mathlib.Geometry.Group.WordMetric` (150 lines; 4 definitions/instances, 9 results; Hang Lu Su)

- 1.4.1 Definition of word length
- 1.4.2 Geodesic words
- 1.4.3 Word length
- 1.4.4 Word metric

## 2. Polygons

### 2.1 Polygons

*Source:* `Mathlib.Geometry.Polygon.Basic` (165 lines; 9 definitions/instances, 9 results; A. M. Berns)

- 2.1.1 Interconversion with `Affine.Triangle`

## 3. Convex

### 3.1 Convex spaces

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.Defs` (848 lines; 20 definitions/instances, 81 results; Kim Morrison, Andrew Yang, Yaël Dillies)

- 3.1.1 Design

### 3.2 Bundled affine maps between convex spaces

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.AffineMap` (139 lines; 7 definitions/instances, 14 results; Joël Riou, Yaël Dillies)

### 3.3 The barycenter of the standard simplex

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.Barycenter` (67 lines; 2 definitions/instances, 5 results; Joël Riou)

### 3.4 Product of convex spaces

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.Prod` (200 lines; 6 definitions/instances, 27 results; Yaël Dillies)

### 3.5 The convex space of affine maps

*Source:* `Mathlib.Geometry.Convex.AffineMap.Defs` (78 lines; 1 definitions/instances, 7 results; Yaël Dillies)

### 3.6 The cone of an affine map from the standard simplex

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.AffineMapCone` (81 lines; 1 definitions/instances, 6 results; Joël Riou)

### 3.7 Convex sets

*Source:* `Mathlib.Geometry.Convex.Set` (214 lines; 2 definitions/instances, 23 results; Yaël Dillies)

### 3.8 The topology on the standard simplex

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.Topology` (179 lines; 2 definitions/instances, 11 results; Joël Riou)

### 3.9 Convex hull

*Source:* `Mathlib.Geometry.Convex.Hull` (126 lines; 1 definitions/instances, 20 results; Yaël Dillies)

### 3.10 Segments in convex spaces

*Source:* `Mathlib.Geometry.Convex.Segment` (266 lines; 3 definitions/instances, 35 results; Olivia Röhrig)

### 3.11 Star-convex sets

*Source:* `Mathlib.Geometry.Convex.Star` (121 lines; 1 definitions/instances, 17 results; Yaël Dillies)

### 3.12 The standard simplex is compact

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.CompactSpaceStdSimplex` (83 lines; 1 definitions/instances, 5 results; Joël Riou)

### 3.13 The standard simplex is path-connected

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.PathConnectedSpaceStdSimplex` (85 lines; 2 definitions/instances, 7 results; Joël Riou)

### 3.14 Modules are convex spaces

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.Module` (243 lines; 10 definitions/instances, 25 results; Yaël Dillies)

### 3.15 The module of affine maps from a convex space to a module

*Source:* `Mathlib.Geometry.Convex.AffineMap.Module` (112 lines; 18 definitions/instances, 0 results; Yaël Dillies)

- 3.15.1 Compatibility with the pointwise convex space structure

### 3.16 Continuity of affine maps from the standard simplex to modules

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.ModuleTopology` (44 lines; 0 definitions/instances, 2 results; Joël Riou)

### 3.17 Affine spaces are convex spaces

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.AffineSpace` (210 lines; 5 definitions/instances, 6 results; Kim Morrison)

### 3.18 Convex cones

*Source:* `Mathlib.Geometry.Convex.Cone.Basic` (618 lines; 28 definitions/instances, 72 results; Yury Kudryashov, Frédéric Dupuis) · *cites* [boydVandenberghe2004]

- 3.18.1 Definition of `ConvexCone` and basic properties
- 3.18.2 Convex cones with extra properties
- 3.18.3 Submodules are cones
- 3.18.4 Positive cone of an ordered module

### 3.19 Pointed cones

*Source:* `Mathlib.Geometry.Convex.Cone.Pointed` (452 lines; 17 definitions/instances, 57 results; Apurva Nakade)

- 3.19.1 Maps between pointed cones

### 3.20 The algebraic dual of a cone

*Source:* `Mathlib.Geometry.Convex.Cone.Dual` (158 lines; 1 definitions/instances, 25 results; Yaël Dillies)

### 3.21 Simplicial cones

*Source:* `Mathlib.Geometry.Convex.Cone.Simplicial` (55 lines; 1 definitions/instances, 1 results; Bjørn Solheim) · *cites* [aubrunEntangleabilityCones2021]

### 3.22 Faces of pointed cones

*Source:* `Mathlib.Geometry.Convex.Cone.Face.Basic` (291 lines; 1 definitions/instances, 31 results; Olivia Röhrig)

### 3.23 The face lattice of a pointed cone

*Source:* `Mathlib.Geometry.Convex.Cone.Face.Lattice` (199 lines; 16 definitions/instances, 10 results; Olivia Röhrig)

- 3.23.1 Infimum, supremum and lattice
- 3.23.2 Product

### 3.24 Duals of finitely generated cones

*Source:* `Mathlib.Geometry.Convex.Cone.DualFinite` (106 lines; 1 definitions/instances, 10 results; Martin Winter)

### 3.25 The simplicial set of affine simplices in a convex space

*Source:* `Mathlib.Geometry.Convex.ConvexSpace.ToSSet` (172 lines; 4 definitions/instances, 7 results; Joël Riou)

### 3.26 Tensor products of cones

*Source:* `Mathlib.Geometry.Convex.Cone.TensorProduct` (166 lines; 2 definitions/instances, 12 results; Bjørn Solheim) · *cites* [aubrunEntangleabilityCones2021]

## 4. Ringed Space

### 4.1 Presheafed spaces

*Source:* `Mathlib.Geometry.RingedSpace.PresheafedSpace` (444 lines; 26 definitions/instances, 19 results; Kim Morrison)

### 4.2 `PresheafedSpace C` has colimits.

*Source:* `Mathlib.Geometry.RingedSpace.PresheafedSpace.HasColimits` (358 lines; 12 definitions/instances, 8 results; Kim Morrison)

### 4.3 Stalks for presheafed spaces

*Source:* `Mathlib.Geometry.RingedSpace.Stalks` (212 lines; 5 definitions/instances, 10 results; Kim Morrison)

### 4.4 Sheafed spaces

*Source:* `Mathlib.Geometry.RingedSpace.SheafedSpace` (295 lines; 25 definitions/instances, 19 results; Kim Morrison)

### 4.5 Ringed spaces

*Source:* `Mathlib.Geometry.RingedSpace.Basic` (248 lines; 4 definitions/instances, 18 results; Justus Springer, Andrew Yang)

### 4.6 The category of locally ringed spaces

*Source:* `Mathlib.Geometry.RingedSpace.LocallyRingedSpace` (511 lines; 35 definitions/instances, 41 results; Johan Commelin)

### 4.7 Open immersions of structured spaces

*Source:* `Mathlib.Geometry.RingedSpace.OpenImmersion` (1289 lines; 89 definitions/instances, 51 results; Andrew Yang)

### 4.8 Colimits of LocallyRingedSpace

*Source:* `Mathlib.Geometry.RingedSpace.LocallyRingedSpace.HasColimits` (334 lines; 16 definitions/instances, 7 results; Andrew Yang) · *cites* [MR0302656]

### 4.9 Gluing structured spaces

*Source:* `Mathlib.Geometry.RingedSpace.PresheafedSpace.Gluing` (691 lines; 22 definitions/instances, 17 results; Andrew Yang)

### 4.10 Residue fields of points

*Source:* `Mathlib.Geometry.RingedSpace.LocallyRingedSpace.ResidueField` (159 lines; 7 definitions/instances, 13 results; Christian Merten)

## 5. Diffeological spaces

### 5.1 Diffeological spaces

*Source:* `Mathlib.Geometry.Diffeology.Basic` (628 lines; 19 definitions/instances, 56 results; Ben Eltschig)

- 5.1.1 Main definitions / results
- 5.1.2 Choice of test spaces
- 5.1.3 D-Topology
- 5.1.4 Diffeologies on normed spaces

## 6. Manifold

### 6.1 Structure groupoids

*Source:* `Mathlib.Geometry.Manifold.StructureGroupoid` (462 lines; 20 definitions/instances, 14 results; Sébastien Gouëzel)

### 6.2 Charted spaces

*Source:* `Mathlib.Geometry.Manifold.ChartedSpace` (707 lines; 26 definitions/instances, 36 results; Sébastien Gouëzel)

- 6.2.1 Constructing a topology from an atlas

### 6.3 Charted spaces with a given structure groupoid

*Source:* `Mathlib.Geometry.Manifold.HasGroupoid` (494 lines; 13 definitions/instances, 31 results; Sébastien Gouëzel)

- 6.3.1 Structomorphisms

### 6.4 Local properties invariant under a groupoid

*Source:* `Mathlib.Geometry.Manifold.LocalInvariantProperties` (720 lines; 6 definitions/instances, 73 results; Sébastien Gouëzel, Floris van Doorn)

### 6.5 Quotients of manifolds

*Source:* `Mathlib.Geometry.Manifold.Instances.Quotient` (55 lines; 1 definitions/instances, 0 results; Michael Rothgang, Pepa Montero, Archibald Browne, Enrique Díaz, Juan José Madrigal)

- 6.5.1 Charted space structure on quotient by a group

### 6.6 Generic construction of a sheaf from a `LocalInvariantProp` on a manifold

*Source:* `Mathlib.Geometry.Manifold.Sheaf.Basic` (90 lines; 5 definitions/instances, 1 results; Heather Macbeth)

### 6.7 Conformal Groupoid

*Source:* `Mathlib.Geometry.Manifold.ConformalGroupoid` (46 lines; 2 definitions/instances, 0 results; Yourong Zang)

### 6.8 `C^n` manifolds (possibly with boundary or corners)

*Source:* `Mathlib.Geometry.Manifold.IsManifold.Basic` (1095 lines; 46 definitions/instances, 71 results; Sébastien Gouëzel)

- 6.8.1 Models with corners.
- 6.8.2 `C^n` functions on models with corners

### 6.9 Local properties of smooth functions which depend on both the source and target

*Source:* `Mathlib.Geometry.Manifold.LocalSourceTargetProperty` (248 lines; 6 definitions/instances, 13 results; Michael Rothgang)

- 6.9.1 Main definitions and results

### 6.10 Extended charts in smooth manifolds

*Source:* `Mathlib.Geometry.Manifold.IsManifold.ExtChartAt` (949 lines; 5 definitions/instances, 145 results; Sébastien Gouëzel)

### 6.11 `C^n` functions between manifolds

*Source:* `Mathlib.Geometry.Manifold.ContMDiff.Defs` (935 lines; 5 definitions/instances, 100 results; Sébastien Gouëzel, Floris van Doorn)

- 6.11.1 Main definitions and statements
- 6.11.2 Definition of `Cⁿ` functions between manifolds
- 6.11.3 Deducing smoothness from higher smoothness
- 6.11.4 Basic properties of `C^n` functions between manifolds
- 6.11.5 `C^(n+1)` functions are `C^n`
- 6.11.6 `C^n` functions are continuous
- 6.11.7 `C^∞` functions
- 6.11.8 Restriction to a smaller set
- 6.11.9 Congruence lemmas
- 6.11.10 Locality

### 6.12 The derivative of functions between manifolds

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.Defs` (357 lines; 14 definitions/instances, 10 results; Sébastien Gouëzel, Floris van Doorn)

- 6.12.1 Derivative of maps between manifolds

### 6.13 Basic properties of `C^n` functions between manifolds

*Source:* `Mathlib.Geometry.Manifold.ContMDiff.Basic` (479 lines; 0 definitions/instances, 52 results; Sébastien Gouëzel, Floris van Doorn)

- 6.13.1 Regularity of the composition of `C^n` functions between manifolds
- 6.13.2 The identity is `C^n`
- 6.13.3 Iterated functions
- 6.13.4 Constants are `C^n`
- 6.13.5 Being `C^k` on a union of open sets can be tested on each set
- 6.13.6 The inclusion map from one open set to another is `C^n`
- 6.13.7 Open embeddings and their inverses are `C^n`

### 6.14 Smoothness of standard maps associated to the product of manifolds

*Source:* `Mathlib.Geometry.Manifold.ContMDiff.Constructions` (560 lines; 0 definitions/instances, 71 results; Sébastien Gouëzel, Floris van Doorn, Michael Rothgang)

- 6.14.1 Regularity of functions with codomain `Π i, M i`

### 6.15 Elaborators for differential geometry

*Source:* `Mathlib.Geometry.Manifold.Notation` (1192 lines; 15 definitions/instances, 0 results; Patrick Massot, Michael Rothgang, Thomas Murrills)

- 6.15.1 Differentiability on manifolds
- 6.15.2 `T%`
- 6.15.3 Trace classes
- 6.15.4 Delaborators

### 6.16 Basic properties of the manifold Fréchet derivative

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.Basic` (1291 lines; 0 definitions/instances, 192 results; Sébastien Gouëzel, Floris van Doorn)

- 6.16.1 Unique differentiability sets in manifolds
- 6.16.2 Relating differentiability in a manifold and differentiability in the model space
- 6.16.3 Deducing differentiability from smoothness
- 6.16.4 Deriving continuity from differentiability on manifolds
- 6.16.5 General lemmas on derivatives of functions between manifolds
- 6.16.6 Being differentiable on a union of open sets can be tested on each set
- 6.16.7 Deriving continuity from differentiability on manifolds
- 6.16.8 Congruence lemmas for derivatives on manifolds
- 6.16.9 Composition lemmas

### 6.17 Relations between vector space derivative and manifold derivative

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.FDeriv` (109 lines; 0 definitions/instances, 10 results; Sébastien Gouëzel, Floris van Doorn)

### 6.18 Equivalence of smoothness with the basic definition for functions between vector spaces

*Source:* `Mathlib.Geometry.Manifold.ContMDiff.NormedSpace` (392 lines; 0 definitions/instances, 58 results; Sébastien Gouëzel, Floris van Doorn)

- 6.18.1 Linear maps between normed spaces are smooth
- 6.18.2 Continuous alternating maps between normed spaces are smooth

### 6.19 Smoothness of charts and local structomorphisms

*Source:* `Mathlib.Geometry.Manifold.ContMDiff.Atlas` (388 lines; 0 definitions/instances, 28 results; Sébastien Gouëzel, Floris van Doorn)

- 6.19.1 Atlas members are `C^n`
- 6.19.2 (local) structomorphisms are `C^n`

### 6.20 `C^n` bundled maps

*Source:* `Mathlib.Geometry.Manifold.ContMDiffMap` (127 lines; 12 definitions/instances, 6 results; Nicolò Cavalleri)

### 6.21 The groupoid of `C^n`, fiberwise-linear maps

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.FiberwiseLinear` (302 lines; 2 definitions/instances, 7 results; Floris van Doorn, Heather Macbeth)

### 6.22 Differentiability of specific functions

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.SpecificFunctions` (1214 lines; 0 definitions/instances, 195 results; Sébastien Gouëzel, Floris van Doorn)

- 6.22.1 Operations on the product of two manifolds
- 6.22.2 Differentiability of functions with codomain `Π i, M i`

### 6.23 `C^n` monoid

*Source:* `Mathlib.Geometry.Manifold.Algebra.Monoid` (488 lines; 17 definitions/instances, 46 results; Nicolò Cavalleri)

- 6.23.1 Differentiability of finite point-wise sums and products, and powers

### 6.24 Metrizability of a σ-compact manifold

*Source:* `Mathlib.Geometry.Manifold.Metrizable` (39 lines; 0 definitions/instances, 1 results; Yury Kudryashov)

### 6.25 Lie groups

*Source:* `Mathlib.Geometry.Manifold.Algebra.LieGroup` (323 lines; 14 definitions/instances, 23 results; Nicolò Cavalleri)

- 6.25.1 Smoothness of inversion, negation, division and subtraction
- 6.25.2 Normed spaces are Lie groups
- 6.25.3 `C^n` manifolds with `C^n` inversion away from zero
- 6.25.4 Point-wise division of `C^n` functions

### 6.26 `C^n` structures

*Source:* `Mathlib.Geometry.Manifold.Algebra.Structures` (71 lines; 4 definitions/instances, 1 results; Nicolò Cavalleri)

### 6.27 `C^n` vector bundles

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Basic` (746 lines; 15 definitions/instances, 56 results; Floris van Doorn, Heather Macbeth)

- 6.27.1 Main definitions and constructions
- 6.27.2 Charted space structure on a fiber bundle
- 6.27.3 Regularity of maps in/out fiber bundles
- 6.27.4 Core construction for `C^n` vector bundles
- 6.27.5 The trivial `C^n` vector bundle
- 6.27.6 Direct sums of `C^n` vector bundles
- 6.27.7 Prebundle construction for `C^n` vector bundles

### 6.28 Smooth submersions

*Source:* `Mathlib.Geometry.Manifold.Submersion` (663 lines; 21 definitions/instances, 53 results; Michael Rothgang, Samantha Naranjo Guevara) · *cites* [schmeding2023]

### 6.29 Tangent bundles

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Tangent` (542 lines; 11 definitions/instances, 45 results; Floris van Doorn, Heather Macbeth)

- 6.29.1 Main definitions and results
- 6.29.2 The tangent bundle to the model space

### 6.30 Pullbacks of `C^n` vector bundles

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Pullback` (46 lines; 1 definitions/instances, 0 results; Floris van Doorn, Heather Macbeth)

### 6.31 Differentiability of models with corners and (extended) charts

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.Atlas` (476 lines; 1 definitions/instances, 57 results; Sébastien Gouëzel, Floris van Doorn)

- 6.31.1 Differentiable open partial homeomorphisms
- 6.31.2 Differentiability of `extChartAt`

### 6.32 Unique derivative sets in manifolds

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.UniqueDifferential` (189 lines; 0 definitions/instances, 13 results; Sébastien Gouëzel, Floris van Doorn)

### 6.33 Diffeomorphisms

*Source:* `Mathlib.Geometry.Manifold.Diffeomorph` (677 lines; 21 definitions/instances, 81 results; Nicolò Cavalleri, Yury Kudryashov)

### 6.34 Local diffeomorphisms between manifolds

*Source:* `Mathlib.Geometry.Manifold.LocalDiffeomorph` (479 lines; 15 definitions/instances, 42 results; Michael Rothgang)

- 6.34.1 Basic properties of local diffeomorphisms

### 6.35 Cⁿ monoid actions

*Source:* `Mathlib.Geometry.Manifold.Algebra.SMul` (368 lines; 19 definitions/instances, 21 results; Ben Eltschig, Pepa Montero, Enrique Díaz Blanco)

### 6.36 Equivalence of manifold differentiability with the basic definition for functions between

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.NormedSpace` (832 lines; 2 definitions/instances, 93 results; Sébastien Gouëzel, Floris van Doorn)

- 6.36.1 Linear maps between normed spaces are differentiable
- 6.36.2 Continuous alternating maps between normed spaces are differentiable
- 6.36.3 Differentiability of scalar multiplication
- 6.36.4 Exterior derivative of a vector-valued function
- 6.36.5 Composition lemmas for `mvfderiv(Within)`

### 6.37 Units of a normed algebra

*Source:* `Mathlib.Geometry.Manifold.Instances.UnitsOfNormedAlgebra` (100 lines; 4 definitions/instances, 3 results; Nicolò Cavalleri, Heather Macbeth, Winston Yin)

### 6.38 Derivatives of maps in the tangent bundle

*Source:* `Mathlib.Geometry.Manifold.MFDeriv.Tangent` (124 lines; 1 definitions/instances, 6 results; Sébastien Gouëzel, Floris van Doorn)

### 6.39 `C^n` sections

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.ContMDiffSection` (408 lines; 13 definitions/instances, 49 results; Heather Macbeth, Floris van Doorn, Michael Rothgang)

### 6.40 Differentiability of functions in vector bundles

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.MDifferentiable` (762 lines; 0 definitions/instances, 78 results; Sébastien Gouëzel, Patrick Massot, Michael Rothgang)

### 6.41 Algebraic structures over `C^n` functions

*Source:* `Mathlib.Geometry.Manifold.Algebra.SmoothFunctions` (338 lines; 26 definitions/instances, 9 results; Nicolò Cavalleri)

- 6.41.1 Group structure
- 6.41.2 Ring structure
- 6.41.3 Semimodule structure
- 6.41.4 Algebra structure
- 6.41.5 Structure as module over scalar functions

### 6.42 Integral curves of vector fields on a manifold

*Source:* `Mathlib.Geometry.Manifold.IntegralCurve.Basic` (204 lines; 3 definitions/instances, 17 results; Winston Yin) · *cites* [lee2012]

### 6.43 Smooth Section

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.SmoothSection` (11 lines; 0 definitions/instances, 0 results; Heather Macbeth, Floris van Doorn, Michael Rothgang)

> ⚠ no module docstring — this section has no source narrative to start from.

### 6.44 Translation and scaling of integral curves

*Source:* `Mathlib.Geometry.Manifold.IntegralCurve.Transform` (156 lines; 0 definitions/instances, 16 results; Winston Yin) · *cites* [lee2012]

- 6.44.1 Translation lemmas
- 6.44.2 Scaling lemmas

### 6.45 Homs of `C^n` vector bundles over the same base space

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Hom` (516 lines; 2 definitions/instances, 27 results; Floris van Doorn)

### 6.46 Immersions in the sense of differentials

*Source:* `Mathlib.Geometry.Manifold.ImmersionDiff` (171 lines; 1 definitions/instances, 18 results; Michael Rothgang)

- 6.46.1 Main definitions and results

### 6.47 Local frames in a vector bundle

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.LocalFrame` (610 lines; 7 definitions/instances, 39 results; Patrick Massot, Michael Rothgang)

- 6.47.1 Main definitions and results
- 6.47.2 Note
- 6.47.3 Determining smoothness of a section via its local frame coefficients

### 6.48 Interactions between differentiability, smoothness and manifold derivatives

*Source:* `Mathlib.Geometry.Manifold.ContMDiffMFDeriv` (613 lines; 1 definitions/instances, 27 results; Sébastien Gouëzel, Floris van Doorn)

- 6.48.1 Definition of `C^n` functions between manifolds
- 6.48.2 The derivative of a `C^(n+1)` function is `C^n`
- 6.48.3 The tangent map of a `C^(n+1)` function is `C^n`

### 6.49 Derivation bundle

*Source:* `Mathlib.Geometry.Manifold.DerivationBundle` (175 lines; 14 definitions/instances, 5 results; Nicolò Cavalleri)

### 6.50 The bundle of alternating maps between `C^n` vector bundles over the same base space is `C^n`

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.ContinuousAlternatingMap` (468 lines; 2 definitions/instances, 19 results; Sébastien Gouëzel)

### 6.51 Interior and boundary of a manifold

*Source:* `Mathlib.Geometry.Manifold.IsManifold.InteriorBoundary` (612 lines; 11 definitions/instances, 52 results; Michael Rothgang, Ben Eltschig)

### 6.52 The tensoriality criterion

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Tensoriality` (294 lines; 3 definitions/instances, 9 results; Patrick Massot, Michael Rothgang, Heather Macbeth)

### 6.53 Covariant derivatives

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Basic` (512 lines; 12 definitions/instances, 19 results; Patrick Massot, Michael Rothgang, Heather Macbeth)

- 6.53.1 Main definitions and constructions
- 6.53.2 Local unbundled theory
- 6.53.3 Changing set
- 6.53.4 Computational properties
- 6.53.5 Operations
- 6.53.6 Bundled global covariant derivatives
- 6.53.7 Operations

### 6.54 Left invariant derivations

*Source:* `Mathlib.Geometry.Manifold.Algebra.LeftInvariantDerivation` (264 lines; 19 definitions/instances, 27 results; Nicolò Cavalleri)

### 6.55 Smooth immersions

*Source:* `Mathlib.Geometry.Manifold.Immersion` (1020 lines; 21 definitions/instances, 87 results; Michael Rothgang) · *cites* [roigdomingues1992]

### 6.56 Riemannian vector bundles

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.Riemannian` (284 lines; 12 definitions/instances, 9 results; Sébastien Gouëzel)

### 6.57 Smooth embeddings

*Source:* `Mathlib.Geometry.Manifold.SmoothEmbedding` (117 lines; 1 definitions/instances, 7 results; Michael Rothgang)

- 6.57.1 Main definitions and results

### 6.58 Vector fields in manifolds

*Source:* `Mathlib.Geometry.Manifold.VectorField.Pullback` (659 lines; 6 definitions/instances, 54 results; Sébastien Gouëzel)

- 6.58.1 Pullback of vector fields in manifolds
- 6.58.2 Regularity of pullback of vector fields

### 6.59 Lie brackets of vector fields on manifolds

*Source:* `Mathlib.Geometry.Manifold.VectorField.LieBracket` (1167 lines; 2 definitions/instances, 66 results; Sébastien Gouëzel)

- 6.59.1 The Lie bracket of vector fields in manifolds

### 6.60 The Lie algebra of a Lie group

*Source:* `Mathlib.Geometry.Manifold.GroupLieAlgebra` (272 lines; 6 definitions/instances, 12 results; Sébastien Gouëzel)

### 6.61 Metric connections

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Metric` (183 lines; 3 definitions/instances, 7 results; Patrick Massot, Michael Rothgang, Heather Macbeth)

- 6.61.1 Main definitions and results
- 6.61.2 Compatible connections

### 6.62 Torsion of an affine connection

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Torsion` (157 lines; 3 definitions/instances, 11 results; Patrick Massot, Michael Rothgang, Heather Macbeth)

- 6.62.1 Main definitions and results
- 6.62.2 Torsion tensor of an unbundled covariant derivative on `TM` on a set `s`
- 6.62.3 Torsion tensor of a bundled covariant derivative on `TM`

### 6.63 The category of `C^n` manifolds modeled on `I`

*Source:* `Mathlib.Geometry.Manifold.Category.MfldCat.OfModel` (166 lines; 14 definitions/instances, 15 results; Jack McCarthy)

### 6.64 (Unoriented) bordism theory

*Source:* `Mathlib.Geometry.Manifold.Bordism` (261 lines; 14 definitions/instances, 8 results; Michael Rothgang)

### 6.65 Constructing examples of manifolds over ℝ

*Source:* `Mathlib.Geometry.Manifold.Instances.Real` (602 lines; 18 definitions/instances, 48 results; Sébastien Gouëzel)

### 6.66 Manifold structure on real intervals

*Source:* `Mathlib.Geometry.Manifold.Instances.Icc` (234 lines; 3 definitions/instances, 11 results; Sébastien Gouëzel)

### 6.67 The Levi-Civita connection on a Riemannian manifold

*Source:* `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.LeviCivita` (415 lines; 5 definitions/instances, 19 results; Patrick Massot, Michael Rothgang, Heather Macbeth)

- 6.67.1 Main definitions and results

### 6.68 Manifold structure on the sphere

*Source:* `Mathlib.Geometry.Manifold.Instances.Sphere` (598 lines; 13 definitions/instances, 35 results; Heather Macbeth)

- 6.68.1 Construction of the stereographic projection
- 6.68.2 Charted space structure on the sphere
- 6.68.3 Analytic manifold structure on the sphere

### 6.69 Statement of the generalized Poincaré conjecture

*Source:* `Mathlib.Geometry.Manifold.PoincareConjecture` (44 lines; 1 definitions/instances, 0 results; Junyan Xu)

### 6.70 The sheaf of smooth functions on a manifold

*Source:* `Mathlib.Geometry.Manifold.Sheaf.Smooth` (425 lines; 27 definitions/instances, 13 results; Heather Macbeth, Adam Topaz)

### 6.71 Smooth bump functions on a smooth manifold

*Source:* `Mathlib.Geometry.Manifold.BumpFunction` (323 lines; 5 definitions/instances, 38 results; Yury Kudryashov)

- 6.71.1 Smooth bump function

### 6.72 Smooth manifolds as locally ringed spaces

*Source:* `Mathlib.Geometry.Manifold.Sheaf.LocallyRingedSpace` (234 lines; 6 definitions/instances, 6 results; Heather Macbeth)

### 6.73 Smooth partition of unity

*Source:* `Mathlib.Geometry.Manifold.PartitionOfUnity` (817 lines; 16 definitions/instances, 66 results; Yury Kudryashov)

- 6.73.1 Covering by supports of smooth bump functions

### 6.74 Approximation of continuous functions by smooth functions

*Source:* `Mathlib.Geometry.Manifold.SmoothApprox` (137 lines; 0 definitions/instances, 4 results; Anatole Dedecker, Patrick Massot)

### 6.75 Whitney embedding theorem

*Source:* `Mathlib.Geometry.Manifold.WhitneyEmbedding` (140 lines; 1 definitions/instances, 8 results; Yury Kudryashov)

### 6.76 Lengths of paths in manifolds

*Source:* `Mathlib.Geometry.Manifold.Riemannian.PathELength` (375 lines; 2 definitions/instances, 18 results; Sébastien Gouëzel)

### 6.77 Existence and uniqueness of integral curves

*Source:* `Mathlib.Geometry.Manifold.IntegralCurve.ExistUnique` (288 lines; 0 definitions/instances, 10 results; Winston Yin) · *cites* [lee2012]

### 6.78 Uniform time lemma for the global existence of integral curves

*Source:* `Mathlib.Geometry.Manifold.IntegralCurve.UniformTime` (222 lines; 0 definitions/instances, 7 results; Winston Yin) · *cites* [lee2012]

### 6.79 Riemannian manifolds

*Source:* `Mathlib.Geometry.Manifold.Riemannian.Basic` (564 lines; 10 definitions/instances, 13 results; Sébastien Gouëzel)

- 6.79.1 Riemannian structure on an inner product vector space
- 6.79.2 Constructing a distance from a Riemannian structure

### 6.80 Holomorphic functions on complex manifolds

*Source:* `Mathlib.Geometry.Manifold.Complex` (174 lines; 0 definitions/instances, 7 results; Heather Macbeth)

- 6.80.1 Functions holomorphic on a set
- 6.80.2 Functions holomorphic on the whole manifold

## 7. Euclidean

### 7.1 Euler's quadrilateral theorem

*Source:* `Mathlib.Geometry.Euclidean.EulerQuadrilateral` (74 lines; 0 definitions/instances, 2 results; Daniel Liao)

### 7.2 Inversion in an affine space

*Source:* `Mathlib.Geometry.Euclidean.Inversion.Basic` (253 lines; 1 definitions/instances, 29 results; Yury Kudryashov)

- 7.2.1 Basic properties
- 7.2.2 Similarity of triangles
- 7.2.3 Ptolemy's inequality
- 7.2.4 Continuity of inversion

### 7.3 Perpendicular bisector of a segment

*Source:* `Mathlib.Geometry.Euclidean.PerpBisector` (206 lines; 2 definitions/instances, 24 results; Yury Kudryashov, Joseph Myers)

### 7.4 Euclidean spaces

*Source:* `Mathlib.Geometry.Euclidean.Basic` (215 lines; 0 definitions/instances, 7 results; Joseph Myers, Manuel Candales)

- 7.4.1 Geometrical results on Euclidean affine spaces

### 7.5 Image of a hyperplane under inversion

*Source:* `Mathlib.Geometry.Euclidean.Inversion.ImageHyperplane` (96 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 7.6 Angles between vectors

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.Basic` (388 lines; 1 definitions/instances, 51 results; Joseph Myers, Manuel Candales)

### 7.7 Angles between points

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.Affine` (546 lines; 1 definitions/instances, 71 results; Joseph Myers, Manuel Candales)

### 7.8 British flag theorem

*Source:* `Mathlib.Geometry.Euclidean.BritishFlag` (108 lines; 0 definitions/instances, 6 results; Daniel Liao)

### 7.9 Angles and conformal maps

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.Conformal` (42 lines; 0 definitions/instances, 2 results; Yourong Zang)

### 7.10 Simplices in Euclidean spaces.

*Source:* `Mathlib.Geometry.Euclidean.Simplex` (122 lines; 1 definitions/instances, 8 results; Joseph Myers, Chu Zheng)

### 7.11 Right-angled triangles

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.RightAngle` (521 lines; 0 definitions/instances, 54 results; Joseph Myers, Daniel Liao)

### 7.12 Orthogonal projection in affine spaces

*Source:* `Mathlib.Geometry.Euclidean.Projection` (717 lines; 4 definitions/instances, 70 results; Joseph Myers, Manuel Candales)

### 7.13 Signed distance to an affine subspace in a Euclidean space.

*Source:* `Mathlib.Geometry.Euclidean.SignedDist` (346 lines; 3 definitions/instances, 49 results; Joseph Myers)

### 7.14 Altitudes of a simplex

*Source:* `Mathlib.Geometry.Euclidean.Altitude` (422 lines; 4 definitions/instances, 33 results; Joseph Myers)

### 7.15 Volume of a simplex

*Source:* `Mathlib.Geometry.Euclidean.Volume.Def` (34 lines; 1 definitions/instances, 0 results; Weiyi Wang)

### 7.16 Spheres

*Source:* `Mathlib.Geometry.Euclidean.Sphere.Basic` (631 lines; 8 definitions/instances, 76 results; Joseph Myers)

### 7.17 Circumcenter and circumradius

*Source:* `Mathlib.Geometry.Euclidean.Circumcenter` (887 lines; 11 definitions/instances, 56 results; Joseph Myers)

### 7.18 Second intersection of a sphere and a line

*Source:* `Mathlib.Geometry.Euclidean.Sphere.SecondInter` (281 lines; 1 definitions/instances, 22 results; Joseph Myers)

### 7.19 Spaces orthogonal to the radius vector in spheres.

*Source:* `Mathlib.Geometry.Euclidean.Sphere.OrthRadius` (388 lines; 3 definitions/instances, 27 results; Joseph Myers)

### 7.20 Poles and polars

*Source:* `Mathlib.Geometry.Euclidean.Sphere.PolePolar` (156 lines; 4 definitions/instances, 12 results; Joseph Myers)

### 7.21 Monge point and orthocenter

*Source:* `Mathlib.Geometry.Euclidean.MongePoint` (709 lines; 6 definitions/instances, 42 results; Joseph Myers)

### 7.22 Tangency for spheres.

*Source:* `Mathlib.Geometry.Euclidean.Sphere.Tangent` (549 lines; 11 definitions/instances, 53 results; Joseph Myers)

### 7.23 Incenters and excenters of simplices.

*Source:* `Mathlib.Geometry.Euclidean.Incenter.Basic` (1378 lines; 11 definitions/instances, 159 results; Joseph Myers)

### 7.24 Incenter

*Source:* `Mathlib.Geometry.Euclidean.Incenter` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 7.25 South and north poles of simplices.

*Source:* `Mathlib.Geometry.Euclidean.Incenter.SouthPole` (240 lines; 3 definitions/instances, 25 results; Joseph Myers)

### 7.26 Angles and orthogonal projection.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.Projection` (67 lines; 0 definitions/instances, 4 results; Joseph Myers)

### 7.27 Norm of cross-products

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.CrossProduct` (49 lines; 0 definitions/instances, 2 results; Vedant Gupta, Thomas Browning, Eric Wieser)

### 7.28 Oriented angles.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Oriented.Basic` (1095 lines; 1 definitions/instances, 130 results; Joseph Myers, Heather Macbeth)

### 7.29 Rotations by oriented angles.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation` (441 lines; 2 definitions/instances, 49 results; Joseph Myers, Heather Macbeth)

### 7.30 Oriented angles.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Oriented.Affine` (1029 lines; 2 definitions/instances, 120 results; Joseph Myers)

### 7.31 Oriented angles in right-angled triangles.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Oriented.RightAngle` (758 lines; 0 definitions/instances, 81 results; Joseph Myers)

### 7.32 Oriented angles and orthogonal projection.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Oriented.Projection` (70 lines; 0 definitions/instances, 4 results; Joseph Myers)

### 7.33 Angle bisectors.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Bisector` (354 lines; 0 definitions/instances, 12 results; Joseph Myers)

### 7.34 Triangles

*Source:* `Mathlib.Geometry.Euclidean.Triangle` (556 lines; 0 definitions/instances, 34 results; Joseph Myers, Manuel Candales)

- 7.34.1 Geometrical results on triangles in real inner product spaces
- 7.34.2 Geometrical results on triangles in Euclidean affine spaces

### 7.35 The Triangle Inequality for Angles

*Source:* `Mathlib.Geometry.Euclidean.Angle.Unoriented.TriangleInequality` (293 lines; 1 definitions/instances, 15 results; Ilmārs Cīrulis, Alex Meiburg, Jovan Gerbscheid)

### 7.36 Triangle congruence

*Source:* `Mathlib.Geometry.Euclidean.Congruence` (116 lines; 0 definitions/instances, 6 results; Jovan Gerbscheid, Chu Zheng)

### 7.37 Triangle Similarity

*Source:* `Mathlib.Geometry.Euclidean.Similarity` (147 lines; 0 definitions/instances, 4 results; Chu Zheng)

### 7.38 Angles in circles and spheres

*Source:* `Mathlib.Geometry.Euclidean.Angle.Sphere` (622 lines; 0 definitions/instances, 41 results; Joseph Myers)

### 7.39 Nine-point circle

*Source:* `Mathlib.Geometry.Euclidean.NinePointCircle` (263 lines; 2 definitions/instances, 22 results; Weiyi Wang)

### 7.40 Derivative of the inversion

*Source:* `Mathlib.Geometry.Euclidean.Inversion.Calculus` (144 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 7.41 Power of a point (intersecting chords and secants)

*Source:* `Mathlib.Geometry.Euclidean.Sphere.Power` (337 lines; 1 definitions/instances, 19 results; Manuel Candales, Benjamin Davidson, Li Jiale)

- 7.41.1 Geometrical results on spheres in real inner product spaces
- 7.41.2 Geometrical results on spheres in Euclidean affine spaces

### 7.42 Ptolemy's theorem

*Source:* `Mathlib.Geometry.Euclidean.Sphere.Ptolemy` (77 lines; 0 definitions/instances, 1 results; Manuel Candales, Benjamin Davidson)

### 7.43 Angles and incenters and excenters.

*Source:* `Mathlib.Geometry.Euclidean.Angle.Incenter` (585 lines; 0 definitions/instances, 31 results; Joseph Myers)

### 7.44 Volume measure for Euclidean geometry

*Source:* `Mathlib.Geometry.Euclidean.Volume.Measure` (389 lines; 7 definitions/instances, 24 results; Weiyi Wang)

- 7.44.1 `μHE[d]` is preserved through isometry
- 7.44.2 Applying scalers to `μHE[d]`
- 7.44.3 `μHE[d]` agree with the volume measure on inner product spaces
- 7.44.4 `μHE[d]` on an affine space matches the volume measure on the associated inner product space.
- 7.44.5 `μHE[d]` is preserved through subspace inclusion
- 7.44.6 `μHE[d]` is translation invariant
- 7.44.7 Integration formula for `μHE[d]`

### 7.45 Connect the algebraic definition and measure theory for the volume of a simplex

*Source:* `Mathlib.Geometry.Euclidean.Volume.MeasureSimplex` (136 lines; 0 definitions/instances, 9 results; Weiyi Wang)

### 7.46 Volume of a simplex

*Source:* `Mathlib.Geometry.Euclidean.Volume.Basic` (91 lines; 0 definitions/instances, 7 results; Weiyi Wang)

### 7.47 Incenters, excenters, and volumes of simplices

*Source:* `Mathlib.Geometry.Euclidean.Volume.Incenter` (113 lines; 1 definitions/instances, 10 results; Weiyi Wang)

### 7.48 Area of a triangle

*Source:* `Mathlib.Geometry.Euclidean.Volume.Triangle` (98 lines; 0 definitions/instances, 5 results; Weiyi Wang, Matt Kempster)


# Geometry — volume structure

> Mathlib library `Mathlib.Geometry` at revision `22d79a1`. 170 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **EVT**: Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007)
- **STACKS**: The Stacks Project (stacks.math.columbia.edu, GFDL)
- **VAR**: Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Geometry

## 1. Euclidean geometry

*Source:* best practice (definitions before use; one subject per chapter) · 49 modules

- `Mathlib.Geometry.Euclidean.Altitude` — Altitudes of a simplex
- `Mathlib.Geometry.Euclidean.Angle.Bisector` — Angle bisectors.
- `Mathlib.Geometry.Euclidean.Angle.Incenter` — Angles and incenters and excenters.
- `Mathlib.Geometry.Euclidean.Angle.Oriented.Affine` — Oriented angles.
- `Mathlib.Geometry.Euclidean.Angle.Oriented.Basic` — Oriented angles.
- `Mathlib.Geometry.Euclidean.Angle.Oriented.Projection` — Oriented angles and orthogonal projection.
- `Mathlib.Geometry.Euclidean.Angle.Oriented.RightAngle` — Oriented angles in right-angled triangles.
- `Mathlib.Geometry.Euclidean.Angle.Oriented.Rotation` — Rotations by oriented angles.
- `Mathlib.Geometry.Euclidean.Angle.Sphere` — Angles in circles and spheres
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.Affine` — Angles between points
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.Basic` — Angles between vectors
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.Conformal` — Angles and conformal maps
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.CrossProduct` — Norm of cross-products
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.Projection` — Angles and orthogonal projection.
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.RightAngle` — Right-angled triangles
- `Mathlib.Geometry.Euclidean.Angle.Unoriented.TriangleInequality` — The Triangle Inequality for Angles
- `Mathlib.Geometry.Euclidean.Basic` — Euclidean spaces
- `Mathlib.Geometry.Euclidean.BritishFlag` — British flag theorem
- `Mathlib.Geometry.Euclidean.Circumcenter` — Circumcenter and circumradius
- `Mathlib.Geometry.Euclidean.Congruence` — Triangle congruence
- `Mathlib.Geometry.Euclidean.EulerQuadrilateral` — Euler's quadrilateral theorem
- `Mathlib.Geometry.Euclidean.Incenter`
- `Mathlib.Geometry.Euclidean.Incenter.Basic` — Incenters and excenters of simplices.
- `Mathlib.Geometry.Euclidean.Incenter.SouthPole` — South and north poles of simplices.
- `Mathlib.Geometry.Euclidean.Inversion.Basic` — Inversion in an affine space
- `Mathlib.Geometry.Euclidean.Inversion.Calculus` — Derivative of the inversion
- `Mathlib.Geometry.Euclidean.Inversion.ImageHyperplane` — Image of a hyperplane under inversion
- `Mathlib.Geometry.Euclidean.MongePoint` — Monge point and orthocenter
- `Mathlib.Geometry.Euclidean.NinePointCircle` — Nine-point circle
- `Mathlib.Geometry.Euclidean.PerpBisector` — Perpendicular bisector of a segment
- `Mathlib.Geometry.Euclidean.Projection` — Orthogonal projection in affine spaces
- `Mathlib.Geometry.Euclidean.SignedDist` — Signed distance to an affine subspace in a Euclidean space.
- `Mathlib.Geometry.Euclidean.Similarity` — Triangle Similarity
- `Mathlib.Geometry.Euclidean.Simplex` — Simplices in Euclidean spaces.
- `Mathlib.Geometry.Euclidean.Sphere.Basic` — Spheres
- `Mathlib.Geometry.Euclidean.Sphere.OrthRadius` — Spaces orthogonal to the radius vector in spheres.
- `Mathlib.Geometry.Euclidean.Sphere.PolePolar` — Poles and polars
- `Mathlib.Geometry.Euclidean.Sphere.Power` — Power of a point (intersecting chords and secants)
- `Mathlib.Geometry.Euclidean.Sphere.Ptolemy` — Ptolemy's theorem
- `Mathlib.Geometry.Euclidean.Sphere.SecondInter` — Second intersection of a sphere and a line
- `Mathlib.Geometry.Euclidean.Sphere.Tangent` — Tangency for spheres.
- `Mathlib.Geometry.Euclidean.Triangle` — Triangles
- `Mathlib.Geometry.Euclidean.Volume.Basic` — Volume of a simplex
- `Mathlib.Geometry.Euclidean.Volume.Def` — Volume of a simplex
- `Mathlib.Geometry.Euclidean.Volume.Incenter` — Incenters, excenters, and volumes of simplices
- `Mathlib.Geometry.Euclidean.Volume.Measure` — Volume measure for Euclidean geometry
- `Mathlib.Geometry.Euclidean.Volume.MeasureSimplex` — Connect the algebraic definition and measure theory for the volume of a simplex
- `Mathlib.Geometry.Euclidean.Volume.Triangle` — Area of a triangle
- `Mathlib.Geometry.Polygon.Basic` — Polygons

## 2. Convex geometry

*Source:* Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007), chap. II · 26 modules

- `Mathlib.Geometry.Convex.AffineMap.Defs` — The convex space of affine maps
- `Mathlib.Geometry.Convex.AffineMap.Module` — The module of affine maps from a convex space to a module
- `Mathlib.Geometry.Convex.Cone.Basic` — Convex cones
- `Mathlib.Geometry.Convex.Cone.Dual` — The algebraic dual of a cone
- `Mathlib.Geometry.Convex.Cone.DualFinite` — Duals of finitely generated cones
- `Mathlib.Geometry.Convex.Cone.Face.Basic` — Faces of pointed cones
- `Mathlib.Geometry.Convex.Cone.Face.Lattice` — The face lattice of a pointed cone
- `Mathlib.Geometry.Convex.Cone.Pointed` — Pointed cones
- `Mathlib.Geometry.Convex.Cone.Simplicial` — Simplicial cones
- `Mathlib.Geometry.Convex.Cone.TensorProduct` — Tensor products of cones
- `Mathlib.Geometry.Convex.ConvexSpace.AffineMap` — Bundled affine maps between convex spaces
- `Mathlib.Geometry.Convex.ConvexSpace.AffineMapCone` — The cone of an affine map from the standard simplex
- `Mathlib.Geometry.Convex.ConvexSpace.AffineSpace` — Affine spaces are convex spaces
- `Mathlib.Geometry.Convex.ConvexSpace.Barycenter` — The barycenter of the standard simplex
- `Mathlib.Geometry.Convex.ConvexSpace.CompactSpaceStdSimplex` — The standard simplex is compact
- `Mathlib.Geometry.Convex.ConvexSpace.Defs` — Convex spaces
- `Mathlib.Geometry.Convex.ConvexSpace.Module` — Modules are convex spaces
- `Mathlib.Geometry.Convex.ConvexSpace.ModuleTopology` — Continuity of affine maps from the standard simplex to modules
- `Mathlib.Geometry.Convex.ConvexSpace.PathConnectedSpaceStdSimplex` — The standard simplex is path-connected
- `Mathlib.Geometry.Convex.ConvexSpace.Prod` — Product of convex spaces
- `Mathlib.Geometry.Convex.ConvexSpace.ToSSet` — The simplicial set of affine simplices in a convex space
- `Mathlib.Geometry.Convex.ConvexSpace.Topology` — The topology on the standard simplex
- `Mathlib.Geometry.Convex.Hull` — Convex hull
- `Mathlib.Geometry.Convex.Segment` — Segments in convex spaces
- `Mathlib.Geometry.Convex.Set` — Convex sets
- `Mathlib.Geometry.Convex.Star` — Star-convex sets

## 3. Smooth manifolds

*Source:* Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71), §5–§9; Lee chap. 1–8 · 85 modules

- `Mathlib.Geometry.Diffeology.Basic` — Diffeological spaces
- `Mathlib.Geometry.Group.Growth.LinearLowerBound` — Linear lower bound on the growth of a generating set
- `Mathlib.Geometry.Group.Growth.QuotientInter` — Growth in the quotient and intersection with a subgroup
- `Mathlib.Geometry.Group.WordMetric` — The word metric
- `Mathlib.Geometry.Group.WordProd` — Evaluation of words
- `Mathlib.Geometry.Manifold.Algebra.LeftInvariantDerivation` — Left invariant derivations
- `Mathlib.Geometry.Manifold.Algebra.LieGroup` — Lie groups
- `Mathlib.Geometry.Manifold.Algebra.Monoid` — `C^n` monoid
- `Mathlib.Geometry.Manifold.Algebra.SMul` — Cⁿ monoid actions
- `Mathlib.Geometry.Manifold.Algebra.SmoothFunctions` — Algebraic structures over `C^n` functions
- `Mathlib.Geometry.Manifold.Algebra.Structures` — `C^n` structures
- `Mathlib.Geometry.Manifold.Bordism` — (Unoriented) bordism theory
- `Mathlib.Geometry.Manifold.BumpFunction` — Smooth bump functions on a smooth manifold
- `Mathlib.Geometry.Manifold.Category.MfldCat.OfModel` — The category of `C^n` manifolds modeled on `I`
- `Mathlib.Geometry.Manifold.ChartedSpace` — Charted spaces
- `Mathlib.Geometry.Manifold.Complex` — Holomorphic functions on complex manifolds
- `Mathlib.Geometry.Manifold.ConformalGroupoid` — Conformal Groupoid
- `Mathlib.Geometry.Manifold.ContMDiff.Atlas` — Smoothness of charts and local structomorphisms
- `Mathlib.Geometry.Manifold.ContMDiff.Basic` — Basic properties of `C^n` functions between manifolds
- `Mathlib.Geometry.Manifold.ContMDiff.Constructions` — Smoothness of standard maps associated to the product of manifolds
- `Mathlib.Geometry.Manifold.ContMDiff.Defs` — `C^n` functions between manifolds
- `Mathlib.Geometry.Manifold.ContMDiff.NormedSpace` — Equivalence of smoothness with the basic definition for functions between vector spaces
- `Mathlib.Geometry.Manifold.ContMDiffMFDeriv` — Interactions between differentiability, smoothness and manifold derivatives
- `Mathlib.Geometry.Manifold.ContMDiffMap` — `C^n` bundled maps
- `Mathlib.Geometry.Manifold.DerivationBundle` — Derivation bundle
- `Mathlib.Geometry.Manifold.Diffeomorph` — Diffeomorphisms
- `Mathlib.Geometry.Manifold.GroupLieAlgebra` — The Lie algebra of a Lie group
- `Mathlib.Geometry.Manifold.HasGroupoid` — Charted spaces with a given structure groupoid
- `Mathlib.Geometry.Manifold.Immersion` — Smooth immersions
- `Mathlib.Geometry.Manifold.ImmersionDiff` — Immersions in the sense of differentials
- `Mathlib.Geometry.Manifold.Instances.Icc` — Manifold structure on real intervals
- `Mathlib.Geometry.Manifold.Instances.Quotient` — Quotients of manifolds
- `Mathlib.Geometry.Manifold.Instances.Real` — Constructing examples of manifolds over ℝ
- `Mathlib.Geometry.Manifold.Instances.Sphere` — Manifold structure on the sphere
- `Mathlib.Geometry.Manifold.Instances.UnitsOfNormedAlgebra` — Units of a normed algebra
- `Mathlib.Geometry.Manifold.IntegralCurve.Basic` — Integral curves of vector fields on a manifold
- `Mathlib.Geometry.Manifold.IntegralCurve.ExistUnique` — Existence and uniqueness of integral curves
- `Mathlib.Geometry.Manifold.IntegralCurve.Transform` — Translation and scaling of integral curves
- `Mathlib.Geometry.Manifold.IntegralCurve.UniformTime` — Uniform time lemma for the global existence of integral curves
- `Mathlib.Geometry.Manifold.IsManifold.Basic` — `C^n` manifolds (possibly with boundary or corners)
- `Mathlib.Geometry.Manifold.IsManifold.ExtChartAt` — Extended charts in smooth manifolds
- `Mathlib.Geometry.Manifold.IsManifold.InteriorBoundary` — Interior and boundary of a manifold
- `Mathlib.Geometry.Manifold.LocalDiffeomorph` — Local diffeomorphisms between manifolds
- `Mathlib.Geometry.Manifold.LocalInvariantProperties` — Local properties invariant under a groupoid
- `Mathlib.Geometry.Manifold.LocalSourceTargetProperty` — Local properties of smooth functions which depend on both the source and target
- `Mathlib.Geometry.Manifold.MFDeriv.Atlas` — Differentiability of models with corners and (extended) charts
- `Mathlib.Geometry.Manifold.MFDeriv.Basic` — Basic properties of the manifold Fréchet derivative
- `Mathlib.Geometry.Manifold.MFDeriv.Defs` — The derivative of functions between manifolds
- `Mathlib.Geometry.Manifold.MFDeriv.FDeriv` — Relations between vector space derivative and manifold derivative
- `Mathlib.Geometry.Manifold.MFDeriv.NormedSpace` — Equivalence of manifold differentiability with the basic definition for functions between
- `Mathlib.Geometry.Manifold.MFDeriv.SpecificFunctions` — Differentiability of specific functions
- `Mathlib.Geometry.Manifold.MFDeriv.Tangent` — Derivatives of maps in the tangent bundle
- `Mathlib.Geometry.Manifold.MFDeriv.UniqueDifferential` — Unique derivative sets in manifolds
- `Mathlib.Geometry.Manifold.Metrizable` — Metrizability of a σ-compact manifold
- `Mathlib.Geometry.Manifold.Notation` — Elaborators for differential geometry
- `Mathlib.Geometry.Manifold.PartitionOfUnity` — Smooth partition of unity
- `Mathlib.Geometry.Manifold.PoincareConjecture` — Statement of the generalized Poincaré conjecture
- `Mathlib.Geometry.Manifold.Riemannian.Basic` — Riemannian manifolds
- `Mathlib.Geometry.Manifold.Riemannian.PathELength` — Lengths of paths in manifolds
- `Mathlib.Geometry.Manifold.Sheaf.Basic` — Generic construction of a sheaf from a `LocalInvariantProp` on a manifold
- `Mathlib.Geometry.Manifold.Sheaf.LocallyRingedSpace` — Smooth manifolds as locally ringed spaces
- `Mathlib.Geometry.Manifold.Sheaf.Smooth` — The sheaf of smooth functions on a manifold
- `Mathlib.Geometry.Manifold.SmoothApprox` — Approximation of continuous functions by smooth functions
- `Mathlib.Geometry.Manifold.SmoothEmbedding` — Smooth embeddings
- `Mathlib.Geometry.Manifold.StructureGroupoid` — Structure groupoids
- `Mathlib.Geometry.Manifold.Submersion` — Smooth submersions
- `Mathlib.Geometry.Manifold.VectorBundle.Basic` — `C^n` vector bundles
- `Mathlib.Geometry.Manifold.VectorBundle.ContMDiffSection` — `C^n` sections
- `Mathlib.Geometry.Manifold.VectorBundle.ContinuousAlternatingMap` — The bundle of alternating maps between `C^n` vector bundles over the same base space is `C^n`
- `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Basic` — Covariant derivatives
- `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.LeviCivita` — The Levi-Civita connection on a Riemannian manifold
- `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Metric` — Metric connections
- `Mathlib.Geometry.Manifold.VectorBundle.CovariantDerivative.Torsion` — Torsion of an affine connection
- `Mathlib.Geometry.Manifold.VectorBundle.FiberwiseLinear` — The groupoid of `C^n`, fiberwise-linear maps
- `Mathlib.Geometry.Manifold.VectorBundle.Hom` — Homs of `C^n` vector bundles over the same base space
- `Mathlib.Geometry.Manifold.VectorBundle.LocalFrame` — Local frames in a vector bundle
- `Mathlib.Geometry.Manifold.VectorBundle.MDifferentiable` — Differentiability of functions in vector bundles
- `Mathlib.Geometry.Manifold.VectorBundle.Pullback` — Pullbacks of `C^n` vector bundles
- `Mathlib.Geometry.Manifold.VectorBundle.Riemannian` — Riemannian vector bundles
- `Mathlib.Geometry.Manifold.VectorBundle.SmoothSection`
- `Mathlib.Geometry.Manifold.VectorBundle.Tangent` — Tangent bundles
- `Mathlib.Geometry.Manifold.VectorBundle.Tensoriality` — The tensoriality criterion
- `Mathlib.Geometry.Manifold.VectorField.LieBracket` — Lie brackets of vector fields on manifolds
- `Mathlib.Geometry.Manifold.VectorField.Pullback` — Vector fields in manifolds
- `Mathlib.Geometry.Manifold.WhitneyEmbedding` — Whitney embedding theorem

## 4. Ringed spaces

*Source:* The Stacks Project (stacks.math.columbia.edu, GFDL), Tag 0090 (ringed spaces) · 10 modules

- `Mathlib.Geometry.RingedSpace.Basic` — Ringed spaces
- `Mathlib.Geometry.RingedSpace.LocallyRingedSpace` — The category of locally ringed spaces
- `Mathlib.Geometry.RingedSpace.LocallyRingedSpace.HasColimits` — Colimits of LocallyRingedSpace
- `Mathlib.Geometry.RingedSpace.LocallyRingedSpace.ResidueField` — Residue fields of points
- `Mathlib.Geometry.RingedSpace.OpenImmersion` — Open immersions of structured spaces
- `Mathlib.Geometry.RingedSpace.PresheafedSpace` — Presheafed spaces
- `Mathlib.Geometry.RingedSpace.PresheafedSpace.Gluing` — Gluing structured spaces
- `Mathlib.Geometry.RingedSpace.PresheafedSpace.HasColimits` — `PresheafedSpace C` has colimits.
- `Mathlib.Geometry.RingedSpace.SheafedSpace` — Sheafed spaces
- `Mathlib.Geometry.RingedSpace.Stalks` — Stalks for presheafed spaces

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


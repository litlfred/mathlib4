# LinearAlgebra — volume structure

> Mathlib library `Mathlib.LinearAlgebra` at revision `22d79a1`. 393 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- **LIE**: Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Linear algebra (Bourbaki, Algèbre II)

## 1. Spans, bases and linear independence

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §1 and §7 · 89 modules

- `Mathlib.LinearAlgebra.Basis.Basic` — Basic results on bases
- `Mathlib.LinearAlgebra.Basis.Bilinear` — Lemmas about bilinear maps with a basis over each argument
- `Mathlib.LinearAlgebra.Basis.Cardinality` — Results relating bases and cardinality.
- `Mathlib.LinearAlgebra.Basis.Defs` — Bases
- `Mathlib.LinearAlgebra.Basis.Exact` — Basis from a split exact sequence
- `Mathlib.LinearAlgebra.Basis.Fin` — Bases indexed by `Fin`
- `Mathlib.LinearAlgebra.Basis.Flag` — Flag of submodules defined by a basis
- `Mathlib.LinearAlgebra.Basis.MulOpposite` — Basis of an opposite space
- `Mathlib.LinearAlgebra.Basis.Prod` — Bases for the product of modules
- `Mathlib.LinearAlgebra.Basis.SMul` — Bases and scalar multiplication
- `Mathlib.LinearAlgebra.Basis.Submodule` — Bases of submodules
- `Mathlib.LinearAlgebra.Basis.VectorSpace` — Bases in a vector space
- `Mathlib.LinearAlgebra.Center` — Center of the algebra of linear endomorphisms
- `Mathlib.LinearAlgebra.Countable` — Countable modules
- `Mathlib.LinearAlgebra.DFinsupp` — Properties of the module `Π₀ i, M i`
- `Mathlib.LinearAlgebra.Dimension.Basic` — Dimension of modules and vector spaces
- `Mathlib.LinearAlgebra.Dimension.Constructions` — Rank of various constructions
- `Mathlib.LinearAlgebra.Dimension.DivisionRing` — Dimension of vector spaces
- `Mathlib.LinearAlgebra.Dimension.Domain` — Rank theorems over domains
- `Mathlib.LinearAlgebra.Dimension.ErdosKaplansky` — Erdős-Kaplansky theorem
- `Mathlib.LinearAlgebra.Dimension.Finite` — Conditions for rank to be finite
- `Mathlib.LinearAlgebra.Dimension.Finrank` — Finite dimension of vector spaces
- `Mathlib.LinearAlgebra.Dimension.Free` — Rank of free modules
- `Mathlib.LinearAlgebra.Dimension.FreeAndStrongRankCondition` — Some results on free modules over rings satisfying strong rank condition
- `Mathlib.LinearAlgebra.Dimension.LinearMap` — The rank of a linear map
- `Mathlib.LinearAlgebra.Dimension.Localization` — Rank of localization
- `Mathlib.LinearAlgebra.Dimension.OrzechProperty` — Bases of modules and the Orzech property
- `Mathlib.LinearAlgebra.Dimension.RankNullity` — The rank nullity theorem
- `Mathlib.LinearAlgebra.Dimension.StrongRankCondition` — Lemmas about rank and `finrank` in rings satisfying strong rank condition.
- `Mathlib.LinearAlgebra.Dimension.Subsingleton` — Dimension of trivial modules
- `Mathlib.LinearAlgebra.Dimension.Torsion.Basic` — Rank and torsion
- `Mathlib.LinearAlgebra.Dimension.Torsion.Finite` — Results relating rank and torsion.
- `Mathlib.LinearAlgebra.DirectSum.Basis` — Bases for direct sum of modules
- `Mathlib.LinearAlgebra.DirectSum.Finite` — A finite direct sum of finite modules is finite
- `Mathlib.LinearAlgebra.DirectSum.Finsupp` — Results on finitely supported functions.
- `Mathlib.LinearAlgebra.DirectSum.TensorProduct` — Tensor products of direct sums
- `Mathlib.LinearAlgebra.FiniteDimensional.Basic` — Finite-dimensional vector spaces
- `Mathlib.LinearAlgebra.FiniteDimensional.Defs` — Finite-dimensional vector spaces
- `Mathlib.LinearAlgebra.FiniteDimensional.Lemmas` — Finite-dimensional vector spaces
- `Mathlib.LinearAlgebra.FiniteSpan` — Additional results about finite spanning sets in linear algebra
- `Mathlib.LinearAlgebra.Finsupp.Defs` — Properties of the module `α →₀ M`
- `Mathlib.LinearAlgebra.Finsupp.LSum` — Sums as a linear map
- `Mathlib.LinearAlgebra.Finsupp.LinearCombination` — `Finsupp.linearCombination`
- `Mathlib.LinearAlgebra.Finsupp.Pi` — Properties of the module `α →₀ M`
- `Mathlib.LinearAlgebra.Finsupp.Span` — Finitely supported functions and spans
- `Mathlib.LinearAlgebra.Finsupp.SumProd` — `Finsupp`s and sum/product types
- `Mathlib.LinearAlgebra.Finsupp.Supported` — `Finsupp`s supported on a given submodule
- `Mathlib.LinearAlgebra.Finsupp.VectorSpace` — Linear structures on function with finite support `ι →₀ M`
- `Mathlib.LinearAlgebra.FixedSubmodule` — The fixed submodule of a linear map
- `Mathlib.LinearAlgebra.FreeModule.Basic` — Free modules
- `Mathlib.LinearAlgebra.FreeModule.Determinant` — Determinants in free (finite) modules
- `Mathlib.LinearAlgebra.FreeModule.Finite.Basic` — Finite and free modules
- `Mathlib.LinearAlgebra.FreeModule.Finite.CardQuotient` — Cardinal of quotient of free finite `ℤ`-modules by submodules of full rank
- `Mathlib.LinearAlgebra.FreeModule.Finite.Matrix` — Finite and free modules using matrices
- `Mathlib.LinearAlgebra.FreeModule.Finite.Quotient` — Quotient of submodules of full rank in free finite modules over PIDs
- `Mathlib.LinearAlgebra.FreeModule.IdealQuotient` — Ideals in free modules over PIDs
- `Mathlib.LinearAlgebra.FreeModule.Int` — Index of submodules of free ℤ-modules (considered as an `AddSubgroup`).
- `Mathlib.LinearAlgebra.FreeModule.ModN` — Quotienting out a free `ℤ`-module
- `Mathlib.LinearAlgebra.FreeModule.Norm` — Norms on free modules over principal ideal domains
- `Mathlib.LinearAlgebra.FreeModule.PID` — Free modules over PID
- `Mathlib.LinearAlgebra.FreeModule.StrongRankCondition` — Strong rank condition for commutative rings
- `Mathlib.LinearAlgebra.Goursat` — Goursat's lemma for submodules
- `Mathlib.LinearAlgebra.InvariantBasisNumber` — Invariant basis number property
- `Mathlib.LinearAlgebra.Isomorphisms` — Isomorphism theorems for modules.
- `Mathlib.LinearAlgebra.LeftExact` — The Left Exactness of Hom
- `Mathlib.LinearAlgebra.LinearDisjoint` — Linearly disjoint submodules
- `Mathlib.LinearAlgebra.LinearIndependent.Algebra` — Linear independence and algebra maps
- `Mathlib.LinearAlgebra.LinearIndependent.BaseChange` — Base change for linear independence
- `Mathlib.LinearAlgebra.LinearIndependent.Basic` — Linear independence
- `Mathlib.LinearAlgebra.LinearIndependent.Defs` — Linear independence
- `Mathlib.LinearAlgebra.LinearIndependent.Lemmas` — Linear independence
- `Mathlib.LinearAlgebra.LinearPMap` — Partially defined linear maps
- `Mathlib.LinearAlgebra.PID` — Linear maps of modules with coefficients in a principal ideal domain
- `Mathlib.LinearAlgebra.Pi` — Pi types of modules
- `Mathlib.LinearAlgebra.Prod` — Products of modules
- `Mathlib.LinearAlgebra.Projection` — Projection to a subspace
- `Mathlib.LinearAlgebra.Quotient.Basic` — Quotients by submodules
- `Mathlib.LinearAlgebra.Quotient.Bilinear` — Lifting bilinear forms to quotients
- `Mathlib.LinearAlgebra.Quotient.Card` — Results about the cardinality of a quotient module
- `Mathlib.LinearAlgebra.Quotient.Defs` — Quotients by submodules
- `Mathlib.LinearAlgebra.Quotient.Pi` — Submodule quotients and direct sums
- `Mathlib.LinearAlgebra.SModEq.Basic` — modular equivalence for submodule
- `Mathlib.LinearAlgebra.SModEq.Pointwise` — Pointwise lemmas for modular equivalence
- `Mathlib.LinearAlgebra.SModEq.Pow` — Lemmas about SModEq related to powers
- `Mathlib.LinearAlgebra.Span.Basic` — The span of a set of vectors, as a submodule
- `Mathlib.LinearAlgebra.Span.Defs` — The span of a set of vectors, as a submodule
- `Mathlib.LinearAlgebra.Span.TensorProduct` — The interaction of linear span and tensor product for mixed scalars.
- `Mathlib.LinearAlgebra.StdBasis` — The standard basis
- `Mathlib.LinearAlgebra.Unimodular` — Unimodular elements and completion to a basis

## 2. Duality

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §2 · 8 modules

- `Mathlib.LinearAlgebra.Coevaluation` — The coevaluation map on finite-dimensional vector spaces
- `Mathlib.LinearAlgebra.Contraction` — Contractions
- `Mathlib.LinearAlgebra.Dual.BaseChange` — Base change for the dual of a module
- `Mathlib.LinearAlgebra.Dual.Basis` — Bases of dual vector spaces
- `Mathlib.LinearAlgebra.Dual.Defs` — Dual vector spaces
- `Mathlib.LinearAlgebra.Dual.Lemmas` — Dual vector spaces
- `Mathlib.LinearAlgebra.PerfectPairing.Basic` — Perfect pairings
- `Mathlib.LinearAlgebra.PerfectPairing.Restrict` — Restriction to submodules and restriction of scalars for perfect pairings.

## 3. Matrices and determinants

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §10; chap. III, §8 · 102 modules

- `Mathlib.LinearAlgebra.Determinant` — Determinant of families of vectors
- `Mathlib.LinearAlgebra.GeneralLinearGroup.AlgEquiv` — Algebra isomorphisms between endomorphisms of projective modules are inner
- `Mathlib.LinearAlgebra.GeneralLinearGroup.Basic` — The general linear group of linear maps
- `Mathlib.LinearAlgebra.Lagrange` — Lagrange interpolation
- `Mathlib.LinearAlgebra.Matrix.AbsoluteValue` — Absolute values and matrices
- `Mathlib.LinearAlgebra.Matrix.Action` — Actions by matrices on vectors through `*ᵥ` and `ᵥ*`, cast as `Module`s
- `Mathlib.LinearAlgebra.Matrix.Adjugate` — Cramer's rule and adjugate matrices
- `Mathlib.LinearAlgebra.Matrix.Array` — Array representation of matrices
- `Mathlib.LinearAlgebra.Matrix.BaseChange` — Matrices and base change
- `Mathlib.LinearAlgebra.Matrix.Basis` — Bases and matrices
- `Mathlib.LinearAlgebra.Matrix.Bilinear` — Bundled versions of multiplication for matrices
- `Mathlib.LinearAlgebra.Matrix.BilinearForm` — Bilinear form
- `Mathlib.LinearAlgebra.Matrix.Block` — Block matrices and their determinant
- `Mathlib.LinearAlgebra.Matrix.Cartan`
- `Mathlib.LinearAlgebra.Matrix.Cartan.Basic` — Cartan matrices
- `Mathlib.LinearAlgebra.Matrix.Cartan.Realisation` — Realisations of Cartan Matrices
- `Mathlib.LinearAlgebra.Matrix.CharP` — Matrices in prime characteristic
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Basic` — Characteristic polynomials and the Cayley-Hamilton theorem
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Coeff` — Characteristic polynomials
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Disc` — The discriminant of a matrix
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Eigs` — Eigenvalues are characteristic polynomial roots.
- `Mathlib.LinearAlgebra.Matrix.Charpoly.FiniteField` — Results on characteristic polynomials and traces over finite fields.
- `Mathlib.LinearAlgebra.Matrix.Charpoly.LinearMap` — Cayley-Hamilton theorem for f.g. modules.
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Minpoly` — The minimal polynomial divides the characteristic polynomial of a matrix.
- `Mathlib.LinearAlgebra.Matrix.Charpoly.Univ` — The universal characteristic polynomial
- `Mathlib.LinearAlgebra.Matrix.Circulant` — Circulant matrices
- `Mathlib.LinearAlgebra.Matrix.ConjTranspose` — Matrices over star rings.
- `Mathlib.LinearAlgebra.Matrix.Defs` — Matrices
- `Mathlib.LinearAlgebra.Matrix.Determinant.Basic` — Determinant of a matrix
- `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Correctness` — Correctness of Bird's determinant algorithm
- `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Defs` — A division-free determinant algorithm
- `Mathlib.LinearAlgebra.Matrix.Determinant.Misc` — Miscellaneous results about determinant
- `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyNonneg` — Totally nonnegative matrices
- `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyUnimodular` — Totally unimodular matrices
- `Mathlib.LinearAlgebra.Matrix.Diagonal` — Diagonal matrices
- `Mathlib.LinearAlgebra.Matrix.DotProduct` — Dot product of two vectors
- `Mathlib.LinearAlgebra.Matrix.Dual` — Dual space, linear maps and matrices.
- `Mathlib.LinearAlgebra.Matrix.DualNumber` — Matrices of dual numbers are isomorphic to dual numbers over matrices
- `Mathlib.LinearAlgebra.Matrix.Echelon.Basic` — Row echelon forms
- `Mathlib.LinearAlgebra.Matrix.Echelon.Decomposition` — Echelon decomposition certificates
- `Mathlib.LinearAlgebra.Matrix.Echelon.Pivot` — Pivots of a matrix
- `Mathlib.LinearAlgebra.Matrix.ElementaryRowOperations` — Elementary row operations
- `Mathlib.LinearAlgebra.Matrix.FiniteDimensional` — The finite-dimensional space of matrices
- `Mathlib.LinearAlgebra.Matrix.FixedDetMatrices` — Matrices with fixed determinant
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Basic` — Basic lemmas about the general linear group $GL(n, R)$
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Card` — Cardinal of the general linear group over finite rings
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Defs` — The General Linear group $GL(n, R)$
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.FinTwo` — Classification of elements of `GL (Fin 2) R`
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.MvPolynomial` — Polynomial identities from evaluation at invertible matrices
- `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Projective` — Projective general linear group
- `Mathlib.LinearAlgebra.Matrix.Gershgorin` — Gershgorin's circle theorem
- `Mathlib.LinearAlgebra.Matrix.Hadamard` — Hadamard product of matrices
- `Mathlib.LinearAlgebra.Matrix.HadamardMatrix` — Hadamard matrices
- `Mathlib.LinearAlgebra.Matrix.Hermitian` — Hermitian matrices
- `Mathlib.LinearAlgebra.Matrix.Hessenberg.Defs` — Upper Hessenberg matrices
- `Mathlib.LinearAlgebra.Matrix.Hessenberg.Similarity` — Hessenberg similarity certificates
- `Mathlib.LinearAlgebra.Matrix.Ideal` — Ideals in a matrix ring
- `Mathlib.LinearAlgebra.Matrix.Integer` — Lemmas on integer matrices
- `Mathlib.LinearAlgebra.Matrix.InvariantBasisNumber` — Invertible matrices over a ring with invariant basis number are square.
- `Mathlib.LinearAlgebra.Matrix.Invertible` — Extra lemmas about invertible matrices
- `Mathlib.LinearAlgebra.Matrix.Irreducible.Defs` — Irreducibility and primitivity of nonnegative matrices
- `Mathlib.LinearAlgebra.Matrix.IsDiag` — Diagonal matrices
- `Mathlib.LinearAlgebra.Matrix.Kronecker` — Kronecker product of matrices
- `Mathlib.LinearAlgebra.Matrix.Module` — Mₙ(R)-module structure on `Mⁿ`
- `Mathlib.LinearAlgebra.Matrix.MvPolynomial` — Matrices of multivariate polynomials
- `Mathlib.LinearAlgebra.Matrix.Nondegenerate` — Matrices associated with non-degenerate bilinear forms
- `Mathlib.LinearAlgebra.Matrix.Nonsingular` — Linear independence and nonsingularity of matrices
- `Mathlib.LinearAlgebra.Matrix.NonsingularInverse` — Nonsingular inverses
- `Mathlib.LinearAlgebra.Matrix.Notation` — Matrix and vector notation
- `Mathlib.LinearAlgebra.Matrix.Orthogonal` — Orthogonal
- `Mathlib.LinearAlgebra.Matrix.Permanent` — Permanent of a matrix
- `Mathlib.LinearAlgebra.Matrix.Permutation` — Permutation matrices
- `Mathlib.LinearAlgebra.Matrix.Polynomial` — Matrices of polynomials and polynomials of matrices
- `Mathlib.LinearAlgebra.Matrix.PosDef` — Positive Definite Matrices
- `Mathlib.LinearAlgebra.Matrix.ProjectiveSpecialLinearGroup` — Projective Special Linear Group
- `Mathlib.LinearAlgebra.Matrix.Rank` — Rank of matrices
- `Mathlib.LinearAlgebra.Matrix.Reindex` — Changing the index type of a matrix
- `Mathlib.LinearAlgebra.Matrix.RowCol` — Row and column matrices
- `Mathlib.LinearAlgebra.Matrix.SchurComplement` — 2×2 block matrices and the Schur complement
- `Mathlib.LinearAlgebra.Matrix.SemiringInverse` — Nonsingular inverses over semirings
- `Mathlib.LinearAlgebra.Matrix.SesquilinearForm` — Sesquilinear form
- `Mathlib.LinearAlgebra.Matrix.SpecialLinearGroup` — The Special Linear group $SL(n, R)$
- `Mathlib.LinearAlgebra.Matrix.StdBasis` — Standard basis on matrices
- `Mathlib.LinearAlgebra.Matrix.Stochastic` — Row- and Column-stochastic matrices
- `Mathlib.LinearAlgebra.Matrix.Swap` — Swap matrices
- `Mathlib.LinearAlgebra.Matrix.Symmetric` — Symmetric matrices
- `Mathlib.LinearAlgebra.Matrix.Symmetrizable` — Symmetrizable Matrices
- `Mathlib.LinearAlgebra.Matrix.ToLin` — Linear maps and matrices
- `Mathlib.LinearAlgebra.Matrix.ToLinearEquiv` — Matrices and linear equivalences
- `Mathlib.LinearAlgebra.Matrix.Trace` — Trace of a matrix
- `Mathlib.LinearAlgebra.Matrix.Transvection` — Transvections
- `Mathlib.LinearAlgebra.Matrix.Unique` — One by one matrices
- `Mathlib.LinearAlgebra.Matrix.Vec` — Vectorization of matrices
- `Mathlib.LinearAlgebra.Matrix.WithConv` — The convolutive star ring on matrices
- `Mathlib.LinearAlgebra.Matrix.ZMatrix` — Z-matrices
- `Mathlib.LinearAlgebra.Matrix.ZPow` — Integer powers of square matrices
- `Mathlib.LinearAlgebra.SpecialLinearGroup` — The special linear group of a module
- `Mathlib.LinearAlgebra.SymplecticGroup` — The Symplectic Group
- `Mathlib.LinearAlgebra.Transvection.Basic` — Transvections in a module
- `Mathlib.LinearAlgebra.Transvection.Generation` — Dilatransvections generate the special linear group
- `Mathlib.LinearAlgebra.UnitaryGroup` — The Unitary Group
- `Mathlib.LinearAlgebra.Vandermonde` — Vandermonde matrix

## 4. Endomorphisms: trace, characteristic polynomial, eigenspaces

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. VII, §5 · 16 modules

- `Mathlib.LinearAlgebra.AnnihilatingPolynomial` — Annihilating Ideal
- `Mathlib.LinearAlgebra.Charpoly.BaseChange` — The characteristic polynomial of base change
- `Mathlib.LinearAlgebra.Charpoly.Basic` — Characteristic polynomial
- `Mathlib.LinearAlgebra.Charpoly.ToMatrix` — Characteristic polynomial
- `Mathlib.LinearAlgebra.Eigenspace.Basic` — Eigenvectors and eigenvalues
- `Mathlib.LinearAlgebra.Eigenspace.Charpoly` — Eigenvalues are the roots of the characteristic polynomial.
- `Mathlib.LinearAlgebra.Eigenspace.ContinuousLinearMap` — Eigenspaces of continuous linear maps
- `Mathlib.LinearAlgebra.Eigenspace.Matrix` — Eigenvalues, Eigenvectors and Spectrum for Matrices
- `Mathlib.LinearAlgebra.Eigenspace.Minpoly` — Eigenvalues are the roots of the minimal polynomial.
- `Mathlib.LinearAlgebra.Eigenspace.Pi` — Simultaneous eigenvectors and eigenvalues for families of endomorphisms
- `Mathlib.LinearAlgebra.Eigenspace.Semisimple` — Eigenspaces of semisimple linear endomorphisms
- `Mathlib.LinearAlgebra.Eigenspace.Triangularizable` — Triangularizable linear endomorphisms
- `Mathlib.LinearAlgebra.Eigenspace.Zero` — Results on the eigenvalue 0
- `Mathlib.LinearAlgebra.JordanChevalley` — Jordan-Chevalley-Dunford decomposition
- `Mathlib.LinearAlgebra.Semisimple` — Semisimple linear endomorphisms
- `Mathlib.LinearAlgebra.Trace` — Trace of a linear map

## 5. Affine and projective spaces

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §9 · 43 modules

- `Mathlib.LinearAlgebra.AffineSpace.AffineEquiv` — Affine equivalences
- `Mathlib.LinearAlgebra.AffineSpace.AffineMap` — Affine maps
- `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Basic` — Affine spaces
- `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Defs` — Affine spaces
- `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Range` — Range of affine maps
- `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Shift` — Shifting an affine subspace towards a point
- `Mathlib.LinearAlgebra.AffineSpace.Basis` — Affine bases and barycentric coordinates
- `Mathlib.LinearAlgebra.AffineSpace.Centroid` — Centroid of a Finite Set of Points in Affine Space
- `Mathlib.LinearAlgebra.AffineSpace.Ceva` — Ceva's theorem.
- `Mathlib.LinearAlgebra.AffineSpace.Combination` — Affine combinations of points
- `Mathlib.LinearAlgebra.AffineSpace.Defs` — Affine space
- `Mathlib.LinearAlgebra.AffineSpace.Dimension`
- `Mathlib.LinearAlgebra.AffineSpace.FiniteDimensional` — Finite-dimensional subspaces of affine spaces.
- `Mathlib.LinearAlgebra.AffineSpace.Homogenization` — Homogenization of an affine space
- `Mathlib.LinearAlgebra.AffineSpace.Independent` — Affine independence
- `Mathlib.LinearAlgebra.AffineSpace.Matrix` — Matrix results for barycentric co-ordinates
- `Mathlib.LinearAlgebra.AffineSpace.Midpoint` — Midpoint of a segment
- `Mathlib.LinearAlgebra.AffineSpace.MidpointZero` — Midpoint of a segment for characteristic zero
- `Mathlib.LinearAlgebra.AffineSpace.Ordered` — Ordered modules as affine spaces
- `Mathlib.LinearAlgebra.AffineSpace.Pointwise` — Pointwise instances on `AffineSubspace`s
- `Mathlib.LinearAlgebra.AffineSpace.Restrict` — Affine map restrictions
- `Mathlib.LinearAlgebra.AffineSpace.Simplex.Basic` — Simplex in affine space
- `Mathlib.LinearAlgebra.AffineSpace.Simplex.Centroid` — Centroid of a simplex in affine space
- `Mathlib.LinearAlgebra.AffineSpace.Slope` — Slope of a function
- `Mathlib.LinearAlgebra.Complex.Determinant` — Determinants of maps in the complex numbers as a vector space over `ℝ`
- `Mathlib.LinearAlgebra.Complex.FiniteDimensional` — Complex number as a finite-dimensional vector space over `ℝ`
- `Mathlib.LinearAlgebra.Complex.Module` — Complex number as a vector space over `ℝ`
- `Mathlib.LinearAlgebra.Complex.Orientation` — The standard orientation on `ℂ`.
- `Mathlib.LinearAlgebra.ConvexSpace`
- `Mathlib.LinearAlgebra.ConvexSpace.AffineSpace`
- `Mathlib.LinearAlgebra.CrossProduct` — Cross products
- `Mathlib.LinearAlgebra.Orientation` — Orientations of modules
- `Mathlib.LinearAlgebra.Projectivization.Action` — Group actions on projectivization
- `Mathlib.LinearAlgebra.Projectivization.Basic` — Projective Spaces
- `Mathlib.LinearAlgebra.Projectivization.Cardinality` — Cardinality of projective spaces
- `Mathlib.LinearAlgebra.Projectivization.Collinear` — Collinearity in Projective Space
- `Mathlib.LinearAlgebra.Projectivization.Constructions` — Dot Product and Cross Product on Projective Spaces
- `Mathlib.LinearAlgebra.Projectivization.Independence` — Independence in Projective Space
- `Mathlib.LinearAlgebra.Projectivization.PSL.PSL2`
- `Mathlib.LinearAlgebra.Projectivization.PSL.Stabilizer` — Stabilizer of a line in PSL(n, F)
- `Mathlib.LinearAlgebra.Projectivization.Subspace` — Subspaces of Projective Space
- `Mathlib.LinearAlgebra.Ray` — Rays in modules
- `Mathlib.LinearAlgebra.Reflection` — Reflections in linear algebra

# Part 2. Multilinear algebra (Bourbaki, Algèbre III)

## 6. Tensor products

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §3 · 45 modules

- `Mathlib.LinearAlgebra.BilinearMap` — Basics on bilinear maps
- `Mathlib.LinearAlgebra.Multilinear.Basic` — Multilinear maps
- `Mathlib.LinearAlgebra.Multilinear.Basis` — Multilinear maps in relation to bases.
- `Mathlib.LinearAlgebra.Multilinear.Curry` — Currying of multilinear maps
- `Mathlib.LinearAlgebra.Multilinear.DFinsupp` — Interactions between finitely-supported functions and multilinear maps
- `Mathlib.LinearAlgebra.Multilinear.DirectSum` — Multilinear maps from direct sums
- `Mathlib.LinearAlgebra.Multilinear.FiniteDimensional` — Multilinear maps over finite-dimensional spaces
- `Mathlib.LinearAlgebra.Multilinear.Finsupp` — Interactions between finitely-supported functions and multilinear maps
- `Mathlib.LinearAlgebra.Multilinear.Pi` — Interactions between (dependent) functions and multilinear maps
- `Mathlib.LinearAlgebra.Multilinear.TensorProduct` — Constructions relating multilinear maps and tensor products.
- `Mathlib.LinearAlgebra.PiTensorProduct`
- `Mathlib.LinearAlgebra.PiTensorProduct.Basic` — Tensor product of an indexed family of modules over commutative semirings
- `Mathlib.LinearAlgebra.PiTensorProduct.Basis` — Basis for `PiTensorProduct`
- `Mathlib.LinearAlgebra.PiTensorProduct.DFinsupp` — Tensor products of finitely supported functions
- `Mathlib.LinearAlgebra.PiTensorProduct.DirectSum` — Tensor products of direct sums
- `Mathlib.LinearAlgebra.PiTensorProduct.Dual` — Tensor products of dual spaces
- `Mathlib.LinearAlgebra.PiTensorProduct.Finite` — A multiple tensor product of finitely generated modules is finitely generated
- `Mathlib.LinearAlgebra.PiTensorProduct.Finsupp` — Results on finitely supported functions.
- `Mathlib.LinearAlgebra.PiTensorProduct.Generators` — Generators of multiple tensor products
- `Mathlib.LinearAlgebra.TensorPower.Basic` — Tensor power of a semimodule over a commutative semiring
- `Mathlib.LinearAlgebra.TensorPower.Pairing` — The pairing between the tensor power of the dual and the tensor power
- `Mathlib.LinearAlgebra.TensorPower.Symmetric` — Symmetric tensor power of a semimodule over a commutative semiring
- `Mathlib.LinearAlgebra.TensorProduct.Associator` — Associators and unitors for tensor products of modules over a commutative ring.
- `Mathlib.LinearAlgebra.TensorProduct.Basic` — Universal property of the tensor product
- `Mathlib.LinearAlgebra.TensorProduct.Basis` — Bases and dimensionality of tensor products of modules
- `Mathlib.LinearAlgebra.TensorProduct.Decomposition` — Decomposition of tensor product
- `Mathlib.LinearAlgebra.TensorProduct.Defs` — Tensor product of modules over commutative semirings
- `Mathlib.LinearAlgebra.TensorProduct.DirectLimit` — Tensor product and direct limits commute with each other.
- `Mathlib.LinearAlgebra.TensorProduct.Finiteness` — Some finiteness results of tensor product
- `Mathlib.LinearAlgebra.TensorProduct.Free` — Tensor product with free modules.
- `Mathlib.LinearAlgebra.TensorProduct.Graded.External` — Graded tensor products over graded algebras
- `Mathlib.LinearAlgebra.TensorProduct.Graded.Internal` — Graded tensor products over graded algebras
- `Mathlib.LinearAlgebra.TensorProduct.Lift` — Lifting linear maps from base-changed modules
- `Mathlib.LinearAlgebra.TensorProduct.Map` — Tensor products and linear maps
- `Mathlib.LinearAlgebra.TensorProduct.Matrix` — Connections between `TensorProduct` and `Matrix`
- `Mathlib.LinearAlgebra.TensorProduct.Opposite` — `MulOpposite` distributes over `⊗`
- `Mathlib.LinearAlgebra.TensorProduct.Pi` — Tensor product and products
- `Mathlib.LinearAlgebra.TensorProduct.Prod` — Tensor products of products
- `Mathlib.LinearAlgebra.TensorProduct.Projective` — Tensor products of projective modules
- `Mathlib.LinearAlgebra.TensorProduct.Quotient` — Interaction between Quotients and Tensor Products
- `Mathlib.LinearAlgebra.TensorProduct.RightExactness` — Right-exactness properties of tensor product
- `Mathlib.LinearAlgebra.TensorProduct.Subalgebra` — Some results on tensor product of subalgebras
- `Mathlib.LinearAlgebra.TensorProduct.Submodule` — Some results on tensor product of submodules
- `Mathlib.LinearAlgebra.TensorProduct.Tower` — The `A`-module structure on `M ⊗[R] N`
- `Mathlib.LinearAlgebra.TensorProduct.Vanishing` — Vanishing of elements in a tensor product of two modules

## 7. Tensor, exterior and symmetric algebras

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. III, §5–§7 · 26 modules

- `Mathlib.LinearAlgebra.Alternating.Basic` — Alternating Maps
- `Mathlib.LinearAlgebra.Alternating.Curry` — Currying alternating forms
- `Mathlib.LinearAlgebra.Alternating.DomCoprod` — Exterior product of alternating maps
- `Mathlib.LinearAlgebra.Alternating.Uncurry.Fin` — Uncurrying alternating maps
- `Mathlib.LinearAlgebra.ExteriorAlgebra.BaseChange` — Base change of exterior algebra
- `Mathlib.LinearAlgebra.ExteriorAlgebra.Basic` — Exterior Algebras
- `Mathlib.LinearAlgebra.ExteriorAlgebra.Basis` — Basis for `ExteriorAlgebra`
- `Mathlib.LinearAlgebra.ExteriorAlgebra.Grading` — Results about the grading structure of the exterior algebra
- `Mathlib.LinearAlgebra.ExteriorAlgebra.OfAlternating` — Extending an alternating map to the exterior algebra
- `Mathlib.LinearAlgebra.ExteriorAlgebra.Product` — Exterior algebra of product module
- `Mathlib.LinearAlgebra.ExteriorPower.BaseChange` — Base change of exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.Basic` — Exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.Basis` — Constructs a basis for exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.BilinForm` — Bilinear forms on exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.HodgeStar` — Hodge star on exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.Orientation` — Orientations and volume forms on exterior powers
- `Mathlib.LinearAlgebra.ExteriorPower.Pairing` — The pairing between the exterior power of the dual and the exterior power
- `Mathlib.LinearAlgebra.ExteriorPower.WedgePairing` — Wedge pairing on exterior powers
- `Mathlib.LinearAlgebra.FreeAlgebra` — Linear algebra properties of `FreeAlgebra R X`
- `Mathlib.LinearAlgebra.FreeProduct.Basic` — The free product of $R$-algebras
- `Mathlib.LinearAlgebra.SymmetricAlgebra.Basic` — Symmetric Algebras
- `Mathlib.LinearAlgebra.SymmetricAlgebra.Basis` — A basis for `SymmetricAlgebra R M`
- `Mathlib.LinearAlgebra.TensorAlgebra.Basic` — Tensor Algebras
- `Mathlib.LinearAlgebra.TensorAlgebra.Basis` — A basis for `TensorAlgebra R M`
- `Mathlib.LinearAlgebra.TensorAlgebra.Grading` — Results about the grading structure of the tensor algebra
- `Mathlib.LinearAlgebra.TensorAlgebra.ToTensorPower` — Tensor algebras as direct sums of tensor powers

# Part 3. Forms (Bourbaki, Algèbre IX)

## 8. Bilinear, sesquilinear and quadratic forms

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IX · 40 modules

- `Mathlib.LinearAlgebra.BilinearForm.Basic` — Bilinear form
- `Mathlib.LinearAlgebra.BilinearForm.DualLattice` — Dual submodule with respect to a bilinear form.
- `Mathlib.LinearAlgebra.BilinearForm.Hom` — Bilinear form and linear maps
- `Mathlib.LinearAlgebra.BilinearForm.Isometry` — Isometric linear maps
- `Mathlib.LinearAlgebra.BilinearForm.IsometryEquiv` — Isometric equivalences with respect to bilinear forms
- `Mathlib.LinearAlgebra.BilinearForm.Orthogonal` — Bilinear form
- `Mathlib.LinearAlgebra.BilinearForm.Properties` — Bilinear form
- `Mathlib.LinearAlgebra.BilinearForm.TensorProduct` — The bilinear form on a tensor product
- `Mathlib.LinearAlgebra.CliffordAlgebra.BaseChange` — The base change of a clifford algebra
- `Mathlib.LinearAlgebra.CliffordAlgebra.Basic` — Clifford Algebras
- `Mathlib.LinearAlgebra.CliffordAlgebra.CategoryTheory` — Category-theoretic interpretations of `CliffordAlgebra`
- `Mathlib.LinearAlgebra.CliffordAlgebra.Conjugation` — Conjugations
- `Mathlib.LinearAlgebra.CliffordAlgebra.Contraction` — Contraction in Clifford Algebras
- `Mathlib.LinearAlgebra.CliffordAlgebra.Equivs` — Other constructions isomorphic to Clifford Algebras
- `Mathlib.LinearAlgebra.CliffordAlgebra.Even` — The universal property of the even subalgebra
- `Mathlib.LinearAlgebra.CliffordAlgebra.EvenEquiv` — Isomorphisms with the even subalgebra of a Clifford algebra
- `Mathlib.LinearAlgebra.CliffordAlgebra.Fold` — Recursive computation rules for the Clifford algebra
- `Mathlib.LinearAlgebra.CliffordAlgebra.Grading` — Results about the grading structure of the clifford algebra
- `Mathlib.LinearAlgebra.CliffordAlgebra.Inversion` — Results about inverses in Clifford algebras
- `Mathlib.LinearAlgebra.CliffordAlgebra.Prod` — Clifford algebras of a direct sum of two vector spaces
- `Mathlib.LinearAlgebra.CliffordAlgebra.SpinGroup` — The Pin group and the Spin group
- `Mathlib.LinearAlgebra.CliffordAlgebra.Star` — Star structure on `CliffordAlgebra`
- `Mathlib.LinearAlgebra.QuadraticForm.AlgClosed` — Quadratic forms over an algebraically closed field
- `Mathlib.LinearAlgebra.QuadraticForm.Basic` — Quadratic maps
- `Mathlib.LinearAlgebra.QuadraticForm.Basis` — Constructing a bilinear map from a quadratic map, given a basis
- `Mathlib.LinearAlgebra.QuadraticForm.Dual` — Quadratic form structures related to `Module.Dual`
- `Mathlib.LinearAlgebra.QuadraticForm.Isometry` — Isometric linear maps
- `Mathlib.LinearAlgebra.QuadraticForm.IsometryEquiv` — Isometric equivalences with respect to quadratic forms
- `Mathlib.LinearAlgebra.QuadraticForm.Prod` — Quadratic form on product and pi types
- `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat` — The category of quadratic modules
- `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Monoidal` — The monoidal category structure on quadratic R-modules
- `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Symmetric` — The monoidal structure on `QuadraticModuleCat` is symmetric.
- `Mathlib.LinearAlgebra.QuadraticForm.Radical` — The radical of a quadratic form
- `Mathlib.LinearAlgebra.QuadraticForm.Real` — Real quadratic forms
- `Mathlib.LinearAlgebra.QuadraticForm.Signature` — Signature of a quadratic form
- `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct` — The quadratic form on a tensor product
- `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct.Isometries` — Linear equivalences of tensor products as isometries
- `Mathlib.LinearAlgebra.SesquilinearForm.Basic` — Sesquilinear maps
- `Mathlib.LinearAlgebra.SesquilinearForm.Orthogonal` — Orthogonal complement
- `Mathlib.LinearAlgebra.SesquilinearForm.Star` — Sesquilinear forms over a star ring

## 9. Root systems

*Source:* Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07), chap. VI · 24 modules

- `Mathlib.LinearAlgebra.RootSystem.Base` — Bases for root pairings / systems
- `Mathlib.LinearAlgebra.RootSystem.BaseChange` — Base change for root pairings
- `Mathlib.LinearAlgebra.RootSystem.BaseExists` — Existence of bases for crystallographic root systems
- `Mathlib.LinearAlgebra.RootSystem.Basic` — Root data and root systems
- `Mathlib.LinearAlgebra.RootSystem.CartanMatrix` — Cartan matrices for root systems
- `Mathlib.LinearAlgebra.RootSystem.Chain` — Chains of roots
- `Mathlib.LinearAlgebra.RootSystem.Defs` — Root data and root systems
- `Mathlib.LinearAlgebra.RootSystem.Finite.CanonicalBilinear` — The canonical bilinear form on a finite root pairing
- `Mathlib.LinearAlgebra.RootSystem.Finite.G2` — Properties of the `𝔤₂` root system.
- `Mathlib.LinearAlgebra.RootSystem.Finite.Lemmas` — Structural lemmas about finite crystallographic root pairings
- `Mathlib.LinearAlgebra.RootSystem.Finite.Nondegenerate` — Nondegeneracy of the polarization on a finite root pairing
- `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basic` — Geck's construction of a Lie algebra associated to a root system
- `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basis` — Geck's construction is complete
- `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Lemmas` — Supporting lemmas for Geck's construction of a Lie algebra associated to a root system
- `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Relations` — Relations in Geck's construction of a Lie algebra associated to a root system
- `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Semisimple` — Geck's construction of a Lie algebra associated to a root system yields semisimple algebras
- `Mathlib.LinearAlgebra.RootSystem.Hom` — Morphisms of root pairings
- `Mathlib.LinearAlgebra.RootSystem.Irreducible` — Irreducible root pairings
- `Mathlib.LinearAlgebra.RootSystem.IsValuedIn` — Root pairings taking values in a subring
- `Mathlib.LinearAlgebra.RootSystem.OfBilinear` — Root pairings made from bilinear forms
- `Mathlib.LinearAlgebra.RootSystem.Reduced` — Reduced root pairings
- `Mathlib.LinearAlgebra.RootSystem.RootPairingCat` — The category of root pairings
- `Mathlib.LinearAlgebra.RootSystem.RootPositive` — Invariant and root-positive bilinear forms on root pairings
- `Mathlib.LinearAlgebra.RootSystem.WeylGroup` — The Weyl group of a root pairing

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


# Linear Algebra — narrative outline

> Linearised from the import graph of `Mathlib/LinearAlgebra` at revision `c3e54ab` by `lean-library-ingest`. 393 modules, 12643 declarations (3929 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Basics on bilinear maps

### 1.1 Basics on bilinear maps

*Source:* `Mathlib.LinearAlgebra.BilinearMap` (668 lines; 22 definitions/instances, 62 results; Kenny Lau, Mario Carneiro)

## 2. The Left Exactness of Hom

### 2.1 The Left Exactness of Hom

*Source:* `Mathlib.LinearAlgebra.LeftExact` (43 lines; 0 definitions/instances, 1 results; Nailin Guan)

## 3. SMod Eq

### 3.1 modular equivalence for submodule

*Source:* `Mathlib.LinearAlgebra.SModEq.Basic` (198 lines; 2 definitions/instances, 30 results; Kenny Lau)

### 3.2 Pointwise lemmas for modular equivalence

*Source:* `Mathlib.LinearAlgebra.SModEq.Pointwise` (41 lines; 0 definitions/instances, 1 results; Jiedong Jiang)

### 3.3 Lemmas about SModEq related to powers

*Source:* `Mathlib.LinearAlgebra.SModEq.Pow` (49 lines; 0 definitions/instances, 3 results; Kenny Lau)

## 4. Invariant basis number property

### 4.1 Invariant basis number property

*Source:* `Mathlib.LinearAlgebra.InvariantBasisNumber` (321 lines; 11 definitions/instances, 12 results; Markus Himmel, Kim Morrison) · *cites* [lam_1999], [orzech1971], [djokovic1973], [ribenboim1971]

- 4.1.1 Instances
- 4.1.2 Counterexamples to converse results

## 5. Annihilating Ideal

### 5.1 Annihilating Ideal

*Source:* `Mathlib.LinearAlgebra.AnnihilatingPolynomial` (173 lines; 2 definitions/instances, 13 results; Justin Thomas)

- 5.1.1 Special case where the ground ring is a field
- 5.1.2 Special case: endomorphism algebra

## 6. Semisimple linear endomorphisms

### 6.1 Semisimple linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Semisimple` (319 lines; 2 definitions/instances, 28 results; Oliver Nash)

- 6.1.1 Main definitions / results

## 7. Products of modules

### 7.1 Products of modules

*Source:* `Mathlib.LinearAlgebra.Prod` (993 lines; 26 definitions/instances, 119 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Eric Wieser)

## 8. Partially defined linear maps

### 8.1 Partially defined linear maps

*Source:* `Mathlib.LinearAlgebra.LinearPMap` (1097 lines; 44 definitions/instances, 108 results; Yury Kudryashov, Moritz Doll)

- 8.1.1 Algebraic operations
- 8.1.2 Graph

## 9. Pi types of modules

### 9.1 Pi types of modules

*Source:* `Mathlib.LinearAlgebra.Pi` (733 lines; 25 definitions/instances, 57 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Eric Wieser)

- 9.1.1 Bundled versions of `Matrix.vecCons` and `Matrix.vecEmpty`

## 10. Goursat's lemma for submodules

### 10.1 Goursat's lemma for submodules

*Source:* `Mathlib.LinearAlgebra.Goursat` (138 lines; 2 definitions/instances, 5 results; David Loeffler)

## 11. Isomorphism theorems for modules.

### 11.1 Isomorphism theorems for modules.

*Source:* `Mathlib.LinearAlgebra.Isomorphisms` (225 lines; 9 definitions/instances, 16 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

## 12. Projection to a subspace

### 12.1 Projection to a subspace

*Source:* `Mathlib.LinearAlgebra.Projection` (852 lines; 13 definitions/instances, 103 results; Yury Kudryashov)

- 12.1.1 Deprecated

## 13. Rays in modules

### 13.1 Rays in modules

*Source:* `Mathlib.LinearAlgebra.Ray` (704 lines; 21 definitions/instances, 80 results; Joseph Myers)

## 14. Convex Space

### 14.1 Convex Space

*Source:* `Mathlib.LinearAlgebra.ConvexSpace` (13 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 14.2 Affine Space

*Source:* `Mathlib.LinearAlgebra.ConvexSpace.AffineSpace` (15 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

## 15. Countable modules

### 15.1 Countable modules

*Source:* `Mathlib.LinearAlgebra.Countable` (50 lines; 1 definitions/instances, 2 results; Johannes Hölzl)

## 16. Properties of the module `Π₀ i, M i`

### 16.1 Properties of the module `Π₀ i, M i`

*Source:* `Mathlib.LinearAlgebra.DFinsupp` (739 lines; 12 definitions/instances, 53 results; Johannes Hölzl, Kenny Lau)

- 16.1.1 Bundled versions of `DFinsupp.mapRange`

## 17. Quotient

### 17.1 Quotients by submodules

*Source:* `Mathlib.LinearAlgebra.Quotient.Defs` (271 lines; 26 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

### 17.2 Results about the cardinality of a quotient module

*Source:* `Mathlib.LinearAlgebra.Quotient.Card` (30 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

### 17.3 Quotients by submodules

*Source:* `Mathlib.LinearAlgebra.Quotient.Basic` (449 lines; 15 definitions/instances, 47 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

### 17.4 Submodule quotients and direct sums

*Source:* `Mathlib.LinearAlgebra.Quotient.Pi` (135 lines; 5 definitions/instances, 7 results; Anne Baanen, Alex J. Best)

### 17.5 Lifting bilinear forms to quotients

*Source:* `Mathlib.LinearAlgebra.Quotient.Bilinear` (63 lines; 2 definitions/instances, 1 results; David Loeffler)

## 18. The fixed submodule of a linear map

### 18.1 The fixed submodule of a linear map

*Source:* `Mathlib.LinearAlgebra.FixedSubmodule` (159 lines; 3 definitions/instances, 15 results; Antoine Chambert-Loir)

## 19. Additional results about finite spanning sets in linear algebra

### 19.1 Additional results about finite spanning sets in linear algebra

*Source:* `Mathlib.LinearAlgebra.FiniteSpan` (43 lines; 0 definitions/instances, 1 results; Oliver Nash, Deepro Choudhury)

## 20. Reflections in linear algebra

### 20.1 Reflections in linear algebra

*Source:* `Mathlib.LinearAlgebra.Reflection` (454 lines; 2 definitions/instances, 27 results; Oliver Nash, Deepro Choudhury, Mitchell Lee, Johan Commelin)

- 20.1.1 Main definitions / results:
- 20.1.2 Powers of the product of two reflections
- 20.1.3 Lemmas used to prove uniqueness results for root data

## 21. Tensor Power

### 21.1 Symmetric tensor power of a semimodule over a commutative semiring

*Source:* `Mathlib.LinearAlgebra.TensorPower.Symmetric` (146 lines; 7 definitions/instances, 5 results; Kenny Lau)

### 21.2 Tensor power of a semimodule over a commutative semiring

*Source:* `Mathlib.LinearAlgebra.TensorPower.Basic` (264 lines; 9 definitions/instances, 21 results; Eric Wieser)

### 21.3 The pairing between the tensor power of the dual and the tensor power

*Source:* `Mathlib.LinearAlgebra.TensorPower.Pairing` (69 lines; 2 definitions/instances, 2 results; Joël Riou)

## 22. Finsupp

### 22.1 Properties of the module `α →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.Defs` (374 lines; 14 definitions/instances, 29 results; Johannes Hölzl) · *cites* [Lorenz2008]

### 22.2 `Finsupp`s and sum/product types

*Source:* `Mathlib.LinearAlgebra.Finsupp.SumProd` (102 lines; 2 definitions/instances, 6 results; Johannes Hölzl)

### 22.3 Sums as a linear map

*Source:* `Mathlib.LinearAlgebra.Finsupp.LSum` (361 lines; 10 definitions/instances, 33 results; Johannes Hölzl)

### 22.4 `Finsupp`s supported on a given submodule

*Source:* `Mathlib.LinearAlgebra.Finsupp.Supported` (280 lines; 4 definitions/instances, 26 results; Johannes Hölzl)

### 22.5 `Finsupp.linearCombination`

*Source:* `Mathlib.LinearAlgebra.Finsupp.LinearCombination` (545 lines; 7 definitions/instances, 59 results; Johannes Hölzl)

### 22.6 Finitely supported functions and spans

*Source:* `Mathlib.LinearAlgebra.Finsupp.Span` (158 lines; 0 definitions/instances, 14 results; Johannes Hölzl)

### 22.7 Properties of the module `α →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.Pi` (325 lines; 8 definitions/instances, 27 results; Johannes Hölzl)

### 22.8 Linear structures on function with finite support `ι →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.VectorSpace` (235 lines; 8 definitions/instances, 15 results; Johannes Hölzl)

## 23. The standard basis

### 23.1 The standard basis

*Source:* `Mathlib.LinearAlgebra.StdBasis` (218 lines; 6 definitions/instances, 14 results; Johannes Hölzl)

## 24. Direct Sum

### 24.1 Tensor products of direct sums

*Source:* `Mathlib.LinearAlgebra.DirectSum.TensorProduct` (192 lines; 3 definitions/instances, 12 results; Kenny Lau, Mario Carneiro, Eric Wieser)

### 24.2 Results on finitely supported functions.

*Source:* `Mathlib.LinearAlgebra.DirectSum.Finsupp` (322 lines; 8 definitions/instances, 36 results; Johannes Hölzl, Antoine Chambert-Loir)

### 24.3 A finite direct sum of finite modules is finite

*Source:* `Mathlib.LinearAlgebra.DirectSum.Finite` (33 lines; 2 definitions/instances, 0 results; Sophie Morel)

### 24.4 Bases for direct sum of modules

*Source:* `Mathlib.LinearAlgebra.DirectSum.Basis` (38 lines; 1 definitions/instances, 0 results; Riccardo Brasca)

## 25. The free product of $R$-algebras

### 25.1 The free product of $R$-algebras

*Source:* `Mathlib.LinearAlgebra.FreeProduct.Basic` (226 lines; 19 definitions/instances, 9 results; Robert Maxton)

## 26. Linear Independent

### 26.1 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Defs` (932 lines; 5 definitions/instances, 102 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 26.1.1 Properties which require `LinearOrder R` and `CanonicallyOrderedAdd R`
- 26.1.2 Properties which require `Ring R`
- 26.1.3 Properties which require `DivisionRing K`

### 26.2 Linear independence and algebra maps

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Algebra` (41 lines; 0 definitions/instances, 3 results; Thomas Browning)

### 26.3 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Basic` (607 lines; 0 definitions/instances, 52 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 26.3.1 Properties which require `Ring R`

### 26.4 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Lemmas` (955 lines; 2 definitions/instances, 81 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 26.4.1 Properties which require `Ring R`
- 26.4.2 Properties which require `DivisionRing K`

### 26.5 Base change for linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.BaseChange` (75 lines; 0 definitions/instances, 2 results; Oliver Nash)

## 27. Pi Tensor Product

### 27.1 Tensor product of an indexed family of modules over commutative semirings

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Basic` (932 lines; 35 definitions/instances, 71 results; Frédéric Dupuis, Eric Wieser)

### 27.2 Pi Tensor Product

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 27.3 Generators of multiple tensor products

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Generators` (165 lines; 1 definitions/instances, 5 results; Joël Riou)

### 27.4 A multiple tensor product of finitely generated modules is finitely generated

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Finite` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

### 27.5 Tensor products of finitely supported functions

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.DFinsupp` (66 lines; 1 definitions/instances, 3 results; Sophie Morel, Eric Wieser)

### 27.6 Tensor products of direct sums

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.DirectSum` (67 lines; 1 definitions/instances, 3 results; Sophie Morel, Eric Wieser)

### 27.7 Results on finitely supported functions.

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Finsupp` (80 lines; 2 definitions/instances, 5 results; Daniel Morrison)

### 27.8 Basis for `PiTensorProduct`

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Basis` (60 lines; 1 definitions/instances, 2 results; Daniel Morrison, Sophie Morel)

### 27.9 Tensor products of dual spaces

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Dual` (125 lines; 4 definitions/instances, 4 results; Daniel Morrison, Sophie Morel)

## 28. Alternating

### 28.1 Alternating Maps

*Source:* `Mathlib.LinearAlgebra.Alternating.Basic` (945 lines; 39 definitions/instances, 85 results; Eric Wieser, Zhangir Azerbayev)

- 28.1.1 Simp-normal forms of the structure fields
- 28.1.2 Algebraic structure inherited from `MultilinearMap`
- 28.1.3 Composition with linear maps
- 28.1.4 Other lemmas from `MultilinearMap`
- 28.1.5 Theorems specific to alternating maps

### 28.2 Currying alternating forms

*Source:* `Mathlib.LinearAlgebra.Alternating.Curry` (88 lines; 2 definitions/instances, 7 results; Eric Wieser)

### 28.3 Exterior product of alternating maps

*Source:* `Mathlib.LinearAlgebra.Alternating.DomCoprod` (256 lines; 4 definitions/instances, 8 results; Eric Wieser)

### 28.4 Uncurrying alternating maps

*Source:* `Mathlib.LinearAlgebra.Alternating.Uncurry.Fin` (202 lines; 2 definitions/instances, 9 results; Yury Kudryashov)

## 29. Basis

### 29.1 Bases

*Source:* `Mathlib.LinearAlgebra.Basis.Defs` (716 lines; 16 definitions/instances, 76 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.2 Lemmas about bilinear maps with a basis over each argument

*Source:* `Mathlib.LinearAlgebra.Basis.Bilinear` (75 lines; 0 definitions/instances, 5 results; Moritz Doll)

### 29.3 Results relating bases and cardinality.

*Source:* `Mathlib.LinearAlgebra.Basis.Cardinality` (141 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Kim Morrison) · *cites* [lazarus1973]

### 29.4 Basic results on bases

*Source:* `Mathlib.LinearAlgebra.Basis.Basic` (339 lines; 6 definitions/instances, 32 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.5 Bases and scalar multiplication

*Source:* `Mathlib.LinearAlgebra.Basis.SMul` (145 lines; 8 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.6 Bases of submodules

*Source:* `Mathlib.LinearAlgebra.Basis.Submodule` (238 lines; 3 definitions/instances, 9 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.7 Bases indexed by `Fin`

*Source:* `Mathlib.LinearAlgebra.Basis.Fin` (148 lines; 5 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Kevin H. Wilson)

### 29.8 Bases for the product of modules

*Source:* `Mathlib.LinearAlgebra.Basis.Prod` (108 lines; 2 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.9 Flag of submodules defined by a basis

*Source:* `Mathlib.LinearAlgebra.Basis.Flag` (167 lines; 2 definitions/instances, 20 results; Yury Kudryashov, Patrick Massot)

### 29.10 Basis from a split exact sequence

*Source:* `Mathlib.LinearAlgebra.Basis.Exact` (153 lines; 1 definitions/instances, 7 results; Christian Merten)

### 29.11 Bases in a vector space

*Source:* `Mathlib.LinearAlgebra.Basis.VectorSpace` (438 lines; 12 definitions/instances, 32 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

### 29.12 Basis of an opposite space

*Source:* `Mathlib.LinearAlgebra.Basis.MulOpposite` (72 lines; 3 definitions/instances, 6 results; Monica Omar)

## 30. Cross products

### 30.1 Cross products

*Source:* `Mathlib.LinearAlgebra.CrossProduct` (193 lines; 2 definitions/instances, 15 results; Martin Dvorak, Kyle Miller, Eric Wieser)

## 31. Linear algebra properties of `FreeAlgebra R X`

### 31.1 Linear algebra properties of `FreeAlgebra R X`

*Source:* `Mathlib.LinearAlgebra.FreeAlgebra` (66 lines; 2 definitions/instances, 2 results; Eric Wieser)

## 32. Tensor Product

### 32.1 Tensor product of modules over commutative semirings

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Defs` (445 lines; 26 definitions/instances, 29 results; Kenny Lau, Mario Carneiro)

### 32.2 Universal property of the tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Basic` (431 lines; 15 definitions/instances, 40 results; Kenny Lau, Mario Carneiro)

### 32.3 Tensor products and linear maps

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Map` (766 lines; 15 definitions/instances, 124 results; Kenny Lau, Mario Carneiro)

### 32.4 Associators and unitors for tensor products of modules over a commutative ring.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Associator` (394 lines; 8 definitions/instances, 43 results; Kenny Lau, Mario Carneiro)

### 32.5 The `A`-module structure on `M ⊗[R] N`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Tower` (923 lines; 26 definitions/instances, 107 results; Kim Morrison, Johan Commelin, Eric Wieser)

- 32.5.1 The base-change of a linear map of `R`-modules to a linear map of `A`-modules

### 32.6 Lifting linear maps from base-changed modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Lift` (77 lines; 2 definitions/instances, 6 results; Kim Morrison, Johan Commelin)

### 32.7 Tensor products of products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Prod` (79 lines; 2 definitions/instances, 4 results; Eric Wieser)

- 32.7.1 Notes

### 32.8 Tensor product and products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Pi` (185 lines; 9 definitions/instances, 10 results; Judith Ludwig, Christian Merten)

- 32.8.1 Notes

### 32.9 Decomposition of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Decomposition` (151 lines; 4 definitions/instances, 12 results; Kenny Lau, Scott Carnahan)

### 32.10 Tensor product with free modules.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Free` (49 lines; 2 definitions/instances, 0 results; Kevin Buzzard, Bryan Wang)

### 32.11 Tensor product and direct limits commute with each other.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.DirectLimit` (128 lines; 6 definitions/instances, 7 results; Jujian Zhang)

### 32.12 Some finiteness results of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Finiteness` (191 lines; 0 definitions/instances, 11 results; Jz Pan)

### 32.13 Interaction between Quotients and Tensor Products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Quotient` (326 lines; 8 definitions/instances, 20 results; Antoine Chambert-Loir, Jujian Zhang)

### 32.14 `MulOpposite` distributes over `⊗`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Opposite` (67 lines; 1 definitions/instances, 4 results; Eric Wieser)

### 32.15 Bases and dimensionality of tensor products of modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Basis` (226 lines; 5 definitions/instances, 22 results; Jakob von Raumer)

### 32.16 Some results on tensor product of submodules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Submodule` (281 lines; 6 definitions/instances, 29 results; Jz Pan)

- 32.16.1 Linear maps induced by multiplication for submodules

### 32.17 Tensor products of projective modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Projective` (46 lines; 1 definitions/instances, 0 results; Andrew Yang)

### 32.18 Some results on tensor product of subalgebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Subalgebra` (256 lines; 6 definitions/instances, 25 results; Jz Pan)

- 32.18.1 Linear maps induced by multiplication for subalgebras

### 32.19 Right-exactness properties of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.RightExactness` (637 lines; 10 definitions/instances, 32 results; Antoine Chambert-Loir) · *cites* [bourbaki1989], [Grillet-1969b]

- 32.19.1 Modules
- 32.19.2 Algebras
- 32.19.3 Note on implementation

### 32.20 Vanishing of elements in a tensor product of two modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Vanishing` (282 lines; 1 definitions/instances, 11 results; Mitchell Lee, Junyan Xu)

### 32.21 Graded tensor products over graded algebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Graded.External` (276 lines; 4 definitions/instances, 19 results; Eric Wieser) · *cites* [bourbaki1989]

### 32.22 Graded tensor products over graded algebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Graded.Internal` (383 lines; 15 definitions/instances, 25 results; Eric Wieser) · *cites* [bourbaki1989]

### 32.23 Connections between `TensorProduct` and `Matrix`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Matrix` (78 lines; 0 definitions/instances, 4 results; Eric Wieser)

## 33. Tensor Algebra

### 33.1 Tensor Algebras

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Basic` (346 lines; 16 definitions/instances, 22 results; Adam Topaz)

- 33.1.1 Theorems

### 33.2 Results about the grading structure of the tensor algebra

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Grading` (69 lines; 2 definitions/instances, 1 results; Eric Wieser)

### 33.3 Tensor algebras as direct sums of tensor powers

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.ToTensorPower` (166 lines; 4 definitions/instances, 14 results; Eric Wieser)

### 33.4 A basis for `TensorAlgebra R M`

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Basis` (101 lines; 5 definitions/instances, 3 results; Eric Wieser)

## 34. Symmetric Algebra

### 34.1 Symmetric Algebras

*Source:* `Mathlib.LinearAlgebra.SymmetricAlgebra.Basic` (259 lines; 13 definitions/instances, 23 results; Raphael Douglas Giles, Zhixuan Dai, Zhenyan Fu, Yiming Fu, Jingting Wang, Eric Wieser)

- 34.1.1 Note

### 34.2 A basis for `SymmetricAlgebra R M`

*Source:* `Mathlib.LinearAlgebra.SymmetricAlgebra.Basis` (113 lines; 5 definitions/instances, 4 results; Raphael Douglas Giles, Zhixuan Dai, Zhenyan Fu, Yiming Fu, Jingting Wang, Eric Wieser)

## 35. Multilinear

### 35.1 Multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Basic` (1502 lines; 55 definitions/instances, 77 results; Sébastien Gouëzel)

### 35.2 Interactions between (dependent) functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Pi` (164 lines; 2 definitions/instances, 8 results; Eric Wieser)

### 35.3 Currying of multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Curry` (381 lines; 13 definitions/instances, 26 results; Sébastien Gouëzel)

- 35.3.1 Currying

### 35.4 Constructions relating multilinear maps and tensor products.

*Source:* `Mathlib.LinearAlgebra.Multilinear.TensorProduct` (112 lines; 4 definitions/instances, 3 results; Eric Wieser)

### 35.5 Interactions between finitely-supported functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.DFinsupp` (293 lines; 4 definitions/instances, 15 results; Eric Wieser, Sophie Morel)

### 35.6 Interactions between finitely-supported functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Finsupp` (74 lines; 1 definitions/instances, 3 results; Daniel Morrison)

### 35.7 Multilinear maps in relation to bases.

*Source:* `Mathlib.LinearAlgebra.Multilinear.Basis` (76 lines; 1 definitions/instances, 3 results; Joseph Myers, Eric Wieser, Daniel Morrison)

### 35.8 Multilinear maps from direct sums

*Source:* `Mathlib.LinearAlgebra.Multilinear.DirectSum` (83 lines; 1 definitions/instances, 4 results; Sophie Morel)

### 35.9 Multilinear maps over finite-dimensional spaces

*Source:* `Mathlib.LinearAlgebra.Multilinear.FiniteDimensional` (73 lines; 2 definitions/instances, 2 results; Oliver Nash)

## 36. Linearly disjoint submodules

### 36.1 Linearly disjoint submodules

*Source:* `Mathlib.LinearAlgebra.LinearDisjoint` (647 lines; 2 definitions/instances, 47 results; Jz Pan)

- 36.1.1 Mathematical background
- 36.1.2 Other main results

## 37. Finite Dimensional

### 37.1 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Defs` (254 lines; 11 definitions/instances, 16 results; Chris Hughes)

### 37.2 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Basic` (675 lines; 17 definitions/instances, 47 results; Chris Hughes)

### 37.3 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Lemmas` (473 lines; 10 definitions/instances, 29 results; Chris Hughes)

## 38. Contractions

### 38.1 Contractions

*Source:* `Mathlib.LinearAlgebra.Contraction` (481 lines; 11 definitions/instances, 45 results; Oliver Nash, Antoine Labelle)

## 39. The coevaluation map on finite-dimensional vector spaces

### 39.1 The coevaluation map on finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.Coevaluation` (100 lines; 1 definitions/instances, 3 results; Jakob von Raumer)

## 40. General Linear Group

### 40.1 The general linear group of linear maps

*Source:* `Mathlib.LinearAlgebra.GeneralLinearGroup.Basic` (148 lines; 5 definitions/instances, 14 results; Johan Commelin)

### 40.2 Algebra isomorphisms between endomorphisms of projective modules are inner

*Source:* `Mathlib.LinearAlgebra.GeneralLinearGroup.AlgEquiv` (74 lines; 0 definitions/instances, 3 results; Monica Omar)

## 41. Bilinear Form

### 41.1 Isometric linear maps

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Isometry` (144 lines; 10 definitions/instances, 9 results; Sahan Wijetunga)

### 41.2 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Basic` (156 lines; 4 definitions/instances, 22 results; Andreas Swerdlow, Kexing Ying)

### 41.3 Bilinear form and linear maps

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Hom` (317 lines; 10 definitions/instances, 33 results; Andreas Swerdlow, Kexing Ying)

### 41.4 Isometric equivalences with respect to bilinear forms

*Source:* `Mathlib.LinearAlgebra.BilinearForm.IsometryEquiv` (137 lines; 10 definitions/instances, 5 results; Sahan Wijetunga)

### 41.5 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Properties` (480 lines; 10 definitions/instances, 65 results; Andreas Swerdlow, Kexing Ying)

- 41.5.1 Reflexivity, symmetry, and alternativity
- 41.5.2 Positive semidefinite bilinear forms

### 41.6 Dual submodule with respect to a bilinear form.

*Source:* `Mathlib.LinearAlgebra.BilinearForm.DualLattice` (152 lines; 3 definitions/instances, 8 results; Andrew Yang)

- 41.6.1 Main definitions and results

### 41.7 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Orthogonal` (333 lines; 2 definitions/instances, 36 results; Andreas Swerdlow, Kexing Ying)

### 41.8 The bilinear form on a tensor product

*Source:* `Mathlib.LinearAlgebra.BilinearForm.TensorProduct` (205 lines; 7 definitions/instances, 13 results; Eric Wieser)

## 42. Span

### 42.1 The span of a set of vectors, as a submodule

*Source:* `Mathlib.LinearAlgebra.Span.Defs` (725 lines; 6 definitions/instances, 101 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 42.2 The span of a set of vectors, as a submodule

*Source:* `Mathlib.LinearAlgebra.Span.Basic` (950 lines; 8 definitions/instances, 122 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 42.3 The interaction of linear span and tensor product for mixed scalars.

*Source:* `Mathlib.LinearAlgebra.Span.TensorProduct` (119 lines; 3 definitions/instances, 7 results; Oliver Nash)

## 43. The Unitary Group

### 43.1 The Unitary Group

*Source:* `Mathlib.LinearAlgebra.UnitaryGroup` (370 lines; 15 definitions/instances, 38 results; Shing Tak Lam)

- 43.1.1 Statements which hold over non-commutative rings.

## 44. Affine Space

### 44.1 Affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Defs` (50 lines; 0 definitions/instances, 0 results; Joseph Myers)

### 44.2 Affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Defs` (1266 lines; 27 definitions/instances, 157 results; Joseph Myers)

### 44.3 Affine maps

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineMap` (962 lines; 44 definitions/instances, 121 results; Joseph Myers)

- 44.3.1 Definition of `AffineMap.lineMap` and lemmas about it

### 44.4 Affine equivalences

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineEquiv` (786 lines; 31 definitions/instances, 99 results; Yury Kudryashov)

### 44.5 Midpoint of a segment

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Midpoint` (275 lines; 2 definitions/instances, 44 results; Yury Kudryashov)

### 44.6 Affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Basic` (1105 lines; 14 definitions/instances, 133 results; Joseph Myers)

### 44.7 Slope of a function

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Slope` (182 lines; 1 definitions/instances, 27 results; Yury Kudryashov)

### 44.8 Range of affine maps

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Range` (97 lines; 3 definitions/instances, 10 results; Olivia Röhrig)

### 44.9 Affine combinations of points

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Combination` (957 lines; 7 definitions/instances, 89 results; Joseph Myers)

### 44.10 Midpoint of a segment for characteristic zero

*Source:* `Mathlib.LinearAlgebra.AffineSpace.MidpointZero` (56 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 44.11 Pointwise instances on `AffineSubspace`s

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Pointwise` (159 lines; 4 definitions/instances, 17 results; Hanting Zhang)

### 44.12 Affine map restrictions

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Restrict` (124 lines; 3 definitions/instances, 8 results; Paul Reichert)

### 44.13 Centroid of a Finite Set of Points in Affine Space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Centroid` (255 lines; 3 definitions/instances, 25 results; Joseph Myers)

### 44.14 Ordered modules as affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Ordered` (336 lines; 0 definitions/instances, 48 results; Yury Kudryashov)

- 44.14.1 Monotonicity of `lineMap`
- 44.14.2 Convexity and slope

### 44.15 Homogenization of an affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Homogenization` (414 lines; 16 definitions/instances, 46 results; Attila Gáspár) · *cites* [Gracia2008]

### 44.16 Affine independence

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Independent` (1152 lines; 2 definitions/instances, 100 results; Joseph Myers)

### 44.17 Simplex in affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Simplex.Basic` (728 lines; 14 definitions/instances, 77 results; Joseph Myers)

### 44.18 Shifting an affine subspace towards a point

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Shift` (273 lines; 1 definitions/instances, 15 results; Weiyi Wang)

### 44.19 Ceva's theorem.

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Ceva` (213 lines; 0 definitions/instances, 5 results; Joseph Myers)

### 44.20 Affine bases and barycentric coordinates

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Basis` (398 lines; 17 definitions/instances, 36 results; Oliver Nash)

- 44.20.1 The construction

### 44.21 Centroid of a simplex in affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Simplex.Centroid` (598 lines; 4 definitions/instances, 50 results; Joseph Myers, Chu Zheng)

### 44.22 Dimension

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Dimension` (233 lines; 2 definitions/instances, 29 results; Xavier Allamigeon, Arne Kuhrs, Louis Theran, Vlad Tsyrklevich, Juni Vogt)

- 44.22.1 (Finite) Dimension of an affine subspace

### 44.23 Finite-dimensional subspaces of affine spaces.

*Source:* `Mathlib.LinearAlgebra.AffineSpace.FiniteDimensional` (984 lines; 16 definitions/instances, 86 results; Joseph Myers)

### 44.24 Matrix results for barycentric co-ordinates

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Matrix` (173 lines; 1 definitions/instances, 11 results; Oliver Nash)

## 45. Vandermonde matrix

### 45.1 Vandermonde matrix

*Source:* `Mathlib.LinearAlgebra.Vandermonde` (329 lines; 3 definitions/instances, 28 results; Anne Baanen, Peter Nelson)

## 46. Lagrange interpolation

### 46.1 Lagrange interpolation

*Source:* `Mathlib.LinearAlgebra.Lagrange` (707 lines; 6 definitions/instances, 76 results; Kenny Lau, Wrenna Robson)

## 47. Perfect Pairing

### 47.1 Perfect pairings

*Source:* `Mathlib.LinearAlgebra.PerfectPairing.Basic` (278 lines; 9 definitions/instances, 29 results; Oliver Nash, Yaël Dillies)

### 47.2 Restriction to submodules and restriction of scalars for perfect pairings.

*Source:* `Mathlib.LinearAlgebra.PerfectPairing.Restrict` (274 lines; 0 definitions/instances, 10 results; Oliver Nash) · *cites* [bourbaki1989]

## 48. Trace of a linear map

### 48.1 Trace of a linear map

*Source:* `Mathlib.LinearAlgebra.Trace` (416 lines; 2 definitions/instances, 41 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Antoine Labelle)

## 49. Linear maps of modules with coefficients in a principal ideal domain

### 49.1 Linear maps of modules with coefficients in a principal ideal domain

*Source:* `Mathlib.LinearAlgebra.PID` (54 lines; 0 definitions/instances, 1 results; Oliver Nash)

## 50. Unimodular elements and completion to a basis

### 50.1 Unimodular elements and completion to a basis

*Source:* `Mathlib.LinearAlgebra.Unimodular` (118 lines; 1 definitions/instances, 6 results; Xavier Roblot) · *cites* [lam_2006]

## 51. Determinant of families of vectors

### 51.1 Determinant of families of vectors

*Source:* `Mathlib.LinearAlgebra.Determinant` (838 lines; 9 definitions/instances, 87 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 51.1.1 Determinant of a linear map

## 52. Orientations of modules

### 52.1 Orientations of modules

*Source:* `Mathlib.LinearAlgebra.Orientation` (422 lines; 9 definitions/instances, 32 results; Joseph Myers)

## 53. Charpoly

### 53.1 Characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Charpoly.Basic` (143 lines; 1 definitions/instances, 14 results; Riccardo Brasca)

### 53.2 Characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Charpoly.ToMatrix` (100 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

### 53.3 The characteristic polynomial of base change

*Source:* `Mathlib.LinearAlgebra.Charpoly.BaseChange` (56 lines; 0 definitions/instances, 4 results; Andrew Yang)

## 54. The special linear group of a module

### 54.1 The special linear group of a module

*Source:* `Mathlib.LinearAlgebra.SpecialLinearGroup` (581 lines; 21 definitions/instances, 40 results; Antoine Chambert-Loir)

## 55. Sesquilinear Form

### 55.1 Sesquilinear maps

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Basic` (905 lines; 17 definitions/instances, 83 results; Andreas Swerdlow)

- 55.1.1 Orthogonal vectors
- 55.1.2 Reflexive bilinear maps
- 55.1.3 Symmetric bilinear forms
- 55.1.4 Positive semidefinite sesquilinear forms
- 55.1.5 Alternating bilinear maps
- 55.1.6 Adjoint pairs
- 55.1.7 Self-adjoint pairs
- 55.1.8 Nondegenerate bilinear maps

### 55.2 Orthogonal complement

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Orthogonal` (267 lines; 1 definitions/instances, 35 results; Moritz Doll, Christopher Hoskin, Martin Winter)

- 55.2.1 The orthogonal complement

### 55.3 Sesquilinear forms over a star ring

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Star` (72 lines; 0 definitions/instances, 5 results; Etienne Marion)

## 56. Dual

### 56.1 Dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Defs` (504 lines; 15 definitions/instances, 61 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

- 56.1.1 Notes

### 56.2 Bases of dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Basis` (311 lines; 8 definitions/instances, 36 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

### 56.3 Dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Lemmas` (1155 lines; 27 definitions/instances, 98 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

### 56.4 Base change for the dual of a module

*Source:* `Mathlib.LinearAlgebra.Dual.BaseChange` (137 lines; 5 definitions/instances, 7 results; Antoine Chambert-Loir)

## 57. Dimension

### 57.1 Dimension of modules and vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.Basic` (501 lines; 2 definitions/instances, 52 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

### 57.2 Finite dimension of vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.Finrank` (154 lines; 1 definitions/instances, 16 results; Chris Hughes, Anne Baanen)

### 57.3 Dimension of trivial modules

*Source:* `Mathlib.LinearAlgebra.Dimension.Subsingleton` (35 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Kim Morrison, Eric Wieser, Junyan Xu, Andrew Yang)

### 57.4 Lemmas about rank and `finrank` in rings satisfying strong rank condition.

*Source:* `Mathlib.LinearAlgebra.Dimension.StrongRankCondition` (674 lines; 5 definitions/instances, 60 results; Kim Morrison) · *cites* [lazarus1973]

- 57.4.1 Additional definition

### 57.5 Rank of free modules

*Source:* `Mathlib.LinearAlgebra.Dimension.Free` (435 lines; 8 definitions/instances, 40 results; Riccardo Brasca)

### 57.6 Rank of various constructions

*Source:* `Mathlib.LinearAlgebra.Dimension.Constructions` (656 lines; 3 definitions/instances, 79 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison, Chris Hughes, Anne Baanen)

### 57.7 Conditions for rank to be finite

*Source:* `Mathlib.LinearAlgebra.Dimension.Finite` (552 lines; 2 definitions/instances, 62 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

### 57.8 Some results on free modules over rings satisfying strong rank condition

*Source:* `Mathlib.LinearAlgebra.Dimension.FreeAndStrongRankCondition` (299 lines; 1 definitions/instances, 25 results; Jz Pan)

### 57.9 Bases of modules and the Orzech property

*Source:* `Mathlib.LinearAlgebra.Dimension.OrzechProperty` (84 lines; 3 definitions/instances, 5 results; Anne Baanen, Junyan Xu)

### 57.10 The rank nullity theorem

*Source:* `Mathlib.LinearAlgebra.Dimension.RankNullity` (304 lines; 2 definitions/instances, 28 results; Andrew Yang)

### 57.11 The rank of a linear map

*Source:* `Mathlib.LinearAlgebra.Dimension.LinearMap` (145 lines; 1 definitions/instances, 12 results; Johannes Hölzl)

### 57.12 Erdős-Kaplansky theorem

*Source:* `Mathlib.LinearAlgebra.Dimension.ErdosKaplansky` (144 lines; 0 definitions/instances, 8 results; Junyan Xu)

### 57.13 Dimension of vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.DivisionRing` (199 lines; 1 definitions/instances, 11 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen,)

### 57.14 Rank and torsion

*Source:* `Mathlib.LinearAlgebra.Dimension.Torsion.Basic` (50 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 57.15 Results relating rank and torsion.

*Source:* `Mathlib.LinearAlgebra.Dimension.Torsion.Finite` (43 lines; 0 definitions/instances, 4 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

### 57.16 Rank of localization

*Source:* `Mathlib.LinearAlgebra.Dimension.Localization` (324 lines; 1 definitions/instances, 21 results; Andrew Yang) · *cites* [cohn_1995], [lam_1999]

### 57.17 Rank theorems over domains

*Source:* `Mathlib.LinearAlgebra.Dimension.Domain` (247 lines; 0 definitions/instances, 12 results; Albert Smith)

## 58. Exterior Algebra

### 58.1 Exterior Algebras

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Basic` (540 lines; 13 definitions/instances, 49 results; Zhangir Azerbayev, Adam Topaz, Eric Wieser)

- 58.1.1 Theorems

### 58.2 Results about the grading structure of the exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Grading` (117 lines; 5 definitions/instances, 6 results; Eric Wieser)

### 58.3 Extending an alternating map to the exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.OfAlternating` (158 lines; 3 definitions/instances, 9 results; Eric Wieser)

### 58.4 Exterior algebra of product module

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Product` (126 lines; 4 definitions/instances, 9 results; Nailin Guan)

### 58.5 Base change of exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.BaseChange` (115 lines; 5 definitions/instances, 7 results; Nailin Guan)

### 58.6 Basis for `ExteriorAlgebra`

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Basis` (69 lines; 2 definitions/instances, 6 results; Daniel Morrison)

## 59. Exterior Power

### 59.1 Exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Basic` (477 lines; 11 definitions/instances, 34 results; Sophie Morel, Joël Riou)

### 59.2 Base change of exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.BaseChange` (130 lines; 6 definitions/instances, 8 results; Nailin Guan)

### 59.3 The pairing between the exterior power of the dual and the exterior power

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Pairing` (140 lines; 3 definitions/instances, 5 results; Joël Riou, Sophie Morel)

### 59.4 Constructs a basis for exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Basis` (216 lines; 4 definitions/instances, 16 results; Sophie Morel, Daniel Morrison)

- 59.4.1 Freeness and dimension of `⋀[R]^n M`.

### 59.5 Bilinear forms on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.BilinForm` (50 lines; 1 definitions/instances, 2 results; Oliver Nash, Kirill Kondrashov)

- 59.5.1 Main definitions / results:

### 59.6 Wedge pairing on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.WedgePairing` (144 lines; 4 definitions/instances, 7 results; Kirill Kondrashov, Oliver Nash)

- 59.6.1 Main definitions and statements

### 59.7 Orientations and volume forms on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Orientation` (77 lines; 2 definitions/instances, 3 results; Kirill Kondrashov, Oliver Nash)

### 59.8 Hodge star on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.HodgeStar` (68 lines; 2 definitions/instances, 1 results; Kirill Kondrashov, Oliver Nash)

- 59.8.1 Main definitions and statements

## 60. Complex

### 60.1 Complex number as a vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.Module` (663 lines; 27 definitions/instances, 69 results; Alexander Bentkamp, Sébastien Gouëzel, Eric Wieser)

### 60.2 Complex number as a finite-dimensional vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.FiniteDimensional` (85 lines; 2 definitions/instances, 9 results; Alexander Bentkamp, Sébastien Gouëzel, Eric Wieser)

### 60.3 Determinants of maps in the complex numbers as a vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.Determinant` (37 lines; 0 definitions/instances, 2 results; Joseph Myers)

### 60.4 The standard orientation on `ℂ`.

*Source:* `Mathlib.LinearAlgebra.Complex.Orientation` (31 lines; 1 definitions/instances, 0 results; Heather Macbeth)

## 61. Center of the algebra of linear endomorphisms

### 61.1 Center of the algebra of linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Center` (233 lines; 0 definitions/instances, 5 results; Antoine Chambert-Loir)

## 62. Transvection

### 62.1 Transvections in a module

*Source:* `Mathlib.LinearAlgebra.Transvection.Basic` (691 lines; 5 definitions/instances, 54 results; Antoine Chambert-Loir)

- 62.1.1 Note on terminology

### 62.2 Dilatransvections generate the special linear group

*Source:* `Mathlib.LinearAlgebra.Transvection.Generation` (499 lines; 2 definitions/instances, 18 results; Antoine Chambert-Loir) · *cites* [dieudonne-1955]

## 63. Jordan-Chevalley-Dunford decomposition

### 63.1 Jordan-Chevalley-Dunford decomposition

*Source:* `Mathlib.LinearAlgebra.JordanChevalley` (107 lines; 0 definitions/instances, 3 results; Oliver Nash)

- 63.1.1 Main definitions / results:

## 64. Eigenspace

### 64.1 Eigenvectors and eigenvalues

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Basic` (944 lines; 18 definitions/instances, 101 results; Alexander Bentkamp) · *cites* [axler2024]

### 64.2 Eigenvalues, Eigenvectors and Spectrum for Matrices

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Matrix` (181 lines; 0 definitions/instances, 19 results; Jon Bannon, Jireh Loreaux)

### 64.3 Eigenspaces of continuous linear maps

*Source:* `Mathlib.LinearAlgebra.Eigenspace.ContinuousLinearMap` (38 lines; 2 definitions/instances, 0 results; Thomas Browning)

### 64.4 Eigenvalues are the roots of the minimal polynomial.

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Minpoly` (159 lines; 2 definitions/instances, 10 results; Alexander Bentkamp)

### 64.5 Results on the eigenvalue 0

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Zero` (219 lines; 0 definitions/instances, 11 results; Johan Commelin)

### 64.6 Triangularizable linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Triangularizable` (244 lines; 1 definitions/instances, 6 results; Alexander Bentkamp) · *cites* [axler2024]

- 64.6.1 Main definitions / results

### 64.7 Simultaneous eigenvectors and eigenvalues for families of endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Pi` (206 lines; 0 definitions/instances, 8 results; Oliver Nash)

- 64.7.1 Main definitions and statements

### 64.8 Eigenvalues are the roots of the characteristic polynomial.

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Charpoly` (67 lines; 0 definitions/instances, 4 results; Lawrence Wu)

### 64.9 Eigenspaces of semisimple linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Semisimple` (118 lines; 0 definitions/instances, 7 results; Oliver Nash)

- 64.9.1 Main definitions / results

## 65. Clifford Algebra

### 65.1 Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Basic` (425 lines; 13 definitions/instances, 34 results; Eric Wieser, Utensil Song)

- 65.1.1 Theorems

### 65.2 Results about the grading structure of the clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Grading` (222 lines; 4 definitions/instances, 13 results; Eric Wieser)

### 65.3 Conjugations

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Conjugation` (319 lines; 6 definitions/instances, 38 results; Eric Wieser)

- 65.3.1 Statements about conjugations of products of lists
- 65.3.2 Statements about `Submodule.map` and `Submodule.comap`
- 65.3.3 Related properties of the even and odd submodules

### 65.4 Recursive computation rules for the Clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Fold` (214 lines; 4 definitions/instances, 19 results; Eric Wieser)

- 65.4.1 Versions with extra state

### 65.5 Star structure on `CliffordAlgebra`

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Star` (67 lines; 1 definitions/instances, 5 results; Eric Wieser)

### 65.6 The universal property of the even subalgebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Even` (255 lines; 9 definitions/instances, 10 results; Eric Wieser)

### 65.7 Isomorphisms with the even subalgebra of a Clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.EvenEquiv` (251 lines; 8 definitions/instances, 18 results; Eric Wieser)

- 65.7.1 Constructions needed for `CliffordAlgebra.equivEven`
- 65.7.2 Constructions needed for `CliffordAlgebra.evenEquivEvenNeg`

### 65.8 Clifford algebras of a direct sum of two vector spaces

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Prod` (173 lines; 3 definitions/instances, 9 results; Eric Wieser)

### 65.9 Contraction in Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Contraction` (362 lines; 8 definitions/instances, 35 results; Eric Wieser) · *cites* [grinberg_clifford_2016], [bourbaki2007]

### 65.10 Results about inverses in Clifford algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Inversion` (78 lines; 2 definitions/instances, 6 results; Eric Wieser)

### 65.11 The Pin group and the Spin group

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.SpinGroup` (415 lines; 13 definitions/instances, 45 results; Jiale Miao, Utensil Song, Eric Wieser) · *cites* [fulton2004]

### 65.12 Other constructions isomorphic to Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Equivs` (370 lines; 13 definitions/instances, 27 results; Eric Wieser)

- 65.12.1 Rings
- 65.12.2 Complex numbers
- 65.12.3 Quaternion algebras
- 65.12.4 Dual numbers
- 65.12.5 The clifford algebra isomorphic to a ring
- 65.12.6 The clifford algebra isomorphic to the complex numbers
- 65.12.7 The clifford algebra isomorphic to the quaternions
- 65.12.8 The clifford algebra isomorphic to the dual numbers

### 65.13 The base change of a clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.BaseChange` (189 lines; 4 definitions/instances, 12 results; Eric Wieser)

### 65.14 Category-theoretic interpretations of `CliffordAlgebra`

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.CategoryTheory` (36 lines; 1 definitions/instances, 0 results; Eric Wieser)

## 66. Projectivization

### 66.1 Projective Spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Basic` (267 lines; 12 definitions/instances, 22 results; Adam Topaz)

- 66.1.1 Constructing terms of `ℙ K V`.
- 66.1.2 Other definitions

### 66.2 Independence in Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Independence` (122 lines; 2 definitions/instances, 8 results; Michael Blyth)

- 66.2.1 Future Work

### 66.3 Subspaces of Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Subspace` (296 lines; 11 definitions/instances, 23 results; Michael Blyth)

### 66.4 Collinearity in Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Collinear` (123 lines; 1 definitions/instances, 10 results; Edison Xie, Bhavik Mehta)

### 66.5 Cardinality of projective spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Cardinality` (133 lines; 4 definitions/instances, 6 results; Judith Ludwig, Christian Merten)

### 66.6 Dot Product and Cross Product on Projective Spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Constructions` (140 lines; 2 definitions/instances, 15 results; Thomas Browning)

### 66.7 Group actions on projectivization

*Source:* `Mathlib.LinearAlgebra.Projectivization.Action` (261 lines; 12 definitions/instances, 8 results; David Loeffler, Antoine Chambert-Loir)

### 66.8 Stabilizer of a line in PSL(n, F)

*Source:* `Mathlib.LinearAlgebra.Projectivization.PSL.Stabilizer` (144 lines; 2 definitions/instances, 8 results; Edison Xie)

### 66.9 PSL2

*Source:* `Mathlib.LinearAlgebra.Projectivization.PSL.PSL2` (142 lines; 2 definitions/instances, 9 results; Edison Xie)

> ⚠ no module docstring — this section has no source narrative to start from.

## 67. The Symplectic Group

### 67.1 The Symplectic Group

*Source:* `Mathlib.LinearAlgebra.SymplecticGroup` (395 lines; 6 definitions/instances, 25 results; Matej Penciak, Moritz Doll, Fabien Clery, Seed Prover, Huanyu Zheng)

## 68. Quadratic Form

### 68.1 Quadratic maps

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Basic` (1438 lines; 55 definitions/instances, 121 results; Anne Baanen, Kexing Ying, Eric Wieser) · *cites* [izhakian2016]

- 68.1.1 Associated bilinear maps
- 68.1.2 Orthogonality
- 68.1.3 Quadratic forms and matrices

### 68.2 Isometric linear maps

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Isometry` (134 lines; 10 definitions/instances, 9 results; Eric Wieser)

### 68.3 Isometric equivalences with respect to quadratic forms

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.IsometryEquiv` (218 lines; 14 definitions/instances, 12 results; Kexing Ying, Eric Wieser)

### 68.4 Quadratic form on product and pi types

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Prod` (375 lines; 12 definitions/instances, 28 results; Eric Wieser)

### 68.5 The radical of a quadratic form

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Radical` (203 lines; 3 definitions/instances, 14 results; David Loeffler) · *cites* [elman-karpenko-merkurjev-2008]

### 68.6 Constructing a bilinear map from a quadratic map, given a basis

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Basis` (155 lines; 2 definitions/instances, 11 results; Eric Wieser)

### 68.7 Signature of a quadratic form

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Signature` (256 lines; 2 definitions/instances, 22 results; David Loeffler)

- 68.7.1 Main results and definitions
- 68.7.2 Acknowledgements

### 68.8 Real quadratic forms

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Real` (97 lines; 1 definitions/instances, 4 results; Anne Baanen, Kexing Ying, Eric Wieser)

### 68.9 Quadratic form structures related to `Module.Dual`

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Dual` (194 lines; 5 definitions/instances, 4 results; Eric Wieser) · *cites* [hyman1973], [serre1965]

### 68.10 The quadratic form on a tensor product

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct` (177 lines; 5 definitions/instances, 9 results; Eric Wieser)

### 68.11 Linear equivalences of tensor products as isometries

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct.Isometries` (218 lines; 5 definitions/instances, 19 results; Eric Wieser)

### 68.12 Quadratic forms over an algebraically closed field

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.AlgClosed` (70 lines; 2 definitions/instances, 2 results; Anne Baanen, Kexing Ying, Eric Wieser)

### 68.13 The category of quadratic modules

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat` (167 lines; 11 definitions/instances, 13 results; Eric Wieser)

### 68.14 The monoidal category structure on quadratic R-modules

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Monoidal` (154 lines; 4 definitions/instances, 12 results; Eric Wieser)

### 68.15 The monoidal structure on `QuadraticModuleCat` is symmetric.

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Symmetric` (49 lines; 3 definitions/instances, 0 results; Eric Wieser)

## 69. Free Module

### 69.1 Free modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Basic` (208 lines; 12 definitions/instances, 13 results; Riccardo Brasca)

### 69.2 Finite and free modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Basic` (58 lines; 2 definitions/instances, 1 results; Riccardo Brasca)

### 69.3 Free modules over PID

*Source:* `Mathlib.LinearAlgebra.FreeModule.PID` (719 lines; 18 definitions/instances, 23 results; Anne Baanen)

### 69.4 Strong rank condition for commutative rings

*Source:* `Mathlib.LinearAlgebra.FreeModule.StrongRankCondition` (41 lines; 1 definitions/instances, 0 results; Riccardo Brasca) · *cites* [orzech1971], [djokovic1973], [ribenboim1971]

### 69.5 Index of submodules of free ℤ-modules (considered as an `AddSubgroup`).

*Source:* `Mathlib.LinearAlgebra.FreeModule.Int` (215 lines; 0 definitions/instances, 6 results; Joseph Myers)

### 69.6 Finite and free modules using matrices

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Matrix` (114 lines; 6 definitions/instances, 6 results; Riccardo Brasca)

### 69.7 Quotient of submodules of full rank in free finite modules over PIDs

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Quotient` (134 lines; 3 definitions/instances, 3 results; Anne Baanen, Xavier Roblot)

### 69.8 Ideals in free modules over PIDs

*Source:* `Mathlib.LinearAlgebra.FreeModule.IdealQuotient` (68 lines; 3 definitions/instances, 2 results; Anne Baanen)

### 69.9 Determinants in free (finite) modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Determinant` (34 lines; 0 definitions/instances, 1 results; Anne Baanen, Alex J. Best)

### 69.10 Cardinal of quotient of free finite `ℤ`-modules by submodules of full rank

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.CardQuotient` (126 lines; 0 definitions/instances, 5 results; Anne Baanen, Alex J. Best, Xavier Roblot)

### 69.11 Norms on free modules over principal ideal domains

*Source:* `Mathlib.LinearAlgebra.FreeModule.Norm` (72 lines; 1 definitions/instances, 2 results; Junyan Xu)

### 69.12 Quotienting out a free `ℤ`-module

*Source:* `Mathlib.LinearAlgebra.FreeModule.ModN` (120 lines; 8 definitions/instances, 3 results; Yaël Dillies)

## 70. Matrix

### 70.1 Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Defs` (790 lines; 56 definitions/instances, 110 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

### 70.2 Array representation of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Array` (84 lines; 2 definitions/instances, 6 results; Paul Cadman)

### 70.3 Matrices in prime characteristic

*Source:* `Mathlib.LinearAlgebra.Matrix.CharP` (42 lines; 3 definitions/instances, 0 results; Aaron Anderson)

### 70.4 Actions by matrices on vectors through `*ᵥ` and `ᵥ*`, cast as `Module`s

*Source:* `Mathlib.LinearAlgebra.Matrix.Action` (81 lines; 8 definitions/instances, 3 results; Eric Wieser)

- 70.4.1 `*ᵥ` as a left-module
- 70.4.2 `*ᵥ` as a right-module

### 70.5 Orthogonal

*Source:* `Mathlib.LinearAlgebra.Matrix.Orthogonal` (80 lines; 2 definitions/instances, 6 results; Lu-Ming Zhang)

### 70.6 Lemmas on integer matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Integer` (172 lines; 2 definitions/instances, 26 results; David Loeffler)

- 70.6.1 Main definitions and results
- 70.6.2 Casts
- 70.6.3 Denominator of a rational matrix
- 70.6.4 Compatibility with `map`
- 70.6.5 Casts from scalar types

### 70.7 A division-free determinant algorithm

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Defs` (177 lines; 6 definitions/instances, 11 results; Paul Cadman) · *cites* [bird2011]

- 70.7.1 Main lemmas

### 70.8 Irreducibility and primitivity of nonnegative matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Irreducible.Defs` (243 lines; 4 definitions/instances, 6 results; Matteo Cipollina) · *cites* [seneta2006]

- 70.8.1 Transposition

### 70.9 One by one matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Unique` (65 lines; 5 definitions/instances, 0 results; Yunzhou Xie)

### 70.10 Mₙ(R)-module structure on `Mⁿ`

*Source:* `Mathlib.LinearAlgebra.Matrix.Module` (118 lines; 1 definitions/instances, 10 results; Yunzhou Xie)

### 70.11 Matrices over star rings.

*Source:* `Mathlib.LinearAlgebra.Matrix.ConjTranspose` (481 lines; 10 definitions/instances, 72 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

### 70.12 Extra lemmas about invertible matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Invertible` (254 lines; 7 definitions/instances, 18 results; Eric Wieser, Ahmad Alkhalawi)

### 70.13 Row and column matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.RowCol` (468 lines; 4 definitions/instances, 73 results; Anne Baanen, Eric Wieser)

- 70.13.1 Updating rows and columns

### 70.14 Permanent of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Permanent` (118 lines; 1 definitions/instances, 14 results; Moritz Firsching)

### 70.15 Symmetric matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Symmetric` (191 lines; 2 definitions/instances, 32 results; Lu-Ming Zhang)

### 70.16 Circulant matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Circulant` (190 lines; 1 definitions/instances, 27 results; Lu-Ming Zhang)

### 70.17 Dot product of two vectors

*Source:* `Mathlib.LinearAlgebra.Matrix.DotProduct` (181 lines; 1 definitions/instances, 24 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.18 Bundled versions of multiplication for matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Bilinear` (200 lines; 3 definitions/instances, 14 results; Eric Wieser)

### 70.19 Nonsingular inverses over semirings

*Source:* `Mathlib.LinearAlgebra.Matrix.SemiringInverse` (406 lines; 5 definitions/instances, 51 results; Thomas Browning)

### 70.20 Matrices of dual numbers are isomorphic to dual numbers over matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.DualNumber` (45 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 70.21 Matrix and vector notation

*Source:* `Mathlib.LinearAlgebra.Matrix.Notation` (539 lines; 1 definitions/instances, 65 results; Anne Baanen, Eric Wieser)

- 70.21.1 Examples

### 70.22 Trace of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Trace` (325 lines; 3 definitions/instances, 44 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 70.22.1 Special cases for `Fin n` for low values of `n`

### 70.23 Hadamard product of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hadamard` (206 lines; 1 definitions/instances, 32 results; Lu-Ming Zhang)

### 70.24 Standard basis on matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.StdBasis` (72 lines; 3 definitions/instances, 2 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.25 Ideals in a matrix ring

*Source:* `Mathlib.LinearAlgebra.Matrix.Ideal` (364 lines; 6 definitions/instances, 29 results; Jujian Zhang, Wojciech Nawrocki)

- 70.25.1 Left ideals in a matrix semiring
- 70.25.2 Jacobson radicals of left ideals in a matrix ring
- 70.25.3 Two-sided ideals in a matrix ring
- 70.25.4 Jacobson radicals of two-sided ideals in a matrix ring

### 70.26 Linear maps and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ToLin` (1306 lines; 30 definitions/instances, 151 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 70.26.1 Issues
- 70.26.2 Bilinear versions of matrix products

### 70.27 Dual space, linear maps and matrices.

*Source:* `Mathlib.LinearAlgebra.Matrix.Dual` (59 lines; 1 definitions/instances, 2 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.28 Determinant of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Basic` (857 lines; 3 definitions/instances, 90 results; Kenny Lau, Chris Hughes, Anne Baanen)

- 70.28.1 `det_zero` section
- 70.28.2 `det_eq` section

### 70.29 Totally nonnegative matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyNonneg` (118 lines; 1 definitions/instances, 12 results; Yaël Dillies)

### 70.30 Changing the index type of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Reindex` (339 lines; 5 definitions/instances, 43 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Snir Broshi)

### 70.31 Absolute values and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.AbsoluteValue` (78 lines; 0 definitions/instances, 3 results; Anne Baanen)

### 70.32 Transvections

*Source:* `Mathlib.LinearAlgebra.Matrix.Transvection` (747 lines; 9 definitions/instances, 45 results; Sébastien Gouëzel)

- 70.32.1 Main definitions and results
- 70.32.2 Reducing matrices by left and right multiplication by transvections

### 70.33 Correctness of Bird's determinant algorithm

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Correctness` (308 lines; 4 definitions/instances, 19 results; Paul Cadman) · *cites* [bird2011]

- 70.33.1 Correspondence with the paper
- 70.33.2 Decomposition `S_{p+1}(βᵢ) = { kα | k ∈ βᵢ, α ∈ S_p(β_k) }`
- 70.33.3 Equations (2) and (3): substituting the induction hypothesis
- 70.33.4 Equation (5): first-column Laplace expansion
- 70.33.5 Comparing equations (3) and (5): reindex by sorted insert/delete
- 70.33.6 Bird's Equation (1)
- 70.33.7 instantiating equation (1) to prove Theorem 1

### 70.34 Miscellaneous results about determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Misc` (102 lines; 0 definitions/instances, 4 results; Xavier Roblot)

### 70.35 Totally unimodular matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyUnimodular` (209 lines; 1 definitions/instances, 18 results; Martin Dvorak, Vladimir Kolmogorov, Ivan Sergeev, Bhavik Mehta)

### 70.36 Invertible matrices over a ring with invariant basis number are square.

*Source:* `Mathlib.LinearAlgebra.Matrix.InvariantBasisNumber` (104 lines; 5 definitions/instances, 6 results; Kim Morrison) · *cites* [lam_1999]

### 70.37 Kronecker product of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Kronecker` (584 lines; 6 definitions/instances, 72 results; Filippo A. E. Nuccio, Eric Wieser)

- 70.37.1 Specializations
- 70.37.2 Specialization to `Matrix.kroneckerMap (*)`
- 70.37.3 Specialization to `Matrix.kroneckerMap (⊗ₜ)`

### 70.38 Matrices of polynomials and polynomials of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Polynomial` (101 lines; 0 definitions/instances, 4 results; Yakov Pechersky)

### 70.39 Vectorization of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Vec` (200 lines; 1 definitions/instances, 28 results; Eric Wieser)

### 70.40 Diagonal matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.IsDiag` (180 lines; 1 definitions/instances, 25 results; Lu-Ming Zhang)

### 70.41 Matrices of multivariate polynomials

*Source:* `Mathlib.LinearAlgebra.Matrix.MvPolynomial` (87 lines; 1 definitions/instances, 6 results; Eric Wieser)

### 70.42 Bases and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Basis` (284 lines; 3 definitions/instances, 28 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.43 Cramer's rule and adjugate matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Adjugate` (521 lines; 3 definitions/instances, 52 results; Anne Baanen)

- 70.43.1 `cramer` section
- 70.43.2 `adjugate` section

### 70.44 Matrices associated with non-degenerate bilinear forms

*Source:* `Mathlib.LinearAlgebra.Matrix.Nondegenerate` (422 lines; 3 definitions/instances, 56 results; Anne Baanen)

### 70.45 The finite-dimensional space of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.FiniteDimensional` (68 lines; 3 definitions/instances, 0 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.46 Hadamard matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.HadamardMatrix` (262 lines; 1 definitions/instances, 19 results; Dennj Osele) · *cites* [deLauneyFlannery2011]

### 70.47 Linear independence and nonsingularity of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Nonsingular` (161 lines; 1 definitions/instances, 18 results; Junyan Xu) · *cites* [Tan2016]

### 70.48 Diagonal matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Diagonal` (105 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.49 The convolutive star ring on matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.WithConv` (154 lines; 32 definitions/instances, 10 results; Monica Omar)

### 70.50 The Special Linear group $SL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.SpecialLinearGroup` (985 lines; 36 definitions/instances, 99 results; Anne Baanen, Wen Yang, Nicola Falciola)

### 70.51 Matrices with fixed determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.FixedDetMatrices` (280 lines; 8 definitions/instances, 22 results; Chris Birkbeck)

### 70.52 Projective Special Linear Group

*Source:* `Mathlib.LinearAlgebra.Matrix.ProjectiveSpecialLinearGroup` (43 lines; 1 definitions/instances, 0 results; Wen Yang)

### 70.53 Nonsingular inverses

*Source:* `Mathlib.LinearAlgebra.Matrix.NonsingularInverse` (810 lines; 17 definitions/instances, 95 results; Anne Baanen, Lu-Ming Zhang)

- 70.53.1 Matrices are `Invertible` iff their determinants are
- 70.53.2 A noncomputable `Inv` instance
- 70.53.3 Inverses of permutated matrices
- 70.53.4 More results about determinants
- 70.53.5 More results about traces

### 70.54 Matrices and base change

*Source:* `Mathlib.LinearAlgebra.Matrix.BaseChange` (67 lines; 0 definitions/instances, 2 results; Oliver Nash)

### 70.55 2×2 block matrices and the Schur complement

*Source:* `Mathlib.LinearAlgebra.Matrix.SchurComplement` (447 lines; 12 definitions/instances, 22 results; Alexander Bentkamp, Eric Wieser, Jeremy Avigad, Johan Commelin)

- 70.55.1 2×2 block matrices
- 70.55.2 Lemmas about `Matrix.det`

### 70.56 Integer powers of square matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ZPow` (290 lines; 1 definitions/instances, 39 results; Yakov Pechersky)

### 70.57 Symmetrizable Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Symmetrizable` (210 lines; 2 definitions/instances, 20 results; Rida Hamadani)

### 70.58 Block matrices and their determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.Block` (728 lines; 12 definitions/instances, 79 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Wen Yang)

- 70.58.1 Trace
- 70.58.2 Determinant
- 70.58.3 Invertible

### 70.59 Hermitian matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hermitian` (427 lines; 2 definitions/instances, 61 results; Alexander Bentkamp)

### 70.60 Row echelon forms

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Basic` (118 lines; 4 definitions/instances, 7 results; Rao Xiaojia)

- 70.60.1 Leading entries
- 70.60.2 Reduced row echelon form
- 70.60.3 Properties of row echelon forms

### 70.61 Upper Hessenberg matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hessenberg.Defs` (60 lines; 3 definitions/instances, 3 results; Paul Cadman)

### 70.62 Characteristic polynomials and the Cayley-Hamilton theorem

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Basic` (339 lines; 2 definitions/instances, 43 results; Kim Morrison)

### 70.63 Hessenberg similarity certificates

*Source:* `Mathlib.LinearAlgebra.Matrix.Hessenberg.Similarity` (64 lines; 1 definitions/instances, 1 results; Paul Cadman)

### 70.64 Characteristic polynomials

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Coeff` (476 lines; 1 definitions/instances, 31 results; Aaron Anderson, Jalex Stark, Slava Naprienko)

### 70.65 Cayley-Hamilton theorem for f.g. modules.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.LinearMap` (239 lines; 5 definitions/instances, 22 results; Andrew Yang) · *cites* [matsumura1987], [Eisenbud1995]

### 70.66 The General Linear group $GL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Defs` (571 lines; 28 definitions/instances, 64 results; Chris Birkbeck)

### 70.67 Basic lemmas about the general linear group $GL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Basic` (99 lines; 1 definitions/instances, 4 results; Chris Birkbeck)

### 70.68 Matrices and linear equivalences

*Source:* `Mathlib.LinearAlgebra.Matrix.ToLinearEquiv` (315 lines; 2 definitions/instances, 23 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 70.69 Polynomial identities from evaluation at invertible matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.MvPolynomial` (55 lines; 0 definitions/instances, 1 results; Kim Morrison)

### 70.70 Sesquilinear form

*Source:* `Mathlib.LinearAlgebra.Matrix.SesquilinearForm` (885 lines; 15 definitions/instances, 93 results; Anne Baanen, Kexing Ying, Moritz Doll)

- 70.70.1 Bilinear maps over `n → R`
- 70.70.2 Bilinear maps over arbitrary vector spaces
- 70.70.3 Adjoint pairs
- 70.70.4 Nondegenerate bilinear forms

### 70.71 The universal characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Univ` (108 lines; 1 definitions/instances, 8 results; Johan Commelin)

### 70.72 Rank of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Rank` (664 lines; 3 definitions/instances, 77 results; Johan Commelin, Eric Wieser)

- 70.72.1 Lemmas about transpose and conjugate transpose

### 70.73 Pivots of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Pivot` (183 lines; 2 definitions/instances, 9 results; Rao Xiaojia)

- 70.73.1 Decidability

### 70.74 Echelon decomposition certificates

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Decomposition` (71 lines; 1 definitions/instances, 2 results; Rao Xiaojia)

### 70.75 Bilinear form

*Source:* `Mathlib.LinearAlgebra.Matrix.BilinearForm` (541 lines; 8 definitions/instances, 78 results; Anne Baanen, Kexing Ying)

- 70.75.1 `ToMatrix'` section
- 70.75.2 `ToMatrix` section

### 70.76 Positive Definite Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.PosDef` (784 lines; 3 definitions/instances, 93 results; Alexander Bentkamp, Mohanad Ahmed)

- 70.76.1 Positive semidefinite matrices
- 70.76.2 Positive definite matrices
- 70.76.3 Finite positive semidefinite matrices
- 70.76.4 Finite Positive definite matrices

### 70.77 Cardinal of the general linear group over finite rings

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Card` (139 lines; 1 definitions/instances, 7 results; Chris Birkbeck, Inna Capdeboscq, Johan Commelin, Thomas Lanard, Peiran Wu)

### 70.78 Z-matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ZMatrix` (86 lines; 0 definitions/instances, 2 results; Suzuka Yu, Oliver Nash)

### 70.79 The minimal polynomial divides the characteristic polynomial of a matrix.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Minpoly` (85 lines; 0 definitions/instances, 8 results; Aaron Anderson, Jalex Stark, Eric Wieser)

### 70.80 Gershgorin's circle theorem

*Source:* `Mathlib.LinearAlgebra.Matrix.Gershgorin` (77 lines; 0 definitions/instances, 3 results; Xavier Roblot)

### 70.81 Cartan matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Cartan.Basic` (699 lines; 15 definitions/instances, 90 results; Oliver Nash, Jonathan Reich) · *cites* [bourbaki1968], [humphreys1972]

- 70.81.1 Exceptional types and the E family
- 70.81.2 Classical types
- 70.81.3 Exceptional Cartan matrices
- 70.81.4 Classical Cartan matrices
- 70.81.5 Properties
- 70.81.6 Transpose properties
- 70.81.7 Small cases
- 70.81.8 Exceptional matrix diagonal entries
- 70.81.9 Exceptional matrix off-diagonal entries
- 70.81.10 Exceptional matrix transpose properties
- 70.81.11 Exceptional matrix determinants

### 70.82 Cartan

*Source:* `Mathlib.LinearAlgebra.Matrix.Cartan` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 70.83 Results on characteristic polynomials and traces over finite fields.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.FiniteField` (63 lines; 0 definitions/instances, 4 results; Aaron Anderson, Jalex Stark)

### 70.84 The discriminant of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Disc` (49 lines; 1 definitions/instances, 4 results; David Loeffler)

### 70.85 Classification of elements of `GL (Fin 2) R`

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.FinTwo` (322 lines; 9 definitions/instances, 29 results; David Loeffler)

### 70.86 Eigenvalues are characteristic polynomial roots.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Eigs` (115 lines; 0 definitions/instances, 8 results; Mohanad Ahmed)

### 70.87 Projective general linear group

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Projective` (249 lines; 10 definitions/instances, 21 results; Yury G. Kudryashov, Edison Xie)

### 70.88 Permutation matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Permutation` (119 lines; 2 definitions/instances, 11 results; Anne Baanen)

### 70.89 Row- and Column-stochastic matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Stochastic` (258 lines; 2 definitions/instances, 28 results; Steven Herbert)

### 70.90 Swap matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Swap` (146 lines; 2 definitions/instances, 17 results; Judith Ludwig, Christian Merten)

- 70.90.1 Implementation detail

### 70.91 Elementary row operations

*Source:* `Mathlib.LinearAlgebra.Matrix.ElementaryRowOperations` (159 lines; 4 definitions/instances, 15 results; Junye Ji, Joseph Qian, Veer Shukla, Dhruv Bhatia, Zheng Wu)

### 70.92 Realisations of Cartan Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Cartan.Realisation` (681 lines; 25 definitions/instances, 53 results; Oliver Nash)

- 70.92.1 Main definitions and statements

## 71. Root System

### 71.1 Root data and root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Defs` (686 lines; 16 definitions/instances, 95 results; Oliver Nash, Deepro Choudhury, Scott Carnahan)

### 71.2 Root pairings made from bilinear forms

*Source:* `Mathlib.LinearAlgebra.RootSystem.OfBilinear` (189 lines; 3 definitions/instances, 6 results; Scott Carnahan)

### 71.3 Root pairings taking values in a subring

*Source:* `Mathlib.LinearAlgebra.RootSystem.IsValuedIn` (375 lines; 15 definitions/instances, 41 results; Scott Carnahan, Oliver Nash)

### 71.4 Base change for root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.BaseChange` (140 lines; 6 definitions/instances, 4 results; Oliver Nash)

### 71.5 Reduced root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Reduced` (318 lines; 2 definitions/instances, 24 results; Oliver Nash, Scott Carnahan)

### 71.6 Invariant and root-positive bilinear forms on root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.RootPositive` (233 lines; 5 definitions/instances, 20 results; Scott Carnahan)

- 71.6.1 Main definitions / results:

### 71.7 The canonical bilinear form on a finite root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.CanonicalBilinear` (415 lines; 8 definitions/instances, 44 results; Scott Carnahan) · *cites* [bourbaki1968], [demazure1970]

### 71.8 Nondegeneracy of the polarization on a finite root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.Nondegenerate` (444 lines; 7 definitions/instances, 37 results; Scott Carnahan) · *cites* [bourbaki1968], [demazure1970]

### 71.9 Root data and root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Basic` (283 lines; 3 definitions/instances, 8 results; Oliver Nash, Deepro Choudhury, Scott Carnahan)

- 71.9.1 Main definitions / results:

### 71.10 Morphisms of root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Hom` (764 lines; 28 definitions/instances, 59 results; Scott Carnahan)

### 71.11 The category of root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.RootPairingCat` (70 lines; 2 definitions/instances, 0 results; Scott Carnahan)

### 71.12 The Weyl group of a root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.WeylGroup` (160 lines; 5 definitions/instances, 11 results; Scott Carnahan)

### 71.13 Irreducible root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Irreducible` (315 lines; 6 definitions/instances, 22 results; Oliver Nash)

- 71.13.1 Main definitions and statements

### 71.14 Structural lemmas about finite crystallographic root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.Lemmas` (423 lines; 0 definitions/instances, 25 results; Oliver Nash)

### 71.15 Chains of roots

*Source:* `Mathlib.LinearAlgebra.RootSystem.Chain` (485 lines; 4 definitions/instances, 37 results; Oliver Nash)

- 71.15.1 Main definitions and statements

### 71.16 Bases for root pairings / systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Base` (836 lines; 10 definitions/instances, 58 results; Oliver Nash) · *cites* [serre1965], [bourbaki1968]

- 71.16.1 Main definitions and statements

### 71.17 Properties of the `𝔤₂` root system.

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.G2` (628 lines; 20 definitions/instances, 43 results; Oliver Nash)

### 71.18 Supporting lemmas for Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Lemmas` (382 lines; 0 definitions/instances, 8 results; Oliver Nash) · *cites* [Geck2017]

### 71.19 Existence of bases for crystallographic root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.BaseExists` (333 lines; 1 definitions/instances, 10 results; Oliver Nash) · *cites* [serre1965]

### 71.20 Cartan matrices for root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.CartanMatrix` (429 lines; 3 definitions/instances, 26 results; Oliver Nash)

### 71.21 Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basic` (438 lines; 15 definitions/instances, 29 results; Oliver Nash) · *cites* [Geck2017]

- 71.21.1 Main definitions and statements
- 71.21.2 Alternative approaches

### 71.22 Relations in Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Relations` (340 lines; 0 definitions/instances, 9 results; Oliver Nash) · *cites* [Geck2017]

### 71.23 Geck's construction of a Lie algebra associated to a root system yields semisimple algebras

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Semisimple` (400 lines; 2 definitions/instances, 9 results; Oliver Nash) · *cites* [Geck2017]

### 71.24 Geck's construction is complete

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basis` (143 lines; 5 definitions/instances, 1 results; Oliver Nash)

- 71.24.1 Main definitions / results:


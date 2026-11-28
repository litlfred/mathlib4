# Linear Algebra — narrative outline

> Linearised from the import graph of `Mathlib/LinearAlgebra` at revision `76aee2b` by `lean-library-ingest`. 388 modules, 12643 declarations (3929 with docstrings), in 35 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Basics on bilinear maps, and 14 further short topics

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

## 14. Countable modules

### 14.1 Countable modules

*Source:* `Mathlib.LinearAlgebra.Countable` (50 lines; 1 definitions/instances, 2 results; Johannes Hölzl)

## 15. Properties of the module `Π₀ i, M i`

### 15.1 Properties of the module `Π₀ i, M i`

*Source:* `Mathlib.LinearAlgebra.DFinsupp` (739 lines; 12 definitions/instances, 53 results; Johannes Hölzl, Kenny Lau)

- 15.1.1 Bundled versions of `DFinsupp.mapRange`

# Part II. Quotient

## 16. Quotients by submodules

### 16.1 Quotients by submodules

*Source:* `Mathlib.LinearAlgebra.Quotient.Defs` (271 lines; 26 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

## 17. Results about the cardinality of a quotient module

### 17.1 Results about the cardinality of a quotient module

*Source:* `Mathlib.LinearAlgebra.Quotient.Card` (30 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

## 18. Quotients by submodules

### 18.1 Quotients by submodules

*Source:* `Mathlib.LinearAlgebra.Quotient.Basic` (449 lines; 15 definitions/instances, 47 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov)

## 19. Submodule quotients and direct sums

### 19.1 Submodule quotients and direct sums

*Source:* `Mathlib.LinearAlgebra.Quotient.Pi` (135 lines; 5 definitions/instances, 7 results; Anne Baanen, Alex J. Best)

## 20. Lifting bilinear forms to quotients

### 20.1 Lifting bilinear forms to quotients

*Source:* `Mathlib.LinearAlgebra.Quotient.Bilinear` (63 lines; 2 definitions/instances, 1 results; David Loeffler)

# Part III. The fixed submodule of a linear map, and 3 further short topics

## 21. The fixed submodule of a linear map

### 21.1 The fixed submodule of a linear map

*Source:* `Mathlib.LinearAlgebra.FixedSubmodule` (159 lines; 3 definitions/instances, 15 results; Antoine Chambert-Loir)

## 22. Additional results about finite spanning sets in linear algebra

### 22.1 Additional results about finite spanning sets in linear algebra

*Source:* `Mathlib.LinearAlgebra.FiniteSpan` (43 lines; 0 definitions/instances, 1 results; Oliver Nash, Deepro Choudhury)

## 23. Reflections in linear algebra

### 23.1 Reflections in linear algebra

*Source:* `Mathlib.LinearAlgebra.Reflection` (454 lines; 2 definitions/instances, 27 results; Oliver Nash, Deepro Choudhury, Mitchell Lee, Johan Commelin)

- 23.1.1 Main definitions / results:
- 23.1.2 Powers of the product of two reflections
- 23.1.3 Lemmas used to prove uniqueness results for root data

## 24. Tensor Power

### 24.1 Symmetric tensor power of a semimodule over a commutative semiring

*Source:* `Mathlib.LinearAlgebra.TensorPower.Symmetric` (146 lines; 7 definitions/instances, 5 results; Kenny Lau)

### 24.2 Tensor power of a semimodule over a commutative semiring

*Source:* `Mathlib.LinearAlgebra.TensorPower.Basic` (264 lines; 9 definitions/instances, 21 results; Eric Wieser)

### 24.3 The pairing between the tensor power of the dual and the tensor power

*Source:* `Mathlib.LinearAlgebra.TensorPower.Pairing` (69 lines; 2 definitions/instances, 2 results; Joël Riou)

# Part IV. Finsupp

## 25. Properties of the module `α →₀ M`

### 25.1 Properties of the module `α →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.Defs` (374 lines; 14 definitions/instances, 29 results; Johannes Hölzl) · *cites* [Lorenz2008]

## 26. `Finsupp`s and sum/product types

### 26.1 `Finsupp`s and sum/product types

*Source:* `Mathlib.LinearAlgebra.Finsupp.SumProd` (102 lines; 2 definitions/instances, 6 results; Johannes Hölzl)

## 27. Sums as a linear map

### 27.1 Sums as a linear map

*Source:* `Mathlib.LinearAlgebra.Finsupp.LSum` (361 lines; 10 definitions/instances, 33 results; Johannes Hölzl)

## 28. `Finsupp`s supported on a given submodule

### 28.1 `Finsupp`s supported on a given submodule

*Source:* `Mathlib.LinearAlgebra.Finsupp.Supported` (280 lines; 4 definitions/instances, 26 results; Johannes Hölzl)

## 29. `Finsupp.linearCombination`

### 29.1 `Finsupp.linearCombination`

*Source:* `Mathlib.LinearAlgebra.Finsupp.LinearCombination` (545 lines; 7 definitions/instances, 59 results; Johannes Hölzl)

## 30. Finitely supported functions and spans

### 30.1 Finitely supported functions and spans

*Source:* `Mathlib.LinearAlgebra.Finsupp.Span` (158 lines; 0 definitions/instances, 14 results; Johannes Hölzl)

## 31. Properties of the module `α →₀ M`

### 31.1 Properties of the module `α →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.Pi` (325 lines; 8 definitions/instances, 27 results; Johannes Hölzl)

## 32. Linear structures on function with finite support `ι →₀ M`

### 32.1 Linear structures on function with finite support `ι →₀ M`

*Source:* `Mathlib.LinearAlgebra.Finsupp.VectorSpace` (235 lines; 8 definitions/instances, 15 results; Johannes Hölzl)

# Part V. The standard basis

## 33. The standard basis

### 33.1 The standard basis

*Source:* `Mathlib.LinearAlgebra.StdBasis` (218 lines; 6 definitions/instances, 14 results; Johannes Hölzl)

# Part VI. Direct Sum

## 34. Tensor products of direct sums

### 34.1 Tensor products of direct sums

*Source:* `Mathlib.LinearAlgebra.DirectSum.TensorProduct` (192 lines; 3 definitions/instances, 12 results; Kenny Lau, Mario Carneiro, Eric Wieser)

## 35. Results on finitely supported functions.

### 35.1 Results on finitely supported functions.

*Source:* `Mathlib.LinearAlgebra.DirectSum.Finsupp` (322 lines; 8 definitions/instances, 36 results; Johannes Hölzl, Antoine Chambert-Loir)

## 36. A finite direct sum of finite modules is finite

### 36.1 A finite direct sum of finite modules is finite

*Source:* `Mathlib.LinearAlgebra.DirectSum.Finite` (33 lines; 2 definitions/instances, 0 results; Sophie Morel)

## 37. Bases for direct sum of modules

### 37.1 Bases for direct sum of modules

*Source:* `Mathlib.LinearAlgebra.DirectSum.Basis` (38 lines; 1 definitions/instances, 0 results; Riccardo Brasca)

# Part VII. The free product of $R$-algebras

## 38. The free product of $R$-algebras

### 38.1 The free product of $R$-algebras

*Source:* `Mathlib.LinearAlgebra.FreeProduct.Basic` (226 lines; 19 definitions/instances, 9 results; Robert Maxton)

# Part VIII. Linear Independent

## 39. Linear independence

### 39.1 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Defs` (932 lines; 5 definitions/instances, 102 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 39.1.1 Properties which require `LinearOrder R` and `CanonicallyOrderedAdd R`
- 39.1.2 Properties which require `Ring R`
- 39.1.3 Properties which require `DivisionRing K`

## 40. Linear independence and algebra maps

### 40.1 Linear independence and algebra maps

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Algebra` (41 lines; 0 definitions/instances, 3 results; Thomas Browning)

## 41. Linear independence

### 41.1 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Basic` (607 lines; 0 definitions/instances, 52 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 41.1.1 Properties which require `Ring R`

## 42. Linear independence

### 42.1 Linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.Lemmas` (955 lines; 2 definitions/instances, 81 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Anne Baanen)

- 42.1.1 Properties which require `Ring R`
- 42.1.2 Properties which require `DivisionRing K`

## 43. Base change for linear independence

### 43.1 Base change for linear independence

*Source:* `Mathlib.LinearAlgebra.LinearIndependent.BaseChange` (75 lines; 0 definitions/instances, 2 results; Oliver Nash)

# Part IX. Pi Tensor Product

## 44. Tensor product of an indexed family of modules over commutative semirings

### 44.1 Tensor product of an indexed family of modules over commutative semirings

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Basic` (932 lines; 35 definitions/instances, 71 results; Frédéric Dupuis, Eric Wieser)

## 45. Generators of multiple tensor products

### 45.1 Generators of multiple tensor products

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Generators` (165 lines; 1 definitions/instances, 5 results; Joël Riou)

## 46. A multiple tensor product of finitely generated modules is finitely generated

### 46.1 A multiple tensor product of finitely generated modules is finitely generated

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Finite` (37 lines; 1 definitions/instances, 0 results; Joël Riou)

## 47. Tensor products of finitely supported functions

### 47.1 Tensor products of finitely supported functions

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.DFinsupp` (66 lines; 1 definitions/instances, 3 results; Sophie Morel, Eric Wieser)

## 48. Tensor products of direct sums

### 48.1 Tensor products of direct sums

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.DirectSum` (67 lines; 1 definitions/instances, 3 results; Sophie Morel, Eric Wieser)

## 49. Results on finitely supported functions.

### 49.1 Results on finitely supported functions.

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Finsupp` (80 lines; 2 definitions/instances, 5 results; Daniel Morrison)

## 50. Basis for `PiTensorProduct`

### 50.1 Basis for `PiTensorProduct`

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Basis` (60 lines; 1 definitions/instances, 2 results; Daniel Morrison, Sophie Morel)

## 51. Tensor products of dual spaces

### 51.1 Tensor products of dual spaces

*Source:* `Mathlib.LinearAlgebra.PiTensorProduct.Dual` (125 lines; 4 definitions/instances, 4 results; Daniel Morrison, Sophie Morel)

# Part X. Alternating

## 52. Alternating Maps

### 52.1 Alternating Maps

*Source:* `Mathlib.LinearAlgebra.Alternating.Basic` (945 lines; 39 definitions/instances, 85 results; Eric Wieser, Zhangir Azerbayev)

- 52.1.1 Simp-normal forms of the structure fields
- 52.1.2 Algebraic structure inherited from `MultilinearMap`
- 52.1.3 Composition with linear maps
- 52.1.4 Other lemmas from `MultilinearMap`
- 52.1.5 Theorems specific to alternating maps

## 53. Currying alternating forms

### 53.1 Currying alternating forms

*Source:* `Mathlib.LinearAlgebra.Alternating.Curry` (88 lines; 2 definitions/instances, 7 results; Eric Wieser)

## 54. Exterior product of alternating maps

### 54.1 Exterior product of alternating maps

*Source:* `Mathlib.LinearAlgebra.Alternating.DomCoprod` (256 lines; 4 definitions/instances, 8 results; Eric Wieser)

## 55. Uncurrying alternating maps

### 55.1 Uncurrying alternating maps

*Source:* `Mathlib.LinearAlgebra.Alternating.Uncurry.Fin` (202 lines; 2 definitions/instances, 9 results; Yury Kudryashov)

# Part XI. Basis

## 56. Bases

### 56.1 Bases

*Source:* `Mathlib.LinearAlgebra.Basis.Defs` (716 lines; 16 definitions/instances, 76 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 57. Lemmas about bilinear maps with a basis over each argument

### 57.1 Lemmas about bilinear maps with a basis over each argument

*Source:* `Mathlib.LinearAlgebra.Basis.Bilinear` (75 lines; 0 definitions/instances, 5 results; Moritz Doll)

## 58. Results relating bases and cardinality.

### 58.1 Results relating bases and cardinality.

*Source:* `Mathlib.LinearAlgebra.Basis.Cardinality` (141 lines; 0 definitions/instances, 5 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Kim Morrison) · *cites* [lazarus1973]

## 59. Basic results on bases

### 59.1 Basic results on bases

*Source:* `Mathlib.LinearAlgebra.Basis.Basic` (339 lines; 6 definitions/instances, 32 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 60. Bases and scalar multiplication

### 60.1 Bases and scalar multiplication

*Source:* `Mathlib.LinearAlgebra.Basis.SMul` (145 lines; 8 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 61. Bases of submodules

### 61.1 Bases of submodules

*Source:* `Mathlib.LinearAlgebra.Basis.Submodule` (238 lines; 3 definitions/instances, 9 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 62. Bases indexed by `Fin`

### 62.1 Bases indexed by `Fin`

*Source:* `Mathlib.LinearAlgebra.Basis.Fin` (148 lines; 5 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp, Kevin H. Wilson)

## 63. Bases for the product of modules

### 63.1 Bases for the product of modules

*Source:* `Mathlib.LinearAlgebra.Basis.Prod` (108 lines; 2 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 64. Flag of submodules defined by a basis

### 64.1 Flag of submodules defined by a basis

*Source:* `Mathlib.LinearAlgebra.Basis.Flag` (167 lines; 2 definitions/instances, 20 results; Yury Kudryashov, Patrick Massot)

## 65. Basis from a split exact sequence

### 65.1 Basis from a split exact sequence

*Source:* `Mathlib.LinearAlgebra.Basis.Exact` (153 lines; 1 definitions/instances, 7 results; Christian Merten)

## 66. Bases in a vector space

### 66.1 Bases in a vector space

*Source:* `Mathlib.LinearAlgebra.Basis.VectorSpace` (438 lines; 12 definitions/instances, 32 results; Johannes Hölzl, Mario Carneiro, Alexander Bentkamp)

## 67. Basis of an opposite space

### 67.1 Basis of an opposite space

*Source:* `Mathlib.LinearAlgebra.Basis.MulOpposite` (72 lines; 3 definitions/instances, 6 results; Monica Omar)

# Part XII. Cross products; Linear algebra properties of `FreeAlgebra R X`

## 68. Cross products

### 68.1 Cross products

*Source:* `Mathlib.LinearAlgebra.CrossProduct` (193 lines; 2 definitions/instances, 15 results; Martin Dvorak, Kyle Miller, Eric Wieser)

## 69. Linear algebra properties of `FreeAlgebra R X`

### 69.1 Linear algebra properties of `FreeAlgebra R X`

*Source:* `Mathlib.LinearAlgebra.FreeAlgebra` (66 lines; 2 definitions/instances, 2 results; Eric Wieser)

# Part XIII. Tensor Product

## 70. Tensor product of modules over commutative semirings

### 70.1 Tensor product of modules over commutative semirings

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Defs` (445 lines; 26 definitions/instances, 29 results; Kenny Lau, Mario Carneiro)

## 71. Universal property of the tensor product

### 71.1 Universal property of the tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Basic` (431 lines; 15 definitions/instances, 40 results; Kenny Lau, Mario Carneiro)

## 72. Tensor products and linear maps

### 72.1 Tensor products and linear maps

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Map` (766 lines; 15 definitions/instances, 124 results; Kenny Lau, Mario Carneiro)

## 73. Associators and unitors for tensor products of modules over a commutative ring.

### 73.1 Associators and unitors for tensor products of modules over a commutative ring.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Associator` (394 lines; 8 definitions/instances, 43 results; Kenny Lau, Mario Carneiro)

## 74. The `A`-module structure on `M ⊗[R] N`

### 74.1 The `A`-module structure on `M ⊗[R] N`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Tower` (923 lines; 26 definitions/instances, 107 results; Kim Morrison, Johan Commelin, Eric Wieser)

- 74.1.1 The base-change of a linear map of `R`-modules to a linear map of `A`-modules

## 75. Lifting linear maps from base-changed modules

### 75.1 Lifting linear maps from base-changed modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Lift` (77 lines; 2 definitions/instances, 6 results; Kim Morrison, Johan Commelin)

## 76. Tensor products of products

### 76.1 Tensor products of products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Prod` (79 lines; 2 definitions/instances, 4 results; Eric Wieser)

- 76.1.1 Notes

## 77. Tensor product and products

### 77.1 Tensor product and products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Pi` (185 lines; 9 definitions/instances, 10 results; Judith Ludwig, Christian Merten)

- 77.1.1 Notes

## 78. Decomposition of tensor product

### 78.1 Decomposition of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Decomposition` (151 lines; 4 definitions/instances, 12 results; Kenny Lau, Scott Carnahan)

## 79. Tensor product with free modules.

### 79.1 Tensor product with free modules.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Free` (49 lines; 2 definitions/instances, 0 results; Kevin Buzzard, Bryan Wang)

## 80. Tensor product and direct limits commute with each other.

### 80.1 Tensor product and direct limits commute with each other.

*Source:* `Mathlib.LinearAlgebra.TensorProduct.DirectLimit` (128 lines; 6 definitions/instances, 7 results; Jujian Zhang)

## 81. Some finiteness results of tensor product

### 81.1 Some finiteness results of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Finiteness` (191 lines; 0 definitions/instances, 11 results; Jz Pan)

## 82. Interaction between Quotients and Tensor Products

### 82.1 Interaction between Quotients and Tensor Products

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Quotient` (326 lines; 8 definitions/instances, 20 results; Antoine Chambert-Loir, Jujian Zhang)

## 83. `MulOpposite` distributes over `⊗`

### 83.1 `MulOpposite` distributes over `⊗`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Opposite` (67 lines; 1 definitions/instances, 4 results; Eric Wieser)

## 84. Bases and dimensionality of tensor products of modules

### 84.1 Bases and dimensionality of tensor products of modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Basis` (226 lines; 5 definitions/instances, 22 results; Jakob von Raumer)

## 85. Some results on tensor product of submodules

### 85.1 Some results on tensor product of submodules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Submodule` (281 lines; 6 definitions/instances, 29 results; Jz Pan)

- 85.1.1 Linear maps induced by multiplication for submodules

## 86. Tensor products of projective modules

### 86.1 Tensor products of projective modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Projective` (46 lines; 1 definitions/instances, 0 results; Andrew Yang)

## 87. Some results on tensor product of subalgebras

### 87.1 Some results on tensor product of subalgebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Subalgebra` (256 lines; 6 definitions/instances, 25 results; Jz Pan)

- 87.1.1 Linear maps induced by multiplication for subalgebras

## 88. Right-exactness properties of tensor product

### 88.1 Right-exactness properties of tensor product

*Source:* `Mathlib.LinearAlgebra.TensorProduct.RightExactness` (637 lines; 10 definitions/instances, 32 results; Antoine Chambert-Loir) · *cites* [bourbaki1989], [Grillet-1969b]

- 88.1.1 Modules
- 88.1.2 Algebras
- 88.1.3 Note on implementation

## 89. Vanishing of elements in a tensor product of two modules

### 89.1 Vanishing of elements in a tensor product of two modules

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Vanishing` (282 lines; 1 definitions/instances, 11 results; Mitchell Lee, Junyan Xu)

## 90. Graded

### 90.1 Graded tensor products over graded algebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Graded.External` (276 lines; 4 definitions/instances, 19 results; Eric Wieser) · *cites* [bourbaki1989]

### 90.2 Graded tensor products over graded algebras

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Graded.Internal` (383 lines; 15 definitions/instances, 25 results; Eric Wieser) · *cites* [bourbaki1989]

## 91. Connections between `TensorProduct` and `Matrix`

### 91.1 Connections between `TensorProduct` and `Matrix`

*Source:* `Mathlib.LinearAlgebra.TensorProduct.Matrix` (78 lines; 0 definitions/instances, 4 results; Eric Wieser)

# Part XIV. Tensor Algebra

## 92. Tensor Algebras

### 92.1 Tensor Algebras

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Basic` (346 lines; 16 definitions/instances, 22 results; Adam Topaz)

- 92.1.1 Theorems

## 93. Results about the grading structure of the tensor algebra

### 93.1 Results about the grading structure of the tensor algebra

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Grading` (69 lines; 2 definitions/instances, 1 results; Eric Wieser)

## 94. Tensor algebras as direct sums of tensor powers

### 94.1 Tensor algebras as direct sums of tensor powers

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.ToTensorPower` (166 lines; 4 definitions/instances, 14 results; Eric Wieser)

## 95. A basis for `TensorAlgebra R M`

### 95.1 A basis for `TensorAlgebra R M`

*Source:* `Mathlib.LinearAlgebra.TensorAlgebra.Basis` (101 lines; 5 definitions/instances, 3 results; Eric Wieser)

# Part XV. Symmetric Algebra

## 96. Symmetric Algebra

### 96.1 Symmetric Algebras

*Source:* `Mathlib.LinearAlgebra.SymmetricAlgebra.Basic` (259 lines; 13 definitions/instances, 23 results; Raphael Douglas Giles, Zhixuan Dai, Zhenyan Fu, Yiming Fu, Jingting Wang, Eric Wieser)

- 96.1.1 Note

### 96.2 A basis for `SymmetricAlgebra R M`

*Source:* `Mathlib.LinearAlgebra.SymmetricAlgebra.Basis` (113 lines; 5 definitions/instances, 4 results; Raphael Douglas Giles, Zhixuan Dai, Zhenyan Fu, Yiming Fu, Jingting Wang, Eric Wieser)

# Part XVI. Multilinear

## 97. Multilinear maps

### 97.1 Multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Basic` (1502 lines; 55 definitions/instances, 77 results; Sébastien Gouëzel)

## 98. Interactions between (dependent) functions and multilinear maps

### 98.1 Interactions between (dependent) functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Pi` (164 lines; 2 definitions/instances, 8 results; Eric Wieser)

## 99. Currying of multilinear maps

### 99.1 Currying of multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Curry` (381 lines; 13 definitions/instances, 26 results; Sébastien Gouëzel)

- 99.1.1 Currying

## 100. Constructions relating multilinear maps and tensor products.

### 100.1 Constructions relating multilinear maps and tensor products.

*Source:* `Mathlib.LinearAlgebra.Multilinear.TensorProduct` (112 lines; 4 definitions/instances, 3 results; Eric Wieser)

## 101. Interactions between finitely-supported functions and multilinear maps

### 101.1 Interactions between finitely-supported functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.DFinsupp` (293 lines; 4 definitions/instances, 15 results; Eric Wieser, Sophie Morel)

## 102. Interactions between finitely-supported functions and multilinear maps

### 102.1 Interactions between finitely-supported functions and multilinear maps

*Source:* `Mathlib.LinearAlgebra.Multilinear.Finsupp` (74 lines; 1 definitions/instances, 3 results; Daniel Morrison)

## 103. Multilinear maps in relation to bases.

### 103.1 Multilinear maps in relation to bases.

*Source:* `Mathlib.LinearAlgebra.Multilinear.Basis` (76 lines; 1 definitions/instances, 3 results; Joseph Myers, Eric Wieser, Daniel Morrison)

## 104. Multilinear maps from direct sums

### 104.1 Multilinear maps from direct sums

*Source:* `Mathlib.LinearAlgebra.Multilinear.DirectSum` (83 lines; 1 definitions/instances, 4 results; Sophie Morel)

## 105. Multilinear maps over finite-dimensional spaces

### 105.1 Multilinear maps over finite-dimensional spaces

*Source:* `Mathlib.LinearAlgebra.Multilinear.FiniteDimensional` (73 lines; 2 definitions/instances, 2 results; Oliver Nash)

# Part XVII. Linearly disjoint submodules, and 4 further short topics

## 106. Linearly disjoint submodules

### 106.1 Linearly disjoint submodules

*Source:* `Mathlib.LinearAlgebra.LinearDisjoint` (647 lines; 2 definitions/instances, 47 results; Jz Pan)

- 106.1.1 Mathematical background
- 106.1.2 Other main results

## 107. Finite Dimensional

### 107.1 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Defs` (254 lines; 11 definitions/instances, 16 results; Chris Hughes)

### 107.2 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Basic` (675 lines; 17 definitions/instances, 47 results; Chris Hughes)

### 107.3 Finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.FiniteDimensional.Lemmas` (473 lines; 10 definitions/instances, 29 results; Chris Hughes)

## 108. Contractions

### 108.1 Contractions

*Source:* `Mathlib.LinearAlgebra.Contraction` (481 lines; 11 definitions/instances, 45 results; Oliver Nash, Antoine Labelle)

## 109. The coevaluation map on finite-dimensional vector spaces

### 109.1 The coevaluation map on finite-dimensional vector spaces

*Source:* `Mathlib.LinearAlgebra.Coevaluation` (100 lines; 1 definitions/instances, 3 results; Jakob von Raumer)

## 110. General Linear Group

### 110.1 The general linear group of linear maps

*Source:* `Mathlib.LinearAlgebra.GeneralLinearGroup.Basic` (148 lines; 5 definitions/instances, 14 results; Johan Commelin)

### 110.2 Algebra isomorphisms between endomorphisms of projective modules are inner

*Source:* `Mathlib.LinearAlgebra.GeneralLinearGroup.AlgEquiv` (74 lines; 0 definitions/instances, 3 results; Monica Omar)

# Part XVIII. Bilinear Form

## 111. Isometric linear maps

### 111.1 Isometric linear maps

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Isometry` (144 lines; 10 definitions/instances, 9 results; Sahan Wijetunga)

## 112. Bilinear form

### 112.1 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Basic` (156 lines; 4 definitions/instances, 22 results; Andreas Swerdlow, Kexing Ying)

## 113. Bilinear form and linear maps

### 113.1 Bilinear form and linear maps

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Hom` (317 lines; 10 definitions/instances, 33 results; Andreas Swerdlow, Kexing Ying)

## 114. Isometric equivalences with respect to bilinear forms

### 114.1 Isometric equivalences with respect to bilinear forms

*Source:* `Mathlib.LinearAlgebra.BilinearForm.IsometryEquiv` (137 lines; 10 definitions/instances, 5 results; Sahan Wijetunga)

## 115. Bilinear form

### 115.1 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Properties` (480 lines; 10 definitions/instances, 65 results; Andreas Swerdlow, Kexing Ying)

- 115.1.1 Reflexivity, symmetry, and alternativity
- 115.1.2 Positive semidefinite bilinear forms

## 116. Dual submodule with respect to a bilinear form.

### 116.1 Dual submodule with respect to a bilinear form.

*Source:* `Mathlib.LinearAlgebra.BilinearForm.DualLattice` (152 lines; 3 definitions/instances, 8 results; Andrew Yang)

- 116.1.1 Main definitions and results

## 117. Bilinear form

### 117.1 Bilinear form

*Source:* `Mathlib.LinearAlgebra.BilinearForm.Orthogonal` (333 lines; 2 definitions/instances, 36 results; Andreas Swerdlow, Kexing Ying)

## 118. The bilinear form on a tensor product

### 118.1 The bilinear form on a tensor product

*Source:* `Mathlib.LinearAlgebra.BilinearForm.TensorProduct` (205 lines; 7 definitions/instances, 13 results; Eric Wieser)

# Part XIX. Span; The Unitary Group

## 119. Span

### 119.1 The span of a set of vectors, as a submodule

*Source:* `Mathlib.LinearAlgebra.Span.Defs` (725 lines; 6 definitions/instances, 101 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 119.2 The span of a set of vectors, as a submodule

*Source:* `Mathlib.LinearAlgebra.Span.Basic` (950 lines; 8 definitions/instances, 122 results; Johannes Hölzl, Mario Carneiro, Kevin Buzzard, Yury Kudryashov, Frédéric Dupuis,)

### 119.3 The interaction of linear span and tensor product for mixed scalars.

*Source:* `Mathlib.LinearAlgebra.Span.TensorProduct` (119 lines; 3 definitions/instances, 7 results; Oliver Nash)

## 120. The Unitary Group

### 120.1 The Unitary Group

*Source:* `Mathlib.LinearAlgebra.UnitaryGroup` (370 lines; 15 definitions/instances, 38 results; Shing Tak Lam)

- 120.1.1 Statements which hold over non-commutative rings.

# Part XX. Affine Space

## 121. Affine maps

### 121.1 Affine maps

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineMap` (962 lines; 44 definitions/instances, 121 results; Joseph Myers)

- 121.1.1 Definition of `AffineMap.lineMap` and lemmas about it

## 122. Affine equivalences

### 122.1 Affine equivalences

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineEquiv` (786 lines; 31 definitions/instances, 99 results; Yury Kudryashov)

## 123. Midpoint of a segment

### 123.1 Midpoint of a segment

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Midpoint` (275 lines; 2 definitions/instances, 44 results; Yury Kudryashov)

## 124. Slope of a function

### 124.1 Slope of a function

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Slope` (182 lines; 1 definitions/instances, 27 results; Yury Kudryashov)

## 125. Midpoint of a segment for characteristic zero

### 125.1 Midpoint of a segment for characteristic zero

*Source:* `Mathlib.LinearAlgebra.AffineSpace.MidpointZero` (56 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

## 126. Ordered modules as affine spaces

### 126.1 Ordered modules as affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Ordered` (336 lines; 0 definitions/instances, 48 results; Yury Kudryashov)

- 126.1.1 Monotonicity of `lineMap`
- 126.1.2 Convexity and slope

## 127. Homogenization of an affine space

### 127.1 Homogenization of an affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Homogenization` (414 lines; 16 definitions/instances, 46 results; Attila Gáspár) · *cites* [Gracia2008]

## 128. Affine combinations of points

### 128.1 Affine combinations of points

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Combination` (957 lines; 7 definitions/instances, 89 results; Joseph Myers)

## 129. Centroid of a Finite Set of Points in Affine Space

### 129.1 Centroid of a Finite Set of Points in Affine Space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Centroid` (255 lines; 3 definitions/instances, 25 results; Joseph Myers)

## 130. Affine independence

### 130.1 Affine independence

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Independent` (1152 lines; 2 definitions/instances, 100 results; Joseph Myers)

## 131. Pointwise instances on `AffineSubspace`s

### 131.1 Pointwise instances on `AffineSubspace`s

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Pointwise` (159 lines; 4 definitions/instances, 17 results; Hanting Zhang)

## 132. Affine bases and barycentric coordinates

### 132.1 Affine bases and barycentric coordinates

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Basis` (398 lines; 17 definitions/instances, 36 results; Oliver Nash)

- 132.1.1 The construction

## 133. Matrix results for barycentric co-ordinates

### 133.1 Matrix results for barycentric co-ordinates

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Matrix` (173 lines; 1 definitions/instances, 11 results; Oliver Nash)

## 134. Affine map restrictions

### 134.1 Affine map restrictions

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Restrict` (124 lines; 3 definitions/instances, 8 results; Paul Reichert)

## 135. Simplex

### 135.1 Simplex in affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Simplex.Basic` (728 lines; 14 definitions/instances, 77 results; Joseph Myers)

### 135.2 Centroid of a simplex in affine space

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Simplex.Centroid` (598 lines; 4 definitions/instances, 50 results; Joseph Myers, Chu Zheng)

## 136. Affine Subspace

### 136.1 Affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Defs` (1266 lines; 27 definitions/instances, 157 results; Joseph Myers)

### 136.2 Affine spaces

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Basic` (1105 lines; 14 definitions/instances, 133 results; Joseph Myers)

### 136.3 Range of affine maps

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Range` (97 lines; 3 definitions/instances, 10 results; Olivia Röhrig)

### 136.4 Shifting an affine subspace towards a point

*Source:* `Mathlib.LinearAlgebra.AffineSpace.AffineSubspace.Shift` (273 lines; 1 definitions/instances, 15 results; Weiyi Wang)

## 137. Ceva's theorem.

### 137.1 Ceva's theorem.

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Ceva` (213 lines; 0 definitions/instances, 5 results; Joseph Myers)

## 138. Dimension

### 138.1 Dimension

*Source:* `Mathlib.LinearAlgebra.AffineSpace.Dimension` (233 lines; 2 definitions/instances, 29 results; Xavier Allamigeon, Arne Kuhrs, Louis Theran, Vlad Tsyrklevich, Juni Vogt)

- 138.1.1 (Finite) Dimension of an affine subspace

## 139. Finite-dimensional subspaces of affine spaces.

### 139.1 Finite-dimensional subspaces of affine spaces.

*Source:* `Mathlib.LinearAlgebra.AffineSpace.FiniteDimensional` (984 lines; 16 definitions/instances, 86 results; Joseph Myers)

# Part XXI. Vandermonde matrix, and 10 further short topics

## 140. Vandermonde matrix

### 140.1 Vandermonde matrix

*Source:* `Mathlib.LinearAlgebra.Vandermonde` (329 lines; 3 definitions/instances, 28 results; Anne Baanen, Peter Nelson)

## 141. Lagrange interpolation

### 141.1 Lagrange interpolation

*Source:* `Mathlib.LinearAlgebra.Lagrange` (707 lines; 6 definitions/instances, 76 results; Kenny Lau, Wrenna Robson)

## 142. Perfect Pairing

### 142.1 Perfect pairings

*Source:* `Mathlib.LinearAlgebra.PerfectPairing.Basic` (278 lines; 9 definitions/instances, 29 results; Oliver Nash, Yaël Dillies)

### 142.2 Restriction to submodules and restriction of scalars for perfect pairings.

*Source:* `Mathlib.LinearAlgebra.PerfectPairing.Restrict` (274 lines; 0 definitions/instances, 10 results; Oliver Nash) · *cites* [bourbaki1989]

## 143. Trace of a linear map

### 143.1 Trace of a linear map

*Source:* `Mathlib.LinearAlgebra.Trace` (416 lines; 2 definitions/instances, 41 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Antoine Labelle)

## 144. Linear maps of modules with coefficients in a principal ideal domain

### 144.1 Linear maps of modules with coefficients in a principal ideal domain

*Source:* `Mathlib.LinearAlgebra.PID` (54 lines; 0 definitions/instances, 1 results; Oliver Nash)

## 145. Unimodular elements and completion to a basis

### 145.1 Unimodular elements and completion to a basis

*Source:* `Mathlib.LinearAlgebra.Unimodular` (118 lines; 1 definitions/instances, 6 results; Xavier Roblot) · *cites* [lam_2006]

## 146. Determinant of families of vectors

### 146.1 Determinant of families of vectors

*Source:* `Mathlib.LinearAlgebra.Determinant` (838 lines; 9 definitions/instances, 87 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 146.1.1 Determinant of a linear map

## 147. Orientations of modules

### 147.1 Orientations of modules

*Source:* `Mathlib.LinearAlgebra.Orientation` (422 lines; 9 definitions/instances, 32 results; Joseph Myers)

## 148. Charpoly

### 148.1 Characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Charpoly.Basic` (143 lines; 1 definitions/instances, 14 results; Riccardo Brasca)

### 148.2 Characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Charpoly.ToMatrix` (100 lines; 0 definitions/instances, 6 results; Riccardo Brasca)

### 148.3 The characteristic polynomial of base change

*Source:* `Mathlib.LinearAlgebra.Charpoly.BaseChange` (56 lines; 0 definitions/instances, 4 results; Andrew Yang)

## 149. The special linear group of a module

### 149.1 The special linear group of a module

*Source:* `Mathlib.LinearAlgebra.SpecialLinearGroup` (581 lines; 21 definitions/instances, 40 results; Antoine Chambert-Loir)

## 150. Sesquilinear Form

### 150.1 Sesquilinear maps

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Basic` (905 lines; 17 definitions/instances, 83 results; Andreas Swerdlow)

- 150.1.1 Orthogonal vectors
- 150.1.2 Reflexive bilinear maps
- 150.1.3 Symmetric bilinear forms
- 150.1.4 Positive semidefinite sesquilinear forms
- 150.1.5 Alternating bilinear maps
- 150.1.6 Adjoint pairs
- 150.1.7 Self-adjoint pairs
- 150.1.8 Nondegenerate bilinear maps

### 150.2 Orthogonal complement

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Orthogonal` (267 lines; 1 definitions/instances, 35 results; Moritz Doll, Christopher Hoskin, Martin Winter)

- 150.2.1 The orthogonal complement

### 150.3 Sesquilinear forms over a star ring

*Source:* `Mathlib.LinearAlgebra.SesquilinearForm.Star` (72 lines; 0 definitions/instances, 5 results; Etienne Marion)

# Part XXII. Dual

## 151. Dual vector spaces

### 151.1 Dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Defs` (504 lines; 15 definitions/instances, 61 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

- 151.1.1 Notes

## 152. Bases of dual vector spaces

### 152.1 Bases of dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Basis` (311 lines; 8 definitions/instances, 36 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

## 153. Dual vector spaces

### 153.1 Dual vector spaces

*Source:* `Mathlib.LinearAlgebra.Dual.Lemmas` (1155 lines; 27 definitions/instances, 98 results; Johan Commelin, Fabian Glöckle, Kyle Miller)

## 154. Base change for the dual of a module

### 154.1 Base change for the dual of a module

*Source:* `Mathlib.LinearAlgebra.Dual.BaseChange` (137 lines; 5 definitions/instances, 7 results; Antoine Chambert-Loir)

# Part XXIII. Dimension

## 155. Dimension of modules and vector spaces

### 155.1 Dimension of modules and vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.Basic` (501 lines; 2 definitions/instances, 52 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

## 156. Finite dimension of vector spaces

### 156.1 Finite dimension of vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.Finrank` (154 lines; 1 definitions/instances, 16 results; Chris Hughes, Anne Baanen)

## 157. Dimension of trivial modules

### 157.1 Dimension of trivial modules

*Source:* `Mathlib.LinearAlgebra.Dimension.Subsingleton` (35 lines; 0 definitions/instances, 3 results; Johannes Hölzl, Kim Morrison, Eric Wieser, Junyan Xu, Andrew Yang)

## 158. Lemmas about rank and `finrank` in rings satisfying strong rank condition.

### 158.1 Lemmas about rank and `finrank` in rings satisfying strong rank condition.

*Source:* `Mathlib.LinearAlgebra.Dimension.StrongRankCondition` (674 lines; 5 definitions/instances, 60 results; Kim Morrison) · *cites* [lazarus1973]

- 158.1.1 Additional definition

## 159. Rank of free modules

### 159.1 Rank of free modules

*Source:* `Mathlib.LinearAlgebra.Dimension.Free` (435 lines; 8 definitions/instances, 40 results; Riccardo Brasca)

## 160. Rank of various constructions

### 160.1 Rank of various constructions

*Source:* `Mathlib.LinearAlgebra.Dimension.Constructions` (656 lines; 3 definitions/instances, 79 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison, Chris Hughes, Anne Baanen)

## 161. Conditions for rank to be finite

### 161.1 Conditions for rank to be finite

*Source:* `Mathlib.LinearAlgebra.Dimension.Finite` (552 lines; 2 definitions/instances, 62 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

## 162. Some results on free modules over rings satisfying strong rank condition

### 162.1 Some results on free modules over rings satisfying strong rank condition

*Source:* `Mathlib.LinearAlgebra.Dimension.FreeAndStrongRankCondition` (299 lines; 1 definitions/instances, 25 results; Jz Pan)

## 163. Bases of modules and the Orzech property

### 163.1 Bases of modules and the Orzech property

*Source:* `Mathlib.LinearAlgebra.Dimension.OrzechProperty` (84 lines; 3 definitions/instances, 5 results; Anne Baanen, Junyan Xu)

## 164. The rank nullity theorem

### 164.1 The rank nullity theorem

*Source:* `Mathlib.LinearAlgebra.Dimension.RankNullity` (304 lines; 2 definitions/instances, 28 results; Andrew Yang)

## 165. The rank of a linear map

### 165.1 The rank of a linear map

*Source:* `Mathlib.LinearAlgebra.Dimension.LinearMap` (145 lines; 1 definitions/instances, 12 results; Johannes Hölzl)

## 166. Erdős-Kaplansky theorem

### 166.1 Erdős-Kaplansky theorem

*Source:* `Mathlib.LinearAlgebra.Dimension.ErdosKaplansky` (144 lines; 0 definitions/instances, 8 results; Junyan Xu)

## 167. Dimension of vector spaces

### 167.1 Dimension of vector spaces

*Source:* `Mathlib.LinearAlgebra.Dimension.DivisionRing` (199 lines; 1 definitions/instances, 11 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen,)

## 168. Torsion

### 168.1 Rank and torsion

*Source:* `Mathlib.LinearAlgebra.Dimension.Torsion.Basic` (50 lines; 0 definitions/instances, 3 results; Andrew Yang)

### 168.2 Results relating rank and torsion.

*Source:* `Mathlib.LinearAlgebra.Dimension.Torsion.Finite` (43 lines; 0 definitions/instances, 4 results; Mario Carneiro, Johannes Hölzl, Sander Dahmen, Kim Morrison)

## 169. Rank of localization

### 169.1 Rank of localization

*Source:* `Mathlib.LinearAlgebra.Dimension.Localization` (324 lines; 1 definitions/instances, 21 results; Andrew Yang) · *cites* [cohn_1995], [lam_1999]

## 170. Rank theorems over domains

### 170.1 Rank theorems over domains

*Source:* `Mathlib.LinearAlgebra.Dimension.Domain` (247 lines; 0 definitions/instances, 12 results; Albert Smith)

# Part XXIV. Exterior Algebra

## 171. Exterior Algebras

### 171.1 Exterior Algebras

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Basic` (540 lines; 13 definitions/instances, 49 results; Zhangir Azerbayev, Adam Topaz, Eric Wieser)

- 171.1.1 Theorems

## 172. Results about the grading structure of the exterior algebra

### 172.1 Results about the grading structure of the exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Grading` (117 lines; 5 definitions/instances, 6 results; Eric Wieser)

## 173. Extending an alternating map to the exterior algebra

### 173.1 Extending an alternating map to the exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.OfAlternating` (158 lines; 3 definitions/instances, 9 results; Eric Wieser)

## 174. Exterior algebra of product module

### 174.1 Exterior algebra of product module

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Product` (126 lines; 4 definitions/instances, 9 results; Nailin Guan)

## 175. Base change of exterior algebra

### 175.1 Base change of exterior algebra

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.BaseChange` (115 lines; 5 definitions/instances, 7 results; Nailin Guan)

## 176. Basis for `ExteriorAlgebra`

### 176.1 Basis for `ExteriorAlgebra`

*Source:* `Mathlib.LinearAlgebra.ExteriorAlgebra.Basis` (69 lines; 2 definitions/instances, 6 results; Daniel Morrison)

# Part XXV. Exterior Power

## 177. Exterior powers

### 177.1 Exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Basic` (477 lines; 11 definitions/instances, 34 results; Sophie Morel, Joël Riou)

## 178. Base change of exterior powers

### 178.1 Base change of exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.BaseChange` (130 lines; 6 definitions/instances, 8 results; Nailin Guan)

## 179. The pairing between the exterior power of the dual and the exterior power

### 179.1 The pairing between the exterior power of the dual and the exterior power

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Pairing` (140 lines; 3 definitions/instances, 5 results; Joël Riou, Sophie Morel)

## 180. Constructs a basis for exterior powers

### 180.1 Constructs a basis for exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Basis` (216 lines; 4 definitions/instances, 16 results; Sophie Morel, Daniel Morrison)

- 180.1.1 Freeness and dimension of `⋀[R]^n M`.

## 181. Bilinear forms on exterior powers

### 181.1 Bilinear forms on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.BilinForm` (50 lines; 1 definitions/instances, 2 results; Oliver Nash, Kirill Kondrashov)

- 181.1.1 Main definitions / results:

## 182. Wedge pairing on exterior powers

### 182.1 Wedge pairing on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.WedgePairing` (144 lines; 4 definitions/instances, 7 results; Kirill Kondrashov, Oliver Nash)

- 182.1.1 Main definitions and statements

## 183. Orientations and volume forms on exterior powers

### 183.1 Orientations and volume forms on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.Orientation` (77 lines; 2 definitions/instances, 3 results; Kirill Kondrashov, Oliver Nash)

## 184. Hodge star on exterior powers

### 184.1 Hodge star on exterior powers

*Source:* `Mathlib.LinearAlgebra.ExteriorPower.HodgeStar` (68 lines; 2 definitions/instances, 1 results; Kirill Kondrashov, Oliver Nash)

- 184.1.1 Main definitions and statements

# Part XXVI. Complex

## 185. Complex number as a vector space over `ℝ`

### 185.1 Complex number as a vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.Module` (663 lines; 27 definitions/instances, 69 results; Alexander Bentkamp, Sébastien Gouëzel, Eric Wieser)

## 186. Complex number as a finite-dimensional vector space over `ℝ`

### 186.1 Complex number as a finite-dimensional vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.FiniteDimensional` (85 lines; 2 definitions/instances, 9 results; Alexander Bentkamp, Sébastien Gouëzel, Eric Wieser)

## 187. Determinants of maps in the complex numbers as a vector space over `ℝ`

### 187.1 Determinants of maps in the complex numbers as a vector space over `ℝ`

*Source:* `Mathlib.LinearAlgebra.Complex.Determinant` (37 lines; 0 definitions/instances, 2 results; Joseph Myers)

## 188. The standard orientation on `ℂ`.

### 188.1 The standard orientation on `ℂ`.

*Source:* `Mathlib.LinearAlgebra.Complex.Orientation` (31 lines; 1 definitions/instances, 0 results; Heather Macbeth)

# Part XXVII. Center of the algebra of linear endomorphisms; Transvection; Jordan-Chevalley-Dunford decomposition

## 189. Center of the algebra of linear endomorphisms

### 189.1 Center of the algebra of linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Center` (233 lines; 0 definitions/instances, 5 results; Antoine Chambert-Loir)

## 190. Transvection

### 190.1 Transvections in a module

*Source:* `Mathlib.LinearAlgebra.Transvection.Basic` (691 lines; 5 definitions/instances, 54 results; Antoine Chambert-Loir)

- 190.1.1 Note on terminology

### 190.2 Dilatransvections generate the special linear group

*Source:* `Mathlib.LinearAlgebra.Transvection.Generation` (499 lines; 2 definitions/instances, 18 results; Antoine Chambert-Loir) · *cites* [dieudonne-1955]

## 191. Jordan-Chevalley-Dunford decomposition

### 191.1 Jordan-Chevalley-Dunford decomposition

*Source:* `Mathlib.LinearAlgebra.JordanChevalley` (107 lines; 0 definitions/instances, 3 results; Oliver Nash)

- 191.1.1 Main definitions / results:

# Part XXVIII. Eigenspace

## 192. Eigenvectors and eigenvalues

### 192.1 Eigenvectors and eigenvalues

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Basic` (944 lines; 18 definitions/instances, 101 results; Alexander Bentkamp) · *cites* [axler2024]

## 193. Eigenvalues, Eigenvectors and Spectrum for Matrices

### 193.1 Eigenvalues, Eigenvectors and Spectrum for Matrices

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Matrix` (181 lines; 0 definitions/instances, 19 results; Jon Bannon, Jireh Loreaux)

## 194. Eigenspaces of continuous linear maps

### 194.1 Eigenspaces of continuous linear maps

*Source:* `Mathlib.LinearAlgebra.Eigenspace.ContinuousLinearMap` (38 lines; 2 definitions/instances, 0 results; Thomas Browning)

## 195. Eigenvalues are the roots of the minimal polynomial.

### 195.1 Eigenvalues are the roots of the minimal polynomial.

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Minpoly` (159 lines; 2 definitions/instances, 10 results; Alexander Bentkamp)

## 196. Results on the eigenvalue 0

### 196.1 Results on the eigenvalue 0

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Zero` (219 lines; 0 definitions/instances, 11 results; Johan Commelin)

## 197. Triangularizable linear endomorphisms

### 197.1 Triangularizable linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Triangularizable` (244 lines; 1 definitions/instances, 6 results; Alexander Bentkamp) · *cites* [axler2024]

- 197.1.1 Main definitions / results

## 198. Simultaneous eigenvectors and eigenvalues for families of endomorphisms

### 198.1 Simultaneous eigenvectors and eigenvalues for families of endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Pi` (206 lines; 0 definitions/instances, 8 results; Oliver Nash)

- 198.1.1 Main definitions and statements

## 199. Eigenvalues are the roots of the characteristic polynomial.

### 199.1 Eigenvalues are the roots of the characteristic polynomial.

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Charpoly` (67 lines; 0 definitions/instances, 4 results; Lawrence Wu)

## 200. Eigenspaces of semisimple linear endomorphisms

### 200.1 Eigenspaces of semisimple linear endomorphisms

*Source:* `Mathlib.LinearAlgebra.Eigenspace.Semisimple` (118 lines; 0 definitions/instances, 7 results; Oliver Nash)

- 200.1.1 Main definitions / results

# Part XXIX. Clifford Algebra

## 201. Clifford Algebras

### 201.1 Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Basic` (425 lines; 13 definitions/instances, 34 results; Eric Wieser, Utensil Song)

- 201.1.1 Theorems

## 202. Results about the grading structure of the clifford algebra

### 202.1 Results about the grading structure of the clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Grading` (222 lines; 4 definitions/instances, 13 results; Eric Wieser)

## 203. Conjugations

### 203.1 Conjugations

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Conjugation` (319 lines; 6 definitions/instances, 38 results; Eric Wieser)

- 203.1.1 Statements about conjugations of products of lists
- 203.1.2 Statements about `Submodule.map` and `Submodule.comap`
- 203.1.3 Related properties of the even and odd submodules

## 204. Recursive computation rules for the Clifford algebra

### 204.1 Recursive computation rules for the Clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Fold` (214 lines; 4 definitions/instances, 19 results; Eric Wieser)

- 204.1.1 Versions with extra state

## 205. Star structure on `CliffordAlgebra`

### 205.1 Star structure on `CliffordAlgebra`

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Star` (67 lines; 1 definitions/instances, 5 results; Eric Wieser)

## 206. The universal property of the even subalgebra

### 206.1 The universal property of the even subalgebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Even` (255 lines; 9 definitions/instances, 10 results; Eric Wieser)

## 207. Isomorphisms with the even subalgebra of a Clifford algebra

### 207.1 Isomorphisms with the even subalgebra of a Clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.EvenEquiv` (251 lines; 8 definitions/instances, 18 results; Eric Wieser)

- 207.1.1 Constructions needed for `CliffordAlgebra.equivEven`
- 207.1.2 Constructions needed for `CliffordAlgebra.evenEquivEvenNeg`

## 208. Clifford algebras of a direct sum of two vector spaces

### 208.1 Clifford algebras of a direct sum of two vector spaces

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Prod` (173 lines; 3 definitions/instances, 9 results; Eric Wieser)

## 209. Contraction in Clifford Algebras

### 209.1 Contraction in Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Contraction` (362 lines; 8 definitions/instances, 35 results; Eric Wieser) · *cites* [grinberg_clifford_2016], [bourbaki2007]

## 210. Results about inverses in Clifford algebras

### 210.1 Results about inverses in Clifford algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Inversion` (78 lines; 2 definitions/instances, 6 results; Eric Wieser)

## 211. The Pin group and the Spin group

### 211.1 The Pin group and the Spin group

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.SpinGroup` (415 lines; 13 definitions/instances, 45 results; Jiale Miao, Utensil Song, Eric Wieser) · *cites* [fulton2004]

## 212. Other constructions isomorphic to Clifford Algebras

### 212.1 Other constructions isomorphic to Clifford Algebras

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.Equivs` (370 lines; 13 definitions/instances, 27 results; Eric Wieser)

- 212.1.1 Rings
- 212.1.2 Complex numbers
- 212.1.3 Quaternion algebras
- 212.1.4 Dual numbers
- 212.1.5 The clifford algebra isomorphic to a ring
- 212.1.6 The clifford algebra isomorphic to the complex numbers
- 212.1.7 The clifford algebra isomorphic to the quaternions
- 212.1.8 The clifford algebra isomorphic to the dual numbers

## 213. The base change of a clifford algebra

### 213.1 The base change of a clifford algebra

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.BaseChange` (189 lines; 4 definitions/instances, 12 results; Eric Wieser)

## 214. Category-theoretic interpretations of `CliffordAlgebra`

### 214.1 Category-theoretic interpretations of `CliffordAlgebra`

*Source:* `Mathlib.LinearAlgebra.CliffordAlgebra.CategoryTheory` (36 lines; 1 definitions/instances, 0 results; Eric Wieser)

# Part XXX. Projectivization

## 215. Projective Spaces

### 215.1 Projective Spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Basic` (267 lines; 12 definitions/instances, 22 results; Adam Topaz)

- 215.1.1 Constructing terms of `ℙ K V`.
- 215.1.2 Other definitions

## 216. Independence in Projective Space

### 216.1 Independence in Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Independence` (122 lines; 2 definitions/instances, 8 results; Michael Blyth)

- 216.1.1 Future Work

## 217. Subspaces of Projective Space

### 217.1 Subspaces of Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Subspace` (296 lines; 11 definitions/instances, 23 results; Michael Blyth)

## 218. Collinearity in Projective Space

### 218.1 Collinearity in Projective Space

*Source:* `Mathlib.LinearAlgebra.Projectivization.Collinear` (123 lines; 1 definitions/instances, 10 results; Edison Xie, Bhavik Mehta)

## 219. Cardinality of projective spaces

### 219.1 Cardinality of projective spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Cardinality` (133 lines; 4 definitions/instances, 6 results; Judith Ludwig, Christian Merten)

## 220. Dot Product and Cross Product on Projective Spaces

### 220.1 Dot Product and Cross Product on Projective Spaces

*Source:* `Mathlib.LinearAlgebra.Projectivization.Constructions` (140 lines; 2 definitions/instances, 15 results; Thomas Browning)

## 221. Group actions on projectivization

### 221.1 Group actions on projectivization

*Source:* `Mathlib.LinearAlgebra.Projectivization.Action` (261 lines; 12 definitions/instances, 8 results; David Loeffler, Antoine Chambert-Loir)

## 222. PSL

### 222.1 Stabilizer of a line in PSL(n, F)

*Source:* `Mathlib.LinearAlgebra.Projectivization.PSL.Stabilizer` (144 lines; 2 definitions/instances, 8 results; Edison Xie)

### 222.2 PSL2

*Source:* `Mathlib.LinearAlgebra.Projectivization.PSL.PSL2` (142 lines; 2 definitions/instances, 9 results; Edison Xie)

> ⚠ no module docstring — this section has no source narrative to start from.

# Part XXXI. The Symplectic Group

## 223. The Symplectic Group

### 223.1 The Symplectic Group

*Source:* `Mathlib.LinearAlgebra.SymplecticGroup` (395 lines; 6 definitions/instances, 25 results; Matej Penciak, Moritz Doll, Fabien Clery, Seed Prover, Huanyu Zheng)

# Part XXXII. Quadratic Form

## 224. Quadratic maps

### 224.1 Quadratic maps

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Basic` (1438 lines; 55 definitions/instances, 121 results; Anne Baanen, Kexing Ying, Eric Wieser) · *cites* [izhakian2016]

- 224.1.1 Associated bilinear maps
- 224.1.2 Orthogonality
- 224.1.3 Quadratic forms and matrices

## 225. Isometric linear maps

### 225.1 Isometric linear maps

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Isometry` (134 lines; 10 definitions/instances, 9 results; Eric Wieser)

## 226. Isometric equivalences with respect to quadratic forms

### 226.1 Isometric equivalences with respect to quadratic forms

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.IsometryEquiv` (218 lines; 14 definitions/instances, 12 results; Kexing Ying, Eric Wieser)

## 227. Quadratic form on product and pi types

### 227.1 Quadratic form on product and pi types

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Prod` (375 lines; 12 definitions/instances, 28 results; Eric Wieser)

## 228. The radical of a quadratic form

### 228.1 The radical of a quadratic form

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Radical` (203 lines; 3 definitions/instances, 14 results; David Loeffler) · *cites* [elman-karpenko-merkurjev-2008]

## 229. Constructing a bilinear map from a quadratic map, given a basis

### 229.1 Constructing a bilinear map from a quadratic map, given a basis

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Basis` (155 lines; 2 definitions/instances, 11 results; Eric Wieser)

## 230. Signature of a quadratic form

### 230.1 Signature of a quadratic form

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Signature` (256 lines; 2 definitions/instances, 22 results; David Loeffler)

- 230.1.1 Main results and definitions
- 230.1.2 Acknowledgements

## 231. Real quadratic forms

### 231.1 Real quadratic forms

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Real` (97 lines; 1 definitions/instances, 4 results; Anne Baanen, Kexing Ying, Eric Wieser)

## 232. Quadratic form structures related to `Module.Dual`

### 232.1 Quadratic form structures related to `Module.Dual`

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.Dual` (194 lines; 5 definitions/instances, 4 results; Eric Wieser) · *cites* [hyman1973], [serre1965]

## 233. Tensor Product

### 233.1 The quadratic form on a tensor product

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct` (177 lines; 5 definitions/instances, 9 results; Eric Wieser)

### 233.2 Linear equivalences of tensor products as isometries

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.TensorProduct.Isometries` (218 lines; 5 definitions/instances, 19 results; Eric Wieser)

## 234. Quadratic forms over an algebraically closed field

### 234.1 Quadratic forms over an algebraically closed field

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.AlgClosed` (70 lines; 2 definitions/instances, 2 results; Anne Baanen, Kexing Ying, Eric Wieser)

## 235. Quadratic Module Cat

### 235.1 The category of quadratic modules

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat` (167 lines; 11 definitions/instances, 13 results; Eric Wieser)

### 235.2 The monoidal category structure on quadratic R-modules

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Monoidal` (154 lines; 4 definitions/instances, 12 results; Eric Wieser)

### 235.3 The monoidal structure on `QuadraticModuleCat` is symmetric.

*Source:* `Mathlib.LinearAlgebra.QuadraticForm.QuadraticModuleCat.Symmetric` (49 lines; 3 definitions/instances, 0 results; Eric Wieser)

# Part XXXIII. Free Module

## 236. Free modules

### 236.1 Free modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Basic` (208 lines; 12 definitions/instances, 13 results; Riccardo Brasca)

## 237. Free modules over PID

### 237.1 Free modules over PID

*Source:* `Mathlib.LinearAlgebra.FreeModule.PID` (719 lines; 18 definitions/instances, 23 results; Anne Baanen)

## 238. Strong rank condition for commutative rings

### 238.1 Strong rank condition for commutative rings

*Source:* `Mathlib.LinearAlgebra.FreeModule.StrongRankCondition` (41 lines; 1 definitions/instances, 0 results; Riccardo Brasca) · *cites* [orzech1971], [djokovic1973], [ribenboim1971]

## 239. Index of submodules of free ℤ-modules (considered as an `AddSubgroup`).

### 239.1 Index of submodules of free ℤ-modules (considered as an `AddSubgroup`).

*Source:* `Mathlib.LinearAlgebra.FreeModule.Int` (215 lines; 0 definitions/instances, 6 results; Joseph Myers)

## 240. Determinants in free (finite) modules

### 240.1 Determinants in free (finite) modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Determinant` (34 lines; 0 definitions/instances, 1 results; Anne Baanen, Alex J. Best)

## 241. Finite

### 241.1 Finite and free modules

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Basic` (58 lines; 2 definitions/instances, 1 results; Riccardo Brasca)

### 241.2 Finite and free modules using matrices

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Matrix` (114 lines; 6 definitions/instances, 6 results; Riccardo Brasca)

### 241.3 Quotient of submodules of full rank in free finite modules over PIDs

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.Quotient` (134 lines; 3 definitions/instances, 3 results; Anne Baanen, Xavier Roblot)

### 241.4 Cardinal of quotient of free finite `ℤ`-modules by submodules of full rank

*Source:* `Mathlib.LinearAlgebra.FreeModule.Finite.CardQuotient` (126 lines; 0 definitions/instances, 5 results; Anne Baanen, Alex J. Best, Xavier Roblot)

## 242. Ideals in free modules over PIDs

### 242.1 Ideals in free modules over PIDs

*Source:* `Mathlib.LinearAlgebra.FreeModule.IdealQuotient` (68 lines; 3 definitions/instances, 2 results; Anne Baanen)

## 243. Norms on free modules over principal ideal domains

### 243.1 Norms on free modules over principal ideal domains

*Source:* `Mathlib.LinearAlgebra.FreeModule.Norm` (72 lines; 1 definitions/instances, 2 results; Junyan Xu)

## 244. Quotienting out a free `ℤ`-module

### 244.1 Quotienting out a free `ℤ`-module

*Source:* `Mathlib.LinearAlgebra.FreeModule.ModN` (120 lines; 8 definitions/instances, 3 results; Yaël Dillies)

# Part XXXIV. Matrix

## 245. Matrices, and 25 further short topics

### 245.1 Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Defs` (790 lines; 56 definitions/instances, 110 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

### 245.2 Array representation of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Array` (84 lines; 2 definitions/instances, 6 results; Paul Cadman)

### 245.3 Matrices in prime characteristic

*Source:* `Mathlib.LinearAlgebra.Matrix.CharP` (42 lines; 3 definitions/instances, 0 results; Aaron Anderson)

### 245.4 Actions by matrices on vectors through `*ᵥ` and `ᵥ*`, cast as `Module`s

*Source:* `Mathlib.LinearAlgebra.Matrix.Action` (81 lines; 8 definitions/instances, 3 results; Eric Wieser)

- 245.4.1 `*ᵥ` as a left-module
- 245.4.2 `*ᵥ` as a right-module

### 245.5 Orthogonal

*Source:* `Mathlib.LinearAlgebra.Matrix.Orthogonal` (80 lines; 2 definitions/instances, 6 results; Lu-Ming Zhang)

### 245.6 Lemmas on integer matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Integer` (172 lines; 2 definitions/instances, 26 results; David Loeffler)

- 245.6.1 Main definitions and results
- 245.6.2 Casts
- 245.6.3 Denominator of a rational matrix
- 245.6.4 Compatibility with `map`
- 245.6.5 Casts from scalar types

### 245.7 Irreducibility and primitivity of nonnegative matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Irreducible.Defs` (243 lines; 4 definitions/instances, 6 results; Matteo Cipollina) · *cites* [seneta2006]

- 245.7.1 Transposition

### 245.8 One by one matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Unique` (65 lines; 5 definitions/instances, 0 results; Yunzhou Xie)

### 245.9 Mₙ(R)-module structure on `Mⁿ`

*Source:* `Mathlib.LinearAlgebra.Matrix.Module` (118 lines; 1 definitions/instances, 10 results; Yunzhou Xie)

### 245.10 Matrices over star rings.

*Source:* `Mathlib.LinearAlgebra.Matrix.ConjTranspose` (481 lines; 10 definitions/instances, 72 results; Ellen Arlt, Blair Shi, Sean Leather, Mario Carneiro, Johan Commelin, Lu-Ming Zhang)

### 245.11 Extra lemmas about invertible matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Invertible` (254 lines; 7 definitions/instances, 18 results; Eric Wieser, Ahmad Alkhalawi)

### 245.12 Row and column matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.RowCol` (468 lines; 4 definitions/instances, 73 results; Anne Baanen, Eric Wieser)

- 245.12.1 Updating rows and columns

### 245.13 Permanent of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Permanent` (118 lines; 1 definitions/instances, 14 results; Moritz Firsching)

### 245.14 Symmetric matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Symmetric` (191 lines; 2 definitions/instances, 32 results; Lu-Ming Zhang)

### 245.15 Circulant matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Circulant` (190 lines; 1 definitions/instances, 27 results; Lu-Ming Zhang)

### 245.16 Dot product of two vectors

*Source:* `Mathlib.LinearAlgebra.Matrix.DotProduct` (181 lines; 1 definitions/instances, 24 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 245.17 Bundled versions of multiplication for matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Bilinear` (200 lines; 3 definitions/instances, 14 results; Eric Wieser)

### 245.18 Nonsingular inverses over semirings

*Source:* `Mathlib.LinearAlgebra.Matrix.SemiringInverse` (406 lines; 5 definitions/instances, 51 results; Thomas Browning)

### 245.19 Matrices of dual numbers are isomorphic to dual numbers over matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.DualNumber` (45 lines; 1 definitions/instances, 0 results; Eric Wieser)

### 245.20 Matrix and vector notation

*Source:* `Mathlib.LinearAlgebra.Matrix.Notation` (539 lines; 1 definitions/instances, 65 results; Anne Baanen, Eric Wieser)

- 245.20.1 Examples

### 245.21 Trace of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Trace` (325 lines; 3 definitions/instances, 44 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 245.21.1 Special cases for `Fin n` for low values of `n`

### 245.22 Hadamard product of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hadamard` (206 lines; 1 definitions/instances, 32 results; Lu-Ming Zhang)

### 245.23 Standard basis on matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.StdBasis` (72 lines; 3 definitions/instances, 2 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 245.24 Ideals in a matrix ring

*Source:* `Mathlib.LinearAlgebra.Matrix.Ideal` (364 lines; 6 definitions/instances, 29 results; Jujian Zhang, Wojciech Nawrocki)

- 245.24.1 Left ideals in a matrix semiring
- 245.24.2 Jacobson radicals of left ideals in a matrix ring
- 245.24.3 Two-sided ideals in a matrix ring
- 245.24.4 Jacobson radicals of two-sided ideals in a matrix ring

### 245.25 Linear maps and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ToLin` (1306 lines; 30 definitions/instances, 151 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

- 245.25.1 Issues
- 245.25.2 Bilinear versions of matrix products

### 245.26 Dual space, linear maps and matrices.

*Source:* `Mathlib.LinearAlgebra.Matrix.Dual` (59 lines; 1 definitions/instances, 2 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

## 246. Determinant

### 246.1 A division-free determinant algorithm

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Defs` (177 lines; 6 definitions/instances, 11 results; Paul Cadman) · *cites* [bird2011]

- 246.1.1 Main lemmas

### 246.2 Determinant of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Basic` (857 lines; 3 definitions/instances, 90 results; Kenny Lau, Chris Hughes, Anne Baanen)

- 246.2.1 `det_zero` section
- 246.2.2 `det_eq` section

### 246.3 Totally nonnegative matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyNonneg` (118 lines; 1 definitions/instances, 12 results; Yaël Dillies)

### 246.4 Correctness of Bird's determinant algorithm

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Bird.Correctness` (308 lines; 4 definitions/instances, 19 results; Paul Cadman) · *cites* [bird2011]

- 246.4.1 Correspondence with the paper
- 246.4.2 Decomposition `S_{p+1}(βᵢ) = { kα | k ∈ βᵢ, α ∈ S_p(β_k) }`
- 246.4.3 Equations (2) and (3): substituting the induction hypothesis
- 246.4.4 Equation (5): first-column Laplace expansion
- 246.4.5 Comparing equations (3) and (5): reindex by sorted insert/delete
- 246.4.6 Bird's Equation (1)
- 246.4.7 instantiating equation (1) to prove Theorem 1

### 246.5 Miscellaneous results about determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.Misc` (102 lines; 0 definitions/instances, 4 results; Xavier Roblot)

### 246.6 Totally unimodular matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Determinant.TotallyUnimodular` (209 lines; 1 definitions/instances, 18 results; Martin Dvorak, Vladimir Kolmogorov, Ivan Sergeev, Bhavik Mehta)

## 247. Changing the index type of a matrix, and 29 further short topics

### 247.1 Changing the index type of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Reindex` (339 lines; 5 definitions/instances, 43 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Snir Broshi)

### 247.2 Absolute values and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.AbsoluteValue` (78 lines; 0 definitions/instances, 3 results; Anne Baanen)

### 247.3 Transvections

*Source:* `Mathlib.LinearAlgebra.Matrix.Transvection` (747 lines; 9 definitions/instances, 45 results; Sébastien Gouëzel)

- 247.3.1 Main definitions and results
- 247.3.2 Reducing matrices by left and right multiplication by transvections

### 247.4 Invertible matrices over a ring with invariant basis number are square.

*Source:* `Mathlib.LinearAlgebra.Matrix.InvariantBasisNumber` (104 lines; 5 definitions/instances, 6 results; Kim Morrison) · *cites* [lam_1999]

### 247.5 Kronecker product of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Kronecker` (584 lines; 6 definitions/instances, 72 results; Filippo A. E. Nuccio, Eric Wieser)

- 247.5.1 Specializations
- 247.5.2 Specialization to `Matrix.kroneckerMap (*)`
- 247.5.3 Specialization to `Matrix.kroneckerMap (⊗ₜ)`

### 247.6 Matrices of polynomials and polynomials of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Polynomial` (101 lines; 0 definitions/instances, 4 results; Yakov Pechersky)

### 247.7 Vectorization of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Vec` (200 lines; 1 definitions/instances, 28 results; Eric Wieser)

### 247.8 Diagonal matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.IsDiag` (180 lines; 1 definitions/instances, 25 results; Lu-Ming Zhang)

### 247.9 Matrices of multivariate polynomials

*Source:* `Mathlib.LinearAlgebra.Matrix.MvPolynomial` (87 lines; 1 definitions/instances, 6 results; Eric Wieser)

### 247.10 Bases and matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Basis` (284 lines; 3 definitions/instances, 28 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 247.11 Cramer's rule and adjugate matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Adjugate` (521 lines; 3 definitions/instances, 52 results; Anne Baanen)

- 247.11.1 `cramer` section
- 247.11.2 `adjugate` section

### 247.12 Matrices associated with non-degenerate bilinear forms

*Source:* `Mathlib.LinearAlgebra.Matrix.Nondegenerate` (422 lines; 3 definitions/instances, 56 results; Anne Baanen)

### 247.13 The finite-dimensional space of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.FiniteDimensional` (68 lines; 3 definitions/instances, 0 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 247.14 Hadamard matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.HadamardMatrix` (262 lines; 1 definitions/instances, 19 results; Dennj Osele) · *cites* [deLauneyFlannery2011]

### 247.15 Linear independence and nonsingularity of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Nonsingular` (161 lines; 1 definitions/instances, 18 results; Junyan Xu) · *cites* [Tan2016]

### 247.16 Diagonal matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Diagonal` (105 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 247.17 The convolutive star ring on matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.WithConv` (154 lines; 32 definitions/instances, 10 results; Monica Omar)

### 247.18 The Special Linear group $SL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.SpecialLinearGroup` (985 lines; 36 definitions/instances, 99 results; Anne Baanen, Wen Yang, Nicola Falciola)

### 247.19 Matrices with fixed determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.FixedDetMatrices` (280 lines; 8 definitions/instances, 22 results; Chris Birkbeck)

### 247.20 Projective Special Linear Group

*Source:* `Mathlib.LinearAlgebra.Matrix.ProjectiveSpecialLinearGroup` (43 lines; 1 definitions/instances, 0 results; Wen Yang)

### 247.21 Nonsingular inverses

*Source:* `Mathlib.LinearAlgebra.Matrix.NonsingularInverse` (810 lines; 17 definitions/instances, 95 results; Anne Baanen, Lu-Ming Zhang)

- 247.21.1 Matrices are `Invertible` iff their determinants are
- 247.21.2 A noncomputable `Inv` instance
- 247.21.3 Inverses of permutated matrices
- 247.21.4 More results about determinants
- 247.21.5 More results about traces

### 247.22 Matrices and base change

*Source:* `Mathlib.LinearAlgebra.Matrix.BaseChange` (67 lines; 0 definitions/instances, 2 results; Oliver Nash)

### 247.23 2×2 block matrices and the Schur complement

*Source:* `Mathlib.LinearAlgebra.Matrix.SchurComplement` (447 lines; 12 definitions/instances, 22 results; Alexander Bentkamp, Eric Wieser, Jeremy Avigad, Johan Commelin)

- 247.23.1 2×2 block matrices
- 247.23.2 Lemmas about `Matrix.det`

### 247.24 Integer powers of square matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ZPow` (290 lines; 1 definitions/instances, 39 results; Yakov Pechersky)

### 247.25 Symmetrizable Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Symmetrizable` (210 lines; 2 definitions/instances, 20 results; Rida Hamadani)

### 247.26 Block matrices and their determinant

*Source:* `Mathlib.LinearAlgebra.Matrix.Block` (728 lines; 12 definitions/instances, 79 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen, Wen Yang)

- 247.26.1 Trace
- 247.26.2 Determinant
- 247.26.3 Invertible

### 247.27 Hermitian matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hermitian` (427 lines; 2 definitions/instances, 61 results; Alexander Bentkamp)

### 247.28 Rank of matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Rank` (664 lines; 3 definitions/instances, 77 results; Johan Commelin, Eric Wieser)

- 247.28.1 Lemmas about transpose and conjugate transpose

### 247.29 Row echelon forms

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Basic` (118 lines; 4 definitions/instances, 7 results; Rao Xiaojia)

- 247.29.1 Leading entries
- 247.29.2 Reduced row echelon form
- 247.29.3 Properties of row echelon forms

### 247.30 Pivots of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Pivot` (183 lines; 2 definitions/instances, 9 results; Rao Xiaojia)

- 247.30.1 Decidability

### 247.31 Echelon decomposition certificates

*Source:* `Mathlib.LinearAlgebra.Matrix.Echelon.Decomposition` (71 lines; 1 definitions/instances, 2 results; Rao Xiaojia)

### 247.32 Gershgorin's circle theorem

*Source:* `Mathlib.LinearAlgebra.Matrix.Gershgorin` (77 lines; 0 definitions/instances, 3 results; Xavier Roblot)

## 248. Charpoly

### 248.1 Characteristic polynomials and the Cayley-Hamilton theorem

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Basic` (339 lines; 2 definitions/instances, 43 results; Kim Morrison)

### 248.2 Characteristic polynomials

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Coeff` (476 lines; 1 definitions/instances, 31 results; Aaron Anderson, Jalex Stark, Slava Naprienko)

### 248.3 Cayley-Hamilton theorem for f.g. modules.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.LinearMap` (239 lines; 5 definitions/instances, 22 results; Andrew Yang) · *cites* [matsumura1987], [Eisenbud1995]

### 248.4 The universal characteristic polynomial

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Univ` (108 lines; 1 definitions/instances, 8 results; Johan Commelin)

### 248.5 The minimal polynomial divides the characteristic polynomial of a matrix.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Minpoly` (85 lines; 0 definitions/instances, 8 results; Aaron Anderson, Jalex Stark, Eric Wieser)

### 248.6 Results on characteristic polynomials and traces over finite fields.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.FiniteField` (63 lines; 0 definitions/instances, 4 results; Aaron Anderson, Jalex Stark)

### 248.7 The discriminant of a matrix

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Disc` (49 lines; 1 definitions/instances, 4 results; David Loeffler)

### 248.8 Eigenvalues are characteristic polynomial roots.

*Source:* `Mathlib.LinearAlgebra.Matrix.Charpoly.Eigs` (115 lines; 0 definitions/instances, 8 results; Mohanad Ahmed)

## 249. Hessenberg

### 249.1 Upper Hessenberg matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Hessenberg.Defs` (60 lines; 3 definitions/instances, 3 results; Paul Cadman)

### 249.2 Hessenberg similarity certificates

*Source:* `Mathlib.LinearAlgebra.Matrix.Hessenberg.Similarity` (64 lines; 1 definitions/instances, 1 results; Paul Cadman)

## 250. General Linear Group

### 250.1 The General Linear group $GL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Defs` (571 lines; 28 definitions/instances, 64 results; Chris Birkbeck)

### 250.2 Basic lemmas about the general linear group $GL(n, R)$

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Basic` (99 lines; 1 definitions/instances, 4 results; Chris Birkbeck)

### 250.3 Polynomial identities from evaluation at invertible matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.MvPolynomial` (55 lines; 0 definitions/instances, 1 results; Kim Morrison)

### 250.4 Cardinal of the general linear group over finite rings

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Card` (139 lines; 1 definitions/instances, 7 results; Chris Birkbeck, Inna Capdeboscq, Johan Commelin, Thomas Lanard, Peiran Wu)

### 250.5 Classification of elements of `GL (Fin 2) R`

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.FinTwo` (322 lines; 9 definitions/instances, 29 results; David Loeffler)

### 250.6 Projective general linear group

*Source:* `Mathlib.LinearAlgebra.Matrix.GeneralLinearGroup.Projective` (249 lines; 10 definitions/instances, 21 results; Yury G. Kudryashov, Edison Xie)

## 251. Matrices and linear equivalences, and 9 further short topics

### 251.1 Matrices and linear equivalences

*Source:* `Mathlib.LinearAlgebra.Matrix.ToLinearEquiv` (315 lines; 2 definitions/instances, 23 results; Johannes Hölzl, Patrick Massot, Casper Putz, Anne Baanen)

### 251.2 Sesquilinear form

*Source:* `Mathlib.LinearAlgebra.Matrix.SesquilinearForm` (885 lines; 15 definitions/instances, 93 results; Anne Baanen, Kexing Ying, Moritz Doll)

- 251.2.1 Bilinear maps over `n → R`
- 251.2.2 Bilinear maps over arbitrary vector spaces
- 251.2.3 Adjoint pairs
- 251.2.4 Nondegenerate bilinear forms

### 251.3 Bilinear form

*Source:* `Mathlib.LinearAlgebra.Matrix.BilinearForm` (541 lines; 8 definitions/instances, 78 results; Anne Baanen, Kexing Ying)

- 251.3.1 `ToMatrix'` section
- 251.3.2 `ToMatrix` section

### 251.4 Positive Definite Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.PosDef` (784 lines; 3 definitions/instances, 93 results; Alexander Bentkamp, Mohanad Ahmed)

- 251.4.1 Positive semidefinite matrices
- 251.4.2 Positive definite matrices
- 251.4.3 Finite positive semidefinite matrices
- 251.4.4 Finite Positive definite matrices

### 251.5 Z-matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.ZMatrix` (86 lines; 0 definitions/instances, 2 results; Suzuka Yu, Oliver Nash)

### 251.6 Permutation matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Permutation` (119 lines; 2 definitions/instances, 11 results; Anne Baanen)

### 251.7 Row- and Column-stochastic matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Stochastic` (258 lines; 2 definitions/instances, 28 results; Steven Herbert)

### 251.8 Swap matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Swap` (146 lines; 2 definitions/instances, 17 results; Judith Ludwig, Christian Merten)

- 251.8.1 Implementation detail

### 251.9 Elementary row operations

*Source:* `Mathlib.LinearAlgebra.Matrix.ElementaryRowOperations` (159 lines; 4 definitions/instances, 15 results; Junye Ji, Joseph Qian, Veer Shukla, Dhruv Bhatia, Zheng Wu)

### 251.10 Cartan matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Cartan.Basic` (699 lines; 15 definitions/instances, 90 results; Oliver Nash, Jonathan Reich) · *cites* [bourbaki1968], [humphreys1972]

- 251.10.1 Exceptional types and the E family
- 251.10.2 Classical types
- 251.10.3 Exceptional Cartan matrices
- 251.10.4 Classical Cartan matrices
- 251.10.5 Properties
- 251.10.6 Transpose properties
- 251.10.7 Small cases
- 251.10.8 Exceptional matrix diagonal entries
- 251.10.9 Exceptional matrix off-diagonal entries
- 251.10.10 Exceptional matrix transpose properties
- 251.10.11 Exceptional matrix determinants

### 251.11 Realisations of Cartan Matrices

*Source:* `Mathlib.LinearAlgebra.Matrix.Cartan.Realisation` (681 lines; 25 definitions/instances, 53 results; Oliver Nash)

- 251.11.1 Main definitions and statements

# Part XXXV. Root System

## 252. Root data and root systems

### 252.1 Root data and root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Defs` (686 lines; 16 definitions/instances, 95 results; Oliver Nash, Deepro Choudhury, Scott Carnahan)

## 253. Root pairings made from bilinear forms

### 253.1 Root pairings made from bilinear forms

*Source:* `Mathlib.LinearAlgebra.RootSystem.OfBilinear` (189 lines; 3 definitions/instances, 6 results; Scott Carnahan)

## 254. Root pairings taking values in a subring

### 254.1 Root pairings taking values in a subring

*Source:* `Mathlib.LinearAlgebra.RootSystem.IsValuedIn` (375 lines; 15 definitions/instances, 41 results; Scott Carnahan, Oliver Nash)

## 255. Base change for root pairings

### 255.1 Base change for root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.BaseChange` (140 lines; 6 definitions/instances, 4 results; Oliver Nash)

## 256. Reduced root pairings

### 256.1 Reduced root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Reduced` (318 lines; 2 definitions/instances, 24 results; Oliver Nash, Scott Carnahan)

## 257. Invariant and root-positive bilinear forms on root pairings

### 257.1 Invariant and root-positive bilinear forms on root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.RootPositive` (233 lines; 5 definitions/instances, 20 results; Scott Carnahan)

- 257.1.1 Main definitions / results:

## 258. Root data and root systems

### 258.1 Root data and root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Basic` (283 lines; 3 definitions/instances, 8 results; Oliver Nash, Deepro Choudhury, Scott Carnahan)

- 258.1.1 Main definitions / results:

## 259. Morphisms of root pairings

### 259.1 Morphisms of root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Hom` (764 lines; 28 definitions/instances, 59 results; Scott Carnahan)

## 260. The category of root pairings

### 260.1 The category of root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.RootPairingCat` (70 lines; 2 definitions/instances, 0 results; Scott Carnahan)

## 261. The Weyl group of a root pairing

### 261.1 The Weyl group of a root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.WeylGroup` (160 lines; 5 definitions/instances, 11 results; Scott Carnahan)

## 262. Irreducible root pairings

### 262.1 Irreducible root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Irreducible` (315 lines; 6 definitions/instances, 22 results; Oliver Nash)

- 262.1.1 Main definitions and statements

## 263. Chains of roots

### 263.1 Chains of roots

*Source:* `Mathlib.LinearAlgebra.RootSystem.Chain` (485 lines; 4 definitions/instances, 37 results; Oliver Nash)

- 263.1.1 Main definitions and statements

## 264. Bases for root pairings / systems

### 264.1 Bases for root pairings / systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.Base` (836 lines; 10 definitions/instances, 58 results; Oliver Nash) · *cites* [serre1965], [bourbaki1968]

- 264.1.1 Main definitions and statements

## 265. Finite

### 265.1 The canonical bilinear form on a finite root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.CanonicalBilinear` (415 lines; 8 definitions/instances, 44 results; Scott Carnahan) · *cites* [bourbaki1968], [demazure1970]

### 265.2 Nondegeneracy of the polarization on a finite root pairing

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.Nondegenerate` (444 lines; 7 definitions/instances, 37 results; Scott Carnahan) · *cites* [bourbaki1968], [demazure1970]

### 265.3 Structural lemmas about finite crystallographic root pairings

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.Lemmas` (423 lines; 0 definitions/instances, 25 results; Oliver Nash)

### 265.4 Properties of the `𝔤₂` root system.

*Source:* `Mathlib.LinearAlgebra.RootSystem.Finite.G2` (628 lines; 20 definitions/instances, 43 results; Oliver Nash)

## 266. Existence of bases for crystallographic root systems

### 266.1 Existence of bases for crystallographic root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.BaseExists` (333 lines; 1 definitions/instances, 10 results; Oliver Nash) · *cites* [serre1965]

## 267. Cartan matrices for root systems

### 267.1 Cartan matrices for root systems

*Source:* `Mathlib.LinearAlgebra.RootSystem.CartanMatrix` (429 lines; 3 definitions/instances, 26 results; Oliver Nash)

## 268. Geck Construction

### 268.1 Supporting lemmas for Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Lemmas` (382 lines; 0 definitions/instances, 8 results; Oliver Nash) · *cites* [Geck2017]

### 268.2 Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basic` (438 lines; 15 definitions/instances, 29 results; Oliver Nash) · *cites* [Geck2017]

- 268.2.1 Main definitions and statements
- 268.2.2 Alternative approaches

### 268.3 Relations in Geck's construction of a Lie algebra associated to a root system

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Relations` (340 lines; 0 definitions/instances, 9 results; Oliver Nash) · *cites* [Geck2017]

### 268.4 Geck's construction of a Lie algebra associated to a root system yields semisimple algebras

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Semisimple` (400 lines; 2 definitions/instances, 9 results; Oliver Nash) · *cites* [Geck2017]

### 268.5 Geck's construction is complete

*Source:* `Mathlib.LinearAlgebra.RootSystem.GeckConstruction.Basis` (143 lines; 5 definitions/instances, 1 results; Oliver Nash)

- 268.5.1 Main definitions / results:

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.LinearAlgebra.AffineSpace.Defs`, `Mathlib.LinearAlgebra.ConvexSpace`, `Mathlib.LinearAlgebra.ConvexSpace.AffineSpace`, `Mathlib.LinearAlgebra.Matrix.Cartan`, `Mathlib.LinearAlgebra.PiTensorProduct`.

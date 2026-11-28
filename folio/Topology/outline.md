# Topology — narrative outline

> Linearised from the import graph of `Mathlib/Topology` at revision `76aee2b` by `lean-library-ingest`. 699 modules, 24026 declarations (6474 with docstrings), in 40 parts. Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

# Part I. Subpaths and concatenation of paths; Openness and closedness of a set

## 1. Subpaths and concatenation of paths

### 1.1 Subpaths and concatenation of paths

*Source:* `Mathlib.Topology.Subpath` (232 lines; 6 definitions/instances, 17 results; Sebastian Kumar)

- 1.1.1 Subpaths
- 1.1.2 Concatenation of paths

## 2. Openness and closedness of a set

### 2.1 Openness and closedness of a set

*Source:* `Mathlib.Topology.Basic` (258 lines; 1 definitions/instances, 42 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad) · *cites* [bourbaki1966], [james1999]

- 2.1.1 Limits of filters in topological spaces

# Part II. Defs

## 3. Basic definitions about topological spaces

### 3.1 Basic definitions about topological spaces

*Source:* `Mathlib.Topology.Defs.Basic` (266 lines; 17 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 3.1.1 Predicates on sets
- 3.1.2 Notation for non-standard topologies

## 4. Definitions about filters in topological spaces

### 4.1 Definitions about filters in topological spaces

*Source:* `Mathlib.Topology.Defs.Filter` (364 lines; 29 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 4.1.1 Neighborhoods filter
- 4.1.2 Continuity at a point
- 4.1.3 Limits
- 4.1.4 Cluster points and accumulation points

## 5. Sequences in topological spaces

### 5.1 Sequences in topological spaces

*Source:* `Mathlib.Topology.Defs.Sequences` (101 lines; 7 definitions/instances, 1 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

- 5.1.1 Set operation
- 5.1.2 Predicates
- 5.1.3 Type classes

## 6. Limit of an ultrafilter.

### 6.1 Limit of an ultrafilter.

*Source:* `Mathlib.Topology.Defs.Ultrafilter` (34 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 7. Induced and coinduced topologies

### 7.1 Induced and coinduced topologies

*Source:* `Mathlib.Topology.Defs.Induced` (173 lines; 12 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

# Part III. Basic lemmas and instances about the `WithTopology` type synonym, and 33 further short topics

## 8. Basic lemmas and instances about the `WithTopology` type synonym

### 8.1 Basic lemmas and instances about the `WithTopology` type synonym

*Source:* `Mathlib.Topology.WithTopology` (166 lines; 19 definitions/instances, 18 results; Yury Kudryashov)

- 8.1.1 Set-theoretic lemmas
- 8.1.2 Instance transfers

## 9. Interior, closure and frontier of a set

### 9.1 Interior, closure and frontier of a set

*Source:* `Mathlib.Topology.Closure` (638 lines; 1 definitions/instances, 134 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 10. Neighborhoods in topological spaces

### 10.1 Neighborhoods in topological spaces

*Source:* `Mathlib.Topology.Neighborhoods` (383 lines; 1 definitions/instances, 74 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 10.1.1 Interior, closure and frontier in terms of neighborhoods

## 11. Lemmas on cluster and accumulation points

### 11.1 Lemmas on cluster and accumulation points

*Source:* `Mathlib.Topology.ClusterPt` (365 lines; 0 definitions/instances, 72 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 12. Continuity in topological spaces

### 12.1 Continuity in topological spaces

*Source:* `Mathlib.Topology.Continuous` (464 lines; 2 definitions/instances, 66 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 12.1.1 Function with dense range

## 13. Neighborhoods of a set

### 13.1 Neighborhoods of a set

*Source:* `Mathlib.Topology.NhdsSet` (217 lines; 0 definitions/instances, 46 results; Floris van Doorn, Patrick Massot)

- 13.1.1 Main Properties

## 14. Partial functions and topological spaces

### 14.1 Partial functions and topological spaces

*Source:* `Mathlib.Topology.Partial` (83 lines; 1 definitions/instances, 7 results; Jeremy Avigad)

- 14.1.1 Continuity and partial functions

## 15. Characterization of basic topological properties in terms of ultrafilters

### 15.1 Characterization of basic topological properties in terms of ultrafilters

*Source:* `Mathlib.Topology.Ultrafilter` (62 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 16. Constructions

### 16.1 Disjoint unions and products of topological spaces

*Source:* `Mathlib.Topology.Constructions.SumProd` (1087 lines; 19 definitions/instances, 177 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 16.2 Constructions of new topological spaces from old ones

*Source:* `Mathlib.Topology.Constructions` (1471 lines; 36 definitions/instances, 232 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 16.2.1 `Additive`, `Multiplicative`
- 16.2.2 Order dual

## 17. Neighborhoods relative to a subset

### 17.1 Neighborhoods relative to a subset

*Source:* `Mathlib.Topology.NhdsWithin` (653 lines; 3 definitions/instances, 131 results; Jeremy Avigad, Sébastien Gouëzel)

- 17.1.1 Properties of the neighborhood-within filter
- 17.1.2 `nhdsWithin` and subtypes
- 17.1.3 The `nhdsSetWithin`-filter

## 18. Neighborhoods and continuity relative to a subset

### 18.1 Neighborhoods and continuity relative to a subset

*Source:* `Mathlib.Topology.ContinuousOn` (981 lines; 0 definitions/instances, 170 results; Sébastien Gouëzel)

- 18.1.1 `ContinuousWithinAt`
- 18.1.2 `ContinuousOn`
- 18.1.3 Congruence and monotonicity properties with respect to sets
- 18.1.4 Relation between `ContinuousAt` and `ContinuousWithinAt`
- 18.1.5 Congruence properties with respect to functions
- 18.1.6 Composition
- 18.1.7 Image
- 18.1.8 Product
- 18.1.9 Pi
- 18.1.10 Specific functions

## 19. Continuity of piecewise defined functions

### 19.1 Continuity of piecewise defined functions

*Source:* `Mathlib.Topology.Piecewise` (174 lines; 0 definitions/instances, 19 results; Sébastien Gouëzel)

## 20. Clopen sets

### 20.1 Clopen sets

*Source:* `Mathlib.Topology.Clopen` (153 lines; 0 definitions/instances, 30 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 21. Topology generated by its restrictions to subsets

### 21.1 Topology generated by its restrictions to subsets

*Source:* `Mathlib.Topology.Coherent` (98 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

## 22. Locally finite families of sets

### 22.1 Locally finite families of sets

*Source:* `Mathlib.Topology.LocallyFinite` (226 lines; 1 definitions/instances, 31 results; Yury Kudryashov)

## 23. Locally closed sets

### 23.1 Locally closed sets

*Source:* `Mathlib.Topology.LocallyClosed` (387 lines; 0 definitions/instances, 44 results; Andrew Yang, Anatole Dedecker)

## 24. Bases of topologies. Countability axioms.

### 24.1 Bases of topologies. Countability axioms.

*Source:* `Mathlib.Topology.Bases` (1197 lines; 32 definitions/instances, 118 results; Johannes Hölzl, Mario Carneiro)

## 25. Continuity of the restriction function for functions indexed by a preorder

### 25.1 Continuity of the restriction function for functions indexed by a preorder

*Source:* `Mathlib.Topology.PreorderRestrict` (47 lines; 0 definitions/instances, 4 results; Etienne Marion)

## 26. Inseparable points in a topological space

### 26.1 Inseparable points in a topological space

*Source:* `Mathlib.Topology.Inseparable` (811 lines; 15 definitions/instances, 154 results; Andrew Yang, Yury Kudryashov)

- 26.1.1 `Specializes` relation
- 26.1.2 `Inseparable` relation
- 26.1.3 Separation quotient

## 27. Neighborhoods kernel of a set

### 27.1 Neighborhoods kernel of a set

*Source:* `Mathlib.Topology.NhdsKer` (146 lines; 0 definitions/instances, 31 results; Yaël Dillies, Yury Kudryashov)

## 28. Pointwise convergence of indicator functions

### 28.1 Pointwise convergence of indicator functions

*Source:* `Mathlib.Topology.IndicatorConstPointwise` (128 lines; 0 definitions/instances, 7 results; Kalle Kytölä)

## 29. Discrete subsets of topological spaces

### 29.1 Discrete subsets of topological spaces

*Source:* `Mathlib.Topology.DiscreteSubset` (608 lines; 2 definitions/instances, 77 results; Oliver Nash, Bhavik Mehta, Daniel Weber, Stefan Kebekus)

- 29.1.1 Discreteness and compact sets
- 29.1.2 Co-discrete open sets
- 29.1.3 Finite union of discrete closed sets

## 30. Irreducibility in topological spaces

### 30.1 Irreducibility in topological spaces

*Source:* `Mathlib.Topology.Irreducible` (548 lines; 10 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 30.1.1 On the definition of irreducible and connected sets/spaces

## 31. Topology on the set of filters on a type

### 31.1 Topology on the set of filters on a type

*Source:* `Mathlib.Topology.Filter` (223 lines; 3 definitions/instances, 37 results; Yury Kudryashov)

## 32. Hom

### 32.1 Bundled morphisms with continuous evaluation at a point

*Source:* `Mathlib.Topology.Hom.ContinuousEvalConst` (97 lines; 1 definitions/instances, 12 results; Yury Kudryashov)

### 32.2 Bundled maps with evaluation continuous in both variables

*Source:* `Mathlib.Topology.Hom.ContinuousEval` (73 lines; 3 definitions/instances, 6 results; Yury Kudryashov)

### 32.3 Continuous open maps

*Source:* `Mathlib.Topology.Hom.Open` (162 lines; 9 definitions/instances, 15 results; Yaël Dillies)

- 32.3.1 Types of morphisms
- 32.3.2 Typeclasses

## 33. Separated maps and locally injective maps out of a topological space.

### 33.1 Separated maps and locally injective maps out of a topological space.

*Source:* `Mathlib.Topology.SeparatedMap` (226 lines; 2 definitions/instances, 27 results; Junyan Xu)

## 34. Sober spaces

### 34.1 Sober spaces

*Source:* `Mathlib.Topology.Sober` (349 lines; 10 definitions/instances, 42 results; Andrew Yang)

## 35. Dense embeddings

### 35.1 Dense embeddings

*Source:* `Mathlib.Topology.DenseEmbedding` (405 lines; 5 definitions/instances, 52 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

## 36. Extending a function from a subset

### 36.1 Extending a function from a subset

*Source:* `Mathlib.Topology.ExtendFrom` (89 lines; 1 definitions/instances, 5 results; Patrick Massot, Anatole Dedecker)

## 37. Perfect Sets

### 37.1 Perfect Sets

*Source:* `Mathlib.Topology.Perfect` (286 lines; 5 definitions/instances, 14 results; Felix Weilacher) · *cites* [kechris1995]

- 37.1.1 See also

## 38. Derived set

### 38.1 Derived set

*Source:* `Mathlib.Topology.DerivedSet` (132 lines; 2 definitions/instances, 17 results; Daniel Weber)

## 39. Cantor-Bendixson derivatives and perfect kernel

### 39.1 Cantor-Bendixson derivatives and perfect kernel

*Source:* `Mathlib.Topology.CantorBendixson` (244 lines; 2 definitions/instances, 18 results; Zikang Yu)

## 40. The shrinking lemma

### 40.1 The shrinking lemma

*Source:* `Mathlib.Topology.ShrinkingLemma` (374 lines; 6 definitions/instances, 14 results; Yury Kudryashov, Reid Barton)

## 41. The compact-open topology

### 41.1 The compact-open topology

*Source:* `Mathlib.Topology.CompactOpen` (664 lines; 21 definitions/instances, 58 results; Reid Barton)

# Part IV. Homeomorph

## 42. Homeomorphisms

### 42.1 Homeomorphisms

*Source:* `Mathlib.Topology.Homeomorph.Defs` (614 lines; 22 definitions/instances, 104 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton)

- 42.1.1 Main definitions and results

## 43. Transfer topological structure across `Equiv`s

### 43.1 Transfer topological structure across `Equiv`s

*Source:* `Mathlib.Topology.Homeomorph.TransferInstance` (47 lines; 2 definitions/instances, 0 results; Michael Rothgang)

## 44. Homeomorphisms between quotient spaces

### 44.1 Homeomorphisms between quotient spaces

*Source:* `Mathlib.Topology.Homeomorph.Quotient` (74 lines; 7 definitions/instances, 1 results; Anatole Dedecker)

## 45. Further properties of homeomorphisms

### 45.1 Further properties of homeomorphisms

*Source:* `Mathlib.Topology.Homeomorph.Lemmas` (655 lines; 31 definitions/instances, 65 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton)

# Part V. Infinite Hausdorff topological spaces, and 12 further short topics

## 46. Infinite Hausdorff topological spaces

### 46.1 Infinite Hausdorff topological spaces

*Source:* `Mathlib.Topology.NatEmbedding` (81 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

## 47. Partial Homeomorph

### 47.1 Partial homeomorphisms: definitions

*Source:* `Mathlib.Topology.PartialHomeomorph.Defs` (226 lines; 9 definitions/instances, 30 results; Sébastien Gouëzel)

- 47.1.1 Local coding conventions

### 47.2 Partial homeomorphisms: basic theory

*Source:* `Mathlib.Topology.PartialHomeomorph.Basic` (262 lines; 10 definitions/instances, 25 results; Sébastien Gouëzel)

- 47.2.1 Embeddings

## 48. Extremally disconnected spaces

### 48.1 Extremally disconnected spaces

*Source:* `Mathlib.Topology.ExtremallyDisconnected` (334 lines; 6 definitions/instances, 10 results; Johan Commelin) · *cites* [gleason1958]

## 49. Restriction of a closed compact set in a product space to a set of coordinates

### 49.1 Restriction of a closed compact set in a product space to a set of coordinates

*Source:* `Mathlib.Topology.IsClosedRestrict` (152 lines; 2 definitions/instances, 10 results; Rémy Degenne, Peter Pfaffelhuber)

## 50. Fibers of a map from a topological space

### 50.1 Fibers of a map from a topological space

*Source:* `Mathlib.Topology.FiberPartition` (79 lines; 5 definitions/instances, 2 results; Dagur Asgeirsson)

## 51. Clopen subsets in Cartesian products

### 51.1 Clopen subsets in Cartesian products

*Source:* `Mathlib.Topology.ClopenBox` (102 lines; 2 definitions/instances, 4 results; Dagur Asgeirsson) · *cites* [engelking1989]

## 52. GDelta

### 52.1 `Gδ` sets

*Source:* `Mathlib.Topology.GDelta.Basic` (385 lines; 5 definitions/instances, 45 results; Sébastien Gouëzel, Yury Kudryashov)

### 52.2 `Gδ` sets and metrizable spaces

*Source:* `Mathlib.Topology.GDelta.MetrizableSpace` (70 lines; 4 definitions/instances, 1 results; Sébastien Gouëzel, Yury Kudryashov, Aaron Liu)

## 53. Noetherian space

### 53.1 Noetherian space

*Source:* `Mathlib.Topology.NoetherianSpace` (226 lines; 7 definitions/instances, 21 results; Andrew Yang)

## 54. Quasi-separated spaces

### 54.1 Quasi-separated spaces

*Source:* `Mathlib.Topology.QuasiSeparated` (178 lines; 4 definitions/instances, 14 results; Andrew Yang)

## 55. The Krull dimension of a topological space

### 55.1 The Krull dimension of a topological space

*Source:* `Mathlib.Topology.KrullDimension` (144 lines; 2 definitions/instances, 8 results; Jujian Zhang, Fangming Li, Alessandro D'Angelo)

- 55.1.1 Main dimension theorems

## 56. Sequences in topological spaces

### 56.1 Sequences in topological spaces

*Source:* `Mathlib.Topology.Sequences` (422 lines; 7 definitions/instances, 37 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

- 56.1.1 Set operation
- 56.1.2 Predicates
- 56.1.3 Type classes
- 56.1.4 Sequential closures, sequential continuity, and sequential spaces.

## 57. Properties of maps that are local at the target or at the source.

### 57.1 Properties of maps that are local at the target or at the source.

*Source:* `Mathlib.Topology.LocalAtTarget` (278 lines; 0 definitions/instances, 25 results; Andrew Yang)

## 58. Jacobson spaces

### 58.1 Jacobson spaces

*Source:* `Mathlib.Topology.JacobsonSpace` (215 lines; 4 definitions/instances, 16 results; Andrew Yang)

# Part VI. Open Partial Homeomorph

## 59. Partial homeomorphisms: definitions

### 59.1 Partial homeomorphisms: definitions

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Defs` (261 lines; 9 definitions/instances, 33 results; Sébastien Gouëzel)

- 59.1.1 Local coding conventions

## 60. Partial homeomorphisms: basic theory

### 60.1 Partial homeomorphisms: basic theory

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Basic` (267 lines; 9 definitions/instances, 33 results; Sébastien Gouëzel)

- 60.1.1 Open embeddings

## 61. Partial homeomorphisms and continuity

### 61.1 Partial homeomorphisms and continuity

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Continuity` (211 lines; 0 definitions/instances, 27 results; Sébastien Gouëzel)

## 62. Partial homeomorphisms: Images of sets

### 62.1 Partial homeomorphisms: Images of sets

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.IsImage` (412 lines; 7 definitions/instances, 61 results; Sébastien Gouëzel)

- 62.1.1 Local coding conventions
- 62.1.2 `OpenPartialHomeomorph.IsImage` relation
- 62.1.3 Restriction
- 62.1.4 ofSet

## 63. Partial homeomorphisms: composition

### 63.1 Partial homeomorphisms: composition

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Composition` (252 lines; 3 definitions/instances, 34 results; Sébastien Gouëzel)

- 63.1.1 Composition

## 64. Constructions of new partial homeomorphisms from old

### 64.1 Constructions of new partial homeomorphisms from old

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Constructions` (438 lines; 8 definitions/instances, 32 results; Sébastien Gouëzel)

- 64.1.1 Constants
- 64.1.2 Products
- 64.1.3 Pi types
- 64.1.4 Disjoint union
- 64.1.5 Restriction to a subtype
- 64.1.6 Extending along an open embedding

# Part VII. Local homeomorphisms; Constructible sets

## 65. Local homeomorphisms

### 65.1 Local homeomorphisms

*Source:* `Mathlib.Topology.IsLocalHomeomorph` (320 lines; 4 definitions/instances, 38 results; Thomas Browning)

## 66. Constructible sets

### 66.1 Constructible sets

*Source:* `Mathlib.Topology.Constructible` (541 lines; 3 definitions/instances, 72 results; Yaël Dillies)

- 66.1.1 retrocompact sets
- 66.1.2 Locally constructible sets

# Part VIII. Spectral

## 67. Spectral maps

### 67.1 Spectral maps

*Source:* `Mathlib.Topology.Spectral.Hom` (216 lines; 12 definitions/instances, 22 results; Yaël Dillies)

## 68. Prespectral spaces

### 68.1 Prespectral spaces

*Source:* `Mathlib.Topology.Spectral.Prespectral` (200 lines; 6 definitions/instances, 10 results; Andrew Yang)

## 69. Spectral spaces

### 69.1 Spectral spaces

*Source:* `Mathlib.Topology.Spectral.Basic` (48 lines; 1 definitions/instances, 1 results; Fangming Li, Panagiotis Angelinos)

## 70. Constructible topology

### 70.1 Constructible topology

*Source:* `Mathlib.Topology.Spectral.ConstructibleTopology` (235 lines; 4 definitions/instances, 17 results; Johan Commelin, Jiedong Jiang, Fangming Li, Christian Merten)

- 70.1.1 Main definitions and results

# Part IX. Fiber Bundle

## 71. Maps equivariantly-homeomorphic to projection in a product

### 71.1 Maps equivariantly-homeomorphic to projection in a product

*Source:* `Mathlib.Topology.FiberBundle.IsHomeomorphicTrivialBundle` (78 lines; 1 definitions/instances, 7 results; Sébastien Gouëzel)

## 72. Trivializations

### 72.1 Trivializations

*Source:* `Mathlib.Topology.FiberBundle.Trivialization` (1009 lines; 42 definitions/instances, 103 results; Sébastien Gouëzel)

- 72.1.1 Basic definitions
- 72.1.2 Operations on bundles

## 73. Fiber bundles

### 73.1 Fiber bundles

*Source:* `Mathlib.Topology.FiberBundle.Basic` (916 lines; 25 definitions/instances, 59 results; Sébastien Gouëzel, Floris van Doorn, Heather Macbeth)

- 73.1.1 Basic definitions
- 73.1.2 Construction of a bundle from trivializations
- 73.1.3 Data vs mixins
- 73.1.4 Core construction
- 73.1.5 General definition of fiber bundles
- 73.1.6 Core construction for constructing fiber bundles
- 73.1.7 Prebundle construction for constructing fiber bundles

## 74. Standard constructions on fiber bundles

### 74.1 Standard constructions on fiber bundles

*Source:* `Mathlib.Topology.FiberBundle.Constructions` (358 lines; 14 definitions/instances, 14 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Floris van Doorn)

- 74.1.1 The trivial bundle
- 74.1.2 Fibrewise product of two bundles
- 74.1.3 Pullbacks of fiber bundles

# Part X. Vector Bundle

## 75. Vector bundles

### 75.1 Vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Basic` (1011 lines; 43 definitions/instances, 88 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Patrick Massot, Floris van Doorn)

- 75.1.1 Constructing vector bundles
- 75.1.2 Vector prebundle

## 76. The vector bundle of continuous (semi)linear maps

### 76.1 The vector bundle of continuous (semi)linear maps

*Source:* `Mathlib.Topology.VectorBundle.Hom` (530 lines; 9 definitions/instances, 25 results; Heather Macbeth, Floris van Doorn)

## 77. Standard constructions on vector bundles

### 77.1 Standard constructions on vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Constructions` (220 lines; 9 definitions/instances, 9 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Floris van Doorn)

- 77.1.1 The trivial vector bundle
- 77.1.2 Direct sum of two vector bundles
- 77.1.3 Pullbacks of vector bundles

## 78. The vector bundle of continuous alternating multilinear maps

### 78.1 The vector bundle of continuous alternating multilinear maps

*Source:* `Mathlib.Topology.VectorBundle.ContinuousAlternatingMap` (458 lines; 10 definitions/instances, 16 results; Yury Kudryashov, Heather Macbeth, Floris van Doorn)

- 78.1.1 Continuous alternating map between fibers written in coordinates
- 78.1.2 Pretrivialization of the bundle of continuous alternating maps
- 78.1.3 Vector (pre)bundle structure
- 78.1.4 Trivialization of the bundle of continuous alternating maps
- 78.1.5 Lemmas about `trivializationAt` for the bundle of continuous alternating maps
- 78.1.6 Continuity of maps to the total space of the bundle of continuous alternating maps

## 79. Finite-rank vector bundles

### 79.1 Finite-rank vector bundles

*Source:* `Mathlib.Topology.VectorBundle.FiniteDimensional` (38 lines; 0 definitions/instances, 2 results; Patrick Massot)

## 80. Riemannian vector bundles

### 80.1 Riemannian vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Riemannian` (507 lines; 9 definitions/instances, 8 results; Sébastien Gouëzel)

# Part XI. Approximate units, and 10 further short topics

## 81. Approximate units

### 81.1 Approximate units

*Source:* `Mathlib.Topology.ApproximateUnit` (79 lines; 1 definitions/instances, 5 results; Jireh Loreaux)

## 82. The unit interval, as a topological space

### 82.1 The unit interval, as a topological space

*Source:* `Mathlib.Topology.UnitInterval` (586 lines; 15 definitions/instances, 87 results; Patrick Massot, Kim Morrison)

- 82.1.1 The unit interval

## 83. Paths in topological spaces

### 83.1 Paths in topological spaces

*Source:* `Mathlib.Topology.Path` (662 lines; 23 definitions/instances, 74 results; Patrick Massot)

- 83.1.1 Paths

## 84. Topology on lists and vectors

### 84.1 Topology on lists and vectors

*Source:* `Mathlib.Topology.List` (221 lines; 3 definitions/instances, 22 results; Johannes Hölzl)

## 85. Germs of functions between topological spaces

### 85.1 Germs of functions between topological spaces

*Source:* `Mathlib.Topology.Germ` (190 lines; 8 definitions/instances, 14 results; Patrick Massot)

- 85.1.1 Main definitions and results

## 86. Discrete quotients of a topological space.

### 86.1 Discrete quotients of a topological space.

*Source:* `Mathlib.Topology.DiscreteQuotient` (426 lines; 24 definitions/instances, 46 results; Calle Sönne, Adam Topaz)

- 86.1.1 Order structure
- 86.1.2 Remarks

## 87. Locally Constant

### 87.1 Locally constant functions

*Source:* `Mathlib.Topology.LocallyConstant.Basic` (624 lines; 21 definitions/instances, 73 results; Johan Commelin)

- 87.1.1 Main definitions and constructions

### 87.2 Algebraic structure on locally constant functions

*Source:* `Mathlib.Topology.LocallyConstant.Algebra` (458 lines; 62 definitions/instances, 16 results; Johan Commelin)

## 88. Inductive Dimension

### 88.1 Small inductive dimension

*Source:* `Mathlib.Topology.InductiveDimension.Classes` (277 lines; 6 definitions/instances, 16 results; Fernando Chu, Andrew Yang, Felix Pernegger)

- 88.1.1 Zero-dimensional spaces

### 88.2 Small inductive dimension

*Source:* `Mathlib.Topology.InductiveDimension.Functions` (131 lines; 2 definitions/instances, 16 results; Fernando Chu, Andrew Yang, Felix Pernegger)

## 89. Alexandrov-discrete topological spaces

### 89.1 Alexandrov-discrete topological spaces

*Source:* `Mathlib.Topology.AlexandrovDiscrete` (236 lines; 12 definitions/instances, 35 results; Yaël Dillies)

## 90. Scott Topological Spaces

### 90.1 Scott Topological Spaces

*Source:* `Mathlib.Topology.OmegaCompletePartialOrder` (78 lines; 2 definitions/instances, 7 results; Simon Hudon)

## 91. Locally Finsupp

### 91.1 Type of functions with locally finite support

*Source:* `Mathlib.Topology.LocallyFinsupp` (908 lines; 36 definitions/instances, 73 results; Stefan Kebekus)

- 91.1.1 Definition, coercion to functions and basic extensionality lemmas
- 91.1.2 Singleton Indicators as Functions with Locally Finite Support
- 91.1.3 Elementary properties of the support
- 91.1.4 Lattice ordered group structure
- 91.1.5 Restriction
- 91.1.6 Composition a.k.a. `mapRange`
- 91.1.7 Truncation of a Function with Locally Finite Support

### 91.2 Pushforward of functions with locally finite support

*Source:* `Mathlib.Topology.LocallyFinsupp.Pushforward` (83 lines; 1 definitions/instances, 3 results; Raphael Douglas Giles)

- 91.2.1 Notes

# Part XII. Maps

## 92. Specific classes of maps between topological spaces

### 92.1 Specific classes of maps between topological spaces

*Source:* `Mathlib.Topology.Maps.Basic` (882 lines; 0 definitions/instances, 160 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

## 93. Open quotient maps

### 93.1 Open quotient maps

*Source:* `Mathlib.Topology.Maps.OpenQuotient` (164 lines; 0 definitions/instances, 17 results; Yury Kudryashov)

## 94. Proper

### 94.1 Proper maps between topological spaces

*Source:* `Mathlib.Topology.Maps.Proper.Basic` (365 lines; 1 definitions/instances, 33 results; Anatole Dedecker, Etienne Marion) · *cites* [bourbaki1966]

### 94.2 A map is proper iff preimage of compact sets are compact

*Source:* `Mathlib.Topology.Maps.Proper.CompactlyGenerated` (50 lines; 0 definitions/instances, 2 results; Anatole Dedecker, Etienne Marion)

### 94.3 A map is proper iff it is continuous and universally closed

*Source:* `Mathlib.Topology.Maps.Proper.UniversallyClosed` (106 lines; 0 definitions/instances, 3 results; Anatole Dedecker, Etienne Marion) · *cites* [bourbaki1966]

## 95. Strict

### 95.1 Bourbaki Strict Maps

*Source:* `Mathlib.Topology.Maps.Strict.Basic` (190 lines; 2 definitions/instances, 18 results; Ziyan Wei, Anatole Dedecker)

- 95.1.1 Equivalent characterizations

### 95.2 Strict Group Homomorphisms

*Source:* `Mathlib.Topology.Maps.Strict.Group` (105 lines; 1 definitions/instances, 5 results; Ziyan Wei, Anatole Dedecker)

### 95.3 Strict linear maps

*Source:* `Mathlib.Topology.Maps.Strict.Module` (77 lines; 1 definitions/instances, 5 results; Anatole Dedecker)

# Part XIII. Specialization order

## 96. Specialization order

### 96.1 Specialization order

*Source:* `Mathlib.Topology.Specialization` (109 lines; 10 definitions/instances, 12 results; Yaël Dillies)

# Part XIV. Bornology

## 97. Basic theory of bornology

### 97.1 Basic theory of bornology

*Source:* `Mathlib.Topology.Bornology.Basic` (335 lines; 10 definitions/instances, 47 results; Jireh Loreaux) · *cites* [bourbaki1987]

## 98. Locally bounded maps

### 98.1 Locally bounded maps

*Source:* `Mathlib.Topology.Bornology.Hom` (182 lines; 11 definitions/instances, 15 results; Yaël Dillies)

- 98.1.1 Types of morphisms
- 98.1.2 Typeclasses

## 99. Bornology structure on products and subtypes

### 99.1 Bornology structure on products and subtypes

*Source:* `Mathlib.Topology.Bornology.Constructions` (201 lines; 13 definitions/instances, 21 results; Yury Kudryashov)

- 99.1.1 Bounded sets in `α × β`
- 99.1.2 Bounded sets in `Π i, X i`
- 99.1.3 Bounded sets in `{x // p x}`
- 99.1.4 Bounded spaces
- 99.1.5 `Additive`, `Multiplicative`
- 99.1.6 Order dual

## 100. Absorption of sets

### 100.1 Absorption of sets

*Source:* `Mathlib.Topology.Bornology.Absorbs` (277 lines; 3 definitions/instances, 37 results; Jean Lo, Yury Kudryashov)

## 101. The reals are equipped with their order bornology

### 101.1 The reals are equipped with their order bornology

*Source:* `Mathlib.Topology.Bornology.Real` (38 lines; 3 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

## 102. Bounded operations

### 102.1 Bounded operations

*Source:* `Mathlib.Topology.Bornology.BoundedOperation` (254 lines; 8 definitions/instances, 11 results; Kalle Kytölä)

- 102.1.1 Bounded subtraction
- 102.1.2 Bounded multiplication and addition
- 102.1.3 Bounded operations in seminormed additive commutative groups
- 102.1.4 Bounded operations in non-unital seminormed rings
- 102.1.5 Bounded operations in ℝ≥0

# Part XV. Formalization of Sion's version of the von Neumann minimax theorem

## 103. Formalization of Sion's version of the von Neumann minimax theorem

### 103.1 Formalization of Sion's version of the von Neumann minimax theorem

*Source:* `Mathlib.Topology.Sion` (553 lines; 2 definitions/instances, 17 results; Antoine Chambert-Loir, Anatole Dedecker) · *cites* [Komiya-1988], [vonNeumann-1928], [Sion-1958]

- 103.1.1 Statements
- 103.1.2 Remark on implementation

# Part XVI. Convenient

## 104. The topology that is generated by a family of topological spaces

### 104.1 The topology that is generated by a family of topological spaces

*Source:* `Mathlib.Topology.Convenient.GeneratedBy` (280 lines; 13 definitions/instances, 21 results; Joël Riou, Dagur Asgeirsson, Ben Eltschig) · *cites* [vogt-1971], [escardo-lawson-simpson-2004]

- 104.1.1 TODO (@joelriou)

## 105. `X`-continuous maps

### 105.1 `X`-continuous maps

*Source:* `Mathlib.Topology.Convenient.ContinuousMapGeneratedBy` (154 lines; 8 definitions/instances, 8 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

## 106. The topological space of `X`-continuous maps

### 106.1 The topological space of `X`-continuous maps

*Source:* `Mathlib.Topology.Convenient.HomSpace` (140 lines; 5 definitions/instances, 9 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

## 107. Open or closed subsets that are also `X`-generated spaces

### 107.1 Open or closed subsets that are also `X`-generated spaces

*Source:* `Mathlib.Topology.Convenient.OpenClosed` (97 lines; 0 definitions/instances, 4 results; Joël Riou)

## 108. The category of `X`-generated spaces

### 108.1 The category of `X`-generated spaces

*Source:* `Mathlib.Topology.Convenient.Category` (346 lines; 51 definitions/instances, 5 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

## 109. The category of `X`-generated spaces, as a localization

### 109.1 The category of `X`-generated spaces, as a localization

*Source:* `Mathlib.Topology.Convenient.Localization` (58 lines; 3 definitions/instances, 0 results; Joël Riou)

# Part XVII. Gluing Topological spaces

## 110. Gluing Topological spaces

### 110.1 Gluing Topological spaces

*Source:* `Mathlib.Topology.Gluing` (435 lines; 10 definitions/instances, 19 results; Andrew Yang)

# Part XVIII. Baire

## 111. Baire spaces

### 111.1 Baire spaces

*Source:* `Mathlib.Topology.Baire.Lemmas` (307 lines; 0 definitions/instances, 32 results; Sébastien Gouëzel)

## 112. Second Baire theorem

### 112.1 Second Baire theorem

*Source:* `Mathlib.Topology.Baire.LocallyCompactRegular` (79 lines; 1 definitions/instances, 1 results; Damien Thomine)

## 113. Absorbent sets in Baire spaces

### 113.1 Absorbent sets in Baire spaces

*Source:* `Mathlib.Topology.Baire.Absorbent` (54 lines; 0 definitions/instances, 1 results; Kevin H. Wilson)

## 114. First Baire theorem

### 114.1 First Baire theorem

*Source:* `Mathlib.Topology.Baire.CompleteMetrizable` (122 lines; 1 definitions/instances, 0 results; Sébastien Gouëzel, Yury Kudryashov)

## 115. Baire category and Baire measurable sets

### 115.1 Baire category and Baire measurable sets

*Source:* `Mathlib.Topology.Baire.BaireMeasurable` (214 lines; 1 definitions/instances, 25 results; Felix Weilacher)

# Part XIX. Urysohn's lemma

## 116. Urysohn's lemma

### 116.1 Urysohn's lemma

*Source:* `Mathlib.Topology.UrysohnsLemma` (550 lines; 5 definitions/instances, 30 results; Yury Kudryashov)

# Part XX. Metrizable

## 117. Metrizable Spaces

### 117.1 Metrizable Spaces

*Source:* `Mathlib.Topology.Metrizable.Basic` (224 lines; 17 definitions/instances, 8 results; Yury Kudryashov)

## 118. Metrizability of `C(X, Y)`

### 118.1 Metrizability of `C(X, Y)`

*Source:* `Mathlib.Topology.Metrizable.ContinuousMap` (42 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

## 119. `ENNReal` is metrizable

### 119.1 `ENNReal` is metrizable

*Source:* `Mathlib.Topology.Metrizable.Real` (35 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

## 120. Metrizable uniform spaces

### 120.1 Metrizable uniform spaces

*Source:* `Mathlib.Topology.Metrizable.Uniformity` (293 lines; 7 definitions/instances, 5 results; Yury Kudryashov) · *cites* [melikhov2011]

## 121. Completely (pseudo)metrizable spaces

### 121.1 Completely (pseudo)metrizable spaces

*Source:* `Mathlib.Topology.Metrizable.CompletelyMetrizable` (311 lines; 24 definitions/instances, 7 results; Etienne Marion)

## 122. Urysohn's Metrization Theorem

### 122.1 Urysohn's Metrization Theorem

*Source:* `Mathlib.Topology.Metrizable.Urysohn` (133 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

# Part XXI. Urysohn's lemma for bounded continuous functions; Continuous partition of unity

## 123. Urysohn's lemma for bounded continuous functions

### 123.1 Urysohn's lemma for bounded continuous functions

*Source:* `Mathlib.Topology.UrysohnsBounded` (58 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 124. Continuous partition of unity

### 124.1 Continuous partition of unity

*Source:* `Mathlib.Topology.PartitionOfUnity` (668 lines; 14 definitions/instances, 57 results; Yury Kudryashov)

# Part XXII. Separation

## 125. Separated neighbourhoods

### 125.1 Separated neighbourhoods

*Source:* `Mathlib.Topology.Separation.SeparatedNhds` (199 lines; 2 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

## 126. Separation properties of topological spaces

### 126.1 Separation properties of topological spaces

*Source:* `Mathlib.Topology.Separation.Basic` (1230 lines; 33 definitions/instances, 163 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 126.1.1 T₀ spaces
- 126.1.2 T₁ spaces
- 126.1.3 R₁ (preregular) spaces
- 126.1.4 Lemmas about a weakly locally compact R₁ space

## 127. Countable separating families of sets in topological spaces

### 127.1 Countable separating families of sets in topological spaces

*Source:* `Mathlib.Topology.Separation.CountableSeparatingOn` (44 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

## 128. T₂ and T₂.₅ spaces.

### 128.1 T₂ and T₂.₅ spaces.

*Source:* `Mathlib.Topology.Separation.Hausdorff` (726 lines; 18 definitions/instances, 87 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 128.1.1 T₂ spaces
- 128.1.2 Properties of `lim` and `limUnder`
- 128.1.3 `T2Space` constructions

## 129. Interaction of separation properties with connectedness properties

### 129.1 Interaction of separation properties with connectedness properties

*Source:* `Mathlib.Topology.Separation.Connected` (56 lines; 2 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro)

## 130. Regular, normal, T₃, T₄ and T₅ spaces

### 130.1 Regular, normal, T₃, T₄ and T₅ spaces

*Source:* `Mathlib.Topology.Separation.Regular` (951 lines; 38 definitions/instances, 73 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 130.1.1 Regular spaces
- 130.1.2 T₃ spaces

## 131. Separation properties of topological spaces.

### 131.1 Separation properties of topological spaces.

*Source:* `Mathlib.Topology.Separation.GDelta` (147 lines; 7 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro)

## 132. Disjoint covers of profinite spaces

### 132.1 Disjoint covers of profinite spaces

*Source:* `Mathlib.Topology.Separation.DisjointCover` (179 lines; 0 definitions/instances, 8 results; David Loeffler)

## 133. Not normal topological spaces

### 133.1 Not normal topological spaces

*Source:* `Mathlib.Topology.Separation.NotNormal` (80 lines; 0 definitions/instances, 5 results; Yury Kudryashov, Tian Chen) · *cites* [zbMATH02107988]

## 134. T1 Alexandrov-discrete topology is discrete

### 134.1 T1 Alexandrov-discrete topology is discrete

*Source:* `Mathlib.Topology.Separation.AlexandrovDiscrete` (30 lines; 1 definitions/instances, 1 results; Miyahara Kō)

## 135. Linear upper or lower sets topologies are completely normal

### 135.1 Linear upper or lower sets topologies are completely normal

*Source:* `Mathlib.Topology.Separation.LinearUpperLowerSetTopology` (43 lines; 3 definitions/instances, 0 results; Miyahara Kō)

## 136. Perfectly normal topological spaces.

### 136.1 Perfectly normal topological spaces.

*Source:* `Mathlib.Topology.Separation.PerfectlyNormal` (113 lines; 0 definitions/instances, 1 results; Yongxi Lin)

## 137. Completely regular topological spaces.

### 137.1 Completely regular topological spaces.

*Source:* `Mathlib.Topology.Separation.CompletelyRegular` (324 lines; 15 definitions/instances, 23 results; Matias Heikkilä) · *cites* [walker1974]

- 137.1.1 Completely regular spaces
- 137.1.2 T₃.₅ spaces

# Part XXIII. Sets

## 138. Open sets

### 138.1 Open sets

*Source:* `Mathlib.Topology.Sets.Opens` (564 lines; 31 definitions/instances, 68 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 138.1.1 Summary
- 138.1.2 Bundled open sets
- 138.1.3 Bundled open neighborhoods

## 139. Open covers

### 139.1 Open covers

*Source:* `Mathlib.Topology.Sets.OpenCover` (136 lines; 1 definitions/instances, 14 results; David Loeffler)

## 140. Closed sets

### 140.1 Closed sets

*Source:* `Mathlib.Topology.Sets.Closeds` (540 lines; 45 definitions/instances, 67 results; Floris van Doorn, Yaël Dillies)

- 140.1.1 Clopen sets
- 140.1.2 Irreducible closed sets
- 140.1.3 Partial order structure on irreducible closed sets and maps thereof.

## 141. Clopen upper sets

### 141.1 Clopen upper sets

*Source:* `Mathlib.Topology.Sets.Order` (103 lines; 12 definitions/instances, 8 results; Yaël Dillies)

- 141.1.1 Compact open sets

## 142. Compact sets

### 142.1 Compact sets

*Source:* `Mathlib.Topology.Sets.Compacts` (934 lines; 92 definitions/instances, 110 results; Floris van Doorn, Yaël Dillies)

- 142.1.1 Nonempty compact sets
- 142.1.2 Positive compact sets
- 142.1.3 Compact open sets

## 143. Vietoris topology

### 143.1 Vietoris topology

*Source:* `Mathlib.Topology.Sets.VietorisTopology` (1227 lines; 33 definitions/instances, 123 results; Attila Gáspár) · *cites* [michael1951]

## 144. Compact open covered sets

### 144.1 Compact open covered sets

*Source:* `Mathlib.Topology.Sets.CompactOpenCovered` (199 lines; 1 definitions/instances, 14 results; Christian Merten)

## 145. Base changes among different families of neighbourhoods

### 145.1 Base changes among different families of neighbourhoods

*Source:* `Mathlib.Topology.Sets.BaseChangeNhds` (137 lines; 8 definitions/instances, 8 results; Yannis Monbru Carcelero)

# Part XXIV. Homotopy

## 146. Homotopy between functions

### 146.1 Homotopy between functions

*Source:* `Mathlib.Topology.Homotopy.Basic` (673 lines; 36 definitions/instances, 61 results; Shing Tak Lam)

## 147. Homotopy equivalences between topological spaces

### 147.1 Homotopy equivalences between topological spaces

*Source:* `Mathlib.Topology.Homotopy.Equiv` (181 lines; 11 definitions/instances, 7 results; Shing Tak Lam)

## 148. H-spaces

### 148.1 H-spaces

*Source:* `Mathlib.Topology.Homotopy.HSpaces` (260 lines; 8 definitions/instances, 12 results; Filippo A. E. Nuccio, Junyan Xu) · *cites* [serre1951]

## 149. Homotopy between paths

### 149.1 Homotopy between paths

*Source:* `Mathlib.Topology.Homotopy.Path` (465 lines; 24 definitions/instances, 39 results; Shing Tak Lam)

## 150. Product of homotopies

### 150.1 Product of homotopies

*Source:* `Mathlib.Topology.Homotopy.Product` (221 lines; 10 definitions/instances, 9 results; Praneeth Kolichala)

- 150.1.1 General homotopies
- 150.1.2 Path products

## 151. Contractible spaces

### 151.1 Contractible spaces

*Source:* `Mathlib.Topology.Homotopy.Contractible` (136 lines; 6 definitions/instances, 13 results; Praneeth Kolichala)

## 152. Strongly locally contractible spaces

### 152.1 Strongly locally contractible spaces

*Source:* `Mathlib.Topology.Homotopy.LocallyContractible` (185 lines; 4 definitions/instances, 5 results; Kim Morrison) · *cites* [borsuk_mazurkiewicz1934], [MO88628]

- 152.1.1 Notes

## 153. Affine homotopy between two continuous maps

### 153.1 Affine homotopy between two continuous maps

*Source:* `Mathlib.Topology.Homotopy.Affine` (44 lines; 1 definitions/instances, 1 results; Yury G. Kudryashov)

## 154. `n`th homotopy group

### 154.1 `n`th homotopy group

*Source:* `Mathlib.Topology.Homotopy.HomotopyGroup` (638 lines; 41 definitions/instances, 36 results; Roberto Alvarez)

## 155. The homotopy lifting property for covering maps

### 155.1 The homotopy lifting property for covering maps

*Source:* `Mathlib.Topology.Homotopy.Lifting` (865 lines; 12 definitions/instances, 64 results; Junyan Xu)

## 156. Top Cat

### 156.1 Paths between points of an object of `TopCat`

*Source:* `Mathlib.Topology.Homotopy.TopCat.Path` (56 lines; 2 definitions/instances, 0 results; Joël Riou)

### 156.2 Homotopies between morphisms in `TopCat`

*Source:* `Mathlib.Topology.Homotopy.TopCat.Basic` (89 lines; 6 definitions/instances, 6 results; Joël Riou)

### 156.3 `ZerothHomotopy` and connected components of `TopCat.toSSet.obj X`

*Source:* `Mathlib.Topology.Homotopy.TopCat.ZerothHomotopy` (108 lines; 4 definitions/instances, 6 results; Joël Riou)

### 156.4 The singular simplicial set functor preserves homotopies

*Source:* `Mathlib.Topology.Homotopy.TopCat.ToSSet` (44 lines; 1 definitions/instances, 0 results; Joël Riou)

# Part XXV. Semicontinuity

## 157. Semicontinuous maps

### 157.1 Semicontinuous maps

*Source:* `Mathlib.Topology.Semicontinuity.Defs` (1095 lines; 23 definitions/instances, 159 results; Sébastien Gouëzel, Antoine Chambert-Loir, Anatole Dedecker, Jireh Loreaux)

- 157.1.1 Main definitions and results
- 157.1.2 Precomposition with a continuous map
- 157.1.3 Lower and Upper Semicontinuity
- 157.1.4 Lower semicontinuous functions
- 157.1.5 Upper semicontinuous functions
- 157.1.6 Lower and Upper Hemicontinuity
- 157.1.7 Lower hemicontinuous functions
- 157.1.8 Upper hemicontinuous functions
- 157.1.9 Open lower sections
- 157.1.10 Basic dot notation interface
- 157.1.11 Constants
- 157.1.12 Intersection and Union
- 157.1.13 Composition
- 157.1.14 Correspondence Graphs (CGraph)
- 157.1.15 Implications

## 158. Hemicontinuity

### 158.1 Hemicontinuity

*Source:* `Mathlib.Topology.Semicontinuity.Hemicontinuity` (596 lines; 0 definitions/instances, 50 results; Jireh Loreaux)

- 158.1.1 Basic facts
- 158.1.2 Characterization in terms of preimages of intervals of sets
- 158.1.3 Singleton maps
- 158.1.4 Union and intersection, and post-composition with the preimage map
- 158.1.5 Sequential characterizations
- 158.1.6 Open lower sections
- 158.1.7 Open Graphs
- 158.1.8 Uniform Limits

## 159. Lower and Upper Semicontinuity

### 159.1 Lower and Upper Semicontinuity

*Source:* `Mathlib.Topology.Semicontinuity.Basic` (1297 lines; 0 definitions/instances, 154 results; Sébastien Gouëzel, Antoine Chambert-Loir, Anatole Dedecker)

- 159.1.1 Main definitions and results
- 159.1.2 lower bounds
- 159.1.3 Composition
- 159.1.4 Upper semicontinuous functions
- 159.1.5 upper bounds
- 159.1.6 Composition

## 160. Envelopes of Semicontinuous functions on Hereditarily Lindelöf spaces

### 160.1 Envelopes of Semicontinuous functions on Hereditarily Lindelöf spaces

*Source:* `Mathlib.Topology.Semicontinuity.Lindelof` (101 lines; 0 definitions/instances, 2 results; Anatole Dedecker) · *cites* [bourbaki1974]

## 161. Michael's selection theorem

### 161.1 Michael's selection theorem

*Source:* `Mathlib.Topology.Semicontinuity.Michael` (167 lines; 0 definitions/instances, 4 results; Kevin H. Wilson)

# Part XXVI. Compactness

## 162. Compact sets and compact spaces

### 162.1 Compact sets and compact spaces

*Source:* `Mathlib.Topology.Compactness.Compact` (1258 lines; 17 definitions/instances, 157 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 163. Locally compact spaces

### 163.1 Locally compact spaces

*Source:* `Mathlib.Topology.Compactness.LocallyCompact` (242 lines; 10 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 164. Compact sets and compact spaces and locally finite functions

### 164.1 Compact sets and compact spaces and locally finite functions

*Source:* `Mathlib.Topology.Compactness.LocallyFinite` (58 lines; 1 definitions/instances, 3 results; Yury Kudryashov)

## 165. Topological bases in compact sets and compact spaces

### 165.1 Topological bases in compact sets and compact spaces

*Source:* `Mathlib.Topology.Compactness.Bases` (68 lines; 0 definitions/instances, 3 results; Andrew Yang, Dagur Asgeirsson)

## 166. Sigma-compactness in topological spaces

### 166.1 Sigma-compactness in topological spaces

*Source:* `Mathlib.Topology.Compactness.SigmaCompact` (436 lines; 18 definitions/instances, 45 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 167. Lindelöf sets and Lindelöf spaces

### 167.1 Lindelöf sets and Lindelöf spaces

*Source:* `Mathlib.Topology.Compactness.Lindelof` (775 lines; 20 definitions/instances, 93 results; Josha Dekker)

## 168. Compactly coherent spaces and the compact coherentification

### 168.1 Compactly coherent spaces and the compact coherentification

*Source:* `Mathlib.Topology.Compactness.CompactlyCoherentSpace` (264 lines; 10 definitions/instances, 23 results; Floris van Doorn, Hannah Scholz) · *cites* [Munkres2000]

- 168.1.1 Compactly coherent spaces

## 169. Paracompact topological spaces

### 169.1 Paracompact topological spaces

*Source:* `Mathlib.Topology.Compactness.Paracompact` (323 lines; 6 definitions/instances, 7 results; Reid Barton, Yury Kudryashov)

## 170. Countably compact sets

### 170.1 Countably compact sets

*Source:* `Mathlib.Topology.Compactness.CountablyCompact` (410 lines; 6 definitions/instances, 36 results; Michał Świętek, Yongxi Lin) · *cites* [engelking1989]

## 171. Compactness of the neighborhoods kernel of a set

### 171.1 Compactness of the neighborhoods kernel of a set

*Source:* `Mathlib.Topology.Compactness.NhdsKer` (34 lines; 0 definitions/instances, 1 results; Yury Kudryashov)

## 172. Compact systems

### 172.1 Compact systems

*Source:* `Mathlib.Topology.Compactness.CompactSystem` (343 lines; 1 definitions/instances, 22 results; Rémy Degenne, Peter Pfaffelhuber)

## 173. Delta-generated topological spaces

### 173.1 Delta-generated topological spaces

*Source:* `Mathlib.Topology.Compactness.DeltaGeneratedSpace` (68 lines; 4 definitions/instances, 0 results; Ben Eltschig, Joël Riou)

## 174. Compactly generated topological spaces

### 174.1 Compactly generated topological spaces

*Source:* `Mathlib.Topology.Compactness.CompactlyGeneratedSpace` (380 lines; 12 definitions/instances, 21 results; Dagur Asgeirsson, Etienne Marion)

# Part XXVII. Order

## 175. Introduction, and 43 further short topics

### 175.1 Ordering on topologies and (co)induced topologies

*Source:* `Mathlib.Topology.Order` (1052 lines; 37 definitions/instances, 170 results; Johannes Hölzl, Mario Carneiro)

### 175.2 Continuous order homomorphisms

*Source:* `Mathlib.Topology.Order.Hom.Basic` (189 lines; 14 definitions/instances, 14 results; Yaël Dillies)

- 175.2.1 Types of morphisms
- 175.2.2 Typeclasses
- 175.2.3 Top homomorphisms

### 175.3 Esakia morphisms

*Source:* `Mathlib.Topology.Order.Hom.Esakia` (322 lines; 22 definitions/instances, 34 results; Yaël Dillies)

- 175.3.1 Types of morphisms
- 175.3.2 Typeclasses
- 175.3.3 Pseudo-epimorphisms

### 175.4 Bornology of order-bounded sets

*Source:* `Mathlib.Topology.Order.Bornology` (161 lines; 6 definitions/instances, 12 results; Yaël Dillies)

### 175.5 Left and right continuity

*Source:* `Mathlib.Topology.Order.LeftRight` (169 lines; 1 definitions/instances, 23 results; Anatole Dedecker)

### 175.6 Local extrema of functions on topological spaces

*Source:* `Mathlib.Topology.Order.LocalExtr` (580 lines; 6 definitions/instances, 105 results; Yury Kudryashov)

- 175.6.1 Restriction to (sub)sets
- 175.6.2 Constant
- 175.6.3 Composition with (anti)monotone functions
- 175.6.4 Composition with `ContinuousAt`
- 175.6.5 Pointwise addition
- 175.6.6 Pointwise negation and subtraction
- 175.6.7 Pointwise `sup`/`inf`
- 175.6.8 Pointwise `min`/`max`
- 175.6.9 Relation with `eventually` comparisons of two functions

### 175.7 Order-closed topologies

*Source:* `Mathlib.Topology.Order.OrderClosed` (760 lines; 14 definitions/instances, 106 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 175.7.1 Open / closed sets
- 175.7.2 Convergence and inequalities
- 175.7.3 Min, max, `sSup` and `sInf`
- 175.7.4 Left neighborhoods on a `ClosedIicTopology`

### 175.8 Intervals are locally closed

*Source:* `Mathlib.Topology.Order.IsLocallyClosed` (56 lines; 0 definitions/instances, 8 results; Xavier Roblot)

### 175.9 Topological lattices

*Source:* `Mathlib.Topology.Order.Lattice` (438 lines; 8 definitions/instances, 62 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

### 175.10 Continuity of `partialSups`

*Source:* `Mathlib.Topology.Order.PartialSups` (77 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 175.11 Theory of topology on ordered spaces

*Source:* `Mathlib.Topology.Order.Basic` (817 lines; 14 definitions/instances, 69 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 175.11.1 Intervals in `Π i, X i` belong to `𝓝 x`

### 175.12 Bounded monotone sequences converge

*Source:* `Mathlib.Topology.Order.MonotoneConvergence` (371 lines; 12 definitions/instances, 36 results; Heather Macbeth, Yury Kudryashov)

### 175.13 Set neighborhoods of intervals

*Source:* `Mathlib.Topology.Order.NhdsSet` (204 lines; 0 definitions/instances, 42 results; Yury Kudryashov)

- 175.13.1 Formulae for `𝓝ˢ` of intervals
- 175.13.2 Lemmas about `Ixi _ ∈ 𝓝ˢ (Set.Ici _)`
- 175.13.3 Lemmas about `Iix _ ∈ 𝓝ˢ (Set.Iic _)`
- 175.13.4 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Icc _ _)`
- 175.13.5 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Ico _ _)`
- 175.13.6 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Ioc _ _)`
- 175.13.7 Filter bases of `𝓝ˢ (Iic a)` and `𝓝ˢ (Ici a)`

### 175.14 Order topology on `WithTop ι`

*Source:* `Mathlib.Topology.Order.WithTop` (290 lines; 5 definitions/instances, 12 results; Rémy Degenne, Sébastien Gouëzel)

### 175.15 Maximum/minimum on the closure of a set

*Source:* `Mathlib.Topology.Order.ExtrClosure` (60 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 175.16 Local maxima from monotonicity and antitonicity

*Source:* `Mathlib.Topology.Order.OrderClosedExtr` (46 lines; 0 definitions/instances, 2 results; Bjørn Kjos-Hanssen, Patrick Massot)

### 175.17 Projection onto a closed interval

*Source:* `Mathlib.Topology.Order.ProjIcc` (63 lines; 0 definitions/instances, 7 results; Yury Kudryashov, Patrick Massot)

### 175.18 Countably many infinite intervals separate points

*Source:* `Mathlib.Topology.Order.CountableSeparating` (84 lines; 4 definitions/instances, 4 results; Yury Kudryashov)

### 175.19 Lower and Upper topology

*Source:* `Mathlib.Topology.Order.LowerUpperTopology` (580 lines; 42 definitions/instances, 57 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

- 175.19.1 Motivation

### 175.20 Order topologies of successor or predecessor orders

*Source:* `Mathlib.Topology.Order.SuccPred` (125 lines; 0 definitions/instances, 14 results; Jireh Loreaux, Violeta Hernández Palacios)

### 175.21 Topology on filters of a space with order topology

*Source:* `Mathlib.Topology.Order.Filter` (45 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 175.22 Priestley spaces

*Source:* `Mathlib.Topology.Order.Priestley` (80 lines; 2 definitions/instances, 3 results; Yaël Dillies)

### 175.23 Linear order is a completely normal Hausdorff topological space

*Source:* `Mathlib.Topology.Order.T5` (102 lines; 2 definitions/instances, 5 results; Yury Kudryashov)

### 175.24 Hereditary separability of linear orders

*Source:* `Mathlib.Topology.Order.Separable` (162 lines; 1 definitions/instances, 6 results; Yongxi Lin)

### 175.25 Neighborhoods to the left and to the right on an `OrderTopology`

*Source:* `Mathlib.Topology.Order.LeftRightNhds` (447 lines; 0 definitions/instances, 36 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 175.26 Hull-Kernel Topology

*Source:* `Mathlib.Topology.Order.HullKernel` (220 lines; 4 definitions/instances, 13 results; Christopher Hoskin) · *cites* [GierzEtAl1980], [henriksen_et_al1997]

- 175.26.1 Motivation

### 175.27 Continuity of monotone functions

*Source:* `Mathlib.Topology.Order.MonotoneContinuity` (305 lines; 2 definitions/instances, 25 results; Yury Kudryashov, Heather Macbeth)

- 175.27.1 Continuity of order isomorphisms

### 175.28 `Filter.atTop` and `Filter.atBot` for intervals in a linear order topology

*Source:* `Mathlib.Topology.Order.AtTopBotIxx` (249 lines; 0 definitions/instances, 26 results; Yury Kudryashov)

### 175.29 Properties of LUB and GLB in an order topology

*Source:* `Mathlib.Topology.Order.IsLUB` (466 lines; 0 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 175.29.1 Existence of sequences tending to `sInf` or `sSup` of a given set

### 175.30 Order topology on a densely ordered set

*Source:* `Mathlib.Topology.Order.DenselyOrdered` (257 lines; 2 definitions/instances, 35 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 175.31 Monotone functions on an order topology

*Source:* `Mathlib.Topology.Order.Monotone` (535 lines; 0 definitions/instances, 57 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 175.32 A normal function is strictly monotone and continuous

*Source:* `Mathlib.Topology.Order.IsNormal` (60 lines; 0 definitions/instances, 2 results; Violeta Hernández Palacios)

### 175.33 Lemmas about `extendFrom` in an order topology.

*Source:* `Mathlib.Topology.Order.ExtendFrom` (109 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 175.34 Lemmas about liminf and limsup in an order topology.

*Source:* `Mathlib.Topology.Order.LiminfLimsup` (675 lines; 12 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov, Yaël Dillies)

### 175.35 Intermediate Value Theorem

*Source:* `Mathlib.Topology.Order.IntermediateValue` (997 lines; 1 definitions/instances, 123 results; Yury Kudryashov, Alistair Tucker, Wen Yang)

- 175.35.1 Miscellaneous facts
- 175.35.2 Intermediate value theorem on a (pre)connected space
- 175.35.3 (Pre)connected sets in a linear order
- 175.35.4 Intervals are connected
- 175.35.5 Intermediate Value Theorem on an interval
- 175.35.6 Monotonicity of injective continuous functions
- 175.35.7 Images of continuous monotone functions
- 175.35.8 Order-agnostic images under continuous strictly monotone maps

### 175.36 Left and right limits

*Source:* `Mathlib.Topology.Order.LeftRightLim` (368 lines; 1 definitions/instances, 32 results; Sébastien Gouëzel)

### 175.37 Dense and continuous completion of a linear order

*Source:* `Mathlib.Topology.Order.Completion` (136 lines; 5 definitions/instances, 3 results; Violeta Hernández Palacios, Antoine Chambert-Loir)

### 175.38 Compactness of a closed interval

*Source:* `Mathlib.Topology.Order.Compact` (574 lines; 8 definitions/instances, 65 results; Patrick Massot, Yury Kudryashov)

- 175.38.1 Extreme value theorem
- 175.38.2 Min and max elements of a compact set
- 175.38.3 Image of a closed interval

### 175.39 Rolle's Theorem (topological part)

*Source:* `Mathlib.Topology.Order.Rolle` (122 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 175.40 The reals are equipped with their order topology

*Source:* `Mathlib.Topology.Order.Real` (63 lines; 9 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro)

- 175.40.1 Topological structure on `EReal`

### 175.41 Càdlàg functions

*Source:* `Mathlib.Topology.Order.Cadlag` (361 lines; 4 definitions/instances, 45 results; Rémy Degenne, Nick Kuhn, Yongxi Lin, Rohit Manokaran, Etienne Marion, Kexing Ying)

### 175.42 Upper and lower sets topologies

*Source:* `Mathlib.Topology.Order.UpperLowerSetTopology` (475 lines; 38 definitions/instances, 58 results; Christopher Hoskin)

- 175.42.1 Motivation

### 175.43 Scott topology

*Source:* `Mathlib.Topology.Order.ScottTopology` (478 lines; 20 definitions/instances, 48 results; Christopher Hoskin) · *cites* [abramsky_gabbay_maibaum_1994], [GierzEtAl1980], [Karner2004]

- 175.43.1 Scott-Hausdorff topology

### 175.44 Lawson topology

*Source:* `Mathlib.Topology.Order.LawsonTopology` (243 lines; 14 definitions/instances, 21 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

### 175.45 Category of Alexandrov-discrete topological spaces

*Source:* `Mathlib.Topology.Order.Category.AlexDisc` (90 lines; 10 definitions/instances, 3 results; Yaël Dillies)

### 175.46 Adjunction between Locales and Topological Spaces

*Source:* `Mathlib.Topology.Order.Category.FrameAdjunction` (123 lines; 7 definitions/instances, 1 results; Anne Baanen, Sam van Gool, Leo Mayer, Brendan Murphy)

- 175.46.1 Motivation
- 175.46.2 Definition of the points functor `pt`

# Part XXVIII. Tietze extension theorem

## 176. Tietze extension theorem

### 176.1 Tietze extension theorem

*Source:* `Mathlib.Topology.TietzeExtension` (529 lines; 6 definitions/instances, 18 results; Yury Kudryashov)

- 176.1.1 The `TietzeExtension` class

# Part XXIX. Covering

## 177. Covering Maps

### 177.1 Covering Maps

*Source:* `Mathlib.Topology.Covering.Basic` (615 lines; 7 definitions/instances, 58 results; Thomas Browning)

## 178. Deck transformations

### 178.1 Deck transformations

*Source:* `Mathlib.Topology.Covering.Deck` (63 lines; 2 definitions/instances, 3 results; Kim Morrison)

## 179. Covering maps to quotients by free and properly discontinuous group actions

### 179.1 Covering maps to quotients by free and properly discontinuous group actions

*Source:* `Mathlib.Topology.Covering.Quotient` (356 lines; 6 definitions/instances, 31 results; Junyan Xu)

## 180. Covering maps involving `AddCircle`

### 180.1 Covering maps involving `AddCircle`

*Source:* `Mathlib.Topology.Covering.AddCircle` (87 lines; 0 definitions/instances, 7 results; Junyan Xu)

## 181. The fundamental group of the circle

### 181.1 The fundamental group of the circle

*Source:* `Mathlib.Topology.Covering.FundamentalGroupCircle` (84 lines; 3 definitions/instances, 3 results; Ruize Chen)

# Part XXX. EMetric Space

## 182. Extended metric spaces

### 182.1 Extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Defs` (1004 lines; 43 definitions/instances, 104 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel,)

- 182.1.1 `Additive`, `Multiplicative`
- 182.1.2 Order dual

## 183. Extended metric spaces on multiplicative opposites

### 183.1 Extended metric spaces on multiplicative opposites

*Source:* `Mathlib.Topology.EMetricSpace.MulOpposite` (50 lines; 2 definitions/instances, 2 results; Felix Pernegger)

## 184. Extended metric spaces

### 184.1 Extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Basic` (346 lines; 6 definitions/instances, 31 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

- 184.1.1 Separation quotient

## 185. Indexed product of extended metric spaces

### 185.1 Indexed product of extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Pi` (94 lines; 3 definitions/instances, 5 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

## 186. Diameters of sets in extended metric spaces

### 186.1 Diameters of sets in extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Diam` (159 lines; 1 definitions/instances, 23 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

## 187. Lipschitz continuous functions

### 187.1 Lipschitz continuous functions

*Source:* `Mathlib.Topology.EMetricSpace.Lipschitz` (533 lines; 4 definitions/instances, 75 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov, Winston Yin)

- 187.1.1 Main definitions and lemmas

## 188. (Extended) metric spaces are paracompact

### 188.1 (Extended) metric spaces are paracompact

*Source:* `Mathlib.Topology.EMetricSpace.Paracompact` (170 lines; 1 definitions/instances, 1 results; Yury Kudryashov) · *cites* [MR0236876]

## 189. Lemmas around weak (pseudo) extended metric spaces.

### 189.1 Lemmas around weak (pseudo) extended metric spaces.

*Source:* `Mathlib.Topology.EMetricSpace.Weak` (326 lines; 12 definitions/instances, 25 results; Felix Pernegger)

## 190. Functions of bounded variation

### 190.1 Functions of bounded variation

*Source:* `Mathlib.Topology.EMetricSpace.BoundedVariation` (1216 lines; 3 definitions/instances, 84 results; Sébastien Gouëzel)

- 190.1.1 Main definitions and results
- 190.1.2 Implementation
- 190.1.3 Basic computations of variation
- 190.1.4 Composition of bounded variation functions with monotone functions
- 190.1.5 Left and right limits of bounded variation functions
- 190.1.6 Limits of bounded variation functions as `± ∞`
- 190.1.7 Variation of monotone functions
- 190.1.8 Lipschitz functions and bounded variation

## 191. Signed variation

### 191.1 Signed variation

*Source:* `Mathlib.Topology.EMetricSpace.VariationOnFromTo` (409 lines; 1 definitions/instances, 38 results; Sébastien Gouëzel)

## 192. Pair Reduction

### 192.1 Pair Reduction

*Source:* `Mathlib.Topology.EMetricSpace.PairReduction` (501 lines; 7 definitions/instances, 32 results; Rémy Degenne, David Ledvinka) · *cites* [kratschmer_urusov2023], [talagrand2014]

- 192.1.1 Implementation

# Part XXXI. Continuous Map

## 193. Continuous bundled maps

### 193.1 Continuous bundled maps

*Source:* `Mathlib.Topology.ContinuousMap.Defs` (159 lines; 10 definitions/instances, 12 results; Nicolò Cavalleri, Yury Kudryashov)

- 193.1.1 Continuous maps

## 194. Continuous bundled maps

### 194.1 Continuous bundled maps

*Source:* `Mathlib.Topology.ContinuousMap.Basic` (552 lines; 34 definitions/instances, 43 results; Nicolò Cavalleri)

- 194.1.1 Continuous maps

## 195. Cocompact continuous maps

### 195.1 Cocompact continuous maps

*Source:* `Mathlib.Topology.ContinuousMap.CocompactMap` (203 lines; 10 definitions/instances, 15 results; Jireh Loreaux)

## 196. Bundled continuous maps into orders, with order-compatible topology

### 196.1 Bundled continuous maps into orders, with order-compatible topology

*Source:* `Mathlib.Topology.ContinuousMap.Ordered` (103 lines; 7 definitions/instances, 11 results; Kim Morrison, Shing Tak Lam)

## 197. Any T0 space embeds in a product of copies of the Sierpinski space.

### 197.1 Any T0 space embeds in a product of copies of the Sierpinski space.

*Source:* `Mathlib.Topology.ContinuousMap.T0Sierpinski` (65 lines; 1 definitions/instances, 4 results; Ivan Sadofschi Costa)

## 198. Second countable topology on `C(X, Y)`

### 198.1 Second countable topology on `C(X, Y)`

*Source:* `Mathlib.Topology.ContinuousMap.SecondCountableSpace` (115 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

## 199. Equivalence between `C(X, Σ i, Y i)` and `Σ i, C(X, Y i)`

### 199.1 Equivalence between `C(X, Σ i, Y i)` and `Σ i, C(X, Y i)`

*Source:* `Mathlib.Topology.ContinuousMap.Sigma` (95 lines; 1 definitions/instances, 2 results; Yury Kudryashov)

## 200. Continuous bundled maps on intervals

### 200.1 Continuous bundled maps on intervals

*Source:* `Mathlib.Topology.ContinuousMap.Interval` (155 lines; 6 definitions/instances, 8 results; Vincent Beffara)

## 201. Algebraic structures over continuous functions

### 201.1 Algebraic structures over continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Algebra` (904 lines; 77 definitions/instances, 46 results; Kim Morrison, Nicolò Cavalleri)

- 201.1.1 `mul` and `add`
- 201.1.2 `one`
- 201.1.3 `Nat.cast`
- 201.1.4 `Int.cast`
- 201.1.5 `nsmul` and `pow`
- 201.1.6 `inv` and `neg`
- 201.1.7 `div` and `sub`
- 201.1.8 `zpow` and `zsmul`
- 201.1.9 Group structure
- 201.1.10 Ring structure
- 201.1.11 Module structure
- 201.1.12 Algebra structure
- 201.1.13 Structure as module over scalar functions
- 201.1.14 Evaluation as a bundled map

## 202. Star structures on continuous maps.

### 202.1 Star structures on continuous maps.

*Source:* `Mathlib.Topology.ContinuousMap.Star` (184 lines; 11 definitions/instances, 6 results; Kim Morrison, Nicolò Cavalleri)

- 202.1.1 Star structure
- 202.1.2 Evaluation as a bundled map

## 203. Continuous maps as a lattice ordered group

### 203.1 Continuous maps as a lattice ordered group

*Source:* `Mathlib.Topology.ContinuousMap.Lattice` (51 lines; 1 definitions/instances, 2 results; Kim Morrison, Nicolò Cavalleri)

## 204. The algebra morphism from locally constant functions to continuous functions.

### 204.1 The algebra morphism from locally constant functions to continuous functions.

*Source:* `Mathlib.Topology.ContinuousMap.LocallyConstant` (75 lines; 3 definitions/instances, 3 results; Oliver Nash)

## 205. Sums of translates of a continuous function is a period continuous function.

### 205.1 Sums of translates of a continuous function is a period continuous function.

*Source:* `Mathlib.Topology.ContinuousMap.Periodic` (46 lines; 0 definitions/instances, 1 results; Kim Morrison, Nicolò Cavalleri)

- 205.1.1 Summing translates of a function

## 206. The space of continuous maps is a locally convex space

### 206.1 The space of continuous maps is a locally convex space

*Source:* `Mathlib.Topology.ContinuousMap.LocallyConvex` (34 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

## 207. Units of continuous functions

### 207.1 Units of continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Units` (120 lines; 3 definitions/instances, 7 results; Jireh Loreaux)

## 208. Constructions relating polynomial functions and continuous functions.

### 208.1 Constructions relating polynomial functions and continuous functions.

*Source:* `Mathlib.Topology.ContinuousMap.Polynomial` (243 lines; 5 definitions/instances, 10 results; Kim Morrison)

## 209. Bounded

### 209.1 Bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Basic` (804 lines; 54 definitions/instances, 56 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 209.1.1 `IsBoundedSMul` (in particular, topological module) structure

### 209.2 The Arzelà–Ascoli theorem for bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.ArzelaAscoli` (126 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

### 209.3 Inheritance of normed algebraic structures by bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Normed` (718 lines; 54 definitions/instances, 60 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 209.3.1 Structure as normed module over scalar functions

### 209.4 Star structures on bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Star` (115 lines; 6 definitions/instances, 4 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 209.4.1 Star structures

## 210. Compactly supported bounded continuous functions

### 210.1 Compactly supported bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.BoundedCompactlySupported` (112 lines; 4 definitions/instances, 8 results; Yoh Tanimoto)

## 211. Continuous functions vanishing at infinity

### 211.1 Continuous functions vanishing at infinity

*Source:* `Mathlib.Topology.ContinuousMap.ZeroAtInfty` (653 lines; 64 definitions/instances, 38 results; Jireh Loreaux)

- 211.1.1 Algebraic structure
- 211.1.2 Metric structure
- 211.1.3 Normed space
- 211.1.4 Star structure
- 211.1.5 C₀ as a functor

## 212. Continuous functions on a compact space

### 212.1 Continuous functions on a compact space

*Source:* `Mathlib.Topology.ContinuousMap.Compact` (534 lines; 26 definitions/instances, 47 results; Kim Morrison)

- 212.1.1 Local normal convergence
- 212.1.2 Star structures

## 213. Compactly supported continuous functions

### 213.1 Compactly supported continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.CompactlySupported` (884 lines; 66 definitions/instances, 69 results; Yoh Tanimoto)

- 213.1.1 Main definitions and results
- 213.1.2 Algebraic structure
- 213.1.3 Star structure
- 213.1.4 The partial order in `C_c`
- 213.1.5 `C_c` as a functor

## 214. The unitization (over `R`) of `C₀(X, R)` is `C(OnePoint X, R)`

### 214.1 The unitization (over `R`) of `C₀(X, R)` is `C(OnePoint X, R)`

*Source:* `Mathlib.Topology.ContinuousMap.ZeroAtInftyUnitization` (438 lines; 15 definitions/instances, 54 results; Jireh Loreaux)

## 215. Continuous Map Zero

### 215.1 Continuous maps sending zero to zero

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousMapZero` (612 lines; 62 definitions/instances, 51 results; Jireh Loreaux)

### 215.2 `C(X, R)` is the unitization of `C(X, R)₀`

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousMapZero.Unitization` (88 lines; 1 definitions/instances, 8 results; Jireh Loreaux)

## 216. Continuous functions as a star-ordered ring

### 216.1 Continuous functions as a star-ordered ring

*Source:* `Mathlib.Topology.ContinuousMap.StarOrdered` (114 lines; 3 definitions/instances, 0 results; Jireh Loreaux)

## 217. Ideals of continuous functions

### 217.1 Ideals of continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Ideals` (432 lines; 6 definitions/instances, 21 results; Jireh Loreaux)

## 218. Instances of `ContinuousSqrt`

### 218.1 Instances of `ContinuousSqrt`

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousSqrt` (48 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

## 219. The Weierstrass approximation theorem for continuous functions on `[a,b]`

### 219.1 The Weierstrass approximation theorem for continuous functions on `[a,b]`

*Source:* `Mathlib.Topology.ContinuousMap.Weierstrass` (120 lines; 0 definitions/instances, 5 results; Kim Morrison)

## 220. The Stone-Weierstrass theorem

### 220.1 The Stone-Weierstrass theorem

*Source:* `Mathlib.Topology.ContinuousMap.StoneWeierstrass` (713 lines; 1 definitions/instances, 36 results; Kim Morrison, Heather Macbeth)

- 220.1.1 Continuous maps sending zero to zero

# Part XXXII. Instances

## 221. Topological space structure on `Shrink X`

### 221.1 Topological space structure on `Shrink X`

*Source:* `Mathlib.Topology.Instances.Shrink` (35 lines; 2 definitions/instances, 0 results; Christian Merten)

## 222. Topology on `ZMod N`

### 222.1 Topology on `ZMod N`

*Source:* `Mathlib.Topology.Instances.ZMod` (32 lines; 2 definitions/instances, 0 results; David Loeffler)

## 223. Instances related to the discrete topology

### 223.1 Instances related to the discrete topology

*Source:* `Mathlib.Topology.Instances.Discrete` (64 lines; 4 definitions/instances, 2 results; Rémy Degenne)

## 224. Topology on extended natural numbers

### 224.1 Topology on extended natural numbers

*Source:* `Mathlib.Topology.Instances.ENat` (140 lines; 5 definitions/instances, 16 results; Peter Nelson)

## 225. Topology on the integers

### 225.1 Topology on the integers

*Source:* `Mathlib.Topology.Instances.Int` (77 lines; 4 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro)

## 226. Topology on the natural numbers

### 226.1 Topology on the natural numbers

*Source:* `Mathlib.Topology.Instances.Nat` (73 lines; 5 definitions/instances, 9 results; Johannes Hölzl, Mario Carneiro)

## 227. Topology on the positive natural numbers

### 227.1 Topology on the positive natural numbers

*Source:* `Mathlib.Topology.Instances.PNat` (48 lines; 4 definitions/instances, 3 results; Miyahara Kō)

## 228. Topology on the rational numbers

### 228.1 Topology on the rational numbers

*Source:* `Mathlib.Topology.Instances.Rat` (151 lines; 14 definitions/instances, 19 results; Johannes Hölzl, Mario Carneiro)

## 229. Topology on `ℝ≥0`

### 229.1 Topology on `ℝ≥0`

*Source:* `Mathlib.Topology.Instances.NNReal.Lemmas` (286 lines; 3 definitions/instances, 46 results; Johan Commelin)

## 230. Topology on `SignType`

### 230.1 Topology on `SignType`

*Source:* `Mathlib.Topology.Instances.Sign` (64 lines; 2 definitions/instances, 4 results; Joseph Myers)

## 231. ENNReal

### 231.1 Topology lemma for `ENat.toENNReal`

*Source:* `Mathlib.Topology.Instances.ENNReal.ENatENNReal` (41 lines; 0 definitions/instances, 2 results; Weiyi Wang)

### 231.2 Topology on extended non-negative reals

*Source:* `Mathlib.Topology.Instances.ENNReal.Lemmas` (939 lines; 5 definitions/instances, 134 results; Johannes Hölzl)

## 232. Topological structure on `EReal`

### 232.1 Topological structure on `EReal`

*Source:* `Mathlib.Topology.Instances.EReal.Lemmas` (584 lines; 1 definitions/instances, 79 results; Sébastien Gouëzel)

- 232.1.1 Implementation
- 232.1.2 Real coercion
- 232.1.3 ENNReal coercion
- 232.1.4 Neighborhoods of infinity
- 232.1.5 toENNReal
- 232.1.6 Infs and Sups
- 232.1.7 Liminfs and Limsups
- 232.1.8 Continuity of addition
- 232.1.9 Continuity of multiplication

## 233. Continuous additive maps are `ℝ`-linear

### 233.1 Continuous additive maps are `ℝ`-linear

*Source:* `Mathlib.Topology.Instances.RealVectorSpace` (62 lines; 3 definitions/instances, 2 results; Yury Kudryashov)

## 234. Topological properties of ℝ

### 234.1 Topological properties of ℝ

*Source:* `Mathlib.Topology.Instances.Real.Lemmas` (210 lines; 0 definitions/instances, 24 results; Johannes Hölzl, Mario Carneiro)

## 235. Topology on `TrivSqZeroExt R M`

### 235.1 Topology on `TrivSqZeroExt R M`

*Source:* `Mathlib.Topology.Instances.TrivSqZeroExt` (190 lines; 15 definitions/instances, 19 results; Eric Wieser)

## 236. Multiples of a real number form a discrete subgroup of `ℝ`

### 236.1 Multiples of a real number form a discrete subgroup of `ℝ`

*Source:* `Mathlib.Topology.Instances.ZMultiples` (79 lines; 1 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro)

## 237. Ternary Cantor Set

### 237.1 Ternary Cantor Set

*Source:* `Mathlib.Topology.Instances.CantorSet` (352 lines; 9 definitions/instances, 26 results; Artur Szafarczyk, Suraj Krishna M S, Jean-Baptiste Stiegler, Isabelle Dubois,)

- 237.1.1 Simple Properties
- 237.1.2 The Cantor set as the set of 0–2 numbers in the ternary system.
- 237.1.3 The Cantor set is homeomorphic to `ℕ → Bool`

## 238. Topology of irrational numbers

### 238.1 Topology of irrational numbers

*Source:* `Mathlib.Topology.Instances.Irrational` (101 lines; 4 definitions/instances, 6 results; Yury Kudryashov)

## 239. Additional lemmas about the topology on rational numbers

### 239.1 Additional lemmas about the topology on rational numbers

*Source:* `Mathlib.Topology.Instances.RatLemmas` (95 lines; 2 definitions/instances, 6 results; Yury Kudryashov)

## 240. Add Circle

### 240.1 The additive circle

*Source:* `Mathlib.Topology.Instances.AddCircle.Defs` (868 lines; 14 definitions/instances, 92 results; Oliver Nash)

- 240.1.1 Main definitions and results

### 240.2 The additive circle over `ℝ`

*Source:* `Mathlib.Topology.Instances.AddCircle.Real` (99 lines; 6 definitions/instances, 6 results; Oliver Nash)

### 240.3 Irrational rotation is minimal

*Source:* `Mathlib.Topology.Instances.AddCircle.DenseSubgroup` (95 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

## 241. Some results about the topology of ℂ

### 241.1 Some results about the topology of ℂ

*Source:* `Mathlib.Topology.Instances.Complex` (124 lines; 0 definitions/instances, 2 results; Xavier Roblot)

## 242. Topological properties of matrices

### 242.1 Topological properties of matrices

*Source:* `Mathlib.Topology.Instances.Matrix` (527 lines; 12 definitions/instances, 75 results; Oliver Nash, Eric Wieser)

- 242.1.1 Lemmas about continuity of operations
- 242.1.2 Lemmas about infinite sums

# Part XXXIII. Uniform Space

## 243. Uniform spaces, and 31 further short topics

### 243.1 Uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Defs` (751 lines; 16 definitions/instances, 95 results; Johannes Hölzl, Mario Carneiro, Patrick Massot) · *cites* [bourbaki1966], [james1999]

- 243.1.1 Relations, seen as `SetRel α α`
- 243.1.2 Balls in uniform spaces
- 243.1.3 Neighborhoods in uniform spaces
- 243.1.4 Uniform continuity

### 243.2 Construct a `UniformSpace` from a `dist`-like function

*Source:* `Mathlib.Topology.UniformSpace.OfFun` (80 lines; 2 definitions/instances, 1 results; Yury Kudryashov)

### 243.3 Basic results on uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Basic` (1246 lines; 32 definitions/instances, 160 results; Johannes Hölzl, Mario Carneiro, Patrick Massot) · *cites* [bourbaki1966], [james1999]

- 243.3.1 Relations, seen as `SetRel α α`
- 243.3.2 Balls in uniform spaces
- 243.3.3 Neighborhoods in uniform spaces
- 243.3.4 Closure and interior in uniform spaces
- 243.3.5 Uniformity bases
- 243.3.6 Expressing continuity properties in uniform spaces

### 243.4 Discrete uniformity

*Source:* `Mathlib.Topology.UniformSpace.DiscreteUniformity` (79 lines; 5 definitions/instances, 5 results; Johannes Hölzl, Mario Carneiro, Antoine Chambert-Loir, María Inés de Frutos Fernández)

### 243.5 Uniform structure induced by an absolute value

*Source:* `Mathlib.Topology.UniformSpace.AbsoluteValue` (52 lines; 1 definitions/instances, 1 results; Patrick Massot) · *cites* [bourbaki1966]

### 243.6 Compact sets in uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Compact` (210 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 243.7 Compact separated uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.OfCompactT2` (114 lines; 1 definitions/instances, 0 results; Patrick Massot, Yury Kudryashov)

- 243.7.1 Main statement
- 243.7.2 Uniformity on compact spaces

### 243.8 Hausdorff properties of uniform spaces. Separation quotient.

*Source:* `Mathlib.Topology.UniformSpace.Separation` (365 lines; 5 definitions/instances, 35 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov)

- 243.8.1 Separated uniform spaces
- 243.8.2 Separation quotient

### 243.9 Theory of Cauchy filters in uniform spaces. Complete uniform spaces. Totally bounded subsets.

*Source:* `Mathlib.Topology.UniformSpace.Cauchy` (992 lines; 16 definitions/instances, 130 results; Johannes Hölzl, Mario Carneiro)

- 243.9.1 Sequentially complete space

### 243.10 Uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.UniformConvergence` (632 lines; 5 definitions/instances, 76 results; Sébastien Gouëzel)

- 243.10.1 Different notions of uniform convergence

### 243.11 Locally uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.LocallyUniformConvergence` (356 lines; 2 definitions/instances, 42 results; Sébastien Gouëzel)

- 243.11.1 Composition

### 243.12 Uniform embeddings of uniform spaces.

*Source:* `Mathlib.Topology.UniformSpace.UniformEmbedding` (612 lines; 5 definitions/instances, 74 results; Johannes Hölzl, Sébastien Gouëzel, Patrick Massot)

- 243.12.1 Uniform inducing maps
- 243.12.2 Uniform embeddings

### 243.13 Theory of complete separated uniform spaces.

*Source:* `Mathlib.Topology.UniformSpace.CompleteSeparated` (54 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel)

### 243.14 Indexed product of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Pi` (145 lines; 3 definitions/instances, 17 results; Patrick Massot)

### 243.15 Uniform approximation

*Source:* `Mathlib.Topology.UniformSpace.UniformApproximation` (229 lines; 0 definitions/instances, 20 results; Sébastien Gouëzel)

- 243.15.1 Uniform limits
- 243.15.2 Composing limits under uniform convergence
- 243.15.3 Uniform approximation and limit of uniformly continuous functions.

### 243.16 Uniform isomorphisms

*Source:* `Mathlib.Topology.UniformSpace.Equiv` (436 lines; 28 definitions/instances, 45 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton,)

### 243.17 Abstract theory of Hausdorff completions of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.AbstractCompletion` (427 lines; 10 definitions/instances, 34 results; Patrick Massot)

### 243.18 Hausdorff completions of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Completion` (605 lines; 26 definitions/instances, 62 results; Patrick Massot, Johannes Hölzl)

### 243.19 Ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Basic` (146 lines; 1 definitions/instances, 11 results; Yakov Pechersky) · *cites* [windisch2021], [rooij1970]

### 243.20 Products of ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Constructions` (94 lines; 4 definitions/instances, 4 results; Yakov Pechersky)

### 243.21 Completions of ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Completion` (83 lines; 5 definitions/instances, 4 results; Yakov Pechersky)

### 243.22 Topology and uniform structure of uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.UniformConvergenceTopology` (1231 lines; 32 definitions/instances, 76 results; Anatole Dedecker) · *cites* [bourbaki1966]

- 243.22.1 Basic properties
- 243.22.2 Functoriality and compatibility with product of uniform spaces

### 243.23 Equicontinuity of a family of functions

*Source:* `Mathlib.Topology.UniformSpace.Equicontinuity` (996 lines; 12 definitions/instances, 122 results; Anatole Dedecker) · *cites* [bourbaki1966]

- 243.23.1 Empty index type
- 243.23.2 Finite index type
- 243.23.3 Index type with a unique element

### 243.24 Compact convergence (uniform convergence on compact sets)

*Source:* `Mathlib.Topology.UniformSpace.CompactConvergence` (474 lines; 5 definitions/instances, 26 results; Oliver Nash, Yury Kudryashov)

### 243.25 Ascoli Theorem

*Source:* `Mathlib.Topology.UniformSpace.Ascoli` (510 lines; 0 definitions/instances, 17 results; Anatole Dedecker) · *cites* [bourbaki1966]

### 243.26 Hausdorff uniformity

*Source:* `Mathlib.Topology.UniformSpace.Closeds` (774 lines; 19 definitions/instances, 98 results; Attila Gáspár)

### 243.27 Compact separated uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.HeineCantor` (155 lines; 0 definitions/instances, 9 results; Patrick Massot, Yury Kudryashov)

- 243.27.1 Main statement
- 243.27.2 Heine-Cantor theorem

### 243.28 The reals are complete

*Source:* `Mathlib.Topology.UniformSpace.Real` (67 lines; 5 definitions/instances, 2 results; Johannes Hölzl, Mario Carneiro)

- 243.28.1 Topology on `ℝ≥0`

### 243.29 Comparison of Cauchy reals and Bourbaki reals

*Source:* `Mathlib.Topology.UniformSpace.CompareReals` (115 lines; 7 definitions/instances, 3 results; Patrick Massot) · *cites* [bourbaki1966]

### 243.30 Paths in uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Path` (95 lines; 2 definitions/instances, 8 results; Yury Kudryashov)

### 243.31 Uniform approximation by products

*Source:* `Mathlib.Topology.UniformSpace.ProdApproximation` (119 lines; 2 definitions/instances, 6 results; David Loeffler)

### 243.32 Dini's Theorem

*Source:* `Mathlib.Topology.UniformSpace.Dini` (167 lines; 0 definitions/instances, 10 results; Jireh Loreaux)

### 243.33 Uniformizable Spaces

*Source:* `Mathlib.Topology.UniformSpace.Uniformizable` (124 lines; 2 definitions/instances, 4 results; Aaron Liu)

### 243.34 Uniform space structure on matrices

*Source:* `Mathlib.Topology.UniformSpace.Matrix` (49 lines; 3 definitions/instances, 2 results; Eric Wieser, Heather Macbeth)

# Part XXXIV. Sheaves

## 244. Presheaves on a topological space

### 244.1 Presheaves on a topological space

*Source:* `Mathlib.Topology.Sheaves.Presheaf` (413 lines; 18 definitions/instances, 19 results; Kim Morrison, Mario Carneiro, Reid Barton, Andrew Yang)

## 245. Presheaves of functions

### 245.1 Presheaves of functions

*Source:* `Mathlib.Topology.Sheaves.PresheafOfFunctions` (86 lines; 3 definitions/instances, 5 results; Kim Morrison)

## 246. Sheaves

### 246.1 Sheaves

*Source:* `Mathlib.Topology.Sheaves.Sheaf` (164 lines; 7 definitions/instances, 6 results; Kim Morrison)

## 247. Checking the sheaf condition on the underlying presheaf of types.

### 247.1 Checking the sheaf condition on the underlying presheaf of types.

*Source:* `Mathlib.Topology.Sheaves.Forget` (60 lines; 0 definitions/instances, 2 results; Kim Morrison)

## 248. Presheaves in `C` have limits and colimits when `C` does.

### 248.1 Presheaves in `C` have limits and colimits when `C` does.

*Source:* `Mathlib.Topology.Sheaves.Limits` (69 lines; 8 definitions/instances, 2 results; Kim Morrison)

## 249. KPresheaves on a topological space

### 249.1 KPresheaves on a topological space

*Source:* `Mathlib.Topology.Sheaves.KPresheaf` (104 lines; 5 definitions/instances, 2 results; Yannis Monbru Carcelero)

## 250. K-sheaves

### 250.1 K-sheaves

*Source:* `Mathlib.Topology.Sheaves.KSheaf` (139 lines; 9 definitions/instances, 2 results; Yannis Monbru Carcelero) · *cites* [Pardon2016]

## 251. Sheaf Condition

### 251.1 Coverings and sieves; from sheaves on sites and sheaves on spaces

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.Sites` (280 lines; 12 definitions/instances, 16 results; Justus Springer)

### 251.2 Another version of the sheaf condition.

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.OpensLeCover` (230 lines; 12 definitions/instances, 2 results; Kim Morrison)

- 251.2.1 Main statement

### 251.3 Equivalent formulations of the sheaf condition

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.PairwiseIntersections` (432 lines; 14 definitions/instances, 10 results; Kim Morrison)

### 251.4 The sheaf condition in terms of an equalizer of products

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.EqualizerProducts` (471 lines; 22 definitions/instances, 9 results; Kim Morrison)

### 251.5 The sheaf condition in terms of unique gluings

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.UniqueGluing` (269 lines; 5 definitions/instances, 12 results; Justus Springer)

## 252. Presheaves on `PUnit`

### 252.1 Presheaves on `PUnit`

*Source:* `Mathlib.Topology.Sheaves.PUnit` (64 lines; 0 definitions/instances, 4 results; Jujian Zhang)

## 253. functors between categories of sheaves

### 253.1 functors between categories of sheaves

*Source:* `Mathlib.Topology.Sheaves.Functors` (158 lines; 9 definitions/instances, 4 results; Junyan Xu, Andrew Yang)

## 254. Sheaves on the Alexandrov topology of a preorder

### 254.1 Sheaves on the Alexandrov topology of a preorder

*Source:* `Mathlib.Topology.Sheaves.Alexandrov` (199 lines; 7 definitions/instances, 6 results; Justin Curry, Adam Topaz)

## 255. Sheaf conditions for presheaves of (continuous) functions.

### 255.1 Sheaf conditions for presheaves of (continuous) functions.

*Source:* `Mathlib.Topology.Sheaves.SheafOfFunctions` (103 lines; 2 definitions/instances, 2 results; Johan Commelin, Kim Morrison)

## 256. Stalks

### 256.1 Stalks

*Source:* `Mathlib.Topology.Sheaves.Stalks` (686 lines; 12 definitions/instances, 46 results; Kim Morrison, Justus Springer)

## 257. Opens and Over categories

### 257.1 Opens and Over categories

*Source:* `Mathlib.Topology.Sheaves.Over` (109 lines; 8 definitions/instances, 1 results; Joël Riou)

## 258. Locally surjective maps of presheaves.

### 258.1 Locally surjective maps of presheaves.

*Source:* `Mathlib.Topology.Sheaves.LocallySurjective` (130 lines; 1 definitions/instances, 3 results; Sam van Gool, Jake Levinson)

## 259. Functions satisfying a local predicate form a sheaf.

### 259.1 Functions satisfying a local predicate form a sheaf.

*Source:* `Mathlib.Topology.Sheaves.LocalPredicate` (377 lines; 17 definitions/instances, 10 results; Johan Commelin, Kim Morrison, Adam Topaz)

## 260. Skyscraper (pre)sheaves

### 260.1 Skyscraper (pre)sheaves

*Source:* `Mathlib.Topology.Sheaves.Skyscraper` (448 lines; 24 definitions/instances, 8 results; Jujian Zhang, Junyan Xu)

## 261. Sheafification of `Type`-valued presheaves

### 261.1 Sheafification of `Type`-valued presheaves

*Source:* `Mathlib.Topology.Sheaves.Sheafify` (146 lines; 6 definitions/instances, 3 results; Kim Morrison)

## 262. Etale space of a presheaf

### 262.1 Etale space of a presheaf

*Source:* `Mathlib.Topology.Sheaves.EtaleSpace` (164 lines; 3 definitions/instances, 4 results; Yury Kudryashov)

## 263. The standard conservative family of points for the site attached to a topological space

### 263.1 The standard conservative family of points for the site attached to a topological space

*Source:* `Mathlib.Topology.Sheaves.Points` (97 lines; 6 definitions/instances, 1 results; Joël Riou)

## 264. Mayer-Vietoris squares

### 264.1 Mayer-Vietoris squares

*Source:* `Mathlib.Topology.Sheaves.MayerVietoris` (72 lines; 2 definitions/instances, 0 results; Joël Riou)

## 265. Specialized results for sheaves of modules over topological spaces

### 265.1 Specialized results for sheaves of modules over topological spaces

*Source:* `Mathlib.Topology.Sheaves.Module` (52 lines; 3 definitions/instances, 0 results; Andrew Yang)

## 266. Sheaves over Abelian categories

### 266.1 Sheaves over Abelian categories

*Source:* `Mathlib.Topology.Sheaves.Abelian` (114 lines; 4 definitions/instances, 2 results; Brian Nugent)

## 267. Sheaves of abelian groups.

### 267.1 Sheaves of abelian groups.

*Source:* `Mathlib.Topology.Sheaves.AddCommGrpCat` (56 lines; 0 definitions/instances, 3 results; Brian Nugent)

## 268. Flasque Sheaves

### 268.1 Flasque Sheaves

*Source:* `Mathlib.Topology.Sheaves.Flasque` (216 lines; 5 definitions/instances, 5 results; Brian Nugent)

## 269. Sheaves of (commutative) rings.

### 269.1 Sheaves of (commutative) rings.

*Source:* `Mathlib.Topology.Sheaves.CommRingCat` (365 lines; 30 definitions/instances, 7 results; Kim Morrison, Andrew Yang)

# Part XXXV. Category

## 270. The category of bornologies

### 270.1 The category of bornologies

*Source:* `Mathlib.Topology.Category.Born` (66 lines; 5 definitions/instances, 0 results; Yaël Dillies)

## 271. Topological Pairs

### 271.1 Topological Pairs

*Source:* `Mathlib.Topology.Category.TopPair` (236 lines; 26 definitions/instances, 7 results; Jakob Scharmberg)

## 272. Compactly generated topological spaces

### 272.1 Compactly generated topological spaces

*Source:* `Mathlib.Topology.Category.CompactlyGenerated` (121 lines; 14 definitions/instances, 0 results; Dagur Asgeirsson)

## 273. Delta-generated topological spaces

### 273.1 Delta-generated topological spaces

*Source:* `Mathlib.Topology.Category.DeltaGenerated` (70 lines; 6 definitions/instances, 0 results; Ben Eltschig, Joël Riou)

## 274. Top Cat

### 274.1 Category instance for topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Basic` (261 lines; 17 definitions/instances, 28 results; Patrick Massot, Kim Morrison, Mario Carneiro)

### 274.2 Adjunctions regarding the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Adjunctions` (54 lines; 4 definitions/instances, 0 results; Patrick Massot, Mario Carneiro)

### 274.3 Epi- and monomorphisms in `Top`

*Source:* `Mathlib.Topology.Category.TopCat.EpiMono` (52 lines; 0 definitions/instances, 2 results; Reid Barton)

### 274.4 The category of open sets in a topological space.

*Source:* `Mathlib.Topology.Category.TopCat.Opens` (520 lines; 34 definitions/instances, 53 results; Kim Morrison)

### 274.5 The category of topological spaces has all limits and colimits

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Basic` (352 lines; 24 definitions/instances, 13 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 274.6 The category of open neighborhoods of a point

*Source:* `Mathlib.Topology.Category.TopCat.OpenNhds` (210 lines; 17 definitions/instances, 15 results; Kim Morrison)

### 274.7 Lifting topological spaces to a higher universe

*Source:* `Mathlib.Topology.Category.TopCat.ULift` (106 lines; 8 definitions/instances, 2 results; Joël Riou)

### 274.8 Cofiltered limits in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Cofiltered` (100 lines; 0 definitions/instances, 1 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 274.9 Topological Kőnig's lemma

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Konig` (144 lines; 3 definitions/instances, 4 results; Kyle Miller) · *cites* [Stone1979]

### 274.10 Products and coproducts in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Products` (319 lines; 15 definitions/instances, 16 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 274.11 Pullbacks and pushouts in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Pullbacks` (413 lines; 6 definitions/instances, 31 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 274.12 Yoneda presheaves on topologically concrete categories

*Source:* `Mathlib.Topology.Category.TopCat.Yoneda` (78 lines; 3 definitions/instances, 2 results; Dagur Asgeirsson)

### 274.13 Effective epimorphisms in `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.EffectiveEpi` (71 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 274.14 The cartesian monoidal structure on `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.Monoidal` (188 lines; 10 definitions/instances, 32 results; Joël Riou)

### 274.15 The Grothendieck topology on `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.GrothendieckTopology` (144 lines; 9 definitions/instances, 4 results; Edward van de Meent, Christian Merten)

- 274.15.1 Main definitions and results

### 274.16 Euclidean spheres

*Source:* `Mathlib.Topology.Category.TopCat.Sphere` (96 lines; 10 definitions/instances, 0 results; Jiazhen Xia, Elliot Dean Young)

## 275. The category of sequential topological spaces

### 275.1 The category of sequential topological spaces

*Source:* `Mathlib.Topology.Category.Sequential` (110 lines; 13 definitions/instances, 0 results; Dagur Asgeirsson)

## 276. Category of topological commutative rings

### 276.1 Category of topological commutative rings

*Source:* `Mathlib.Topology.Category.TopCommRingCat` (124 lines; 12 definitions/instances, 1 results; Kim Morrison)

## 277. Category of finite topological spaces

### 277.1 Category of finite topological spaces

*Source:* `Mathlib.Topology.Category.FinTopCat` (96 lines; 10 definitions/instances, 1 results; Christian Merten)

## 278. The category of uniform spaces

### 278.1 The category of uniform spaces

*Source:* `Mathlib.Topology.Category.UniformSpace` (286 lines; 26 definitions/instances, 15 results; Reid Barton, Patrick Massot, Kim Morrison)

## 279. Comp Haus Like

### 279.1 Categories of Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.CompHausLike.Basic` (281 lines; 27 definitions/instances, 11 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

- 279.1.1 Implementation

### 279.2 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.CompHausLike.Limits` (373 lines; 31 definitions/instances, 13 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 279.3 The sigma-comparison map

*Source:* `Mathlib.Topology.Category.CompHausLike.SigmaComparison` (75 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

### 279.4 Cartesian monoidal structure on `CompHausLike`

*Source:* `Mathlib.Topology.Category.CompHausLike.Cartesian` (98 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 279.5 Effective epimorphisms in `CompHausLike`

*Source:* `Mathlib.Topology.Category.CompHausLike.EffectiveEpi` (81 lines; 1 definitions/instances, 2 results; Adam Topaz, Dagur Asgeirsson)

## 280. Comp Haus

### 280.1 The category of Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.CompHaus.Basic` (223 lines; 19 definitions/instances, 2 results; Adam Topaz, Bhavik Mehta, Dagur Asgeirsson)

- 280.1.1 Implementation

### 280.2 The forgetful functor from `TopCatᵒᵖ` to `Frm`

*Source:* `Mathlib.Topology.Category.CompHaus.Frm` (33 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 280.3 CompHaus has enough projectives

*Source:* `Mathlib.Topology.Category.CompHaus.Projective` (71 lines; 3 definitions/instances, 0 results; Johan Commelin)

### 280.4 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.CompHaus.Limits` (47 lines; 4 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson)

### 280.5 Effective epimorphisms in `CompHaus`

*Source:* `Mathlib.Topology.Category.CompHaus.EffectiveEpi` (108 lines; 1 definitions/instances, 3 results; Adam Topaz, Dagur Asgeirsson)

- 280.5.1 Projects

## 281. The category of locales

### 281.1 The category of locales

*Source:* `Mathlib.Topology.Category.Locale` (68 lines; 7 definitions/instances, 1 results; Yaël Dillies)

## 282. Compacta and Compact Hausdorff Spaces

### 282.1 Compacta and Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.Compactum` (490 lines; 29 definitions/instances, 13 results; Adam Topaz)

## 283. Stonean

### 283.1 Extremally disconnected sets

*Source:* `Mathlib.Topology.Category.Stonean.Basic` (304 lines; 22 definitions/instances, 5 results; Adam Topaz, Dagur Asgeirsson)

- 283.1.1 Overview
- 283.1.2 Implementation

### 283.2 Adjunctions involving the category of Stonean spaces

*Source:* `Mathlib.Topology.Category.Stonean.Adjunctions` (64 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 283.3 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.Stonean.Limits` (66 lines; 2 definitions/instances, 2 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 283.4 Effective epimorphisms in `Stonean`

*Source:* `Mathlib.Topology.Category.Stonean.EffectiveEpi` (104 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson, Boris Bolvig Kjær, Jon Eugster, Sina Hazratpour, Nima Rasekh)

## 284. Profinite

### 284.1 The category of Profinite Types

*Source:* `Mathlib.Topology.Category.Profinite.Basic` (269 lines; 30 definitions/instances, 3 results; Kevin Buzzard, Calle Sönne, Dagur Asgeirsson)

### 284.2 Compact subsets of products as limits in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.Product` (156 lines; 9 definitions/instances, 3 results; Dagur Asgeirsson)

### 284.3 Profinite sets as limits of finite sets.

*Source:* `Mathlib.Topology.Category.Profinite.AsLimit` (101 lines; 8 definitions/instances, 0 results; Calle Sönne, Adam Topaz)

### 284.4 Preliminaries for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Basic` (650 lines; 26 definitions/instances, 41 results; Dagur Asgeirsson)

- 284.4.1 Proof idea
- 284.4.2 Projection maps
- 284.4.3 Defining the basis
- 284.4.4 Relating elements of the well-order `I` with ordinals
- 284.4.5 `ℤ`-linear maps induced by projections

### 284.5 Cofiltered limits of profinite sets.

*Source:* `Mathlib.Topology.Category.Profinite.CofilteredLimit` (221 lines; 0 definitions/instances, 5 results; Adam Topaz)

### 284.6 The zero and limit cases in the induction for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.ZeroLimit` (261 lines; 10 definitions/instances, 13 results; Dagur Asgeirsson)

- 284.6.1 The zero case of the induction
- 284.6.2 The limit case of the induction

### 284.7 Profinite sets have enough projectives

*Source:* `Mathlib.Topology.Category.Profinite.Projective` (66 lines; 3 definitions/instances, 0 results; Johan Commelin)

### 284.8 The good products span

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Span` (252 lines; 4 definitions/instances, 12 results; Dagur Asgeirsson)

### 284.9 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.Profinite.Limits` (45 lines; 3 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson)

### 284.10 Effective epimorphisms in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.EffectiveEpi` (104 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson, Boris Bolvig Kjær, Jon Eugster, Sina Hazratpour)

### 284.11 Extending cones in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.Extend` (216 lines; 12 definitions/instances, 3 results; Dagur Asgeirsson)

### 284.12 The successor case in the induction for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Successor` (634 lines; 15 definitions/instances, 38 results; Dagur Asgeirsson)

### 284.13 Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Induction` (158 lines; 3 definitions/instances, 6 results; Dagur Asgeirsson)

- 284.13.1 The induction

## 285. Light Profinite

### 285.1 Light profinite spaces

*Source:* `Mathlib.Topology.Category.LightProfinite.Basic` (396 lines; 50 definitions/instances, 1 results; Dagur Asgeirsson)

- 285.1.1 Implementation

### 285.2 Light profinite sets as limits of finite sets.

*Source:* `Mathlib.Topology.Category.LightProfinite.AsLimit` (135 lines; 12 definitions/instances, 8 results; Dagur Asgeirsson)

### 285.3 The light profinite set classifying convergent sequences

*Source:* `Mathlib.Topology.Category.LightProfinite.Sequence` (74 lines; 5 definitions/instances, 2 results; Dagur Asgeirsson)

### 285.4 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.LightProfinite.Limits` (65 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 285.5 Injectivity of light profinite spaces

*Source:* `Mathlib.Topology.Category.LightProfinite.Injective` (208 lines; 4 definitions/instances, 2 results; Lenny Taelman)

### 285.6 Cartesian monoidal structure on `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.Cartesian` (33 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 285.7 Effective epimorphisms in `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.EffectiveEpi` (45 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 285.8 Extending cones in `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.Extend` (200 lines; 12 definitions/instances, 2 results; Dagur Asgeirsson)

# Part XXXVI. CWComplex

## 286. Classical

### 286.1 CW complexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Basic` (1122 lines; 19 definitions/instances, 100 results; Floris van Doorn, Hannah Scholz)

### 286.2 Finiteness notions on CW complexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Finite` (367 lines; 7 definitions/instances, 8 results; Floris van Doorn, Hannah Scholz)

### 286.3 Subcomplexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Subcomplex` (174 lines; 5 definitions/instances, 11 results; Floris van Doorn, Hannah Scholz) · *cites* [Janich1984]

### 286.4 1-skeletons of CW complexes as graphs

*Source:* `Mathlib.Topology.CWComplex.Classical.Graph` (84 lines; 1 definitions/instances, 5 results; Jun Kwon)

## 287. CW-complexes

### 287.1 CW-complexes

*Source:* `Mathlib.Topology.CWComplex.Abstract.Basic` (78 lines; 3 definitions/instances, 0 results; Jiazhen Xia, Elliot Dean Young, Joël Riou) · *cites* [fritsch-piccinini1990]

# Part XXXVII. Connected

## 288. Connected subsets of topological spaces

### 288.1 Connected subsets of topological spaces

*Source:* `Mathlib.Topology.Connected.Basic` (814 lines; 13 definitions/instances, 96 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 288.1.1 On the definition of connected sets/spaces

## 289. Connected subsets and their relation to clopen sets

### 289.1 Connected subsets and their relation to clopen sets

*Source:* `Mathlib.Topology.Connected.Clopen` (705 lines; 11 definitions/instances, 54 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 290. Locally connected topological spaces

### 290.1 Locally connected topological spaces

*Source:* `Mathlib.Topology.Connected.LocallyConnected` (248 lines; 7 definitions/instances, 17 results; Anatole Dedecker)

## 291. Totally disconnected and totally separated topological spaces

### 291.1 Totally disconnected and totally separated topological spaces

*Source:* `Mathlib.Topology.Connected.TotallyDisconnected` (394 lines; 18 definitions/instances, 38 results; Kenny Lau, Patrick Massot, Yury Kudryashov)

## 292. Separation and (dis)connectedness properties of topological spaces.

### 292.1 Separation and (dis)connectedness properties of topological spaces.

*Source:* `Mathlib.Topology.Connected.Separation` (37 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

## 293. Cardinality of connected components under open and closed maps

### 293.1 Cardinality of connected components under open and closed maps

*Source:* `Mathlib.Topology.Connected.CardComponents` (101 lines; 0 definitions/instances, 3 results; Christian Merten)

## 294. Path connectedness

### 294.1 Path connectedness

*Source:* `Mathlib.Topology.Connected.PathConnected` (766 lines; 30 definitions/instances, 93 results; Patrick Massot)

- 294.1.1 Being joined by a path
- 294.1.2 Being joined by a path inside a set
- 294.1.3 Path component
- 294.1.4 Path component of the identity in a group
- 294.1.5 Path connected sets
- 294.1.6 Path connected spaces
- 294.1.7 Products and pi types

## 295. Locally path-connected spaces

### 295.1 Locally path-connected spaces

*Source:* `Mathlib.Topology.Connected.LocallyPathConnected` (417 lines; 13 definitions/instances, 26 results; Patrick Massot, Ben Eltschig)

## 296. The path component of the identity in a locally path connected topological group

### 296.1 The path component of the identity in a locally path connected topological group

*Source:* `Mathlib.Topology.Connected.PathComponentOne` (46 lines; 2 definitions/instances, 0 results; Jireh Loreaux)

## 297. Connected sets and Hausdorff measure

### 297.1 Connected sets and Hausdorff measure

*Source:* `Mathlib.Topology.Connected.HausdorffMeasure` (164 lines; 0 definitions/instances, 10 results; Yongxi Lin)

# Part XXXVIII. Compactification

## 298. Stone-Čech compactification

### 298.1 Stone-Čech compactification

*Source:* `Mathlib.Topology.Compactification.StoneCech` (396 lines; 19 definitions/instances, 29 results; Reid Barton)

## 299. One Point

### 299.1 The one-point compactification

*Source:* `Mathlib.Topology.Compactification.OnePoint.Basic` (653 lines; 31 definitions/instances, 72 results; Yourong Zang, Yury Kudryashov)

- 299.1.1 Definition and basic properties
- 299.1.2 Topological space structure on `OnePoint X`
- 299.1.3 Compactness and separation properties

### 299.2 One-point compactification and projectivization

*Source:* `Mathlib.Topology.Compactification.OnePoint.ProjectiveLine` (229 lines; 3 definitions/instances, 16 results; Bjørn Kjos-Hanssen, Oliver Nash)

- 299.2.1 Main definitions and results

### 299.3 One-point compactification of Euclidean space is homeomorphic to the sphere.

*Source:* `Mathlib.Topology.Compactification.OnePoint.Sphere` (50 lines; 2 definitions/instances, 0 results; Bjørn Kjos-Hanssen, Oliver Nash)

# Part XXXIX. Metric Space

## 300. Pseudometrics as bundled functions

### 300.1 Pseudometrics as bundled functions

*Source:* `Mathlib.Topology.MetricSpace.BundledFun` (225 lines; 15 definitions/instances, 15 results; Yakov Pechersky)

## 301. Pseudo

### 301.1 Pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Defs` (1347 lines; 23 definitions/instances, 211 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 301.2 Products of pseudometric spaces and other constructions

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Constructions` (300 lines; 8 definitions/instances, 40 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 301.3 Extra lemmas about pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Lemmas` (132 lines; 1 definitions/instances, 22 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 301.4 Pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Basic` (280 lines; 0 definitions/instances, 28 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 301.5 Product of pseudometric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Pi` (204 lines; 1 definitions/instances, 24 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 301.6 Lemmas about distances between points in intervals in `ℝ`.

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Real` (54 lines; 0 definitions/instances, 6 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

## 302. Metric spaces, and 8 further short topics

### 302.1 Metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Defs` (271 lines; 13 definitions/instances, 24 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

- 302.1.1 `Additive`, `Multiplicative`
- 302.1.2 Order dual

### 302.2 The Gromov product

*Source:* `Mathlib.Topology.MetricSpace.GromovProduct` (80 lines; 1 definitions/instances, 10 results; Hang Lu Su, Katerina Hristova)

### 302.3 Equicontinuity in metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Equicontinuity` (120 lines; 0 definitions/instances, 8 results; Anatole Dedecker)

### 302.4 Cauchy sequences in (pseudo-)metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Cauchy` (167 lines; 0 definitions/instances, 10 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 302.5 Basic properties of metric spaces, and instances.

*Source:* `Mathlib.Topology.MetricSpace.Basic` (345 lines; 21 definitions/instances, 19 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 302.6 Infimum separation

*Source:* `Mathlib.Topology.MetricSpace.Infsep` (481 lines; 2 definitions/instances, 80 results; Wrenna Robson)

### 302.7 Transfer metric space structures across `Equiv`s

*Source:* `Mathlib.Topology.MetricSpace.TransferInstance` (40 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 302.8 Completeness in terms of `Cauchy` filters vs `isCauSeq` sequences

*Source:* `Mathlib.Topology.MetricSpace.CauSeqFilter` (106 lines; 1 definitions/instances, 4 results; Robert Y. Lewis, Sébastien Gouëzel)

### 302.9 Lemmas about (e)metric spaces that need partition of unity

*Source:* `Mathlib.Topology.MetricSpace.PartitionOfUnity` (154 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

## 303. Ultra

### 303.1 Ultrametric spaces

*Source:* `Mathlib.Topology.MetricSpace.Ultra.Basic` (177 lines; 2 definitions/instances, 16 results; Yakov Pechersky)

### 303.2 Ultrametric spaces are totally separated

*Source:* `Mathlib.Topology.MetricSpace.Ultra.TotallySeparated` (37 lines; 1 definitions/instances, 0 results; Yakov Pechersky, David Loeffler)

### 303.3 Ultrametric distances on pi types

*Source:* `Mathlib.Topology.MetricSpace.Ultra.Pi` (33 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

### 303.4 Ultrametric structure on continuous maps

*Source:* `Mathlib.Topology.MetricSpace.Ultra.ContinuousMaps` (29 lines; 1 definitions/instances, 0 results; David Loeffler)

## 304. Metric structure on `α →ᵤ β` and `α →ᵤ[𝔖] β` for finite `𝔖`, and 37 further short topics

### 304.1 Metric structure on `α →ᵤ β` and `α →ᵤ[𝔖] β` for finite `𝔖`

*Source:* `Mathlib.Topology.MetricSpace.UniformConvergence` (323 lines; 10 definitions/instances, 31 results; Jireh Loreaux)

### 304.2 Hölder continuous functions

*Source:* `Mathlib.Topology.MetricSpace.Holder` (442 lines; 2 definitions/instances, 58 results; Yury Kudryashov)

### 304.3 Hölder norm

*Source:* `Mathlib.Topology.MetricSpace.HolderNorm` (338 lines; 3 definitions/instances, 37 results; Kexing Ying)

### 304.4 The Kuratowski embedding

*Source:* `Mathlib.Topology.MetricSpace.Kuratowski` (154 lines; 3 definitions/instances, 6 results; Sébastien Gouëzel) · *cites* [Naor-2015]

- 304.4.1 Any separable metric space can be embedded isometrically in ℓ^∞(ℕ, ℝ)

### 304.5 Snowflaking of a metric space

*Source:* `Mathlib.Topology.MetricSpace.Snowflaking` (492 lines; 18 definitions/instances, 46 results; Yury G. Kudryashov) · *cites* [heinonen2001], [Moreira2001]

- 304.5.1 Topological space structure
- 304.5.2 Bornology
- 304.5.3 Uniform space structure
- 304.5.4 Extended distance and a (pseudo) extended metric space structure
- 304.5.5 Distance and a (pseudo) metric space structure

### 304.6 Hausdorff dimension

*Source:* `Mathlib.Topology.MetricSpace.HausdorffDimension` (654 lines; 1 definitions/instances, 67 results; Yury Kudryashov)

- 304.6.1 Basic properties of Hausdorff dimension
- 304.6.2 (Pre)images under (anti)lipschitz and Hölder continuous maps
- 304.6.3 Hausdorff measure in `ℝⁿ`
- 304.6.4 Basic properties
- 304.6.5 Hausdorff dimension as the supremum of local Hausdorff dimensions
- 304.6.6 Hausdorff dimension and Hölder continuity
- 304.6.7 Hausdorff dimension and Lipschitz continuity
- 304.6.8 Isometries preserve Hausdorff dimension
- 304.6.9 Hausdorff dimension in a real vector space
- 304.6.10 Hausdorff dimension and differentiable maps

### 304.7 Boundedness in (pseudo)-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Bounded` (700 lines; 3 definitions/instances, 105 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 304.8 Sequential compacts in metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Sequences` (42 lines; 0 definitions/instances, 2 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

### 304.9 Antilipschitz functions

*Source:* `Mathlib.Topology.MetricSpace.Antilipschitz` (270 lines; 2 definitions/instances, 36 results; Yury Kudryashov)

### 304.10 Metric separation

*Source:* `Mathlib.Topology.MetricSpace.MetricSeparated` (187 lines; 2 definitions/instances, 28 results; Yury Kudryashov, Yaël Dillies)

- 304.10.1 Metric-separated sets
- 304.10.2 Metric separated pairs of sets

### 304.11 Lipschitz continuous functions

*Source:* `Mathlib.Topology.MetricSpace.Lipschitz` (358 lines; 1 definitions/instances, 50 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov)

### 304.12 Isometries

*Source:* `Mathlib.Topology.MetricSpace.Isometry` (778 lines; 25 definitions/instances, 121 results; Sébastien Gouëzel)

### 304.13 Bilipschitz equivalence

*Source:* `Mathlib.Topology.MetricSpace.Bilipschitz` (103 lines; 0 definitions/instances, 3 results; Jireh Loreaux)

### 304.14 Metric space gluing

*Source:* `Mathlib.Topology.MetricSpace.Gluing` (645 lines; 20 definitions/instances, 35 results; Sébastien Gouëzel)

- 304.14.1 Metric on `X ⊕ Y`
- 304.14.2 Inductive limit of metric spaces

### 304.15 Dilations

*Source:* `Mathlib.Topology.MetricSpace.Dilation` (502 lines; 16 definitions/instances, 62 results; Hanting Zhang) · *cites* [berger1987]

### 304.16 Congruences

*Source:* `Mathlib.Topology.MetricSpace.Congruence` (206 lines; 1 definitions/instances, 18 results; Jovan Gerbscheid, Newell Jensen)

### 304.17 Dilation equivalence

*Source:* `Mathlib.Topology.MetricSpace.DilationEquiv` (257 lines; 14 definitions/instances, 40 results; Yury Kudryashov)

### 304.18 Similarities

*Source:* `Mathlib.Topology.MetricSpace.Similarity` (347 lines; 1 definitions/instances, 28 results; Jovan Gerbscheid, Newell Jensen)

### 304.19 Proper spaces

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace` (152 lines; 14 definitions/instances, 4 results; Sébastien Gouëzel)

- 304.19.1 Main definitions and results

### 304.20 Proper spaces

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace.Lemmas` (87 lines; 0 definitions/instances, 8 results; Sébastien Gouëzel)

- 304.20.1 Main definitions and results

### 304.21 Second countability of the reals

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace.Real` (63 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 304.22 Shrinking lemma in a proper metric space

*Source:* `Mathlib.Topology.MetricSpace.ShrinkingLemma` (123 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 304.23 Group actions by isometries

*Source:* `Mathlib.Topology.MetricSpace.IsometricSMul` (470 lines; 26 definitions/instances, 48 results; Yury Kudryashov)

### 304.24 Compatibility of algebraic operations with metric space structures

*Source:* `Mathlib.Topology.MetricSpace.Algebra` (323 lines; 21 definitions/instances, 13 results; Heather Macbeth)

### 304.25 The completion of a metric space

*Source:* `Mathlib.Topology.MetricSpace.Completion` (241 lines; 5 definitions/instances, 19 results; Sébastien Gouëzel)

### 304.26 Contracting maps

*Source:* `Mathlib.Topology.MetricSpace.Contracting` (328 lines; 4 definitions/instances, 37 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov)

### 304.27 Hausdorff distance

*Source:* `Mathlib.Topology.MetricSpace.HausdorffDistance` (842 lines; 5 definitions/instances, 111 results; Sébastien Gouëzel)

- 304.27.1 Distance of a point to a set as a function into `ℝ≥0∞`.
- 304.27.2 The Hausdorff distance as a function into `ℝ≥0∞`.
- 304.27.3 Distance of a point to a set as a function into `ℝ`.
- 304.27.4 Distance of a point to a set as a function into `ℝ≥0`.
- 304.27.5 The Hausdorff distance as a function into `ℝ`.

### 304.28 Thickenings in pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Thickening` (727 lines; 2 definitions/instances, 96 results; Kalle Kytölä)

### 304.29 Covers in a metric space

*Source:* `Mathlib.Topology.MetricSpace.Cover` (186 lines; 3 definitions/instances, 25 results; Yaël Dillies)

### 304.30 Covering numbers

*Source:* `Mathlib.Topology.MetricSpace.CoveringNumbers` (419 lines; 5 definitions/instances, 46 results; Rémy Degenne, Markus Himmel, Lorenzo Luccioli, Alessio Rondelli, Etienne Marion)

### 304.31 Closed subsets

*Source:* `Mathlib.Topology.MetricSpace.Closeds` (329 lines; 6 definitions/instances, 21 results; Sébastien Gouëzel)

### 304.32 Topological study of spaces `Π (n : ℕ), E n`

*Source:* `Mathlib.Topology.MetricSpace.PiNat` (1176 lines; 24 definitions/instances, 75 results; Sébastien Gouëzel)

- 304.32.1 Main definitions and results
- 304.32.2 The firstDiff function
- 304.32.3 Cylinders
- 304.32.4 A distance function on `Π n, E n`
- 304.32.5 Retractions inside product spaces
- 304.32.6 Products of (possibly non-discrete) metric spaces
- 304.32.7 Embedding a countably separated space inside a space of sequences

### 304.33 (Topological) Schemes and their induced maps

*Source:* `Mathlib.Topology.MetricSpace.CantorScheme` (188 lines; 5 definitions/instances, 7 results; Felix Weilacher) · *cites* [kechris1995]

### 304.34 Polish spaces

*Source:* `Mathlib.Topology.MetricSpace.Polish` (386 lines; 12 definitions/instances, 21 results; Sébastien Gouëzel, Justin Palumbo)

- 304.34.1 Main definitions and results
- 304.34.2 Basic properties of Polish spaces
- 304.34.3 A Gδ subset of a Polish space is Polish
- 304.34.4 Clopenable sets in Polish spaces

### 304.35 Perfect Sets

*Source:* `Mathlib.Topology.MetricSpace.Perfect` (143 lines; 0 definitions/instances, 4 results; Felix Weilacher) · *cites* [kechris1995]

### 304.36 Thickened indicators

*Source:* `Mathlib.Topology.MetricSpace.ThickenedIndicator` (348 lines; 2 definitions/instances, 29 results; Kalle Kytölä)

### 304.37 Hausdorff–Alexandroff Theorem

*Source:* `Mathlib.Topology.MetricSpace.HausdorffAlexandroff` (107 lines; 2 definitions/instances, 6 results; Vasilii Nesterov)

- 304.37.1 Proof Outline

### 304.38 The Gromov-Hausdorff distance is realized

*Source:* `Mathlib.Topology.MetricSpace.GromovHausdorffRealized` (547 lines; 14 definitions/instances, 34 results; Sébastien Gouëzel)

### 304.39 Sets with bounded covering exponent

*Source:* `Mathlib.Topology.MetricSpace.CoveringExponent` (87 lines; 1 definitions/instances, 3 results; Rémy Degenne)

### 304.40 Gromov-Hausdorff distance

*Source:* `Mathlib.Topology.MetricSpace.GromovHausdorff` (1023 lines; 18 definitions/instances, 14 results; Sébastien Gouëzel)

# Part XL. Algebra

## 305. Continuity of indicator functions, and 9 further short topics

### 305.1 Continuity of indicator functions

*Source:* `Mathlib.Topology.Algebra.Indicator` (53 lines; 0 definitions/instances, 4 results; PFR contributors)

### 305.2 Idempotents in topological semigroups

*Source:* `Mathlib.Topology.Algebra.Semigroup` (95 lines; 0 definitions/instances, 2 results; David Wärn)

### 305.3 Topological space structure on the opposite monoid and on the units group

*Source:* `Mathlib.Topology.Algebra.Constructions` (199 lines; 10 definitions/instances, 19 results; Nicolò Cavalleri)

### 305.4 Topological space structure on `Mᵈᵐᵃ` and `Mᵈᵃᵃ`

*Source:* `Mathlib.Topology.Algebra.Constructions.DomMulAct` (144 lines; 21 definitions/instances, 18 results; Yury Kudryashov)

### 305.5 The topological support of a function

*Source:* `Mathlib.Topology.Algebra.Support` (572 lines; 3 definitions/instances, 69 results; Floris van Doorn, Patrick Massot)

- 305.5.1 Functions with compact support
- 305.5.2 Functions with compact support: algebraic operations

### 305.6 Monoid actions continuous in the second variable

*Source:* `Mathlib.Topology.Algebra.ConstMulAction` (691 lines; 19 definitions/instances, 79 results; Alex Kontorovich, Heather Macbeth)

### 305.7 Actions by proper maps

*Source:* `Mathlib.Topology.Algebra.ProperConstSMul` (75 lines; 6 definitions/instances, 2 results; Yury Kudryashov)

### 305.8 Polynomials and limits

*Source:* `Mathlib.Topology.Algebra.Polynomial` (229 lines; 0 definitions/instances, 21 results; Robert Y. Lewis)

### 305.9 Asymptotic cone of a set

*Source:* `Mathlib.Topology.Algebra.AsymptoticCone` (385 lines; 3 definitions/instances, 37 results; Attila Gáspár)

### 305.10 Continuous Monoid Homs

*Source:* `Mathlib.Topology.Algebra.ContinuousMonoidHom` (636 lines; 38 definitions/instances, 53 results; Thomas Browning, Nailin Guan)

- 305.10.1 Continuous MulEquiv

### 305.11 Continuous monoid action

*Source:* `Mathlib.Topology.Algebra.MulAction` (409 lines; 17 definitions/instances, 27 results; Yury Kudryashov)

## 306. Monoid

### 306.1 Topological monoids - definitions

*Source:* `Mathlib.Topology.Algebra.Monoid.Defs` (180 lines; 5 definitions/instances, 19 results; Johannes Hölzl)

### 306.2 Theory of topological monoids

*Source:* `Mathlib.Topology.Algebra.Monoid` (1089 lines; 43 definitions/instances, 88 results; Johannes Hölzl, Mario Carneiro, Mitchell Lee)

### 306.3 Additive characters of topological monoids

*Source:* `Mathlib.Topology.Algebra.Monoid.AddChar` (26 lines; 0 definitions/instances, 1 results; David Loeffler)

### 306.4 Continuity of the functoriality of `X → M` when `X` is finite

*Source:* `Mathlib.Topology.Algebra.Monoid.FunOnFinite` (40 lines; 0 definitions/instances, 2 results; Joël Riou)

## 307. Topological group with zero, and 17 further short topics

### 307.1 Topological group with zero

*Source:* `Mathlib.Topology.Algebra.GroupWithZero` (387 lines; 5 definitions/instances, 45 results; Yury Kudryashov)

- 307.1.1 A `DivInvMonoid` with continuous multiplication
- 307.1.2 Continuity of `fun x ↦ x⁻¹` at a non-zero point
- 307.1.3 Continuity of division
- 307.1.4 Left and right multiplication as homeomorphisms

### 307.2 The topology on linearly ordered commutative groups with zero

*Source:* `Mathlib.Topology.Algebra.WithZeroTopology` (188 lines; 1 definitions/instances, 18 results; Patrick Massot)

- 307.2.1 Neighbourhoods of zero
- 307.2.2 Neighbourhoods of non-zero elements
- 307.2.3 Open/closed sets
- 307.2.4 Instances

### 307.3 The quotient topology on projective space

*Source:* `Mathlib.Topology.Algebra.Projectivization` (90 lines; 1 definitions/instances, 7 results; Zayn Blore)

### 307.4 Multiplicative action on the completion of a uniform space

*Source:* `Mathlib.Topology.Algebra.UniformMulAction` (249 lines; 16 definitions/instances, 14 results; Yury Kudryashov)

### 307.5 Completion of topological groups:

*Source:* `Mathlib.Topology.Algebra.GroupCompletion` (273 lines; 15 definitions/instances, 13 results; Patrick Massot, Johannes Hölzl)

### 307.6 Algebraic facts about the topology of uniform convergence

*Source:* `Mathlib.Topology.Algebra.UniformConvergence` (305 lines; 32 definitions/instances, 28 results; Anatole Dedecker) · *cites* [bourbaki1966], [bourbaki1987]

### 307.7 Algebra-related equicontinuity criteria

*Source:* `Mathlib.Topology.Algebra.Equicontinuity` (52 lines; 0 definitions/instances, 2 results; Anatole Dedecker)

### 307.8 Restricted products of sets, groups and rings

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.Basic` (584 lines; 30 definitions/instances, 45 results; Anatole Dedecker)

- 307.8.1 Definition and elementary maps
- 307.8.2 Algebraic instances on restricted products

### 307.9 Units of restricted products

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.Units` (99 lines; 3 definitions/instances, 5 results; Salvatore Mercuri)

### 307.10 Restricted products of topological spaces, topological groups and rings

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.TopologicalSpace` (676 lines; 19 definitions/instances, 36 results; Anatole Dedecker)

- 307.10.1 Topology on the restricted product
- 307.10.2 Topology on the restricted product
- 307.10.3 Definition of the topology
- 307.10.4 Topological facts in the principal case
- 307.10.5 Topological facts in the general case
- 307.10.6 Topological facts in the case where `𝓕 = cofinite` and all `A i`s are open
- 307.10.7 Compatibility properties between algebra and topology

### 307.11 Topological fields

*Source:* `Mathlib.Topology.Algebra.Field` (223 lines; 5 definitions/instances, 14 results; Patrick Massot, Kim Morrison)

### 307.12 Continuous actions related to intermediate fields

*Source:* `Mathlib.Topology.Algebra.IntermediateField` (37 lines; 2 definitions/instances, 0 results; Jiedong Jiang)

### 307.13 Lipschitz continuous functions

*Source:* `Mathlib.Topology.Algebra.MetricSpace.Lipschitz` (120 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 307.14 Localization of topological rings

*Source:* `Mathlib.Topology.Algebra.Localization` (40 lines; 3 definitions/instances, 0 results; María Inés de Frutos-Fernández)

### 307.15 Open subgroups of a topological group

*Source:* `Mathlib.Topology.Algebra.OpenSubgroup` (652 lines; 38 definitions/instances, 46 results; Johan Commelin, Nailin Guan, Yi Song, Xuchun Li)

- 307.15.1 Open normal subgroups of a topological group
- 307.15.2 Existence of an open subgroup in any clopen neighborhood of the neutral element

### 307.16 Linear topologies on modules and rings

*Source:* `Mathlib.Topology.Algebra.LinearTopology` (356 lines; 3 definitions/instances, 21 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Anatole Dedecker) · *cites* [bourbaki1981], [kaplansky_topological_1947]

- 307.16.1 Main definitions and statements
- 307.16.2 Notes on the implementation

### 307.17 Topologically nilpotent elements

*Source:* `Mathlib.Topology.Algebra.TopologicallyNilpotent` (154 lines; 2 definitions/instances, 11 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 307.18 Topological properties of affine spaces and maps

*Source:* `Mathlib.Topology.Algebra.Affine` (166 lines; 0 definitions/instances, 18 results; Frédéric Dupuis, Attila Gáspár)

### 307.19 Proper group action

*Source:* `Mathlib.Topology.Algebra.ProperAction.Basic` (304 lines; 9 definitions/instances, 8 results; Anatole Dedeker, Etienne Marion, Florestan Martin-Baillon, Vincent Guirardel) · *cites* [bourbaki1966]

### 307.20 The action underlying a topological torsor is proper.

*Source:* `Mathlib.Topology.Algebra.ProperAction.Torsor` (34 lines; 1 definitions/instances, 0 results; Anatole Dedecker)

### 307.21 When a proper action is properly discontinuous

*Source:* `Mathlib.Topology.Algebra.ProperAction.CompactlyGenerated` (102 lines; 0 definitions/instances, 2 results; Etienne Marion)

### 307.22 Existence of an open normal subgroup in any clopen neighborhood of the neutral element

*Source:* `Mathlib.Topology.Algebra.ClopenNhdofOne` (92 lines; 0 definitions/instances, 3 results; Nailin Guan, Yi Song, Xuchun Li, Bryan Wang)

## 308. Is Uniform Group

### 308.1 Uniform structure on topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Defs` (737 lines; 14 definitions/instances, 55 results; Patrick Massot, Johannes Hölzl, Anatole Dedecker)

### 308.2 Constructions of new uniform groups from old ones

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Constructions` (90 lines; 3 definitions/instances, 5 results; Anatole Dedecker, Patrick Massot, Johannes Hölzl)

### 308.3 TendstoUniformlyOn on ordered spaces

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Order` (54 lines; 0 definitions/instances, 2 results; Chris Birkbeck)

### 308.4 Uniform structure on topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Basic` (764 lines; 11 definitions/instances, 45 results; Patrick Massot, Johannes Hölzl) · *cites* [bourbaki1966b]

### 308.5 Discrete subgroups of topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.DiscreteSubgroup` (87 lines; 1 definitions/instances, 5 results; David Loeffler)

## 309. Group and ring filter bases, and 10 further short topics

### 309.1 Group and ring filter bases

*Source:* `Mathlib.Topology.Algebra.FilterBasis` (425 lines; 19 definitions/instances, 21 results; Patrick Massot) · *cites* [bourbaki1966]

- 309.1.1 Main definitions and results

### 309.2 Uniform properties of neighborhood bases in topological algebra

*Source:* `Mathlib.Topology.Algebra.UniformFilterBasis` (57 lines; 1 definitions/instances, 2 results; Patrick Massot)

### 309.3 Non-unital topological (sub)algebras

*Source:* `Mathlib.Topology.Algebra.NonUnitalAlgebra` (189 lines; 12 definitions/instances, 13 results; Jireh Loreaux)

### 309.4 Non-unital topological star (sub)algebras

*Source:* `Mathlib.Topology.Algebra.NonUnitalStarAlgebra` (202 lines; 11 definitions/instances, 15 results; Jireh Loreaux)

### 309.5 Completion of continuous (semi-)linear maps:

*Source:* `Mathlib.Topology.Algebra.LinearMapCompletion` (118 lines; 3 definitions/instances, 10 results; Gregory Wickham)

### 309.6 Continuous affine equivalences

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineEquiv` (453 lines; 21 definitions/instances, 63 results; Michael Rothgang)

### 309.7 Topology of affine subspaces.

*Source:* `Mathlib.Topology.Algebra.AffineSubspace` (108 lines; 4 definitions/instances, 6 results; Joseph Myers)

### 309.8 Multivariate polynomials and continuity

*Source:* `Mathlib.Topology.Algebra.MvPolynomial` (33 lines; 0 definitions/instances, 1 results; Ruben Van de Velde)

### 309.9 Completion of topological rings:

*Source:* `Mathlib.Topology.Algebra.UniformRing` (308 lines; 15 definitions/instances, 15 results; Patrick Massot, Johannes Hölzl)

### 309.10 Completion of topological fields

*Source:* `Mathlib.Topology.Algebra.UniformField` (215 lines; 8 definitions/instances, 5 results; Patrick Massot)

### 309.11 Faithfulness of Scalar Multiplication on Completions

*Source:* `Mathlib.Topology.Algebra.UniformFaithfulSMul` (31 lines; 1 definitions/instances, 0 results; Jiedong Jiang)

## 310. Nonarchimedean

### 310.1 Nonarchimedean Topology

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Basic` (136 lines; 6 definitions/instances, 5 results; Kevin Buzzard, Johan Commelin, Ashwin Iyengar, Patrick Massot)

### 310.2 Total separatedness of nonarchimedean groups

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.TotallyDisconnected` (63 lines; 1 definitions/instances, 1 results; Jou Glasheen, Kevin Buzzard, David Loeffler, Yongle Hu, Johan Commelin) · *cites* [gouvea1997]

### 310.3 Neighborhood bases for non-archimedean rings and modules

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Bases` (394 lines; 12 definitions/instances, 10 results; Patrick Massot)

### 310.4 The completion of a nonarchimedean additive group

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Completion` (74 lines; 2 definitions/instances, 0 results; Mitchell Lee)

### 310.5 Adic topology

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.AdicTopology` (305 lines; 13 definitions/instances, 13 results; Patrick Massot)

- 310.5.1 Main definitions and results

## 311. Algebra

### 311.1 Topological (sub)algebras over `Rat`

*Source:* `Mathlib.Topology.Algebra.Algebra.Rat` (33 lines; 1 definitions/instances, 0 results; Kim Morrison)

### 311.2 Topological (sub)algebras

*Source:* `Mathlib.Topology.Algebra.Algebra` (715 lines; 41 definitions/instances, 80 results; Kim Morrison, Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 311.3 Isomorphisms of topological algebras

*Source:* `Mathlib.Topology.Algebra.Algebra.Equiv` (372 lines; 13 definitions/instances, 62 results; Salvatore Mercuri)

## 312. Group

### 312.1 Definitions about topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Defs` (166 lines; 7 definitions/instances, 10 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.2 Continuous inversion

*Source:* `Mathlib.Topology.Algebra.Group.ContinuousInv` (281 lines; 14 definitions/instances, 28 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 312.2.1 `ContinuousInv` and `ContinuousNeg`

### 312.3 Integer powers in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.ZPow` (74 lines; 2 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.4 Topological properties of units

*Source:* `Mathlib.Topology.Algebra.Group.Units` (191 lines; 9 definitions/instances, 13 results; Ruben Van de Velde, David Ledvinka)

### 312.5 Basic results on topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Basic` (457 lines; 15 definitions/instances, 39 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 312.5.1 Groups with continuous multiplication
- 312.5.2 Topological groups

### 312.6 Lattice of group topologies

*Source:* `Mathlib.Topology.Algebra.Group.GroupTopology` (200 lines; 13 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.7 Neighborhoods in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Neighborhood` (314 lines; 1 definitions/instances, 26 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.8 Subgroups of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Subgroup` (193 lines; 5 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.9 Continuous division in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.ContinuousDiv` (153 lines; 2 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.10 Pointwise operations on sets in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Pointwise` (519 lines; 1 definitions/instances, 53 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 312.10.1 Topological operations on pointwise sums and products

### 312.11 Topological closure of the submonoid closure

*Source:* `Mathlib.Topology.Algebra.Group.SubmonoidClosure` (126 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 312.12 Open mapping theorem for morphisms of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.OpenMapping` (124 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel)

### 312.13 Ordered topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Order` (136 lines; 0 definitions/instances, 18 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.14 Additional results on topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Compact` (36 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 312.15 The topological abelianization of a group.

*Source:* `Mathlib.Topology.Algebra.Group.TopologicalAbelianization` (62 lines; 3 definitions/instances, 0 results; María Inés de Frutos-Fernández)

### 312.16 Topological torsors of groups

*Source:* `Mathlib.Topology.Algebra.Group.Torsor` (178 lines; 10 definitions/instances, 7 results; Attila Gáspár)

### 312.17 Topology on the quotient group

*Source:* `Mathlib.Topology.Algebra.Group.Quotient` (167 lines; 10 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov)

### 312.18 Closed subgroups of a topological group

*Source:* `Mathlib.Topology.Algebra.Group.ClosedSubgroup` (117 lines; 9 definitions/instances, 3 results; Nailin Guan)

- 312.18.1 Main definitions and results

### 312.19 Properly discontinuous actions of subgroups

*Source:* `Mathlib.Topology.Algebra.Group.DiscontinuousSubgroup` (97 lines; 1 definitions/instances, 5 results; David Loeffler)

### 312.20 Short exact sequences of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Extension` (59 lines; 2 definitions/instances, 1 results; Thomas Browning)

### 312.21 The compact-open topology on continuous monoid morphisms.

*Source:* `Mathlib.Topology.Algebra.Group.CompactOpen` (222 lines; 8 definitions/instances, 11 results; Thomas Browning, Nailin Guan)

### 312.22 Topology on matrix groups

*Source:* `Mathlib.Topology.Algebra.Group.Matrix` (203 lines; 4 definitions/instances, 22 results; David Loeffler)

- 312.22.1 Topology of the general linear group
- 312.22.2 Topology of the special linear group
- 312.22.3 Mapping `SL(n, R)` to `GL(n, R)`
- 312.22.4 Shortcuts for the composite `SL(n, R) → GL(n, S)`

## 313. Topological monoids with open units

### 313.1 Topological monoids with open units

*Source:* `Mathlib.Topology.Algebra.IsOpenUnits` (121 lines; 6 definitions/instances, 1 results; Andrew Yang)

- 313.1.1 Units of products

## 314. Order

### 314.1 Topology on a linear ordered commutative group

*Source:* `Mathlib.Topology.Algebra.Order.Group` (148 lines; 1 definitions/instances, 11 results; Yury Kudryashov)

### 314.2 The topological support of sup and inf of functions

*Source:* `Mathlib.Topology.Algebra.Order.Support` (54 lines; 0 definitions/instances, 2 results; Yoh Tanimoto)

### 314.3 Continuous nonnegative scalar multiplication

*Source:* `Mathlib.Topology.Algebra.Order.Module` (27 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 314.4 Topological facts about `Int.floor`, `Int.ceil` and `Int.fract`

*Source:* `Mathlib.Topology.Algebra.Order.Floor` (239 lines; 0 definitions/instances, 33 results; Anatole Dedecker)

### 314.5 Topology on archimedean groups and fields

*Source:* `Mathlib.Topology.Algebra.Order.Archimedean` (76 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 314.6 Topological facts about upper/lower/order-connected sets

*Source:* `Mathlib.Topology.Algebra.Order.UpperLower` (110 lines; 3 definitions/instances, 7 results; Yaël Dillies)

### 314.7 Topologies on linear ordered fields

*Source:* `Mathlib.Topology.Algebra.Order.Field` (358 lines; 3 definitions/instances, 44 results; Benjamin Davidson, Devon Tuma, Eric Rodriguez, Oliver Nash)

### 314.8 Lemmas about liminf and limsup in an order topology.

*Source:* `Mathlib.Topology.Algebra.Order.LiminfLimsup` (252 lines; 0 definitions/instances, 16 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov, Yaël Dillies)

### 314.9 Behaviour at infinity of polynomial and rational functions

*Source:* `Mathlib.Topology.Algebra.Order.Polynomial` (284 lines; 0 definitions/instances, 35 results; Anatole Dedecker, Devon Tuma, Artie Khovanov)

### 314.10 Discreteness of subgroups in archimedean ordered groups

*Source:* `Mathlib.Topology.Algebra.Order.ArchimedeanDiscrete` (125 lines; 2 definitions/instances, 4 results; David Loeffler)

## 315. Category; Pontryagin dual

### 315.1 Category of Profinite Groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Basic` (413 lines; 33 definitions/instances, 18 results; Jujian Zhang, Nailin Guan, Yuyang Zhao)

- 315.1.1 Main definitions and results
- 315.1.2 Limits in the category of profinite groups

### 315.2 A profinite group is the projective limit of finite groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Limits` (189 lines; 10 definitions/instances, 4 results; Nailin Guan, Youle Fang, Jujian Zhang, Yuyang Zhao)

### 315.3 Profinite completion of groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Completion` (229 lines; 12 definitions/instances, 8 results; Adam Topaz)

### 315.4 Pontryagin dual

*Source:* `Mathlib.Topology.Algebra.PontryaginDual` (145 lines; 8 definitions/instances, 6 results; Thomas Browning)

## 316. Separation Quotient

### 316.1 Algebraic operations on `SeparationQuotient`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Basic` (439 lines; 67 definitions/instances, 11 results; Yury Kudryashov)

### 316.2 Lift of `MonoidHom M N` to `MonoidHom (SeparationQuotient M) N`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Hom` (47 lines; 1 definitions/instances, 1 results; Yoh Tanimoto)

### 316.3 Separation quotient is a finite module

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.FiniteDimensional` (28 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 316.4 Algebraic operations on `SeparationQuotient`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Section` (100 lines; 1 definitions/instances, 10 results; Yury Kudryashov)

## 317. Topological star (sub)algebras; Continuous Affine Map

### 317.1 Topological star (sub)algebras

*Source:* `Mathlib.Topology.Algebra.StarSubalgebra` (282 lines; 10 definitions/instances, 24 results; Jireh Loreaux)

### 317.2 Continuous affine maps.

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineMap` (608 lines; 29 definitions/instances, 78 results; Oliver Nash)

### 317.3 Topology on the space of continuous affine maps

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineMap.Topology` (314 lines; 15 definitions/instances, 26 results; Attila Gáspár)

## 318. Star

### 318.1 Continuity of `star`

*Source:* `Mathlib.Topology.Algebra.Star` (133 lines; 6 definitions/instances, 13 results; Eric Wieser)

### 318.2 Topological properties of conjugation on ℝ

*Source:* `Mathlib.Topology.Algebra.Star.Real` (33 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 318.3 Topological properties of the unitary (sub)group

*Source:* `Mathlib.Topology.Algebra.Star.Unitary` (36 lines; 3 definitions/instances, 1 results; Jireh Loreaux, Bhavik Mehta)

### 318.4 Intrinsic star operation on continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Star.LinearMap` (102 lines; 4 definitions/instances, 11 results; Monica Omar)

## 319. Infinite Sum

### 319.1 Summation filters

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.SummationFilter` (262 lines; 22 definitions/instances, 13 results; David Loeffler)

- 319.1.1 Examples of summation filters

### 319.2 Infinite sum and product in a topological monoid

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Defs` (354 lines; 3 definitions/instances, 25 results; Johannes Hölzl)

### 319.3 Lemmas on infinite sums and products in topological monoids

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Basic` (818 lines; 0 definitions/instances, 114 results; Johannes Hölzl, Mitchell Lee)

- 319.3.1 `tprod` on subsets - part 1

### 319.4 Applying an infinite sum of functions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ContinuousEval` (41 lines; 0 definitions/instances, 3 results; Weiyi Wang)

### 319.5 Infinite sum and products that converge uniformly

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.UniformOn` (492 lines; 8 definitions/instances, 61 results; Chris Birkbeck, David Loeffler, Andrew Yang)

- 319.5.1 Uniform convergence of sums and products
- 319.5.2 Locally uniform convergence of sums and products
- 319.5.3 Locally uniform convergence of sums and products

### 319.6 Infinite sums and products in topological groups

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Group` (492 lines; 0 definitions/instances, 55 results; Johannes Hölzl)

- 319.6.1 Groups with a zero

### 319.7 Infinite sums and products over `ℕ` and `ℤ`

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.NatInt` (598 lines; 0 definitions/instances, 56 results; Johannes Hölzl)

- 319.7.1 Sums over `ℕ`
- 319.7.2 Sums over `ℤ`

### 319.8 Infinite sums in the completion of a topological group

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.GroupCompletion` (60 lines; 0 definitions/instances, 4 results; Mitchell Lee)

### 319.9 Topological sums and functorial constructions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Constructions` (378 lines; 0 definitions/instances, 48 results; Johannes Hölzl)

- 319.9.1 Product, Sigma and Pi types
- 319.9.2 Multiplicative opposite
- 319.9.3 Interaction with the star

### 319.10 Infinite sum in a ring

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Ring` (359 lines; 0 definitions/instances, 40 results; Johannes Hölzl)

- 319.10.1 Multiplying two infinite sums
- 319.10.2 Geometric series `∑' n : ℕ, x ^ n`
- 319.10.3 Infinite product of `1 + f i`

### 319.11 Infinite sum or product in an order

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Order` (651 lines; 0 definitions/instances, 93 results; Johannes Hölzl)

### 319.12 Infinite sums in extended nonnegative reals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ENNReal` (671 lines; 0 definitions/instances, 107 results; Johannes Hölzl, Edward van de Meent)

### 319.13 Infinite sum in the reals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Real` (136 lines; 0 definitions/instances, 18 results; Sébastien Gouëzel, Yury Kudryashov)

### 319.14 Infinite sums in topological vector spaces

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Module` (259 lines; 2 definitions/instances, 22 results; Heather Macbeth, Yury Kudryashov, Frédéric Dupuis)

### 319.15 Discrete Convolution

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.DiscreteConvolution` (416 lines; 6 definitions/instances, 28 results; Fengyang Wang)

- 319.15.1 Design
- 319.15.2 Multiplication Fiber
- 319.15.3 Convolution Definition and Existence
- 319.15.4 Finite Multiplication Fibers
- 319.15.5 Commutativity
- 319.15.6 Convolution with Multiplication

### 319.16 Infinite sums and products in nonarchimedean abelian groups

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Nonarchimedean` (149 lines; 0 definitions/instances, 8 results; Mitchell Lee)

### 319.17 Infinite sums and products in topological fields

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Field` (42 lines; 0 definitions/instances, 3 results; Bhavik Mehta)

### 319.18 Sums over symmetric integer intervals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ConditionalInt` (190 lines; 12 definitions/instances, 10 results; Chris Birkbeck)

### 319.19 Differentiability of sum of functions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.TsumUniformlyOn` (117 lines; 0 definitions/instances, 6 results; Chris Birkbeck)

## 320. Valuative Rel

### 320.1 The topology on a ring induced by a valuation

*Source:* `Mathlib.Topology.Algebra.ValuativeRel.ValuativeTopology` (489 lines; 7 definitions/instances, 36 results; Jiedong Jiang)

### 320.2 Completion of valuations

*Source:* `Mathlib.Topology.Algebra.ValuativeRel.Completion` (514 lines; 12 definitions/instances, 33 results; Patrick Massot, Jiedong Jiang, Edison Xie) · *cites* [bourbaki1989b]

## 321. Valued

### 321.1 The topology on a valued ring

*Source:* `Mathlib.Topology.Algebra.Valued.ValuationTopology` (331 lines; 3 definitions/instances, 26 results; Patrick Massot)

### 321.2 Valuative Relations as Valued

*Source:* `Mathlib.Topology.Algebra.Valued.ValuativeRel` (95 lines; 1 definitions/instances, 3 results; Yakov Pechersky)

- 321.2.1 Alternate constructors

### 321.3 Topological results for integer-valued rings

*Source:* `Mathlib.Topology.Algebra.Valued.WithZeroMulInt` (61 lines; 0 definitions/instances, 3 results; Salvatore Mercuri)

### 321.4 Valued fields and their completions

*Source:* `Mathlib.Topology.Algebra.Valued.ValuedField` (557 lines; 11 definitions/instances, 13 results; Patrick Massot)

### 321.5 Correspondence between nontrivial nonarchimedean norms and rank one valuations

*Source:* `Mathlib.Topology.Algebra.Valued.NormedValued` (308 lines; 9 definitions/instances, 17 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 321.6 Ring topologised by a valuation

*Source:* `Mathlib.Topology.Algebra.Valued.WithVal` (667 lines; 59 definitions/instances, 81 results; Salvatore Mercuri)

### 321.7 Necessary and sufficient conditions for a locally compact valued field

*Source:* `Mathlib.Topology.Algebra.Valued.LocallyCompact` (350 lines; 0 definitions/instances, 23 results; Yakov Pechersky)

## 322. Module

### 322.1 Theory of topological modules

*Source:* `Mathlib.Topology.Algebra.Module.Basic` (364 lines; 11 definitions/instances, 26 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 322.2 Compact submodules

*Source:* `Mathlib.Topology.Algebra.Module.Compact` (49 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 322.3 Continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Basic` (1167 lines; 70 definitions/instances, 114 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 322.3.1 Properties that hold for non-necessarily commutative semirings.

### 322.4 Extension of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Extend` (72 lines; 1 definitions/instances, 3 results; Zhouhang Zhou, Moritz Doll)

### 322.5 Continuous linear maps on products and Pi types

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.PiProd` (445 lines; 15 definitions/instances, 51 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 322.5.1 Properties that hold for non-necessarily commutative semirings.

### 322.6 Restrictions of continuous linear maps to submodules

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Restrict` (233 lines; 6 definitions/instances, 29 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 322.7 Restriction of scalars for continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.RestrictScalars` (98 lines; 2 definitions/instances, 9 results; Sébastien Gouëzel, Yury Kudryashov)

### 322.8 Positive continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Positive` (239 lines; 17 definitions/instances, 25 results; Jireh Loreaux)

### 322.9 Continuous perfect pairings

*Source:* `Mathlib.Topology.Algebra.Module.PerfectPairing` (81 lines; 3 definitions/instances, 3 results; Yaël Dillies, Andrew Yang)

### 322.10 Continuous linear maps and quotient topological modules

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Quotient` (86 lines; 2 definitions/instances, 8 results; Anatole Dedecker, Sharvil Kesarwani)

### 322.11 Continuous linear equivalences

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Basic` (909 lines; 37 definitions/instances, 107 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 322.11.1 Automorphisms as continuous linear equivalences and as units of the ring of endomorphisms
- 322.11.2 Units of a ring as linear automorphisms

### 322.12 Invertibility of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Invertible` (251 lines; 2 definitions/instances, 33 results; Sébastien Gouëzel)

### 322.13 Continuous linear equivalences on (dependent) product types

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Pi` (172 lines; 10 definitions/instances, 4 results; Kevin Buzzard)

### 322.14 Continuous linear equivalences on products of topological modules

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Prod` (185 lines; 6 definitions/instances, 20 results; Michael Rothgang)

### 322.15 Continuous linear equivalences involving submodules

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Submodule` (120 lines; 5 definitions/instances, 7 results; Yury Kudryashov)

### 322.16 Idempotent continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Idempotent` (111 lines; 0 definitions/instances, 7 results; Monica Omar)

### 322.17 Weak topologies on modules

*Source:* `Mathlib.Topology.Algebra.Module.IsWeak` (180 lines; 3 definitions/instances, 11 results; Jireh Loreaux)

### 322.18 Partially defined linear operators over topological vector spaces

*Source:* `Mathlib.Topology.Algebra.Module.LinearPMap` (227 lines; 4 definitions/instances, 17 results; Moritz Doll)

- 322.18.1 Closed and closable operators
- 322.18.2 The core of a linear operator
- 322.18.3 Topological properties of the inverse

### 322.19 Weak dual topology

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.WeakBilin` (199 lines; 12 definitions/instances, 8 results; Kalle Kytölä, Moritz Doll) · *cites* [schaefer1966]

### 322.20 Weak dual topology

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.WeakDual` (367 lines; 27 definitions/instances, 27 results; Kalle Kytölä, Moritz Doll) · *cites* [schaefer1966]

### 322.21 The star operation, bundled as a continuous star-linear equiv

*Source:* `Mathlib.Topology.Algebra.Module.Star` (126 lines; 5 definitions/instances, 9 results; Eric Wieser, Frédéric Dupuis)

### 322.22 Closed submodules of a topological module

*Source:* `Mathlib.Topology.Algebra.Module.ClosedSubmodule` (387 lines; 24 definitions/instances, 54 results; Yaël Dillies)

### 322.23 Continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Basic` (722 lines; 47 definitions/instances, 49 results; Sébastien Gouëzel)

### 322.24 Transfer topological algebraic structures across `AddEquiv`s or `ContinuousLinearEquiv`s

*Source:* `Mathlib.Topology.Algebra.Module.TransferInstance` (115 lines; 2 definitions/instances, 3 results; Michael Rothgang)

### 322.25 Topological complements of submodules

*Source:* `Mathlib.Topology.Algebra.Module.Complement` (559 lines; 8 definitions/instances, 78 results; Anatole Dedecker, Sharvil Kesarwani)

### 322.26 Continuous alternating multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Alternating.Basic` (679 lines; 40 definitions/instances, 56 results; Yury Kudryashov, Heather Macbeth, Sébastien Gouëzel)

### 322.27 Character space of a topological algebra

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.CharacterSpace` (233 lines; 11 definitions/instances, 10 results; Frédéric Dupuis)

### 322.28 The kernel of a linear function is closed or dense

*Source:* `Mathlib.Topology.Algebra.Module.Simple` (40 lines; 0 definitions/instances, 1 results; Anatole Dedecker)

### 322.29 A "module topology" for modules over a topological ring

*Source:* `Mathlib.Topology.Algebra.Module.ModuleTopology` (706 lines; 10 definitions/instances, 29 results; Kevin Buzzard, Will Sawin)

- 322.29.1 Mathematical details

### 322.30 Locally convex topological modules

*Source:* `Mathlib.Topology.Algebra.Module.LocallyConvex` (268 lines; 6 definitions/instances, 17 results; Anatole Dedecker)

### 322.31 Algebraic facts about the topology of uniform convergence

*Source:* `Mathlib.Topology.Algebra.Module.UniformConvergence` (124 lines; 0 definitions/instances, 3 results; Anatole Dedecker) · *cites* [bourbaki1966], [bourbaki1987]

### 322.32 Images of (von Neumann) bounded sets under continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Bounded` (108 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 322.33 Topologies of uniform convergence on the space of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.UniformConvergenceCLM` (663 lines; 27 definitions/instances, 32 results; Anatole Dedecker, Yury Kudryashov) · *cites* [bourbaki1987]

- 322.33.1 𝔖-Topologies
- 322.33.2 Continuous linear equivalences

### 322.34 Topology of compact convergence on the space of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.CompactConvergenceCLM` (232 lines; 9 definitions/instances, 8 results; Anatole Dedecker, Yury Kudryashov, Moritz Doll) · *cites* [bourbaki1987]

- 322.34.1 Topology of compact convergence for continuous linear maps
- 322.34.2 Continuous linear equivalences

### 322.35 Vector spaces over nontrivially normed fields are perfect spaces

*Source:* `Mathlib.Topology.Algebra.Module.PerfectSpace` (38 lines; 1 definitions/instances, 1 results; Sébastien Gouëzel)

### 322.36 Topology of bounded convergence on the space of continuous linear map

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.ContinuousLinearMap` (636 lines; 24 definitions/instances, 42 results; Anatole Dedecker, Yury Kudryashov) · *cites* [bourbaki1987]

- 322.36.1 Topology of bounded convergence
- 322.36.2 Continuous linear equivalences

### 322.37 Topology of pointwise convergence on continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.PointwiseConvergenceCLM` (195 lines; 11 definitions/instances, 8 results; Moritz Doll)

- 322.37.1 Topology of pointwise convergence

### 322.38 Topology on continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Topology` (498 lines; 19 definitions/instances, 27 results; Yury Kudryashov)

### 322.39 Topology on continuous alternating maps

*Source:* `Mathlib.Topology.Algebra.Module.Alternating.Topology` (418 lines; 21 definitions/instances, 23 results; Yury Kudryashov)

### 322.40 Cardinality of open subsets of vector spaces

*Source:* `Mathlib.Topology.Algebra.Module.Cardinality` (149 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

### 322.41 A linear map which is locally an embedding is an embedding

*Source:* `Mathlib.Topology.Algebra.Module.EmbeddingOfLocal` (167 lines; 0 definitions/instances, 4 results; Anatole Dedecker) · *cites* [bourbaki2023]

### 322.42 The determinant of a continuous linear map.

*Source:* `Mathlib.Topology.Algebra.Module.Determinant` (52 lines; 1 definitions/instances, 4 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 322.43 Finite-dimensional topological vector spaces over complete fields

*Source:* `Mathlib.Topology.Algebra.Module.FiniteDimension` (827 lines; 12 definitions/instances, 62 results; Sébastien Gouëzel, Anatole Dedecker)

- 322.43.1 Implementation detail

### 322.44 Continuous Perfect Pairing for `topDualPairing`

*Source:* `Mathlib.Topology.Algebra.Module.TopDualPairing` (50 lines; 1 definitions/instances, 0 results; Bjørn Solheim)

### 322.45 Building continuous bilinear maps in finite dimensions over complete fields

*Source:* `Mathlib.Topology.Algebra.Module.FiniteDimensionBilinear` (63 lines; 3 definitions/instances, 2 results; Patrick Massot, Michael Rothgang)

## 323. Ring

### 323.1 Topological (semi)rings

*Source:* `Mathlib.Topology.Algebra.Ring.Basic` (632 lines; 65 definitions/instances, 29 results; Patrick Massot, Johannes Hölzl)

- 323.1.1 Lattice of ring topologies

### 323.2 Topological algebra properties of ℝ

*Source:* `Mathlib.Topology.Algebra.Ring.Real` (133 lines; 12 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro)

### 323.3 Ideals and quotients of topological rings

*Source:* `Mathlib.Topology.Algebra.Ring.Ideal` (98 lines; 5 definitions/instances, 6 results; Patrick Massot)

### 323.4 Compact Hausdorff Rings

*Source:* `Mathlib.Topology.Algebra.Ring.Compact` (144 lines; 2 definitions/instances, 9 results; Andrew Yang)

## Not narrated

Modules with no declarations (attribute, simp-set or tactic registration): `Mathlib.Topology.Algebra.Group.AddTorsor`, `Mathlib.Topology.Algebra.Module.Equiv`, `Mathlib.Topology.Algebra.Module.LinearMap`, `Mathlib.Topology.Algebra.Module.LinearMapPiProd`, `Mathlib.Topology.Algebra.ProperAction.AddTorsor`, `Mathlib.Topology.Connected.LocPathConnected`, `Mathlib.Topology.Separation.Lemmas`, `Mathlib.Topology.Separation.Profinite`, `Mathlib.Topology.Sheaves.Init`, `Mathlib.Topology.SmallInductiveDimension`.

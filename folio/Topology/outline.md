# Topology — narrative outline

> Linearised from the import graph of `Mathlib/Topology` at revision `c3e54ab` by `lean-library-ingest`. 709 modules, 24026 declarations (6474 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Subpaths and concatenation of paths

### 1.1 Subpaths and concatenation of paths

*Source:* `Mathlib.Topology.Subpath` (232 lines; 6 definitions/instances, 17 results; Sebastian Kumar)

- 1.1.1 Subpaths
- 1.1.2 Concatenation of paths

## 2. Openness and closedness of a set

### 2.1 Openness and closedness of a set

*Source:* `Mathlib.Topology.Basic` (258 lines; 1 definitions/instances, 42 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad) · *cites* [bourbaki1966], [james1999]

- 2.1.1 Limits of filters in topological spaces

## 3. Defs

### 3.1 Basic definitions about topological spaces

*Source:* `Mathlib.Topology.Defs.Basic` (266 lines; 17 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 3.1.1 Predicates on sets
- 3.1.2 Notation for non-standard topologies

### 3.2 Definitions about filters in topological spaces

*Source:* `Mathlib.Topology.Defs.Filter` (364 lines; 29 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 3.2.1 Neighborhoods filter
- 3.2.2 Continuity at a point
- 3.2.3 Limits
- 3.2.4 Cluster points and accumulation points

### 3.3 Sequences in topological spaces

*Source:* `Mathlib.Topology.Defs.Sequences` (101 lines; 7 definitions/instances, 1 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

- 3.3.1 Set operation
- 3.3.2 Predicates
- 3.3.3 Type classes

### 3.4 Limit of an ultrafilter.

*Source:* `Mathlib.Topology.Defs.Ultrafilter` (34 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

### 3.5 Induced and coinduced topologies

*Source:* `Mathlib.Topology.Defs.Induced` (173 lines; 12 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 4. Basic lemmas and instances about the `WithTopology` type synonym

### 4.1 Basic lemmas and instances about the `WithTopology` type synonym

*Source:* `Mathlib.Topology.WithTopology` (166 lines; 19 definitions/instances, 18 results; Yury Kudryashov)

- 4.1.1 Set-theoretic lemmas
- 4.1.2 Instance transfers

## 5. Interior, closure and frontier of a set

### 5.1 Interior, closure and frontier of a set

*Source:* `Mathlib.Topology.Closure` (638 lines; 1 definitions/instances, 134 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 6. Neighborhoods in topological spaces

### 6.1 Neighborhoods in topological spaces

*Source:* `Mathlib.Topology.Neighborhoods` (383 lines; 1 definitions/instances, 74 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 6.1.1 Interior, closure and frontier in terms of neighborhoods

## 7. Lemmas on cluster and accumulation points

### 7.1 Lemmas on cluster and accumulation points

*Source:* `Mathlib.Topology.ClusterPt` (365 lines; 0 definitions/instances, 72 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 8. Continuity in topological spaces

### 8.1 Continuity in topological spaces

*Source:* `Mathlib.Topology.Continuous` (464 lines; 2 definitions/instances, 66 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

- 8.1.1 Function with dense range

## 9. Neighborhoods of a set

### 9.1 Neighborhoods of a set

*Source:* `Mathlib.Topology.NhdsSet` (217 lines; 0 definitions/instances, 46 results; Floris van Doorn, Patrick Massot)

- 9.1.1 Main Properties

## 10. Partial functions and topological spaces

### 10.1 Partial functions and topological spaces

*Source:* `Mathlib.Topology.Partial` (83 lines; 1 definitions/instances, 7 results; Jeremy Avigad)

- 10.1.1 Continuity and partial functions

## 11. Characterization of basic topological properties in terms of ultrafilters

### 11.1 Characterization of basic topological properties in terms of ultrafilters

*Source:* `Mathlib.Topology.Ultrafilter` (62 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Jeremy Avigad)

## 12. Constructions

### 12.1 Disjoint unions and products of topological spaces

*Source:* `Mathlib.Topology.Constructions.SumProd` (1087 lines; 19 definitions/instances, 177 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 12.2 Constructions of new topological spaces from old ones

*Source:* `Mathlib.Topology.Constructions` (1471 lines; 36 definitions/instances, 232 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 12.2.1 `Additive`, `Multiplicative`
- 12.2.2 Order dual

## 13. Neighborhoods relative to a subset

### 13.1 Neighborhoods relative to a subset

*Source:* `Mathlib.Topology.NhdsWithin` (653 lines; 3 definitions/instances, 131 results; Jeremy Avigad, Sébastien Gouëzel)

- 13.1.1 Properties of the neighborhood-within filter
- 13.1.2 `nhdsWithin` and subtypes
- 13.1.3 The `nhdsSetWithin`-filter

## 14. Neighborhoods and continuity relative to a subset

### 14.1 Neighborhoods and continuity relative to a subset

*Source:* `Mathlib.Topology.ContinuousOn` (981 lines; 0 definitions/instances, 170 results; Sébastien Gouëzel)

- 14.1.1 `ContinuousWithinAt`
- 14.1.2 `ContinuousOn`
- 14.1.3 Congruence and monotonicity properties with respect to sets
- 14.1.4 Relation between `ContinuousAt` and `ContinuousWithinAt`
- 14.1.5 Congruence properties with respect to functions
- 14.1.6 Composition
- 14.1.7 Image
- 14.1.8 Product
- 14.1.9 Pi
- 14.1.10 Specific functions

## 15. Continuity of piecewise defined functions

### 15.1 Continuity of piecewise defined functions

*Source:* `Mathlib.Topology.Piecewise` (174 lines; 0 definitions/instances, 19 results; Sébastien Gouëzel)

## 16. Clopen sets

### 16.1 Clopen sets

*Source:* `Mathlib.Topology.Clopen` (153 lines; 0 definitions/instances, 30 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

## 17. Topology generated by its restrictions to subsets

### 17.1 Topology generated by its restrictions to subsets

*Source:* `Mathlib.Topology.Coherent` (98 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

## 18. Locally finite families of sets

### 18.1 Locally finite families of sets

*Source:* `Mathlib.Topology.LocallyFinite` (226 lines; 1 definitions/instances, 31 results; Yury Kudryashov)

## 19. Locally closed sets

### 19.1 Locally closed sets

*Source:* `Mathlib.Topology.LocallyClosed` (387 lines; 0 definitions/instances, 44 results; Andrew Yang, Anatole Dedecker)

## 20. Bases of topologies. Countability axioms.

### 20.1 Bases of topologies. Countability axioms.

*Source:* `Mathlib.Topology.Bases` (1197 lines; 32 definitions/instances, 118 results; Johannes Hölzl, Mario Carneiro)

## 21. Continuity of the restriction function for functions indexed by a preorder

### 21.1 Continuity of the restriction function for functions indexed by a preorder

*Source:* `Mathlib.Topology.PreorderRestrict` (47 lines; 0 definitions/instances, 4 results; Etienne Marion)

## 22. Inseparable points in a topological space

### 22.1 Inseparable points in a topological space

*Source:* `Mathlib.Topology.Inseparable` (811 lines; 15 definitions/instances, 154 results; Andrew Yang, Yury Kudryashov)

- 22.1.1 `Specializes` relation
- 22.1.2 `Inseparable` relation
- 22.1.3 Separation quotient

## 23. Neighborhoods kernel of a set

### 23.1 Neighborhoods kernel of a set

*Source:* `Mathlib.Topology.NhdsKer` (146 lines; 0 definitions/instances, 31 results; Yaël Dillies, Yury Kudryashov)

## 24. Pointwise convergence of indicator functions

### 24.1 Pointwise convergence of indicator functions

*Source:* `Mathlib.Topology.IndicatorConstPointwise` (128 lines; 0 definitions/instances, 7 results; Kalle Kytölä)

## 25. Discrete subsets of topological spaces

### 25.1 Discrete subsets of topological spaces

*Source:* `Mathlib.Topology.DiscreteSubset` (608 lines; 2 definitions/instances, 77 results; Oliver Nash, Bhavik Mehta, Daniel Weber, Stefan Kebekus)

- 25.1.1 Discreteness and compact sets
- 25.1.2 Co-discrete open sets
- 25.1.3 Finite union of discrete closed sets

## 26. Irreducibility in topological spaces

### 26.1 Irreducibility in topological spaces

*Source:* `Mathlib.Topology.Irreducible` (548 lines; 10 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 26.1.1 On the definition of irreducible and connected sets/spaces

## 27. Topology on the set of filters on a type

### 27.1 Topology on the set of filters on a type

*Source:* `Mathlib.Topology.Filter` (223 lines; 3 definitions/instances, 37 results; Yury Kudryashov)

## 28. Hom

### 28.1 Bundled morphisms with continuous evaluation at a point

*Source:* `Mathlib.Topology.Hom.ContinuousEvalConst` (97 lines; 1 definitions/instances, 12 results; Yury Kudryashov)

### 28.2 Bundled maps with evaluation continuous in both variables

*Source:* `Mathlib.Topology.Hom.ContinuousEval` (73 lines; 3 definitions/instances, 6 results; Yury Kudryashov)

### 28.3 Continuous open maps

*Source:* `Mathlib.Topology.Hom.Open` (162 lines; 9 definitions/instances, 15 results; Yaël Dillies)

- 28.3.1 Types of morphisms
- 28.3.2 Typeclasses

## 29. Separated maps and locally injective maps out of a topological space.

### 29.1 Separated maps and locally injective maps out of a topological space.

*Source:* `Mathlib.Topology.SeparatedMap` (226 lines; 2 definitions/instances, 27 results; Junyan Xu)

## 30. Sober spaces

### 30.1 Sober spaces

*Source:* `Mathlib.Topology.Sober` (349 lines; 10 definitions/instances, 42 results; Andrew Yang)

## 31. Dense embeddings

### 31.1 Dense embeddings

*Source:* `Mathlib.Topology.DenseEmbedding` (405 lines; 5 definitions/instances, 52 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

## 32. Extending a function from a subset

### 32.1 Extending a function from a subset

*Source:* `Mathlib.Topology.ExtendFrom` (89 lines; 1 definitions/instances, 5 results; Patrick Massot, Anatole Dedecker)

## 33. Perfect Sets

### 33.1 Perfect Sets

*Source:* `Mathlib.Topology.Perfect` (286 lines; 5 definitions/instances, 14 results; Felix Weilacher) · *cites* [kechris1995]

- 33.1.1 See also

## 34. Derived set

### 34.1 Derived set

*Source:* `Mathlib.Topology.DerivedSet` (132 lines; 2 definitions/instances, 17 results; Daniel Weber)

## 35. Cantor-Bendixson derivatives and perfect kernel

### 35.1 Cantor-Bendixson derivatives and perfect kernel

*Source:* `Mathlib.Topology.CantorBendixson` (244 lines; 2 definitions/instances, 18 results; Zikang Yu)

## 36. The shrinking lemma

### 36.1 The shrinking lemma

*Source:* `Mathlib.Topology.ShrinkingLemma` (374 lines; 6 definitions/instances, 14 results; Yury Kudryashov, Reid Barton)

## 37. The compact-open topology

### 37.1 The compact-open topology

*Source:* `Mathlib.Topology.CompactOpen` (664 lines; 21 definitions/instances, 58 results; Reid Barton)

## 38. Homeomorph

### 38.1 Homeomorphisms

*Source:* `Mathlib.Topology.Homeomorph.Defs` (614 lines; 22 definitions/instances, 104 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton)

- 38.1.1 Main definitions and results

### 38.2 Transfer topological structure across `Equiv`s

*Source:* `Mathlib.Topology.Homeomorph.TransferInstance` (47 lines; 2 definitions/instances, 0 results; Michael Rothgang)

### 38.3 Homeomorphisms between quotient spaces

*Source:* `Mathlib.Topology.Homeomorph.Quotient` (74 lines; 7 definitions/instances, 1 results; Anatole Dedecker)

### 38.4 Further properties of homeomorphisms

*Source:* `Mathlib.Topology.Homeomorph.Lemmas` (655 lines; 31 definitions/instances, 65 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton)

## 39. Infinite Hausdorff topological spaces

### 39.1 Infinite Hausdorff topological spaces

*Source:* `Mathlib.Topology.NatEmbedding` (81 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

## 40. Partial Homeomorph

### 40.1 Partial homeomorphisms: definitions

*Source:* `Mathlib.Topology.PartialHomeomorph.Defs` (226 lines; 9 definitions/instances, 30 results; Sébastien Gouëzel)

- 40.1.1 Local coding conventions

### 40.2 Partial homeomorphisms: basic theory

*Source:* `Mathlib.Topology.PartialHomeomorph.Basic` (262 lines; 10 definitions/instances, 25 results; Sébastien Gouëzel)

- 40.2.1 Embeddings

## 41. Extremally disconnected spaces

### 41.1 Extremally disconnected spaces

*Source:* `Mathlib.Topology.ExtremallyDisconnected` (334 lines; 6 definitions/instances, 10 results; Johan Commelin) · *cites* [gleason1958]

## 42. Restriction of a closed compact set in a product space to a set of coordinates

### 42.1 Restriction of a closed compact set in a product space to a set of coordinates

*Source:* `Mathlib.Topology.IsClosedRestrict` (152 lines; 2 definitions/instances, 10 results; Rémy Degenne, Peter Pfaffelhuber)

## 43. Fibers of a map from a topological space

### 43.1 Fibers of a map from a topological space

*Source:* `Mathlib.Topology.FiberPartition` (79 lines; 5 definitions/instances, 2 results; Dagur Asgeirsson)

## 44. Clopen subsets in Cartesian products

### 44.1 Clopen subsets in Cartesian products

*Source:* `Mathlib.Topology.ClopenBox` (102 lines; 2 definitions/instances, 4 results; Dagur Asgeirsson) · *cites* [engelking1989]

## 45. GDelta

### 45.1 `Gδ` sets

*Source:* `Mathlib.Topology.GDelta.Basic` (385 lines; 5 definitions/instances, 45 results; Sébastien Gouëzel, Yury Kudryashov)

### 45.2 `Gδ` sets and metrizable spaces

*Source:* `Mathlib.Topology.GDelta.MetrizableSpace` (70 lines; 4 definitions/instances, 1 results; Sébastien Gouëzel, Yury Kudryashov, Aaron Liu)

## 46. Noetherian space

### 46.1 Noetherian space

*Source:* `Mathlib.Topology.NoetherianSpace` (226 lines; 7 definitions/instances, 21 results; Andrew Yang)

## 47. Quasi-separated spaces

### 47.1 Quasi-separated spaces

*Source:* `Mathlib.Topology.QuasiSeparated` (178 lines; 4 definitions/instances, 14 results; Andrew Yang)

## 48. The Krull dimension of a topological space

### 48.1 The Krull dimension of a topological space

*Source:* `Mathlib.Topology.KrullDimension` (144 lines; 2 definitions/instances, 8 results; Jujian Zhang, Fangming Li, Alessandro D'Angelo)

- 48.1.1 Main dimension theorems

## 49. Sequences in topological spaces

### 49.1 Sequences in topological spaces

*Source:* `Mathlib.Topology.Sequences` (422 lines; 7 definitions/instances, 37 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

- 49.1.1 Set operation
- 49.1.2 Predicates
- 49.1.3 Type classes
- 49.1.4 Sequential closures, sequential continuity, and sequential spaces.

## 50. Properties of maps that are local at the target or at the source.

### 50.1 Properties of maps that are local at the target or at the source.

*Source:* `Mathlib.Topology.LocalAtTarget` (278 lines; 0 definitions/instances, 25 results; Andrew Yang)

## 51. Jacobson spaces

### 51.1 Jacobson spaces

*Source:* `Mathlib.Topology.JacobsonSpace` (215 lines; 4 definitions/instances, 16 results; Andrew Yang)

## 52. Open Partial Homeomorph

### 52.1 Partial homeomorphisms: definitions

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Defs` (261 lines; 9 definitions/instances, 33 results; Sébastien Gouëzel)

- 52.1.1 Local coding conventions

### 52.2 Partial homeomorphisms: basic theory

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Basic` (267 lines; 9 definitions/instances, 33 results; Sébastien Gouëzel)

- 52.2.1 Open embeddings

### 52.3 Partial homeomorphisms and continuity

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Continuity` (211 lines; 0 definitions/instances, 27 results; Sébastien Gouëzel)

### 52.4 Partial homeomorphisms: Images of sets

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.IsImage` (412 lines; 7 definitions/instances, 61 results; Sébastien Gouëzel)

- 52.4.1 Local coding conventions
- 52.4.2 `OpenPartialHomeomorph.IsImage` relation
- 52.4.3 Restriction
- 52.4.4 ofSet

### 52.5 Partial homeomorphisms: composition

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Composition` (252 lines; 3 definitions/instances, 34 results; Sébastien Gouëzel)

- 52.5.1 Composition

### 52.6 Constructions of new partial homeomorphisms from old

*Source:* `Mathlib.Topology.OpenPartialHomeomorph.Constructions` (438 lines; 8 definitions/instances, 32 results; Sébastien Gouëzel)

- 52.6.1 Constants
- 52.6.2 Products
- 52.6.3 Pi types
- 52.6.4 Disjoint union
- 52.6.5 Restriction to a subtype
- 52.6.6 Extending along an open embedding

## 53. Local homeomorphisms

### 53.1 Local homeomorphisms

*Source:* `Mathlib.Topology.IsLocalHomeomorph` (320 lines; 4 definitions/instances, 38 results; Thomas Browning)

## 54. Constructible sets

### 54.1 Constructible sets

*Source:* `Mathlib.Topology.Constructible` (541 lines; 3 definitions/instances, 72 results; Yaël Dillies)

- 54.1.1 retrocompact sets
- 54.1.2 Locally constructible sets

## 55. Spectral

### 55.1 Spectral maps

*Source:* `Mathlib.Topology.Spectral.Hom` (216 lines; 12 definitions/instances, 22 results; Yaël Dillies)

### 55.2 Prespectral spaces

*Source:* `Mathlib.Topology.Spectral.Prespectral` (200 lines; 6 definitions/instances, 10 results; Andrew Yang)

### 55.3 Spectral spaces

*Source:* `Mathlib.Topology.Spectral.Basic` (48 lines; 1 definitions/instances, 1 results; Fangming Li, Panagiotis Angelinos)

### 55.4 Constructible topology

*Source:* `Mathlib.Topology.Spectral.ConstructibleTopology` (235 lines; 4 definitions/instances, 17 results; Johan Commelin, Jiedong Jiang, Fangming Li, Christian Merten)

- 55.4.1 Main definitions and results

## 56. Fiber Bundle

### 56.1 Maps equivariantly-homeomorphic to projection in a product

*Source:* `Mathlib.Topology.FiberBundle.IsHomeomorphicTrivialBundle` (78 lines; 1 definitions/instances, 7 results; Sébastien Gouëzel)

### 56.2 Trivializations

*Source:* `Mathlib.Topology.FiberBundle.Trivialization` (1009 lines; 42 definitions/instances, 103 results; Sébastien Gouëzel)

- 56.2.1 Basic definitions
- 56.2.2 Operations on bundles

### 56.3 Fiber bundles

*Source:* `Mathlib.Topology.FiberBundle.Basic` (916 lines; 25 definitions/instances, 59 results; Sébastien Gouëzel, Floris van Doorn, Heather Macbeth)

- 56.3.1 Basic definitions
- 56.3.2 Construction of a bundle from trivializations
- 56.3.3 Data vs mixins
- 56.3.4 Core construction
- 56.3.5 General definition of fiber bundles
- 56.3.6 Core construction for constructing fiber bundles
- 56.3.7 Prebundle construction for constructing fiber bundles

### 56.4 Standard constructions on fiber bundles

*Source:* `Mathlib.Topology.FiberBundle.Constructions` (358 lines; 14 definitions/instances, 14 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Floris van Doorn)

- 56.4.1 The trivial bundle
- 56.4.2 Fibrewise product of two bundles
- 56.4.3 Pullbacks of fiber bundles

## 57. Vector Bundle

### 57.1 Vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Basic` (1011 lines; 43 definitions/instances, 88 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Patrick Massot, Floris van Doorn)

- 57.1.1 Constructing vector bundles
- 57.1.2 Vector prebundle

### 57.2 The vector bundle of continuous (semi)linear maps

*Source:* `Mathlib.Topology.VectorBundle.Hom` (530 lines; 9 definitions/instances, 25 results; Heather Macbeth, Floris van Doorn)

### 57.3 Standard constructions on vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Constructions` (220 lines; 9 definitions/instances, 9 results; Nicolò Cavalleri, Sébastien Gouëzel, Heather Macbeth, Floris van Doorn)

- 57.3.1 The trivial vector bundle
- 57.3.2 Direct sum of two vector bundles
- 57.3.3 Pullbacks of vector bundles

### 57.4 The vector bundle of continuous alternating multilinear maps

*Source:* `Mathlib.Topology.VectorBundle.ContinuousAlternatingMap` (458 lines; 10 definitions/instances, 16 results; Yury Kudryashov, Heather Macbeth, Floris van Doorn)

- 57.4.1 Continuous alternating map between fibers written in coordinates
- 57.4.2 Pretrivialization of the bundle of continuous alternating maps
- 57.4.3 Vector (pre)bundle structure
- 57.4.4 Trivialization of the bundle of continuous alternating maps
- 57.4.5 Lemmas about `trivializationAt` for the bundle of continuous alternating maps
- 57.4.6 Continuity of maps to the total space of the bundle of continuous alternating maps

### 57.5 Finite-rank vector bundles

*Source:* `Mathlib.Topology.VectorBundle.FiniteDimensional` (38 lines; 0 definitions/instances, 2 results; Patrick Massot)

### 57.6 Riemannian vector bundles

*Source:* `Mathlib.Topology.VectorBundle.Riemannian` (507 lines; 9 definitions/instances, 8 results; Sébastien Gouëzel)

## 58. Approximate units

### 58.1 Approximate units

*Source:* `Mathlib.Topology.ApproximateUnit` (79 lines; 1 definitions/instances, 5 results; Jireh Loreaux)

## 59. The unit interval, as a topological space

### 59.1 The unit interval, as a topological space

*Source:* `Mathlib.Topology.UnitInterval` (586 lines; 15 definitions/instances, 87 results; Patrick Massot, Kim Morrison)

- 59.1.1 The unit interval

## 60. Paths in topological spaces

### 60.1 Paths in topological spaces

*Source:* `Mathlib.Topology.Path` (662 lines; 23 definitions/instances, 74 results; Patrick Massot)

- 60.1.1 Paths

## 61. Topology on lists and vectors

### 61.1 Topology on lists and vectors

*Source:* `Mathlib.Topology.List` (221 lines; 3 definitions/instances, 22 results; Johannes Hölzl)

## 62. Germs of functions between topological spaces

### 62.1 Germs of functions between topological spaces

*Source:* `Mathlib.Topology.Germ` (190 lines; 8 definitions/instances, 14 results; Patrick Massot)

- 62.1.1 Main definitions and results

## 63. Discrete quotients of a topological space.

### 63.1 Discrete quotients of a topological space.

*Source:* `Mathlib.Topology.DiscreteQuotient` (426 lines; 24 definitions/instances, 46 results; Calle Sönne, Adam Topaz)

- 63.1.1 Order structure
- 63.1.2 Remarks

## 64. Locally Constant

### 64.1 Locally constant functions

*Source:* `Mathlib.Topology.LocallyConstant.Basic` (624 lines; 21 definitions/instances, 73 results; Johan Commelin)

- 64.1.1 Main definitions and constructions

### 64.2 Algebraic structure on locally constant functions

*Source:* `Mathlib.Topology.LocallyConstant.Algebra` (458 lines; 62 definitions/instances, 16 results; Johan Commelin)

## 65. Inductive Dimension

### 65.1 Small inductive dimension

*Source:* `Mathlib.Topology.InductiveDimension.Classes` (277 lines; 6 definitions/instances, 16 results; Fernando Chu, Andrew Yang, Felix Pernegger)

- 65.1.1 Zero-dimensional spaces

### 65.2 Small inductive dimension

*Source:* `Mathlib.Topology.InductiveDimension.Functions` (131 lines; 2 definitions/instances, 16 results; Fernando Chu, Andrew Yang, Felix Pernegger)

## 66. Small Inductive Dimension

### 66.1 Small Inductive Dimension

*Source:* `Mathlib.Topology.SmallInductiveDimension` (11 lines; 0 definitions/instances, 0 results; Fernando Chu, Andrew Yang, Violeta Hernández Palacios, Johannes Hölzl, Mario Carneiro)

> ⚠ no module docstring — this section has no source narrative to start from.

## 67. Alexandrov-discrete topological spaces

### 67.1 Alexandrov-discrete topological spaces

*Source:* `Mathlib.Topology.AlexandrovDiscrete` (236 lines; 12 definitions/instances, 35 results; Yaël Dillies)

## 68. Scott Topological Spaces

### 68.1 Scott Topological Spaces

*Source:* `Mathlib.Topology.OmegaCompletePartialOrder` (78 lines; 2 definitions/instances, 7 results; Simon Hudon)

## 69. Locally Finsupp

### 69.1 Type of functions with locally finite support

*Source:* `Mathlib.Topology.LocallyFinsupp` (908 lines; 36 definitions/instances, 73 results; Stefan Kebekus)

- 69.1.1 Definition, coercion to functions and basic extensionality lemmas
- 69.1.2 Singleton Indicators as Functions with Locally Finite Support
- 69.1.3 Elementary properties of the support
- 69.1.4 Lattice ordered group structure
- 69.1.5 Restriction
- 69.1.6 Composition a.k.a. `mapRange`
- 69.1.7 Truncation of a Function with Locally Finite Support

### 69.2 Pushforward of functions with locally finite support

*Source:* `Mathlib.Topology.LocallyFinsupp.Pushforward` (83 lines; 1 definitions/instances, 3 results; Raphael Douglas Giles)

- 69.2.1 Notes

## 70. Maps

### 70.1 Specific classes of maps between topological spaces

*Source:* `Mathlib.Topology.Maps.Basic` (882 lines; 0 definitions/instances, 160 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 70.2 Open quotient maps

*Source:* `Mathlib.Topology.Maps.OpenQuotient` (164 lines; 0 definitions/instances, 17 results; Yury Kudryashov)

### 70.3 Proper maps between topological spaces

*Source:* `Mathlib.Topology.Maps.Proper.Basic` (365 lines; 1 definitions/instances, 33 results; Anatole Dedecker, Etienne Marion) · *cites* [bourbaki1966]

### 70.4 Bourbaki Strict Maps

*Source:* `Mathlib.Topology.Maps.Strict.Basic` (190 lines; 2 definitions/instances, 18 results; Ziyan Wei, Anatole Dedecker)

- 70.4.1 Equivalent characterizations

### 70.5 A map is proper iff preimage of compact sets are compact

*Source:* `Mathlib.Topology.Maps.Proper.CompactlyGenerated` (50 lines; 0 definitions/instances, 2 results; Anatole Dedecker, Etienne Marion)

### 70.6 A map is proper iff it is continuous and universally closed

*Source:* `Mathlib.Topology.Maps.Proper.UniversallyClosed` (106 lines; 0 definitions/instances, 3 results; Anatole Dedecker, Etienne Marion) · *cites* [bourbaki1966]

### 70.7 Strict Group Homomorphisms

*Source:* `Mathlib.Topology.Maps.Strict.Group` (105 lines; 1 definitions/instances, 5 results; Ziyan Wei, Anatole Dedecker)

### 70.8 Strict linear maps

*Source:* `Mathlib.Topology.Maps.Strict.Module` (77 lines; 1 definitions/instances, 5 results; Anatole Dedecker)

## 71. Specialization order

### 71.1 Specialization order

*Source:* `Mathlib.Topology.Specialization` (109 lines; 10 definitions/instances, 12 results; Yaël Dillies)

## 72. Bornology

### 72.1 Basic theory of bornology

*Source:* `Mathlib.Topology.Bornology.Basic` (335 lines; 10 definitions/instances, 47 results; Jireh Loreaux) · *cites* [bourbaki1987]

### 72.2 Locally bounded maps

*Source:* `Mathlib.Topology.Bornology.Hom` (182 lines; 11 definitions/instances, 15 results; Yaël Dillies)

- 72.2.1 Types of morphisms
- 72.2.2 Typeclasses

### 72.3 Bornology structure on products and subtypes

*Source:* `Mathlib.Topology.Bornology.Constructions` (201 lines; 13 definitions/instances, 21 results; Yury Kudryashov)

- 72.3.1 Bounded sets in `α × β`
- 72.3.2 Bounded sets in `Π i, X i`
- 72.3.3 Bounded sets in `{x // p x}`
- 72.3.4 Bounded spaces
- 72.3.5 `Additive`, `Multiplicative`
- 72.3.6 Order dual

### 72.4 Absorption of sets

*Source:* `Mathlib.Topology.Bornology.Absorbs` (277 lines; 3 definitions/instances, 37 results; Jean Lo, Yury Kudryashov)

### 72.5 The reals are equipped with their order bornology

*Source:* `Mathlib.Topology.Bornology.Real` (38 lines; 3 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 72.6 Bounded operations

*Source:* `Mathlib.Topology.Bornology.BoundedOperation` (254 lines; 8 definitions/instances, 11 results; Kalle Kytölä)

- 72.6.1 Bounded subtraction
- 72.6.2 Bounded multiplication and addition
- 72.6.3 Bounded operations in seminormed additive commutative groups
- 72.6.4 Bounded operations in non-unital seminormed rings
- 72.6.5 Bounded operations in ℝ≥0

## 73. Formalization of Sion's version of the von Neumann minimax theorem

### 73.1 Formalization of Sion's version of the von Neumann minimax theorem

*Source:* `Mathlib.Topology.Sion` (553 lines; 2 definitions/instances, 17 results; Antoine Chambert-Loir, Anatole Dedecker) · *cites* [Komiya-1988], [vonNeumann-1928], [Sion-1958]

- 73.1.1 Statements
- 73.1.2 Remark on implementation

## 74. Convenient

### 74.1 The topology that is generated by a family of topological spaces

*Source:* `Mathlib.Topology.Convenient.GeneratedBy` (280 lines; 13 definitions/instances, 21 results; Joël Riou, Dagur Asgeirsson, Ben Eltschig) · *cites* [vogt-1971], [escardo-lawson-simpson-2004]

- 74.1.1 TODO (@joelriou)

### 74.2 `X`-continuous maps

*Source:* `Mathlib.Topology.Convenient.ContinuousMapGeneratedBy` (154 lines; 8 definitions/instances, 8 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

### 74.3 The topological space of `X`-continuous maps

*Source:* `Mathlib.Topology.Convenient.HomSpace` (140 lines; 5 definitions/instances, 9 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

### 74.4 Open or closed subsets that are also `X`-generated spaces

*Source:* `Mathlib.Topology.Convenient.OpenClosed` (97 lines; 0 definitions/instances, 4 results; Joël Riou)

### 74.5 The category of `X`-generated spaces

*Source:* `Mathlib.Topology.Convenient.Category` (346 lines; 51 definitions/instances, 5 results; Joël Riou) · *cites* [escardo-lawson-simpson-2004]

### 74.6 The category of `X`-generated spaces, as a localization

*Source:* `Mathlib.Topology.Convenient.Localization` (58 lines; 3 definitions/instances, 0 results; Joël Riou)

## 75. Gluing Topological spaces

### 75.1 Gluing Topological spaces

*Source:* `Mathlib.Topology.Gluing` (435 lines; 10 definitions/instances, 19 results; Andrew Yang)

## 76. Baire

### 76.1 Baire spaces

*Source:* `Mathlib.Topology.Baire.Lemmas` (307 lines; 0 definitions/instances, 32 results; Sébastien Gouëzel)

### 76.2 Second Baire theorem

*Source:* `Mathlib.Topology.Baire.LocallyCompactRegular` (79 lines; 1 definitions/instances, 1 results; Damien Thomine)

### 76.3 Absorbent sets in Baire spaces

*Source:* `Mathlib.Topology.Baire.Absorbent` (54 lines; 0 definitions/instances, 1 results; Kevin H. Wilson)

### 76.4 First Baire theorem

*Source:* `Mathlib.Topology.Baire.CompleteMetrizable` (122 lines; 1 definitions/instances, 0 results; Sébastien Gouëzel, Yury Kudryashov)

### 76.5 Baire category and Baire measurable sets

*Source:* `Mathlib.Topology.Baire.BaireMeasurable` (214 lines; 1 definitions/instances, 25 results; Felix Weilacher)

## 77. Urysohn's lemma

### 77.1 Urysohn's lemma

*Source:* `Mathlib.Topology.UrysohnsLemma` (550 lines; 5 definitions/instances, 30 results; Yury Kudryashov)

## 78. Metrizable

### 78.1 Metrizable Spaces

*Source:* `Mathlib.Topology.Metrizable.Basic` (224 lines; 17 definitions/instances, 8 results; Yury Kudryashov)

### 78.2 Metrizability of `C(X, Y)`

*Source:* `Mathlib.Topology.Metrizable.ContinuousMap` (42 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

### 78.3 `ENNReal` is metrizable

*Source:* `Mathlib.Topology.Metrizable.Real` (35 lines; 1 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 78.4 Metrizable uniform spaces

*Source:* `Mathlib.Topology.Metrizable.Uniformity` (293 lines; 7 definitions/instances, 5 results; Yury Kudryashov) · *cites* [melikhov2011]

### 78.5 Completely (pseudo)metrizable spaces

*Source:* `Mathlib.Topology.Metrizable.CompletelyMetrizable` (311 lines; 24 definitions/instances, 7 results; Etienne Marion)

### 78.6 Urysohn's Metrization Theorem

*Source:* `Mathlib.Topology.Metrizable.Urysohn` (133 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

## 79. Urysohn's lemma for bounded continuous functions

### 79.1 Urysohn's lemma for bounded continuous functions

*Source:* `Mathlib.Topology.UrysohnsBounded` (58 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

## 80. Continuous partition of unity

### 80.1 Continuous partition of unity

*Source:* `Mathlib.Topology.PartitionOfUnity` (668 lines; 14 definitions/instances, 57 results; Yury Kudryashov)

## 81. Separation

### 81.1 Separated neighbourhoods

*Source:* `Mathlib.Topology.Separation.SeparatedNhds` (199 lines; 2 definitions/instances, 22 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

### 81.2 Separation properties of topological spaces

*Source:* `Mathlib.Topology.Separation.Basic` (1230 lines; 33 definitions/instances, 163 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 81.2.1 T₀ spaces
- 81.2.2 T₁ spaces
- 81.2.3 R₁ (preregular) spaces
- 81.2.4 Lemmas about a weakly locally compact R₁ space

### 81.3 Countable separating families of sets in topological spaces

*Source:* `Mathlib.Topology.Separation.CountableSeparatingOn` (44 lines; 2 definitions/instances, 0 results; Yury Kudryashov)

### 81.4 T₂ and T₂.₅ spaces.

*Source:* `Mathlib.Topology.Separation.Hausdorff` (726 lines; 18 definitions/instances, 87 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 81.4.1 T₂ spaces
- 81.4.2 Properties of `lim` and `limUnder`
- 81.4.3 `T2Space` constructions

### 81.5 Interaction of separation properties with connectedness properties

*Source:* `Mathlib.Topology.Separation.Connected` (56 lines; 2 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro)

### 81.6 Regular, normal, T₃, T₄ and T₅ spaces

*Source:* `Mathlib.Topology.Separation.Regular` (951 lines; 38 definitions/instances, 73 results; Johannes Hölzl, Mario Carneiro) · *cites* [zbMATH02107988]

- 81.6.1 Regular spaces
- 81.6.2 T₃ spaces

### 81.7 Separation properties: profinite spaces

*Source:* `Mathlib.Topology.Separation.Profinite` (20 lines; 0 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 81.8 Separation properties of topological spaces.

*Source:* `Mathlib.Topology.Separation.GDelta` (147 lines; 7 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro)

### 81.9 Disjoint covers of profinite spaces

*Source:* `Mathlib.Topology.Separation.DisjointCover` (179 lines; 0 definitions/instances, 8 results; David Loeffler)

### 81.10 Not normal topological spaces

*Source:* `Mathlib.Topology.Separation.NotNormal` (80 lines; 0 definitions/instances, 5 results; Yury Kudryashov, Tian Chen) · *cites* [zbMATH02107988]

### 81.11 T1 Alexandrov-discrete topology is discrete

*Source:* `Mathlib.Topology.Separation.AlexandrovDiscrete` (30 lines; 1 definitions/instances, 1 results; Miyahara Kō)

### 81.12 Linear upper or lower sets topologies are completely normal

*Source:* `Mathlib.Topology.Separation.LinearUpperLowerSetTopology` (43 lines; 3 definitions/instances, 0 results; Miyahara Kō)

### 81.13 Perfectly normal topological spaces.

*Source:* `Mathlib.Topology.Separation.PerfectlyNormal` (113 lines; 0 definitions/instances, 1 results; Yongxi Lin)

### 81.14 Completely regular topological spaces.

*Source:* `Mathlib.Topology.Separation.CompletelyRegular` (324 lines; 15 definitions/instances, 23 results; Matias Heikkilä) · *cites* [walker1974]

- 81.14.1 Completely regular spaces
- 81.14.2 T₃.₅ spaces

### 81.15 Further separation lemmas

*Source:* `Mathlib.Topology.Separation.Lemmas` (20 lines; 0 definitions/instances, 0 results; Geoffrey Irving, Bryan Wang, Oliver Nash)

## 82. Sets

### 82.1 Open sets

*Source:* `Mathlib.Topology.Sets.Opens` (564 lines; 31 definitions/instances, 68 results; Johannes Hölzl, Mario Carneiro, Floris van Doorn)

- 82.1.1 Summary
- 82.1.2 Bundled open sets
- 82.1.3 Bundled open neighborhoods

### 82.2 Open covers

*Source:* `Mathlib.Topology.Sets.OpenCover` (136 lines; 1 definitions/instances, 14 results; David Loeffler)

### 82.3 Closed sets

*Source:* `Mathlib.Topology.Sets.Closeds` (540 lines; 45 definitions/instances, 67 results; Floris van Doorn, Yaël Dillies)

- 82.3.1 Clopen sets
- 82.3.2 Irreducible closed sets
- 82.3.3 Partial order structure on irreducible closed sets and maps thereof.

### 82.4 Clopen upper sets

*Source:* `Mathlib.Topology.Sets.Order` (103 lines; 12 definitions/instances, 8 results; Yaël Dillies)

- 82.4.1 Compact open sets

### 82.5 Compact sets

*Source:* `Mathlib.Topology.Sets.Compacts` (934 lines; 92 definitions/instances, 110 results; Floris van Doorn, Yaël Dillies)

- 82.5.1 Nonempty compact sets
- 82.5.2 Positive compact sets
- 82.5.3 Compact open sets

### 82.6 Vietoris topology

*Source:* `Mathlib.Topology.Sets.VietorisTopology` (1227 lines; 33 definitions/instances, 123 results; Attila Gáspár) · *cites* [michael1951]

### 82.7 Compact open covered sets

*Source:* `Mathlib.Topology.Sets.CompactOpenCovered` (199 lines; 1 definitions/instances, 14 results; Christian Merten)

### 82.8 Base changes among different families of neighbourhoods

*Source:* `Mathlib.Topology.Sets.BaseChangeNhds` (137 lines; 8 definitions/instances, 8 results; Yannis Monbru Carcelero)

## 83. Homotopy

### 83.1 Homotopy between functions

*Source:* `Mathlib.Topology.Homotopy.Basic` (673 lines; 36 definitions/instances, 61 results; Shing Tak Lam)

### 83.2 Homotopy equivalences between topological spaces

*Source:* `Mathlib.Topology.Homotopy.Equiv` (181 lines; 11 definitions/instances, 7 results; Shing Tak Lam)

### 83.3 H-spaces

*Source:* `Mathlib.Topology.Homotopy.HSpaces` (260 lines; 8 definitions/instances, 12 results; Filippo A. E. Nuccio, Junyan Xu) · *cites* [serre1951]

### 83.4 Homotopy between paths

*Source:* `Mathlib.Topology.Homotopy.Path` (465 lines; 24 definitions/instances, 39 results; Shing Tak Lam)

### 83.5 Product of homotopies

*Source:* `Mathlib.Topology.Homotopy.Product` (221 lines; 10 definitions/instances, 9 results; Praneeth Kolichala)

- 83.5.1 General homotopies
- 83.5.2 Path products

### 83.6 Contractible spaces

*Source:* `Mathlib.Topology.Homotopy.Contractible` (136 lines; 6 definitions/instances, 13 results; Praneeth Kolichala)

### 83.7 Strongly locally contractible spaces

*Source:* `Mathlib.Topology.Homotopy.LocallyContractible` (185 lines; 4 definitions/instances, 5 results; Kim Morrison) · *cites* [borsuk_mazurkiewicz1934], [MO88628]

- 83.7.1 Notes

### 83.8 Affine homotopy between two continuous maps

*Source:* `Mathlib.Topology.Homotopy.Affine` (44 lines; 1 definitions/instances, 1 results; Yury G. Kudryashov)

### 83.9 `n`th homotopy group

*Source:* `Mathlib.Topology.Homotopy.HomotopyGroup` (638 lines; 41 definitions/instances, 36 results; Roberto Alvarez)

### 83.10 Paths between points of an object of `TopCat`

*Source:* `Mathlib.Topology.Homotopy.TopCat.Path` (56 lines; 2 definitions/instances, 0 results; Joël Riou)

### 83.11 Homotopies between morphisms in `TopCat`

*Source:* `Mathlib.Topology.Homotopy.TopCat.Basic` (89 lines; 6 definitions/instances, 6 results; Joël Riou)

### 83.12 The homotopy lifting property for covering maps

*Source:* `Mathlib.Topology.Homotopy.Lifting` (865 lines; 12 definitions/instances, 64 results; Junyan Xu)

### 83.13 `ZerothHomotopy` and connected components of `TopCat.toSSet.obj X`

*Source:* `Mathlib.Topology.Homotopy.TopCat.ZerothHomotopy` (108 lines; 4 definitions/instances, 6 results; Joël Riou)

### 83.14 The singular simplicial set functor preserves homotopies

*Source:* `Mathlib.Topology.Homotopy.TopCat.ToSSet` (44 lines; 1 definitions/instances, 0 results; Joël Riou)

## 84. Semicontinuity

### 84.1 Semicontinuous maps

*Source:* `Mathlib.Topology.Semicontinuity.Defs` (1095 lines; 23 definitions/instances, 159 results; Sébastien Gouëzel, Antoine Chambert-Loir, Anatole Dedecker, Jireh Loreaux)

- 84.1.1 Main definitions and results
- 84.1.2 Precomposition with a continuous map
- 84.1.3 Lower and Upper Semicontinuity
- 84.1.4 Lower semicontinuous functions
- 84.1.5 Upper semicontinuous functions
- 84.1.6 Lower and Upper Hemicontinuity
- 84.1.7 Lower hemicontinuous functions
- 84.1.8 Upper hemicontinuous functions
- 84.1.9 Open lower sections
- 84.1.10 Basic dot notation interface
- 84.1.11 Constants
- 84.1.12 Intersection and Union
- 84.1.13 Composition
- 84.1.14 Correspondence Graphs (CGraph)
- 84.1.15 Implications

### 84.2 Hemicontinuity

*Source:* `Mathlib.Topology.Semicontinuity.Hemicontinuity` (596 lines; 0 definitions/instances, 50 results; Jireh Loreaux)

- 84.2.1 Basic facts
- 84.2.2 Characterization in terms of preimages of intervals of sets
- 84.2.3 Singleton maps
- 84.2.4 Union and intersection, and post-composition with the preimage map
- 84.2.5 Sequential characterizations
- 84.2.6 Open lower sections
- 84.2.7 Open Graphs
- 84.2.8 Uniform Limits

### 84.3 Lower and Upper Semicontinuity

*Source:* `Mathlib.Topology.Semicontinuity.Basic` (1297 lines; 0 definitions/instances, 154 results; Sébastien Gouëzel, Antoine Chambert-Loir, Anatole Dedecker)

- 84.3.1 Main definitions and results
- 84.3.2 lower bounds
- 84.3.3 Composition
- 84.3.4 Upper semicontinuous functions
- 84.3.5 upper bounds
- 84.3.6 Composition

### 84.4 Envelopes of Semicontinuous functions on Hereditarily Lindelöf spaces

*Source:* `Mathlib.Topology.Semicontinuity.Lindelof` (101 lines; 0 definitions/instances, 2 results; Anatole Dedecker) · *cites* [bourbaki1974]

### 84.5 Michael's selection theorem

*Source:* `Mathlib.Topology.Semicontinuity.Michael` (167 lines; 0 definitions/instances, 4 results; Kevin H. Wilson)

## 85. Compactness

### 85.1 Compact sets and compact spaces

*Source:* `Mathlib.Topology.Compactness.Compact` (1258 lines; 17 definitions/instances, 157 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 85.2 Locally compact spaces

*Source:* `Mathlib.Topology.Compactness.LocallyCompact` (242 lines; 10 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 85.3 Compact sets and compact spaces and locally finite functions

*Source:* `Mathlib.Topology.Compactness.LocallyFinite` (58 lines; 1 definitions/instances, 3 results; Yury Kudryashov)

### 85.4 Topological bases in compact sets and compact spaces

*Source:* `Mathlib.Topology.Compactness.Bases` (68 lines; 0 definitions/instances, 3 results; Andrew Yang, Dagur Asgeirsson)

### 85.5 Sigma-compactness in topological spaces

*Source:* `Mathlib.Topology.Compactness.SigmaCompact` (436 lines; 18 definitions/instances, 45 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 85.6 Lindelöf sets and Lindelöf spaces

*Source:* `Mathlib.Topology.Compactness.Lindelof` (775 lines; 20 definitions/instances, 93 results; Josha Dekker)

### 85.7 Compactly coherent spaces and the compact coherentification

*Source:* `Mathlib.Topology.Compactness.CompactlyCoherentSpace` (264 lines; 10 definitions/instances, 23 results; Floris van Doorn, Hannah Scholz) · *cites* [Munkres2000]

- 85.7.1 Compactly coherent spaces

### 85.8 Paracompact topological spaces

*Source:* `Mathlib.Topology.Compactness.Paracompact` (323 lines; 6 definitions/instances, 7 results; Reid Barton, Yury Kudryashov)

### 85.9 Countably compact sets

*Source:* `Mathlib.Topology.Compactness.CountablyCompact` (410 lines; 6 definitions/instances, 36 results; Michał Świętek, Yongxi Lin) · *cites* [engelking1989]

### 85.10 Compactness of the neighborhoods kernel of a set

*Source:* `Mathlib.Topology.Compactness.NhdsKer` (34 lines; 0 definitions/instances, 1 results; Yury Kudryashov)

### 85.11 Compact systems

*Source:* `Mathlib.Topology.Compactness.CompactSystem` (343 lines; 1 definitions/instances, 22 results; Rémy Degenne, Peter Pfaffelhuber)

### 85.12 Delta-generated topological spaces

*Source:* `Mathlib.Topology.Compactness.DeltaGeneratedSpace` (68 lines; 4 definitions/instances, 0 results; Ben Eltschig, Joël Riou)

### 85.13 Compactly generated topological spaces

*Source:* `Mathlib.Topology.Compactness.CompactlyGeneratedSpace` (380 lines; 12 definitions/instances, 21 results; Dagur Asgeirsson, Etienne Marion)

## 86. Order

### 86.1 Ordering on topologies and (co)induced topologies

*Source:* `Mathlib.Topology.Order` (1052 lines; 37 definitions/instances, 170 results; Johannes Hölzl, Mario Carneiro)

### 86.2 Continuous order homomorphisms

*Source:* `Mathlib.Topology.Order.Hom.Basic` (189 lines; 14 definitions/instances, 14 results; Yaël Dillies)

- 86.2.1 Types of morphisms
- 86.2.2 Typeclasses
- 86.2.3 Top homomorphisms

### 86.3 Esakia morphisms

*Source:* `Mathlib.Topology.Order.Hom.Esakia` (322 lines; 22 definitions/instances, 34 results; Yaël Dillies)

- 86.3.1 Types of morphisms
- 86.3.2 Typeclasses
- 86.3.3 Pseudo-epimorphisms

### 86.4 Bornology of order-bounded sets

*Source:* `Mathlib.Topology.Order.Bornology` (161 lines; 6 definitions/instances, 12 results; Yaël Dillies)

### 86.5 Left and right continuity

*Source:* `Mathlib.Topology.Order.LeftRight` (169 lines; 1 definitions/instances, 23 results; Anatole Dedecker)

### 86.6 Local extrema of functions on topological spaces

*Source:* `Mathlib.Topology.Order.LocalExtr` (580 lines; 6 definitions/instances, 105 results; Yury Kudryashov)

- 86.6.1 Restriction to (sub)sets
- 86.6.2 Constant
- 86.6.3 Composition with (anti)monotone functions
- 86.6.4 Composition with `ContinuousAt`
- 86.6.5 Pointwise addition
- 86.6.6 Pointwise negation and subtraction
- 86.6.7 Pointwise `sup`/`inf`
- 86.6.8 Pointwise `min`/`max`
- 86.6.9 Relation with `eventually` comparisons of two functions

### 86.7 Order-closed topologies

*Source:* `Mathlib.Topology.Order.OrderClosed` (760 lines; 14 definitions/instances, 106 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 86.7.1 Open / closed sets
- 86.7.2 Convergence and inequalities
- 86.7.3 Min, max, `sSup` and `sInf`
- 86.7.4 Left neighborhoods on a `ClosedIicTopology`

### 86.8 Intervals are locally closed

*Source:* `Mathlib.Topology.Order.IsLocallyClosed` (56 lines; 0 definitions/instances, 8 results; Xavier Roblot)

### 86.9 Topological lattices

*Source:* `Mathlib.Topology.Order.Lattice` (438 lines; 8 definitions/instances, 62 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

### 86.10 Continuity of `partialSups`

*Source:* `Mathlib.Topology.Order.PartialSups` (77 lines; 0 definitions/instances, 10 results; Yury Kudryashov)

### 86.11 Theory of topology on ordered spaces

*Source:* `Mathlib.Topology.Order.Basic` (817 lines; 14 definitions/instances, 69 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 86.11.1 Intervals in `Π i, X i` belong to `𝓝 x`

### 86.12 Bounded monotone sequences converge

*Source:* `Mathlib.Topology.Order.MonotoneConvergence` (371 lines; 12 definitions/instances, 36 results; Heather Macbeth, Yury Kudryashov)

### 86.13 Set neighborhoods of intervals

*Source:* `Mathlib.Topology.Order.NhdsSet` (204 lines; 0 definitions/instances, 42 results; Yury Kudryashov)

- 86.13.1 Formulae for `𝓝ˢ` of intervals
- 86.13.2 Lemmas about `Ixi _ ∈ 𝓝ˢ (Set.Ici _)`
- 86.13.3 Lemmas about `Iix _ ∈ 𝓝ˢ (Set.Iic _)`
- 86.13.4 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Icc _ _)`
- 86.13.5 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Ico _ _)`
- 86.13.6 Lemmas about `Ixx _ ?_ ∈ 𝓝ˢ (Set.Ioc _ _)`
- 86.13.7 Filter bases of `𝓝ˢ (Iic a)` and `𝓝ˢ (Ici a)`

### 86.14 Order topology on `WithTop ι`

*Source:* `Mathlib.Topology.Order.WithTop` (290 lines; 5 definitions/instances, 12 results; Rémy Degenne, Sébastien Gouëzel)

### 86.15 Maximum/minimum on the closure of a set

*Source:* `Mathlib.Topology.Order.ExtrClosure` (60 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 86.16 Local maxima from monotonicity and antitonicity

*Source:* `Mathlib.Topology.Order.OrderClosedExtr` (46 lines; 0 definitions/instances, 2 results; Bjørn Kjos-Hanssen, Patrick Massot)

### 86.17 Projection onto a closed interval

*Source:* `Mathlib.Topology.Order.ProjIcc` (63 lines; 0 definitions/instances, 7 results; Yury Kudryashov, Patrick Massot)

### 86.18 Countably many infinite intervals separate points

*Source:* `Mathlib.Topology.Order.CountableSeparating` (84 lines; 4 definitions/instances, 4 results; Yury Kudryashov)

### 86.19 Lower and Upper topology

*Source:* `Mathlib.Topology.Order.LowerUpperTopology` (580 lines; 42 definitions/instances, 57 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

- 86.19.1 Motivation

### 86.20 Order topologies of successor or predecessor orders

*Source:* `Mathlib.Topology.Order.SuccPred` (125 lines; 0 definitions/instances, 14 results; Jireh Loreaux, Violeta Hernández Palacios)

### 86.21 Topology on filters of a space with order topology

*Source:* `Mathlib.Topology.Order.Filter` (45 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 86.22 Priestley spaces

*Source:* `Mathlib.Topology.Order.Priestley` (80 lines; 2 definitions/instances, 3 results; Yaël Dillies)

### 86.23 Linear order is a completely normal Hausdorff topological space

*Source:* `Mathlib.Topology.Order.T5` (102 lines; 2 definitions/instances, 5 results; Yury Kudryashov)

### 86.24 Hereditary separability of linear orders

*Source:* `Mathlib.Topology.Order.Separable` (162 lines; 1 definitions/instances, 6 results; Yongxi Lin)

### 86.25 Neighborhoods to the left and to the right on an `OrderTopology`

*Source:* `Mathlib.Topology.Order.LeftRightNhds` (447 lines; 0 definitions/instances, 36 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 86.26 Hull-Kernel Topology

*Source:* `Mathlib.Topology.Order.HullKernel` (220 lines; 4 definitions/instances, 13 results; Christopher Hoskin) · *cites* [GierzEtAl1980], [henriksen_et_al1997]

- 86.26.1 Motivation

### 86.27 Continuity of monotone functions

*Source:* `Mathlib.Topology.Order.MonotoneContinuity` (305 lines; 2 definitions/instances, 25 results; Yury Kudryashov, Heather Macbeth)

- 86.27.1 Continuity of order isomorphisms

### 86.28 `Filter.atTop` and `Filter.atBot` for intervals in a linear order topology

*Source:* `Mathlib.Topology.Order.AtTopBotIxx` (249 lines; 0 definitions/instances, 26 results; Yury Kudryashov)

### 86.29 Properties of LUB and GLB in an order topology

*Source:* `Mathlib.Topology.Order.IsLUB` (466 lines; 0 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 86.29.1 Existence of sequences tending to `sInf` or `sSup` of a given set

### 86.30 Order topology on a densely ordered set

*Source:* `Mathlib.Topology.Order.DenselyOrdered` (257 lines; 2 definitions/instances, 35 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 86.31 Monotone functions on an order topology

*Source:* `Mathlib.Topology.Order.Monotone` (535 lines; 0 definitions/instances, 57 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 86.32 A normal function is strictly monotone and continuous

*Source:* `Mathlib.Topology.Order.IsNormal` (60 lines; 0 definitions/instances, 2 results; Violeta Hernández Palacios)

### 86.33 Lemmas about `extendFrom` in an order topology.

*Source:* `Mathlib.Topology.Order.ExtendFrom` (109 lines; 0 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 86.34 Lemmas about liminf and limsup in an order topology.

*Source:* `Mathlib.Topology.Order.LiminfLimsup` (675 lines; 12 definitions/instances, 60 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov, Yaël Dillies)

### 86.35 Intermediate Value Theorem

*Source:* `Mathlib.Topology.Order.IntermediateValue` (997 lines; 1 definitions/instances, 123 results; Yury Kudryashov, Alistair Tucker, Wen Yang)

- 86.35.1 Miscellaneous facts
- 86.35.2 Intermediate value theorem on a (pre)connected space
- 86.35.3 (Pre)connected sets in a linear order
- 86.35.4 Intervals are connected
- 86.35.5 Intermediate Value Theorem on an interval
- 86.35.6 Monotonicity of injective continuous functions
- 86.35.7 Images of continuous monotone functions
- 86.35.8 Order-agnostic images under continuous strictly monotone maps

### 86.36 Left and right limits

*Source:* `Mathlib.Topology.Order.LeftRightLim` (368 lines; 1 definitions/instances, 32 results; Sébastien Gouëzel)

### 86.37 Dense and continuous completion of a linear order

*Source:* `Mathlib.Topology.Order.Completion` (136 lines; 5 definitions/instances, 3 results; Violeta Hernández Palacios, Antoine Chambert-Loir)

### 86.38 Compactness of a closed interval

*Source:* `Mathlib.Topology.Order.Compact` (574 lines; 8 definitions/instances, 65 results; Patrick Massot, Yury Kudryashov)

- 86.38.1 Extreme value theorem
- 86.38.2 Min and max elements of a compact set
- 86.38.3 Image of a closed interval

### 86.39 Rolle's Theorem (topological part)

*Source:* `Mathlib.Topology.Order.Rolle` (122 lines; 0 definitions/instances, 8 results; Yury Kudryashov)

### 86.40 The reals are equipped with their order topology

*Source:* `Mathlib.Topology.Order.Real` (63 lines; 9 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro)

- 86.40.1 Topological structure on `EReal`

### 86.41 Càdlàg functions

*Source:* `Mathlib.Topology.Order.Cadlag` (361 lines; 4 definitions/instances, 45 results; Rémy Degenne, Nick Kuhn, Yongxi Lin, Rohit Manokaran, Etienne Marion, Kexing Ying)

### 86.42 Upper and lower sets topologies

*Source:* `Mathlib.Topology.Order.UpperLowerSetTopology` (475 lines; 38 definitions/instances, 58 results; Christopher Hoskin)

- 86.42.1 Motivation

### 86.43 Scott topology

*Source:* `Mathlib.Topology.Order.ScottTopology` (478 lines; 20 definitions/instances, 48 results; Christopher Hoskin) · *cites* [abramsky_gabbay_maibaum_1994], [GierzEtAl1980], [Karner2004]

- 86.43.1 Scott-Hausdorff topology

### 86.44 Lawson topology

*Source:* `Mathlib.Topology.Order.LawsonTopology` (243 lines; 14 definitions/instances, 21 results; Christopher Hoskin) · *cites* [GierzEtAl1980]

### 86.45 Category of Alexandrov-discrete topological spaces

*Source:* `Mathlib.Topology.Order.Category.AlexDisc` (90 lines; 10 definitions/instances, 3 results; Yaël Dillies)

### 86.46 Adjunction between Locales and Topological Spaces

*Source:* `Mathlib.Topology.Order.Category.FrameAdjunction` (123 lines; 7 definitions/instances, 1 results; Anne Baanen, Sam van Gool, Leo Mayer, Brendan Murphy)

- 86.46.1 Motivation
- 86.46.2 Definition of the points functor `pt`

## 87. Tietze extension theorem

### 87.1 Tietze extension theorem

*Source:* `Mathlib.Topology.TietzeExtension` (529 lines; 6 definitions/instances, 18 results; Yury Kudryashov)

- 87.1.1 The `TietzeExtension` class

## 88. Covering

### 88.1 Covering Maps

*Source:* `Mathlib.Topology.Covering.Basic` (615 lines; 7 definitions/instances, 58 results; Thomas Browning)

### 88.2 Deck transformations

*Source:* `Mathlib.Topology.Covering.Deck` (63 lines; 2 definitions/instances, 3 results; Kim Morrison)

### 88.3 Covering maps to quotients by free and properly discontinuous group actions

*Source:* `Mathlib.Topology.Covering.Quotient` (356 lines; 6 definitions/instances, 31 results; Junyan Xu)

### 88.4 Covering maps involving `AddCircle`

*Source:* `Mathlib.Topology.Covering.AddCircle` (87 lines; 0 definitions/instances, 7 results; Junyan Xu)

### 88.5 The fundamental group of the circle

*Source:* `Mathlib.Topology.Covering.FundamentalGroupCircle` (84 lines; 3 definitions/instances, 3 results; Ruize Chen)

## 89. EMetric Space

### 89.1 Extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Defs` (1004 lines; 43 definitions/instances, 104 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel,)

- 89.1.1 `Additive`, `Multiplicative`
- 89.1.2 Order dual

### 89.2 Extended metric spaces on multiplicative opposites

*Source:* `Mathlib.Topology.EMetricSpace.MulOpposite` (50 lines; 2 definitions/instances, 2 results; Felix Pernegger)

### 89.3 Extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Basic` (346 lines; 6 definitions/instances, 31 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

- 89.3.1 Separation quotient

### 89.4 Indexed product of extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Pi` (94 lines; 3 definitions/instances, 5 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 89.5 Diameters of sets in extended metric spaces

*Source:* `Mathlib.Topology.EMetricSpace.Diam` (159 lines; 1 definitions/instances, 23 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 89.6 Lipschitz continuous functions

*Source:* `Mathlib.Topology.EMetricSpace.Lipschitz` (533 lines; 4 definitions/instances, 75 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov, Winston Yin)

- 89.6.1 Main definitions and lemmas

### 89.7 (Extended) metric spaces are paracompact

*Source:* `Mathlib.Topology.EMetricSpace.Paracompact` (170 lines; 1 definitions/instances, 1 results; Yury Kudryashov) · *cites* [MR0236876]

### 89.8 Lemmas around weak (pseudo) extended metric spaces.

*Source:* `Mathlib.Topology.EMetricSpace.Weak` (326 lines; 12 definitions/instances, 25 results; Felix Pernegger)

### 89.9 Functions of bounded variation

*Source:* `Mathlib.Topology.EMetricSpace.BoundedVariation` (1216 lines; 3 definitions/instances, 84 results; Sébastien Gouëzel)

- 89.9.1 Main definitions and results
- 89.9.2 Implementation
- 89.9.3 Basic computations of variation
- 89.9.4 Composition of bounded variation functions with monotone functions
- 89.9.5 Left and right limits of bounded variation functions
- 89.9.6 Limits of bounded variation functions as `± ∞`
- 89.9.7 Variation of monotone functions
- 89.9.8 Lipschitz functions and bounded variation

### 89.10 Signed variation

*Source:* `Mathlib.Topology.EMetricSpace.VariationOnFromTo` (409 lines; 1 definitions/instances, 38 results; Sébastien Gouëzel)

### 89.11 Pair Reduction

*Source:* `Mathlib.Topology.EMetricSpace.PairReduction` (501 lines; 7 definitions/instances, 32 results; Rémy Degenne, David Ledvinka) · *cites* [kratschmer_urusov2023], [talagrand2014]

- 89.11.1 Implementation

## 90. Continuous Map

### 90.1 Continuous bundled maps

*Source:* `Mathlib.Topology.ContinuousMap.Defs` (159 lines; 10 definitions/instances, 12 results; Nicolò Cavalleri, Yury Kudryashov)

- 90.1.1 Continuous maps

### 90.2 Continuous bundled maps

*Source:* `Mathlib.Topology.ContinuousMap.Basic` (552 lines; 34 definitions/instances, 43 results; Nicolò Cavalleri)

- 90.2.1 Continuous maps

### 90.3 Cocompact continuous maps

*Source:* `Mathlib.Topology.ContinuousMap.CocompactMap` (203 lines; 10 definitions/instances, 15 results; Jireh Loreaux)

### 90.4 Bundled continuous maps into orders, with order-compatible topology

*Source:* `Mathlib.Topology.ContinuousMap.Ordered` (103 lines; 7 definitions/instances, 11 results; Kim Morrison, Shing Tak Lam)

### 90.5 Any T0 space embeds in a product of copies of the Sierpinski space.

*Source:* `Mathlib.Topology.ContinuousMap.T0Sierpinski` (65 lines; 1 definitions/instances, 4 results; Ivan Sadofschi Costa)

### 90.6 Second countable topology on `C(X, Y)`

*Source:* `Mathlib.Topology.ContinuousMap.SecondCountableSpace` (115 lines; 2 definitions/instances, 2 results; Yury Kudryashov)

### 90.7 Equivalence between `C(X, Σ i, Y i)` and `Σ i, C(X, Y i)`

*Source:* `Mathlib.Topology.ContinuousMap.Sigma` (95 lines; 1 definitions/instances, 2 results; Yury Kudryashov)

### 90.8 Continuous bundled maps on intervals

*Source:* `Mathlib.Topology.ContinuousMap.Interval` (155 lines; 6 definitions/instances, 8 results; Vincent Beffara)

### 90.9 Algebraic structures over continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Algebra` (904 lines; 77 definitions/instances, 46 results; Kim Morrison, Nicolò Cavalleri)

- 90.9.1 `mul` and `add`
- 90.9.2 `one`
- 90.9.3 `Nat.cast`
- 90.9.4 `Int.cast`
- 90.9.5 `nsmul` and `pow`
- 90.9.6 `inv` and `neg`
- 90.9.7 `div` and `sub`
- 90.9.8 `zpow` and `zsmul`
- 90.9.9 Group structure
- 90.9.10 Ring structure
- 90.9.11 Module structure
- 90.9.12 Algebra structure
- 90.9.13 Structure as module over scalar functions
- 90.9.14 Evaluation as a bundled map

### 90.10 Star structures on continuous maps.

*Source:* `Mathlib.Topology.ContinuousMap.Star` (184 lines; 11 definitions/instances, 6 results; Kim Morrison, Nicolò Cavalleri)

- 90.10.1 Star structure
- 90.10.2 Evaluation as a bundled map

### 90.11 Continuous maps as a lattice ordered group

*Source:* `Mathlib.Topology.ContinuousMap.Lattice` (51 lines; 1 definitions/instances, 2 results; Kim Morrison, Nicolò Cavalleri)

### 90.12 The algebra morphism from locally constant functions to continuous functions.

*Source:* `Mathlib.Topology.ContinuousMap.LocallyConstant` (75 lines; 3 definitions/instances, 3 results; Oliver Nash)

### 90.13 Sums of translates of a continuous function is a period continuous function.

*Source:* `Mathlib.Topology.ContinuousMap.Periodic` (46 lines; 0 definitions/instances, 1 results; Kim Morrison, Nicolò Cavalleri)

- 90.13.1 Summing translates of a function

### 90.14 Bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Basic` (804 lines; 54 definitions/instances, 56 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 90.14.1 `IsBoundedSMul` (in particular, topological module) structure

### 90.15 The Arzelà–Ascoli theorem for bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.ArzelaAscoli` (126 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

### 90.16 The space of continuous maps is a locally convex space

*Source:* `Mathlib.Topology.ContinuousMap.LocallyConvex` (34 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 90.17 Units of continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Units` (120 lines; 3 definitions/instances, 7 results; Jireh Loreaux)

### 90.18 Constructions relating polynomial functions and continuous functions.

*Source:* `Mathlib.Topology.ContinuousMap.Polynomial` (243 lines; 5 definitions/instances, 10 results; Kim Morrison)

### 90.19 Inheritance of normed algebraic structures by bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Normed` (718 lines; 54 definitions/instances, 60 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 90.19.1 Structure as normed module over scalar functions

### 90.20 Compactly supported bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.BoundedCompactlySupported` (112 lines; 4 definitions/instances, 8 results; Yoh Tanimoto)

### 90.21 Star structures on bounded continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Bounded.Star` (115 lines; 6 definitions/instances, 4 results; Sébastien Gouëzel, Mario Carneiro, Yury Kudryashov, Heather Macbeth)

- 90.21.1 Star structures

### 90.22 Continuous functions vanishing at infinity

*Source:* `Mathlib.Topology.ContinuousMap.ZeroAtInfty` (653 lines; 64 definitions/instances, 38 results; Jireh Loreaux)

- 90.22.1 Algebraic structure
- 90.22.2 Metric structure
- 90.22.3 Normed space
- 90.22.4 Star structure
- 90.22.5 C₀ as a functor

### 90.23 Continuous functions on a compact space

*Source:* `Mathlib.Topology.ContinuousMap.Compact` (534 lines; 26 definitions/instances, 47 results; Kim Morrison)

- 90.23.1 Local normal convergence
- 90.23.2 Star structures

### 90.24 Compactly supported continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.CompactlySupported` (884 lines; 66 definitions/instances, 69 results; Yoh Tanimoto)

- 90.24.1 Main definitions and results
- 90.24.2 Algebraic structure
- 90.24.3 Star structure
- 90.24.4 The partial order in `C_c`
- 90.24.5 `C_c` as a functor

### 90.25 The unitization (over `R`) of `C₀(X, R)` is `C(OnePoint X, R)`

*Source:* `Mathlib.Topology.ContinuousMap.ZeroAtInftyUnitization` (438 lines; 15 definitions/instances, 54 results; Jireh Loreaux)

### 90.26 Continuous maps sending zero to zero

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousMapZero` (612 lines; 62 definitions/instances, 51 results; Jireh Loreaux)

### 90.27 `C(X, R)` is the unitization of `C(X, R)₀`

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousMapZero.Unitization` (88 lines; 1 definitions/instances, 8 results; Jireh Loreaux)

### 90.28 Continuous functions as a star-ordered ring

*Source:* `Mathlib.Topology.ContinuousMap.StarOrdered` (114 lines; 3 definitions/instances, 0 results; Jireh Loreaux)

### 90.29 Ideals of continuous functions

*Source:* `Mathlib.Topology.ContinuousMap.Ideals` (432 lines; 6 definitions/instances, 21 results; Jireh Loreaux)

### 90.30 Instances of `ContinuousSqrt`

*Source:* `Mathlib.Topology.ContinuousMap.ContinuousSqrt` (48 lines; 4 definitions/instances, 0 results; Jireh Loreaux)

### 90.31 The Weierstrass approximation theorem for continuous functions on `[a,b]`

*Source:* `Mathlib.Topology.ContinuousMap.Weierstrass` (120 lines; 0 definitions/instances, 5 results; Kim Morrison)

### 90.32 The Stone-Weierstrass theorem

*Source:* `Mathlib.Topology.ContinuousMap.StoneWeierstrass` (713 lines; 1 definitions/instances, 36 results; Kim Morrison, Heather Macbeth)

- 90.32.1 Continuous maps sending zero to zero

## 91. Instances

### 91.1 Topological space structure on `Shrink X`

*Source:* `Mathlib.Topology.Instances.Shrink` (35 lines; 2 definitions/instances, 0 results; Christian Merten)

### 91.2 Topology on `ZMod N`

*Source:* `Mathlib.Topology.Instances.ZMod` (32 lines; 2 definitions/instances, 0 results; David Loeffler)

### 91.3 Instances related to the discrete topology

*Source:* `Mathlib.Topology.Instances.Discrete` (64 lines; 4 definitions/instances, 2 results; Rémy Degenne)

### 91.4 Topology on extended natural numbers

*Source:* `Mathlib.Topology.Instances.ENat` (140 lines; 5 definitions/instances, 16 results; Peter Nelson)

### 91.5 Topology on the integers

*Source:* `Mathlib.Topology.Instances.Int` (77 lines; 4 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro)

### 91.6 Topology on the natural numbers

*Source:* `Mathlib.Topology.Instances.Nat` (73 lines; 5 definitions/instances, 9 results; Johannes Hölzl, Mario Carneiro)

### 91.7 Topology on the positive natural numbers

*Source:* `Mathlib.Topology.Instances.PNat` (48 lines; 4 definitions/instances, 3 results; Miyahara Kō)

### 91.8 Topology on the rational numbers

*Source:* `Mathlib.Topology.Instances.Rat` (151 lines; 14 definitions/instances, 19 results; Johannes Hölzl, Mario Carneiro)

### 91.9 Topology on `ℝ≥0`

*Source:* `Mathlib.Topology.Instances.NNReal.Lemmas` (286 lines; 3 definitions/instances, 46 results; Johan Commelin)

### 91.10 Topology lemma for `ENat.toENNReal`

*Source:* `Mathlib.Topology.Instances.ENNReal.ENatENNReal` (41 lines; 0 definitions/instances, 2 results; Weiyi Wang)

### 91.11 Topology on `SignType`

*Source:* `Mathlib.Topology.Instances.Sign` (64 lines; 2 definitions/instances, 4 results; Joseph Myers)

### 91.12 Topology on extended non-negative reals

*Source:* `Mathlib.Topology.Instances.ENNReal.Lemmas` (939 lines; 5 definitions/instances, 134 results; Johannes Hölzl)

### 91.13 Topological structure on `EReal`

*Source:* `Mathlib.Topology.Instances.EReal.Lemmas` (584 lines; 1 definitions/instances, 79 results; Sébastien Gouëzel)

- 91.13.1 Implementation
- 91.13.2 Real coercion
- 91.13.3 ENNReal coercion
- 91.13.4 Neighborhoods of infinity
- 91.13.5 toENNReal
- 91.13.6 Infs and Sups
- 91.13.7 Liminfs and Limsups
- 91.13.8 Continuity of addition
- 91.13.9 Continuity of multiplication

### 91.14 Continuous additive maps are `ℝ`-linear

*Source:* `Mathlib.Topology.Instances.RealVectorSpace` (62 lines; 3 definitions/instances, 2 results; Yury Kudryashov)

### 91.15 Topological properties of ℝ

*Source:* `Mathlib.Topology.Instances.Real.Lemmas` (210 lines; 0 definitions/instances, 24 results; Johannes Hölzl, Mario Carneiro)

### 91.16 Topology on `TrivSqZeroExt R M`

*Source:* `Mathlib.Topology.Instances.TrivSqZeroExt` (190 lines; 15 definitions/instances, 19 results; Eric Wieser)

### 91.17 The additive circle

*Source:* `Mathlib.Topology.Instances.AddCircle.Defs` (868 lines; 14 definitions/instances, 92 results; Oliver Nash)

- 91.17.1 Main definitions and results

### 91.18 Multiples of a real number form a discrete subgroup of `ℝ`

*Source:* `Mathlib.Topology.Instances.ZMultiples` (79 lines; 1 definitions/instances, 3 results; Johannes Hölzl, Mario Carneiro)

### 91.19 The additive circle over `ℝ`

*Source:* `Mathlib.Topology.Instances.AddCircle.Real` (99 lines; 6 definitions/instances, 6 results; Oliver Nash)

### 91.20 Ternary Cantor Set

*Source:* `Mathlib.Topology.Instances.CantorSet` (352 lines; 9 definitions/instances, 26 results; Artur Szafarczyk, Suraj Krishna M S, Jean-Baptiste Stiegler, Isabelle Dubois,)

- 91.20.1 Simple Properties
- 91.20.2 The Cantor set as the set of 0–2 numbers in the ternary system.
- 91.20.3 The Cantor set is homeomorphic to `ℕ → Bool`

### 91.21 Topology of irrational numbers

*Source:* `Mathlib.Topology.Instances.Irrational` (101 lines; 4 definitions/instances, 6 results; Yury Kudryashov)

### 91.22 Additional lemmas about the topology on rational numbers

*Source:* `Mathlib.Topology.Instances.RatLemmas` (95 lines; 2 definitions/instances, 6 results; Yury Kudryashov)

### 91.23 Irrational rotation is minimal

*Source:* `Mathlib.Topology.Instances.AddCircle.DenseSubgroup` (95 lines; 0 definitions/instances, 4 results; Yury Kudryashov)

### 91.24 Some results about the topology of ℂ

*Source:* `Mathlib.Topology.Instances.Complex` (124 lines; 0 definitions/instances, 2 results; Xavier Roblot)

### 91.25 Topological properties of matrices

*Source:* `Mathlib.Topology.Instances.Matrix` (527 lines; 12 definitions/instances, 75 results; Oliver Nash, Eric Wieser)

- 91.25.1 Lemmas about continuity of operations
- 91.25.2 Lemmas about infinite sums

## 92. Uniform Space

### 92.1 Uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Defs` (751 lines; 16 definitions/instances, 95 results; Johannes Hölzl, Mario Carneiro, Patrick Massot) · *cites* [bourbaki1966], [james1999]

- 92.1.1 Relations, seen as `SetRel α α`
- 92.1.2 Balls in uniform spaces
- 92.1.3 Neighborhoods in uniform spaces
- 92.1.4 Uniform continuity

### 92.2 Construct a `UniformSpace` from a `dist`-like function

*Source:* `Mathlib.Topology.UniformSpace.OfFun` (80 lines; 2 definitions/instances, 1 results; Yury Kudryashov)

### 92.3 Basic results on uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Basic` (1246 lines; 32 definitions/instances, 160 results; Johannes Hölzl, Mario Carneiro, Patrick Massot) · *cites* [bourbaki1966], [james1999]

- 92.3.1 Relations, seen as `SetRel α α`
- 92.3.2 Balls in uniform spaces
- 92.3.3 Neighborhoods in uniform spaces
- 92.3.4 Closure and interior in uniform spaces
- 92.3.5 Uniformity bases
- 92.3.6 Expressing continuity properties in uniform spaces

### 92.4 Discrete uniformity

*Source:* `Mathlib.Topology.UniformSpace.DiscreteUniformity` (79 lines; 5 definitions/instances, 5 results; Johannes Hölzl, Mario Carneiro, Antoine Chambert-Loir, María Inés de Frutos Fernández)

### 92.5 Ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Basic` (146 lines; 1 definitions/instances, 11 results; Yakov Pechersky) · *cites* [windisch2021], [rooij1970]

### 92.6 Uniform structure induced by an absolute value

*Source:* `Mathlib.Topology.UniformSpace.AbsoluteValue` (52 lines; 1 definitions/instances, 1 results; Patrick Massot) · *cites* [bourbaki1966]

### 92.7 Compact sets in uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Compact` (210 lines; 0 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 92.8 Compact separated uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.OfCompactT2` (114 lines; 1 definitions/instances, 0 results; Patrick Massot, Yury Kudryashov)

- 92.8.1 Main statement
- 92.8.2 Uniformity on compact spaces

### 92.9 Hausdorff properties of uniform spaces. Separation quotient.

*Source:* `Mathlib.Topology.UniformSpace.Separation` (365 lines; 5 definitions/instances, 35 results; Johannes Hölzl, Patrick Massot, Yury Kudryashov)

- 92.9.1 Separated uniform spaces
- 92.9.2 Separation quotient

### 92.10 Theory of Cauchy filters in uniform spaces. Complete uniform spaces. Totally bounded subsets.

*Source:* `Mathlib.Topology.UniformSpace.Cauchy` (992 lines; 16 definitions/instances, 130 results; Johannes Hölzl, Mario Carneiro)

- 92.10.1 Sequentially complete space

### 92.11 Uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.UniformConvergence` (632 lines; 5 definitions/instances, 76 results; Sébastien Gouëzel)

- 92.11.1 Different notions of uniform convergence

### 92.12 Locally uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.LocallyUniformConvergence` (356 lines; 2 definitions/instances, 42 results; Sébastien Gouëzel)

- 92.12.1 Composition

### 92.13 Uniform embeddings of uniform spaces.

*Source:* `Mathlib.Topology.UniformSpace.UniformEmbedding` (612 lines; 5 definitions/instances, 74 results; Johannes Hölzl, Sébastien Gouëzel, Patrick Massot)

- 92.13.1 Uniform inducing maps
- 92.13.2 Uniform embeddings

### 92.14 Theory of complete separated uniform spaces.

*Source:* `Mathlib.Topology.UniformSpace.CompleteSeparated` (54 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel)

### 92.15 Indexed product of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Pi` (145 lines; 3 definitions/instances, 17 results; Patrick Massot)

### 92.16 Uniform approximation

*Source:* `Mathlib.Topology.UniformSpace.UniformApproximation` (229 lines; 0 definitions/instances, 20 results; Sébastien Gouëzel)

- 92.16.1 Uniform limits
- 92.16.2 Composing limits under uniform convergence
- 92.16.3 Uniform approximation and limit of uniformly continuous functions.

### 92.17 Uniform isomorphisms

*Source:* `Mathlib.Topology.UniformSpace.Equiv` (436 lines; 28 definitions/instances, 45 results; Johannes Hölzl, Patrick Massot, Sébastien Gouëzel, Zhouhang Zhou, Reid Barton,)

### 92.18 Abstract theory of Hausdorff completions of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.AbstractCompletion` (427 lines; 10 definitions/instances, 34 results; Patrick Massot)

### 92.19 Products of ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Constructions` (94 lines; 4 definitions/instances, 4 results; Yakov Pechersky)

### 92.20 Hausdorff completions of uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Completion` (605 lines; 26 definitions/instances, 62 results; Patrick Massot, Johannes Hölzl)

### 92.21 Completions of ultrametric (nonarchimedean) uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Ultra.Completion` (83 lines; 5 definitions/instances, 4 results; Yakov Pechersky)

### 92.22 Topology and uniform structure of uniform convergence

*Source:* `Mathlib.Topology.UniformSpace.UniformConvergenceTopology` (1231 lines; 32 definitions/instances, 76 results; Anatole Dedecker) · *cites* [bourbaki1966]

- 92.22.1 Basic properties
- 92.22.2 Functoriality and compatibility with product of uniform spaces

### 92.23 Equicontinuity of a family of functions

*Source:* `Mathlib.Topology.UniformSpace.Equicontinuity` (996 lines; 12 definitions/instances, 122 results; Anatole Dedecker) · *cites* [bourbaki1966]

- 92.23.1 Empty index type
- 92.23.2 Finite index type
- 92.23.3 Index type with a unique element

### 92.24 Compact convergence (uniform convergence on compact sets)

*Source:* `Mathlib.Topology.UniformSpace.CompactConvergence` (474 lines; 5 definitions/instances, 26 results; Oliver Nash, Yury Kudryashov)

### 92.25 Ascoli Theorem

*Source:* `Mathlib.Topology.UniformSpace.Ascoli` (510 lines; 0 definitions/instances, 17 results; Anatole Dedecker) · *cites* [bourbaki1966]

### 92.26 Hausdorff uniformity

*Source:* `Mathlib.Topology.UniformSpace.Closeds` (774 lines; 19 definitions/instances, 98 results; Attila Gáspár)

### 92.27 Compact separated uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.HeineCantor` (155 lines; 0 definitions/instances, 9 results; Patrick Massot, Yury Kudryashov)

- 92.27.1 Main statement
- 92.27.2 Heine-Cantor theorem

### 92.28 The reals are complete

*Source:* `Mathlib.Topology.UniformSpace.Real` (67 lines; 5 definitions/instances, 2 results; Johannes Hölzl, Mario Carneiro)

- 92.28.1 Topology on `ℝ≥0`

### 92.29 Comparison of Cauchy reals and Bourbaki reals

*Source:* `Mathlib.Topology.UniformSpace.CompareReals` (115 lines; 7 definitions/instances, 3 results; Patrick Massot) · *cites* [bourbaki1966]

### 92.30 Paths in uniform spaces

*Source:* `Mathlib.Topology.UniformSpace.Path` (95 lines; 2 definitions/instances, 8 results; Yury Kudryashov)

### 92.31 Uniform approximation by products

*Source:* `Mathlib.Topology.UniformSpace.ProdApproximation` (119 lines; 2 definitions/instances, 6 results; David Loeffler)

### 92.32 Dini's Theorem

*Source:* `Mathlib.Topology.UniformSpace.Dini` (167 lines; 0 definitions/instances, 10 results; Jireh Loreaux)

### 92.33 Uniformizable Spaces

*Source:* `Mathlib.Topology.UniformSpace.Uniformizable` (124 lines; 2 definitions/instances, 4 results; Aaron Liu)

### 92.34 Uniform space structure on matrices

*Source:* `Mathlib.Topology.UniformSpace.Matrix` (49 lines; 3 definitions/instances, 2 results; Eric Wieser, Heather Macbeth)

## 93. Sheaves

### 93.1 Rule sets related to topological (pre)sheaves

*Source:* `Mathlib.Topology.Sheaves.Init` (25 lines; 0 definitions/instances, 0 results; Jujian Zhang)

### 93.2 Presheaves on a topological space

*Source:* `Mathlib.Topology.Sheaves.Presheaf` (413 lines; 18 definitions/instances, 19 results; Kim Morrison, Mario Carneiro, Reid Barton, Andrew Yang)

### 93.3 Presheaves of functions

*Source:* `Mathlib.Topology.Sheaves.PresheafOfFunctions` (86 lines; 3 definitions/instances, 5 results; Kim Morrison)

### 93.4 Sheaves

*Source:* `Mathlib.Topology.Sheaves.Sheaf` (164 lines; 7 definitions/instances, 6 results; Kim Morrison)

### 93.5 Checking the sheaf condition on the underlying presheaf of types.

*Source:* `Mathlib.Topology.Sheaves.Forget` (60 lines; 0 definitions/instances, 2 results; Kim Morrison)

### 93.6 Presheaves in `C` have limits and colimits when `C` does.

*Source:* `Mathlib.Topology.Sheaves.Limits` (69 lines; 8 definitions/instances, 2 results; Kim Morrison)

### 93.7 KPresheaves on a topological space

*Source:* `Mathlib.Topology.Sheaves.KPresheaf` (104 lines; 5 definitions/instances, 2 results; Yannis Monbru Carcelero)

### 93.8 K-sheaves

*Source:* `Mathlib.Topology.Sheaves.KSheaf` (139 lines; 9 definitions/instances, 2 results; Yannis Monbru Carcelero) · *cites* [Pardon2016]

### 93.9 Coverings and sieves; from sheaves on sites and sheaves on spaces

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.Sites` (280 lines; 12 definitions/instances, 16 results; Justus Springer)

### 93.10 Presheaves on `PUnit`

*Source:* `Mathlib.Topology.Sheaves.PUnit` (64 lines; 0 definitions/instances, 4 results; Jujian Zhang)

### 93.11 Another version of the sheaf condition.

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.OpensLeCover` (230 lines; 12 definitions/instances, 2 results; Kim Morrison)

- 93.11.1 Main statement

### 93.12 functors between categories of sheaves

*Source:* `Mathlib.Topology.Sheaves.Functors` (158 lines; 9 definitions/instances, 4 results; Junyan Xu, Andrew Yang)

### 93.13 Equivalent formulations of the sheaf condition

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.PairwiseIntersections` (432 lines; 14 definitions/instances, 10 results; Kim Morrison)

### 93.14 The sheaf condition in terms of an equalizer of products

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.EqualizerProducts` (471 lines; 22 definitions/instances, 9 results; Kim Morrison)

### 93.15 The sheaf condition in terms of unique gluings

*Source:* `Mathlib.Topology.Sheaves.SheafCondition.UniqueGluing` (269 lines; 5 definitions/instances, 12 results; Justus Springer)

### 93.16 Sheaves on the Alexandrov topology of a preorder

*Source:* `Mathlib.Topology.Sheaves.Alexandrov` (199 lines; 7 definitions/instances, 6 results; Justin Curry, Adam Topaz)

### 93.17 Sheaf conditions for presheaves of (continuous) functions.

*Source:* `Mathlib.Topology.Sheaves.SheafOfFunctions` (103 lines; 2 definitions/instances, 2 results; Johan Commelin, Kim Morrison)

### 93.18 Stalks

*Source:* `Mathlib.Topology.Sheaves.Stalks` (686 lines; 12 definitions/instances, 46 results; Kim Morrison, Justus Springer)

### 93.19 Opens and Over categories

*Source:* `Mathlib.Topology.Sheaves.Over` (109 lines; 8 definitions/instances, 1 results; Joël Riou)

### 93.20 Locally surjective maps of presheaves.

*Source:* `Mathlib.Topology.Sheaves.LocallySurjective` (130 lines; 1 definitions/instances, 3 results; Sam van Gool, Jake Levinson)

### 93.21 Functions satisfying a local predicate form a sheaf.

*Source:* `Mathlib.Topology.Sheaves.LocalPredicate` (377 lines; 17 definitions/instances, 10 results; Johan Commelin, Kim Morrison, Adam Topaz)

### 93.22 Skyscraper (pre)sheaves

*Source:* `Mathlib.Topology.Sheaves.Skyscraper` (448 lines; 24 definitions/instances, 8 results; Jujian Zhang, Junyan Xu)

### 93.23 Sheafification of `Type`-valued presheaves

*Source:* `Mathlib.Topology.Sheaves.Sheafify` (146 lines; 6 definitions/instances, 3 results; Kim Morrison)

### 93.24 Etale space of a presheaf

*Source:* `Mathlib.Topology.Sheaves.EtaleSpace` (164 lines; 3 definitions/instances, 4 results; Yury Kudryashov)

### 93.25 The standard conservative family of points for the site attached to a topological space

*Source:* `Mathlib.Topology.Sheaves.Points` (97 lines; 6 definitions/instances, 1 results; Joël Riou)

### 93.26 Mayer-Vietoris squares

*Source:* `Mathlib.Topology.Sheaves.MayerVietoris` (72 lines; 2 definitions/instances, 0 results; Joël Riou)

### 93.27 Specialized results for sheaves of modules over topological spaces

*Source:* `Mathlib.Topology.Sheaves.Module` (52 lines; 3 definitions/instances, 0 results; Andrew Yang)

### 93.28 Sheaves over Abelian categories

*Source:* `Mathlib.Topology.Sheaves.Abelian` (114 lines; 4 definitions/instances, 2 results; Brian Nugent)

### 93.29 Sheaves of abelian groups.

*Source:* `Mathlib.Topology.Sheaves.AddCommGrpCat` (56 lines; 0 definitions/instances, 3 results; Brian Nugent)

### 93.30 Flasque Sheaves

*Source:* `Mathlib.Topology.Sheaves.Flasque` (216 lines; 5 definitions/instances, 5 results; Brian Nugent)

### 93.31 Sheaves of (commutative) rings.

*Source:* `Mathlib.Topology.Sheaves.CommRingCat` (365 lines; 30 definitions/instances, 7 results; Kim Morrison, Andrew Yang)

## 94. Category

### 94.1 The category of bornologies

*Source:* `Mathlib.Topology.Category.Born` (66 lines; 5 definitions/instances, 0 results; Yaël Dillies)

### 94.2 Category instance for topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Basic` (261 lines; 17 definitions/instances, 28 results; Patrick Massot, Kim Morrison, Mario Carneiro)

### 94.3 The category of sequential topological spaces

*Source:* `Mathlib.Topology.Category.Sequential` (110 lines; 13 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.4 Adjunctions regarding the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Adjunctions` (54 lines; 4 definitions/instances, 0 results; Patrick Massot, Mario Carneiro)

### 94.5 Category of topological commutative rings

*Source:* `Mathlib.Topology.Category.TopCommRingCat` (124 lines; 12 definitions/instances, 1 results; Kim Morrison)

### 94.6 Categories of Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.CompHausLike.Basic` (281 lines; 27 definitions/instances, 11 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

- 94.6.1 Implementation

### 94.7 Epi- and monomorphisms in `Top`

*Source:* `Mathlib.Topology.Category.TopCat.EpiMono` (52 lines; 0 definitions/instances, 2 results; Reid Barton)

### 94.8 Category of finite topological spaces

*Source:* `Mathlib.Topology.Category.FinTopCat` (96 lines; 10 definitions/instances, 1 results; Christian Merten)

### 94.9 The category of uniform spaces

*Source:* `Mathlib.Topology.Category.UniformSpace` (286 lines; 26 definitions/instances, 15 results; Reid Barton, Patrick Massot, Kim Morrison)

### 94.10 The category of open sets in a topological space.

*Source:* `Mathlib.Topology.Category.TopCat.Opens` (520 lines; 34 definitions/instances, 53 results; Kim Morrison)

### 94.11 The category of topological spaces has all limits and colimits

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Basic` (352 lines; 24 definitions/instances, 13 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 94.12 The category of open neighborhoods of a point

*Source:* `Mathlib.Topology.Category.TopCat.OpenNhds` (210 lines; 17 definitions/instances, 15 results; Kim Morrison)

### 94.13 Lifting topological spaces to a higher universe

*Source:* `Mathlib.Topology.Category.TopCat.ULift` (106 lines; 8 definitions/instances, 2 results; Joël Riou)

### 94.14 Cofiltered limits in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Cofiltered` (100 lines; 0 definitions/instances, 1 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 94.15 Topological Kőnig's lemma

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Konig` (144 lines; 3 definitions/instances, 4 results; Kyle Miller) · *cites* [Stone1979]

### 94.16 Products and coproducts in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Products` (319 lines; 15 definitions/instances, 16 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 94.17 Pullbacks and pushouts in the category of topological spaces

*Source:* `Mathlib.Topology.Category.TopCat.Limits.Pullbacks` (413 lines; 6 definitions/instances, 31 results; Patrick Massot, Kim Morrison, Mario Carneiro, Andrew Yang)

### 94.18 Yoneda presheaves on topologically concrete categories

*Source:* `Mathlib.Topology.Category.TopCat.Yoneda` (78 lines; 3 definitions/instances, 2 results; Dagur Asgeirsson)

### 94.19 Effective epimorphisms in `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.EffectiveEpi` (71 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 94.20 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.CompHausLike.Limits` (373 lines; 31 definitions/instances, 13 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 94.21 The sigma-comparison map

*Source:* `Mathlib.Topology.Category.CompHausLike.SigmaComparison` (75 lines; 3 definitions/instances, 1 results; Dagur Asgeirsson)

### 94.22 The cartesian monoidal structure on `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.Monoidal` (188 lines; 10 definitions/instances, 32 results; Joël Riou)

### 94.23 Topological Pairs

*Source:* `Mathlib.Topology.Category.TopPair` (236 lines; 26 definitions/instances, 7 results; Jakob Scharmberg)

### 94.24 Cartesian monoidal structure on `CompHausLike`

*Source:* `Mathlib.Topology.Category.CompHausLike.Cartesian` (98 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.25 Effective epimorphisms in `CompHausLike`

*Source:* `Mathlib.Topology.Category.CompHausLike.EffectiveEpi` (81 lines; 1 definitions/instances, 2 results; Adam Topaz, Dagur Asgeirsson)

### 94.26 The Grothendieck topology on `TopCat`

*Source:* `Mathlib.Topology.Category.TopCat.GrothendieckTopology` (144 lines; 9 definitions/instances, 4 results; Edward van de Meent, Christian Merten)

- 94.26.1 Main definitions and results

### 94.27 The category of Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.CompHaus.Basic` (223 lines; 19 definitions/instances, 2 results; Adam Topaz, Bhavik Mehta, Dagur Asgeirsson)

- 94.27.1 Implementation

### 94.28 Compactly generated topological spaces

*Source:* `Mathlib.Topology.Category.CompactlyGenerated` (121 lines; 14 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.29 The forgetful functor from `TopCatᵒᵖ` to `Frm`

*Source:* `Mathlib.Topology.Category.CompHaus.Frm` (33 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 94.30 The category of locales

*Source:* `Mathlib.Topology.Category.Locale` (68 lines; 7 definitions/instances, 1 results; Yaël Dillies)

### 94.31 The category of Profinite Types

*Source:* `Mathlib.Topology.Category.Profinite.Basic` (269 lines; 30 definitions/instances, 3 results; Kevin Buzzard, Calle Sönne, Dagur Asgeirsson)

### 94.32 Compact subsets of products as limits in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.Product` (156 lines; 9 definitions/instances, 3 results; Dagur Asgeirsson)

### 94.33 Compacta and Compact Hausdorff Spaces

*Source:* `Mathlib.Topology.Category.Compactum` (490 lines; 29 definitions/instances, 13 results; Adam Topaz)

### 94.34 Profinite sets as limits of finite sets.

*Source:* `Mathlib.Topology.Category.Profinite.AsLimit` (101 lines; 8 definitions/instances, 0 results; Calle Sönne, Adam Topaz)

### 94.35 Preliminaries for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Basic` (650 lines; 26 definitions/instances, 41 results; Dagur Asgeirsson)

- 94.35.1 Proof idea
- 94.35.2 Projection maps
- 94.35.3 Defining the basis
- 94.35.4 Relating elements of the well-order `I` with ordinals
- 94.35.5 `ℤ`-linear maps induced by projections

### 94.36 Cofiltered limits of profinite sets.

*Source:* `Mathlib.Topology.Category.Profinite.CofilteredLimit` (221 lines; 0 definitions/instances, 5 results; Adam Topaz)

### 94.37 The zero and limit cases in the induction for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.ZeroLimit` (261 lines; 10 definitions/instances, 13 results; Dagur Asgeirsson)

- 94.37.1 The zero case of the induction
- 94.37.2 The limit case of the induction

### 94.38 CompHaus has enough projectives

*Source:* `Mathlib.Topology.Category.CompHaus.Projective` (71 lines; 3 definitions/instances, 0 results; Johan Commelin)

### 94.39 Profinite sets have enough projectives

*Source:* `Mathlib.Topology.Category.Profinite.Projective` (66 lines; 3 definitions/instances, 0 results; Johan Commelin)

### 94.40 The good products span

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Span` (252 lines; 4 definitions/instances, 12 results; Dagur Asgeirsson)

### 94.41 Extremally disconnected sets

*Source:* `Mathlib.Topology.Category.Stonean.Basic` (304 lines; 22 definitions/instances, 5 results; Adam Topaz, Dagur Asgeirsson)

- 94.41.1 Overview
- 94.41.2 Implementation

### 94.42 Adjunctions involving the category of Stonean spaces

*Source:* `Mathlib.Topology.Category.Stonean.Adjunctions` (64 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.43 Light profinite spaces

*Source:* `Mathlib.Topology.Category.LightProfinite.Basic` (396 lines; 50 definitions/instances, 1 results; Dagur Asgeirsson)

- 94.43.1 Implementation

### 94.44 Light profinite sets as limits of finite sets.

*Source:* `Mathlib.Topology.Category.LightProfinite.AsLimit` (135 lines; 12 definitions/instances, 8 results; Dagur Asgeirsson)

### 94.45 The light profinite set classifying convergent sequences

*Source:* `Mathlib.Topology.Category.LightProfinite.Sequence` (74 lines; 5 definitions/instances, 2 results; Dagur Asgeirsson)

### 94.46 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.CompHaus.Limits` (47 lines; 4 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson)

### 94.47 Delta-generated topological spaces

*Source:* `Mathlib.Topology.Category.DeltaGenerated` (70 lines; 6 definitions/instances, 0 results; Ben Eltschig, Joël Riou)

### 94.48 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.Profinite.Limits` (45 lines; 3 definitions/instances, 0 results; Adam Topaz, Dagur Asgeirsson)

### 94.49 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.Stonean.Limits` (66 lines; 2 definitions/instances, 2 results; Adam Topaz, Dagur Asgeirsson, Filippo A. E. Nuccio, Riccardo Brasca)

### 94.50 Explicit limits and colimits

*Source:* `Mathlib.Topology.Category.LightProfinite.Limits` (65 lines; 5 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.51 Injectivity of light profinite spaces

*Source:* `Mathlib.Topology.Category.LightProfinite.Injective` (208 lines; 4 definitions/instances, 2 results; Lenny Taelman)

### 94.52 Effective epimorphisms in `CompHaus`

*Source:* `Mathlib.Topology.Category.CompHaus.EffectiveEpi` (108 lines; 1 definitions/instances, 3 results; Adam Topaz, Dagur Asgeirsson)

- 94.52.1 Projects

### 94.53 Cartesian monoidal structure on `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.Cartesian` (33 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 94.54 Effective epimorphisms in `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.EffectiveEpi` (45 lines; 1 definitions/instances, 1 results; Dagur Asgeirsson)

### 94.55 Effective epimorphisms in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.EffectiveEpi` (104 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson, Boris Bolvig Kjær, Jon Eugster, Sina Hazratpour)

### 94.56 Effective epimorphisms in `Stonean`

*Source:* `Mathlib.Topology.Category.Stonean.EffectiveEpi` (104 lines; 5 definitions/instances, 3 results; Dagur Asgeirsson, Boris Bolvig Kjær, Jon Eugster, Sina Hazratpour, Nima Rasekh)

### 94.57 Extending cones in `Profinite`

*Source:* `Mathlib.Topology.Category.Profinite.Extend` (216 lines; 12 definitions/instances, 3 results; Dagur Asgeirsson)

### 94.58 Extending cones in `LightProfinite`

*Source:* `Mathlib.Topology.Category.LightProfinite.Extend` (200 lines; 12 definitions/instances, 2 results; Dagur Asgeirsson)

### 94.59 The successor case in the induction for Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Successor` (634 lines; 15 definitions/instances, 38 results; Dagur Asgeirsson)

### 94.60 Nöbeling's theorem

*Source:* `Mathlib.Topology.Category.Profinite.Nobeling.Induction` (158 lines; 3 definitions/instances, 6 results; Dagur Asgeirsson)

- 94.60.1 The induction

### 94.61 Euclidean spheres

*Source:* `Mathlib.Topology.Category.TopCat.Sphere` (96 lines; 10 definitions/instances, 0 results; Jiazhen Xia, Elliot Dean Young)

## 95. CWComplex

### 95.1 CW complexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Basic` (1122 lines; 19 definitions/instances, 100 results; Floris van Doorn, Hannah Scholz)

### 95.2 Finiteness notions on CW complexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Finite` (367 lines; 7 definitions/instances, 8 results; Floris van Doorn, Hannah Scholz)

### 95.3 Subcomplexes

*Source:* `Mathlib.Topology.CWComplex.Classical.Subcomplex` (174 lines; 5 definitions/instances, 11 results; Floris van Doorn, Hannah Scholz) · *cites* [Janich1984]

### 95.4 1-skeletons of CW complexes as graphs

*Source:* `Mathlib.Topology.CWComplex.Classical.Graph` (84 lines; 1 definitions/instances, 5 results; Jun Kwon)

### 95.5 CW-complexes

*Source:* `Mathlib.Topology.CWComplex.Abstract.Basic` (78 lines; 3 definitions/instances, 0 results; Jiazhen Xia, Elliot Dean Young, Joël Riou) · *cites* [fritsch-piccinini1990]

## 96. Connected

### 96.1 Connected subsets of topological spaces

*Source:* `Mathlib.Topology.Connected.Basic` (814 lines; 13 definitions/instances, 96 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

- 96.1.1 On the definition of connected sets/spaces

### 96.2 Connected subsets and their relation to clopen sets

*Source:* `Mathlib.Topology.Connected.Clopen` (705 lines; 11 definitions/instances, 54 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov)

### 96.3 Locally connected topological spaces

*Source:* `Mathlib.Topology.Connected.LocallyConnected` (248 lines; 7 definitions/instances, 17 results; Anatole Dedecker)

### 96.4 Totally disconnected and totally separated topological spaces

*Source:* `Mathlib.Topology.Connected.TotallyDisconnected` (394 lines; 18 definitions/instances, 38 results; Kenny Lau, Patrick Massot, Yury Kudryashov)

### 96.5 Separation and (dis)connectedness properties of topological spaces.

*Source:* `Mathlib.Topology.Connected.Separation` (37 lines; 1 definitions/instances, 0 results; Dagur Asgeirsson)

### 96.6 Cardinality of connected components under open and closed maps

*Source:* `Mathlib.Topology.Connected.CardComponents` (101 lines; 0 definitions/instances, 3 results; Christian Merten)

### 96.7 Path connectedness

*Source:* `Mathlib.Topology.Connected.PathConnected` (766 lines; 30 definitions/instances, 93 results; Patrick Massot)

- 96.7.1 Being joined by a path
- 96.7.2 Being joined by a path inside a set
- 96.7.3 Path component
- 96.7.4 Path component of the identity in a group
- 96.7.5 Path connected sets
- 96.7.6 Path connected spaces
- 96.7.7 Products and pi types

### 96.8 Locally path-connected spaces

*Source:* `Mathlib.Topology.Connected.LocallyPathConnected` (417 lines; 13 definitions/instances, 26 results; Patrick Massot, Ben Eltschig)

### 96.9 Loc Path Connected

*Source:* `Mathlib.Topology.Connected.LocPathConnected` (11 lines; 0 definitions/instances, 0 results; Patrick Massot, Ben Eltschig)

> ⚠ no module docstring — this section has no source narrative to start from.

### 96.10 The path component of the identity in a locally path connected topological group

*Source:* `Mathlib.Topology.Connected.PathComponentOne` (46 lines; 2 definitions/instances, 0 results; Jireh Loreaux)

### 96.11 Connected sets and Hausdorff measure

*Source:* `Mathlib.Topology.Connected.HausdorffMeasure` (164 lines; 0 definitions/instances, 10 results; Yongxi Lin)

## 97. Compactification

### 97.1 Stone-Čech compactification

*Source:* `Mathlib.Topology.Compactification.StoneCech` (396 lines; 19 definitions/instances, 29 results; Reid Barton)

### 97.2 The one-point compactification

*Source:* `Mathlib.Topology.Compactification.OnePoint.Basic` (653 lines; 31 definitions/instances, 72 results; Yourong Zang, Yury Kudryashov)

- 97.2.1 Definition and basic properties
- 97.2.2 Topological space structure on `OnePoint X`
- 97.2.3 Compactness and separation properties

### 97.3 One-point compactification and projectivization

*Source:* `Mathlib.Topology.Compactification.OnePoint.ProjectiveLine` (229 lines; 3 definitions/instances, 16 results; Bjørn Kjos-Hanssen, Oliver Nash)

- 97.3.1 Main definitions and results

### 97.4 One-point compactification of Euclidean space is homeomorphic to the sphere.

*Source:* `Mathlib.Topology.Compactification.OnePoint.Sphere` (50 lines; 2 definitions/instances, 0 results; Bjørn Kjos-Hanssen, Oliver Nash)

## 98. Metric Space

### 98.1 Pseudometrics as bundled functions

*Source:* `Mathlib.Topology.MetricSpace.BundledFun` (225 lines; 15 definitions/instances, 15 results; Yakov Pechersky)

### 98.2 Pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Defs` (1347 lines; 23 definitions/instances, 211 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.3 Metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Defs` (271 lines; 13 definitions/instances, 24 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

- 98.3.1 `Additive`, `Multiplicative`
- 98.3.2 Order dual

### 98.4 The Gromov product

*Source:* `Mathlib.Topology.MetricSpace.GromovProduct` (80 lines; 1 definitions/instances, 10 results; Hang Lu Su, Katerina Hristova)

### 98.5 Products of pseudometric spaces and other constructions

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Constructions` (300 lines; 8 definitions/instances, 40 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.6 Extra lemmas about pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Lemmas` (132 lines; 1 definitions/instances, 22 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.7 Ultrametric spaces

*Source:* `Mathlib.Topology.MetricSpace.Ultra.Basic` (177 lines; 2 definitions/instances, 16 results; Yakov Pechersky)

### 98.8 Ultrametric spaces are totally separated

*Source:* `Mathlib.Topology.MetricSpace.Ultra.TotallySeparated` (37 lines; 1 definitions/instances, 0 results; Yakov Pechersky, David Loeffler)

### 98.9 Pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Basic` (280 lines; 0 definitions/instances, 28 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.10 Equicontinuity in metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Equicontinuity` (120 lines; 0 definitions/instances, 8 results; Anatole Dedecker)

### 98.11 Product of pseudometric spaces

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Pi` (204 lines; 1 definitions/instances, 24 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.12 Lemmas about distances between points in intervals in `ℝ`.

*Source:* `Mathlib.Topology.MetricSpace.Pseudo.Real` (54 lines; 0 definitions/instances, 6 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.13 Cauchy sequences in (pseudo-)metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Cauchy` (167 lines; 0 definitions/instances, 10 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.14 Proper spaces

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace` (152 lines; 14 definitions/instances, 4 results; Sébastien Gouëzel)

- 98.14.1 Main definitions and results

### 98.15 Ultrametric distances on pi types

*Source:* `Mathlib.Topology.MetricSpace.Ultra.Pi` (33 lines; 1 definitions/instances, 0 results; Yakov Pechersky)

### 98.16 Basic properties of metric spaces, and instances.

*Source:* `Mathlib.Topology.MetricSpace.Basic` (345 lines; 21 definitions/instances, 19 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.17 Infimum separation

*Source:* `Mathlib.Topology.MetricSpace.Infsep` (481 lines; 2 definitions/instances, 80 results; Wrenna Robson)

### 98.18 Transfer metric space structures across `Equiv`s

*Source:* `Mathlib.Topology.MetricSpace.TransferInstance` (40 lines; 3 definitions/instances, 0 results; Michael Rothgang)

### 98.19 Boundedness in (pseudo)-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Bounded` (700 lines; 3 definitions/instances, 105 results; Jeremy Avigad, Robert Y. Lewis, Johannes Hölzl, Mario Carneiro, Sébastien Gouëzel)

### 98.20 Sequential compacts in metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Sequences` (42 lines; 0 definitions/instances, 2 results; Jan-David Salchow, Patrick Massot, Yury Kudryashov)

### 98.21 Antilipschitz functions

*Source:* `Mathlib.Topology.MetricSpace.Antilipschitz` (270 lines; 2 definitions/instances, 36 results; Yury Kudryashov)

### 98.22 Metric separation

*Source:* `Mathlib.Topology.MetricSpace.MetricSeparated` (187 lines; 2 definitions/instances, 28 results; Yury Kudryashov, Yaël Dillies)

- 98.22.1 Metric-separated sets
- 98.22.2 Metric separated pairs of sets

### 98.23 Proper spaces

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace.Lemmas` (87 lines; 0 definitions/instances, 8 results; Sébastien Gouëzel)

- 98.23.1 Main definitions and results

### 98.24 Lipschitz continuous functions

*Source:* `Mathlib.Topology.MetricSpace.Lipschitz` (358 lines; 1 definitions/instances, 50 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov)

### 98.25 Isometries

*Source:* `Mathlib.Topology.MetricSpace.Isometry` (778 lines; 25 definitions/instances, 121 results; Sébastien Gouëzel)

### 98.26 Bilipschitz equivalence

*Source:* `Mathlib.Topology.MetricSpace.Bilipschitz` (103 lines; 0 definitions/instances, 3 results; Jireh Loreaux)

### 98.27 Metric space gluing

*Source:* `Mathlib.Topology.MetricSpace.Gluing` (645 lines; 20 definitions/instances, 35 results; Sébastien Gouëzel)

- 98.27.1 Metric on `X ⊕ Y`
- 98.27.2 Inductive limit of metric spaces

### 98.28 Dilations

*Source:* `Mathlib.Topology.MetricSpace.Dilation` (502 lines; 16 definitions/instances, 62 results; Hanting Zhang) · *cites* [berger1987]

### 98.29 Congruences

*Source:* `Mathlib.Topology.MetricSpace.Congruence` (206 lines; 1 definitions/instances, 18 results; Jovan Gerbscheid, Newell Jensen)

### 98.30 Dilation equivalence

*Source:* `Mathlib.Topology.MetricSpace.DilationEquiv` (257 lines; 14 definitions/instances, 40 results; Yury Kudryashov)

### 98.31 Similarities

*Source:* `Mathlib.Topology.MetricSpace.Similarity` (347 lines; 1 definitions/instances, 28 results; Jovan Gerbscheid, Newell Jensen)

### 98.32 Second countability of the reals

*Source:* `Mathlib.Topology.MetricSpace.ProperSpace.Real` (63 lines; 4 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 98.33 Shrinking lemma in a proper metric space

*Source:* `Mathlib.Topology.MetricSpace.ShrinkingLemma` (123 lines; 0 definitions/instances, 6 results; Yury Kudryashov)

### 98.34 Group actions by isometries

*Source:* `Mathlib.Topology.MetricSpace.IsometricSMul` (470 lines; 26 definitions/instances, 48 results; Yury Kudryashov)

### 98.35 Compatibility of algebraic operations with metric space structures

*Source:* `Mathlib.Topology.MetricSpace.Algebra` (323 lines; 21 definitions/instances, 13 results; Heather Macbeth)

### 98.36 Completeness in terms of `Cauchy` filters vs `isCauSeq` sequences

*Source:* `Mathlib.Topology.MetricSpace.CauSeqFilter` (106 lines; 1 definitions/instances, 4 results; Robert Y. Lewis, Sébastien Gouëzel)

### 98.37 The completion of a metric space

*Source:* `Mathlib.Topology.MetricSpace.Completion` (241 lines; 5 definitions/instances, 19 results; Sébastien Gouëzel)

### 98.38 Contracting maps

*Source:* `Mathlib.Topology.MetricSpace.Contracting` (328 lines; 4 definitions/instances, 37 results; Rohan Mitta, Kevin Buzzard, Alistair Tucker, Johannes Hölzl, Yury Kudryashov)

### 98.39 Hausdorff distance

*Source:* `Mathlib.Topology.MetricSpace.HausdorffDistance` (842 lines; 5 definitions/instances, 111 results; Sébastien Gouëzel)

- 98.39.1 Distance of a point to a set as a function into `ℝ≥0∞`.
- 98.39.2 The Hausdorff distance as a function into `ℝ≥0∞`.
- 98.39.3 Distance of a point to a set as a function into `ℝ`.
- 98.39.4 Distance of a point to a set as a function into `ℝ≥0`.
- 98.39.5 The Hausdorff distance as a function into `ℝ`.

### 98.40 Thickenings in pseudo-metric spaces

*Source:* `Mathlib.Topology.MetricSpace.Thickening` (727 lines; 2 definitions/instances, 96 results; Kalle Kytölä)

### 98.41 Covers in a metric space

*Source:* `Mathlib.Topology.MetricSpace.Cover` (186 lines; 3 definitions/instances, 25 results; Yaël Dillies)

### 98.42 Covering numbers

*Source:* `Mathlib.Topology.MetricSpace.CoveringNumbers` (419 lines; 5 definitions/instances, 46 results; Rémy Degenne, Markus Himmel, Lorenzo Luccioli, Alessio Rondelli, Etienne Marion)

### 98.43 Closed subsets

*Source:* `Mathlib.Topology.MetricSpace.Closeds` (329 lines; 6 definitions/instances, 21 results; Sébastien Gouëzel)

### 98.44 Topological study of spaces `Π (n : ℕ), E n`

*Source:* `Mathlib.Topology.MetricSpace.PiNat` (1176 lines; 24 definitions/instances, 75 results; Sébastien Gouëzel)

- 98.44.1 Main definitions and results
- 98.44.2 The firstDiff function
- 98.44.3 Cylinders
- 98.44.4 A distance function on `Π n, E n`
- 98.44.5 Retractions inside product spaces
- 98.44.6 Products of (possibly non-discrete) metric spaces
- 98.44.7 Embedding a countably separated space inside a space of sequences

### 98.45 (Topological) Schemes and their induced maps

*Source:* `Mathlib.Topology.MetricSpace.CantorScheme` (188 lines; 5 definitions/instances, 7 results; Felix Weilacher) · *cites* [kechris1995]

### 98.46 Polish spaces

*Source:* `Mathlib.Topology.MetricSpace.Polish` (386 lines; 12 definitions/instances, 21 results; Sébastien Gouëzel, Justin Palumbo)

- 98.46.1 Main definitions and results
- 98.46.2 Basic properties of Polish spaces
- 98.46.3 A Gδ subset of a Polish space is Polish
- 98.46.4 Clopenable sets in Polish spaces

### 98.47 Perfect Sets

*Source:* `Mathlib.Topology.MetricSpace.Perfect` (143 lines; 0 definitions/instances, 4 results; Felix Weilacher) · *cites* [kechris1995]

### 98.48 Thickened indicators

*Source:* `Mathlib.Topology.MetricSpace.ThickenedIndicator` (348 lines; 2 definitions/instances, 29 results; Kalle Kytölä)

### 98.49 Hausdorff–Alexandroff Theorem

*Source:* `Mathlib.Topology.MetricSpace.HausdorffAlexandroff` (107 lines; 2 definitions/instances, 6 results; Vasilii Nesterov)

- 98.49.1 Proof Outline

### 98.50 Lemmas about (e)metric spaces that need partition of unity

*Source:* `Mathlib.Topology.MetricSpace.PartitionOfUnity` (154 lines; 0 definitions/instances, 9 results; Yury Kudryashov)

### 98.51 The Gromov-Hausdorff distance is realized

*Source:* `Mathlib.Topology.MetricSpace.GromovHausdorffRealized` (547 lines; 14 definitions/instances, 34 results; Sébastien Gouëzel)

### 98.52 Ultrametric structure on continuous maps

*Source:* `Mathlib.Topology.MetricSpace.Ultra.ContinuousMaps` (29 lines; 1 definitions/instances, 0 results; David Loeffler)

### 98.53 Metric structure on `α →ᵤ β` and `α →ᵤ[𝔖] β` for finite `𝔖`

*Source:* `Mathlib.Topology.MetricSpace.UniformConvergence` (323 lines; 10 definitions/instances, 31 results; Jireh Loreaux)

### 98.54 Sets with bounded covering exponent

*Source:* `Mathlib.Topology.MetricSpace.CoveringExponent` (87 lines; 1 definitions/instances, 3 results; Rémy Degenne)

### 98.55 Hölder continuous functions

*Source:* `Mathlib.Topology.MetricSpace.Holder` (442 lines; 2 definitions/instances, 58 results; Yury Kudryashov)

### 98.56 Hölder norm

*Source:* `Mathlib.Topology.MetricSpace.HolderNorm` (338 lines; 3 definitions/instances, 37 results; Kexing Ying)

### 98.57 The Kuratowski embedding

*Source:* `Mathlib.Topology.MetricSpace.Kuratowski` (154 lines; 3 definitions/instances, 6 results; Sébastien Gouëzel) · *cites* [Naor-2015]

- 98.57.1 Any separable metric space can be embedded isometrically in ℓ^∞(ℕ, ℝ)

### 98.58 Snowflaking of a metric space

*Source:* `Mathlib.Topology.MetricSpace.Snowflaking` (492 lines; 18 definitions/instances, 46 results; Yury G. Kudryashov) · *cites* [heinonen2001], [Moreira2001]

- 98.58.1 Topological space structure
- 98.58.2 Bornology
- 98.58.3 Uniform space structure
- 98.58.4 Extended distance and a (pseudo) extended metric space structure
- 98.58.5 Distance and a (pseudo) metric space structure

### 98.59 Gromov-Hausdorff distance

*Source:* `Mathlib.Topology.MetricSpace.GromovHausdorff` (1023 lines; 18 definitions/instances, 14 results; Sébastien Gouëzel)

### 98.60 Hausdorff dimension

*Source:* `Mathlib.Topology.MetricSpace.HausdorffDimension` (654 lines; 1 definitions/instances, 67 results; Yury Kudryashov)

- 98.60.1 Basic properties of Hausdorff dimension
- 98.60.2 (Pre)images under (anti)lipschitz and Hölder continuous maps
- 98.60.3 Hausdorff measure in `ℝⁿ`
- 98.60.4 Basic properties
- 98.60.5 Hausdorff dimension as the supremum of local Hausdorff dimensions
- 98.60.6 Hausdorff dimension and Hölder continuity
- 98.60.7 Hausdorff dimension and Lipschitz continuity
- 98.60.8 Isometries preserve Hausdorff dimension
- 98.60.9 Hausdorff dimension in a real vector space
- 98.60.10 Hausdorff dimension and differentiable maps

## 99. Algebra

### 99.1 Topological monoids - definitions

*Source:* `Mathlib.Topology.Algebra.Monoid.Defs` (180 lines; 5 definitions/instances, 19 results; Johannes Hölzl)

### 99.2 Definitions about topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Defs` (166 lines; 7 definitions/instances, 10 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.3 Continuous Monoid Homs

*Source:* `Mathlib.Topology.Algebra.ContinuousMonoidHom` (636 lines; 38 definitions/instances, 53 results; Thomas Browning, Nailin Guan)

- 99.3.1 Continuous MulEquiv

### 99.4 Summation filters

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.SummationFilter` (262 lines; 22 definitions/instances, 13 results; David Loeffler)

- 99.4.1 Examples of summation filters

### 99.5 Continuity of indicator functions

*Source:* `Mathlib.Topology.Algebra.Indicator` (53 lines; 0 definitions/instances, 4 results; PFR contributors)

### 99.6 Restricted products of sets, groups and rings

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.Basic` (584 lines; 30 definitions/instances, 45 results; Anatole Dedecker)

- 99.6.1 Definition and elementary maps
- 99.6.2 Algebraic instances on restricted products

### 99.7 Idempotents in topological semigroups

*Source:* `Mathlib.Topology.Algebra.Semigroup` (95 lines; 0 definitions/instances, 2 results; David Wärn)

### 99.8 Topological space structure on the opposite monoid and on the units group

*Source:* `Mathlib.Topology.Algebra.Constructions` (199 lines; 10 definitions/instances, 19 results; Nicolò Cavalleri)

### 99.9 Topology on a linear ordered commutative group

*Source:* `Mathlib.Topology.Algebra.Order.Group` (148 lines; 1 definitions/instances, 11 results; Yury Kudryashov)

### 99.10 Units of restricted products

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.Units` (99 lines; 3 definitions/instances, 5 results; Salvatore Mercuri)

### 99.11 Topological space structure on `Mᵈᵐᵃ` and `Mᵈᵃᵃ`

*Source:* `Mathlib.Topology.Algebra.Constructions.DomMulAct` (144 lines; 21 definitions/instances, 18 results; Yury Kudryashov)

### 99.12 The topological support of a function

*Source:* `Mathlib.Topology.Algebra.Support` (572 lines; 3 definitions/instances, 69 results; Floris van Doorn, Patrick Massot)

- 99.12.1 Functions with compact support
- 99.12.2 Functions with compact support: algebraic operations

### 99.13 Continuity of `star`

*Source:* `Mathlib.Topology.Algebra.Star` (133 lines; 6 definitions/instances, 13 results; Eric Wieser)

### 99.14 The topological support of sup and inf of functions

*Source:* `Mathlib.Topology.Algebra.Order.Support` (54 lines; 0 definitions/instances, 2 results; Yoh Tanimoto)

### 99.15 Monoid actions continuous in the second variable

*Source:* `Mathlib.Topology.Algebra.ConstMulAction` (691 lines; 19 definitions/instances, 79 results; Alex Kontorovich, Heather Macbeth)

### 99.16 Actions by proper maps

*Source:* `Mathlib.Topology.Algebra.ProperConstSMul` (75 lines; 6 definitions/instances, 2 results; Yury Kudryashov)

### 99.17 Continuous monoid action

*Source:* `Mathlib.Topology.Algebra.MulAction` (409 lines; 17 definitions/instances, 27 results; Yury Kudryashov)

### 99.18 Topological (sub)algebras over `Rat`

*Source:* `Mathlib.Topology.Algebra.Algebra.Rat` (33 lines; 1 definitions/instances, 0 results; Kim Morrison)

### 99.19 Continuous nonnegative scalar multiplication

*Source:* `Mathlib.Topology.Algebra.Order.Module` (27 lines; 2 definitions/instances, 0 results; Yaël Dillies)

### 99.20 Infinite sum and product in a topological monoid

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Defs` (354 lines; 3 definitions/instances, 25 results; Johannes Hölzl)

### 99.21 Topological facts about `Int.floor`, `Int.ceil` and `Int.fract`

*Source:* `Mathlib.Topology.Algebra.Order.Floor` (239 lines; 0 definitions/instances, 33 results; Anatole Dedecker)

### 99.22 Lemmas on infinite sums and products in topological monoids

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Basic` (818 lines; 0 definitions/instances, 114 results; Johannes Hölzl, Mitchell Lee)

- 99.22.1 `tprod` on subsets - part 1

### 99.23 Applying an infinite sum of functions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ContinuousEval` (41 lines; 0 definitions/instances, 3 results; Weiyi Wang)

### 99.24 Topology on archimedean groups and fields

*Source:* `Mathlib.Topology.Algebra.Order.Archimedean` (76 lines; 0 definitions/instances, 3 results; Yury Kudryashov)

### 99.25 Theory of topological monoids

*Source:* `Mathlib.Topology.Algebra.Monoid` (1089 lines; 43 definitions/instances, 88 results; Johannes Hölzl, Mario Carneiro, Mitchell Lee)

### 99.26 Continuous inversion

*Source:* `Mathlib.Topology.Algebra.Group.ContinuousInv` (281 lines; 14 definitions/instances, 28 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 99.26.1 `ContinuousInv` and `ContinuousNeg`

### 99.27 Integer powers in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.ZPow` (74 lines; 2 definitions/instances, 8 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.28 Topological group with zero

*Source:* `Mathlib.Topology.Algebra.GroupWithZero` (387 lines; 5 definitions/instances, 45 results; Yury Kudryashov)

- 99.28.1 A `DivInvMonoid` with continuous multiplication
- 99.28.2 Continuity of `fun x ↦ x⁻¹` at a non-zero point
- 99.28.3 Continuity of division
- 99.28.4 Left and right multiplication as homeomorphisms

### 99.29 The topology on linearly ordered commutative groups with zero

*Source:* `Mathlib.Topology.Algebra.WithZeroTopology` (188 lines; 1 definitions/instances, 18 results; Patrick Massot)

- 99.29.1 Neighbourhoods of zero
- 99.29.2 Neighbourhoods of non-zero elements
- 99.29.3 Open/closed sets
- 99.29.4 Instances

### 99.30 Topological properties of units

*Source:* `Mathlib.Topology.Algebra.Group.Units` (191 lines; 9 definitions/instances, 13 results; Ruben Van de Velde, David Ledvinka)

### 99.31 Basic results on topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Basic` (457 lines; 15 definitions/instances, 39 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 99.31.1 Groups with continuous multiplication
- 99.31.2 Topological groups

### 99.32 Lattice of group topologies

*Source:* `Mathlib.Topology.Algebra.Group.GroupTopology` (200 lines; 13 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.33 Neighborhoods in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Neighborhood` (314 lines; 1 definitions/instances, 26 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.34 Subgroups of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Subgroup` (193 lines; 5 definitions/instances, 12 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.35 Continuous division in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.ContinuousDiv` (153 lines; 2 definitions/instances, 20 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.36 Topological properties of conjugation on ℝ

*Source:* `Mathlib.Topology.Algebra.Star.Real` (33 lines; 2 definitions/instances, 0 results; Johannes Hölzl, Mario Carneiro)

### 99.37 Pointwise operations on sets in topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Pointwise` (519 lines; 1 definitions/instances, 53 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

- 99.37.1 Topological operations on pointwise sums and products

### 99.38 Topological closure of the submonoid closure

*Source:* `Mathlib.Topology.Algebra.Group.SubmonoidClosure` (126 lines; 0 definitions/instances, 12 results; Yury Kudryashov)

### 99.39 Open mapping theorem for morphisms of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.OpenMapping` (124 lines; 0 definitions/instances, 3 results; Sébastien Gouëzel)

### 99.40 Uniform structure on topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Defs` (737 lines; 14 definitions/instances, 55 results; Patrick Massot, Johannes Hölzl, Anatole Dedecker)

### 99.41 Topological facts about upper/lower/order-connected sets

*Source:* `Mathlib.Topology.Algebra.Order.UpperLower` (110 lines; 3 definitions/instances, 7 results; Yaël Dillies)

### 99.42 Ordered topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Order` (136 lines; 0 definitions/instances, 18 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.43 Constructions of new uniform groups from old ones

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Constructions` (90 lines; 3 definitions/instances, 5 results; Anatole Dedecker, Patrick Massot, Johannes Hölzl)

### 99.44 TendstoUniformlyOn on ordered spaces

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Order` (54 lines; 0 definitions/instances, 2 results; Chris Birkbeck)

### 99.45 Multiplicative action on the completion of a uniform space

*Source:* `Mathlib.Topology.Algebra.UniformMulAction` (249 lines; 16 definitions/instances, 14 results; Yury Kudryashov)

### 99.46 Completion of topological groups:

*Source:* `Mathlib.Topology.Algebra.GroupCompletion` (273 lines; 15 definitions/instances, 13 results; Patrick Massot, Johannes Hölzl)

### 99.47 Additional results on topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Compact` (36 lines; 0 definitions/instances, 1 results; Johannes Hölzl, Mario Carneiro, Patrick Massot)

### 99.48 Topological (semi)rings

*Source:* `Mathlib.Topology.Algebra.Ring.Basic` (632 lines; 65 definitions/instances, 29 results; Patrick Massot, Johannes Hölzl)

- 99.48.1 Lattice of ring topologies

### 99.49 Algebraic facts about the topology of uniform convergence

*Source:* `Mathlib.Topology.Algebra.UniformConvergence` (305 lines; 32 definitions/instances, 28 results; Anatole Dedecker) · *cites* [bourbaki1966], [bourbaki1987]

### 99.50 Algebra-related equicontinuity criteria

*Source:* `Mathlib.Topology.Algebra.Equicontinuity` (52 lines; 0 definitions/instances, 2 results; Anatole Dedecker)

### 99.51 Restricted products of topological spaces, topological groups and rings

*Source:* `Mathlib.Topology.Algebra.RestrictedProduct.TopologicalSpace` (676 lines; 19 definitions/instances, 36 results; Anatole Dedecker)

- 99.51.1 Topology on the restricted product
- 99.51.2 Topology on the restricted product
- 99.51.3 Definition of the topology
- 99.51.4 Topological facts in the principal case
- 99.51.5 Topological facts in the general case
- 99.51.6 Topological facts in the case where `𝓕 = cofinite` and all `A i`s are open
- 99.51.7 Compatibility properties between algebra and topology

### 99.52 Infinite sum and products that converge uniformly

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.UniformOn` (492 lines; 8 definitions/instances, 61 results; Chris Birkbeck, David Loeffler, Andrew Yang)

- 99.52.1 Uniform convergence of sums and products
- 99.52.2 Locally uniform convergence of sums and products
- 99.52.3 Locally uniform convergence of sums and products

### 99.53 Topological fields

*Source:* `Mathlib.Topology.Algebra.Field` (223 lines; 5 definitions/instances, 14 results; Patrick Massot, Kim Morrison)

### 99.54 Topologies on linear ordered fields

*Source:* `Mathlib.Topology.Algebra.Order.Field` (358 lines; 3 definitions/instances, 44 results; Benjamin Davidson, Devon Tuma, Eric Rodriguez, Oliver Nash)

### 99.55 Infinite sums and products in topological groups

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Group` (492 lines; 0 definitions/instances, 55 results; Johannes Hölzl)

- 99.55.1 Groups with a zero

### 99.56 Infinite sums and products over `ℕ` and `ℤ`

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.NatInt` (598 lines; 0 definitions/instances, 56 results; Johannes Hölzl)

- 99.56.1 Sums over `ℕ`
- 99.56.2 Sums over `ℤ`

### 99.57 Infinite sums in the completion of a topological group

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.GroupCompletion` (60 lines; 0 definitions/instances, 4 results; Mitchell Lee)

### 99.58 Topological sums and functorial constructions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Constructions` (378 lines; 0 definitions/instances, 48 results; Johannes Hölzl)

- 99.58.1 Product, Sigma and Pi types
- 99.58.2 Multiplicative opposite
- 99.58.3 Interaction with the star

### 99.59 Lemmas about liminf and limsup in an order topology.

*Source:* `Mathlib.Topology.Algebra.Order.LiminfLimsup` (252 lines; 0 definitions/instances, 16 results; Johannes Hölzl, Mario Carneiro, Yury Kudryashov, Yaël Dillies)

### 99.60 Infinite sum in a ring

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Ring` (359 lines; 0 definitions/instances, 40 results; Johannes Hölzl)

- 99.60.1 Multiplying two infinite sums
- 99.60.2 Geometric series `∑' n : ℕ, x ^ n`
- 99.60.3 Infinite product of `1 + f i`

### 99.61 Lipschitz continuous functions

*Source:* `Mathlib.Topology.Algebra.MetricSpace.Lipschitz` (120 lines; 0 definitions/instances, 4 results; Sébastien Gouëzel)

### 99.62 Infinite sum or product in an order

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Order` (651 lines; 0 definitions/instances, 93 results; Johannes Hölzl)

### 99.63 Topological algebra properties of ℝ

*Source:* `Mathlib.Topology.Algebra.Ring.Real` (133 lines; 12 definitions/instances, 7 results; Johannes Hölzl, Mario Carneiro)

### 99.64 Additive characters of topological monoids

*Source:* `Mathlib.Topology.Algebra.Monoid.AddChar` (26 lines; 0 definitions/instances, 1 results; David Loeffler)

### 99.65 The topological abelianization of a group.

*Source:* `Mathlib.Topology.Algebra.Group.TopologicalAbelianization` (62 lines; 3 definitions/instances, 0 results; María Inés de Frutos-Fernández)

### 99.66 Localization of topological rings

*Source:* `Mathlib.Topology.Algebra.Localization` (40 lines; 3 definitions/instances, 0 results; María Inés de Frutos-Fernández)

### 99.67 Continuity of the functoriality of `X → M` when `X` is finite

*Source:* `Mathlib.Topology.Algebra.Monoid.FunOnFinite` (40 lines; 0 definitions/instances, 2 results; Joël Riou)

### 99.68 Topological torsors of groups

*Source:* `Mathlib.Topology.Algebra.Group.Torsor` (178 lines; 10 definitions/instances, 7 results; Attila Gáspár)

### 99.69 Add Torsor

*Source:* `Mathlib.Topology.Algebra.Group.AddTorsor` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 99.70 Topology on the quotient group

*Source:* `Mathlib.Topology.Algebra.Group.Quotient` (167 lines; 10 definitions/instances, 11 results; Johannes Hölzl, Mario Carneiro, Patrick Massot, Yury Kudryashov)

### 99.71 Infinite sums in extended nonnegative reals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ENNReal` (671 lines; 0 definitions/instances, 107 results; Johannes Hölzl, Edward van de Meent)

### 99.72 Infinite sum in the reals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Real` (136 lines; 0 definitions/instances, 18 results; Sébastien Gouëzel, Yury Kudryashov)

### 99.73 Open subgroups of a topological group

*Source:* `Mathlib.Topology.Algebra.OpenSubgroup` (652 lines; 38 definitions/instances, 46 results; Johan Commelin, Nailin Guan, Yi Song, Xuchun Li)

- 99.73.1 Open normal subgroups of a topological group
- 99.73.2 Existence of an open subgroup in any clopen neighborhood of the neutral element

### 99.74 Ideals and quotients of topological rings

*Source:* `Mathlib.Topology.Algebra.Ring.Ideal` (98 lines; 5 definitions/instances, 6 results; Patrick Massot)

### 99.75 Nonarchimedean Topology

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Basic` (136 lines; 6 definitions/instances, 5 results; Kevin Buzzard, Johan Commelin, Ashwin Iyengar, Patrick Massot)

### 99.76 Proper group action

*Source:* `Mathlib.Topology.Algebra.ProperAction.Basic` (304 lines; 9 definitions/instances, 8 results; Anatole Dedeker, Etienne Marion, Florestan Martin-Baillon, Vincent Guirardel) · *cites* [bourbaki1966]

### 99.77 Total separatedness of nonarchimedean groups

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.TotallyDisconnected` (63 lines; 1 definitions/instances, 1 results; Jou Glasheen, Kevin Buzzard, David Loeffler, Yongle Hu, Johan Commelin) · *cites* [gouvea1997]

### 99.78 Topological properties of affine spaces and maps

*Source:* `Mathlib.Topology.Algebra.Affine` (166 lines; 0 definitions/instances, 18 results; Frédéric Dupuis, Attila Gáspár)

### 99.79 Closed subgroups of a topological group

*Source:* `Mathlib.Topology.Algebra.Group.ClosedSubgroup` (117 lines; 9 definitions/instances, 3 results; Nailin Guan)

- 99.79.1 Main definitions and results

### 99.80 Behaviour at infinity of polynomial and rational functions

*Source:* `Mathlib.Topology.Algebra.Order.Polynomial` (284 lines; 0 definitions/instances, 35 results; Anatole Dedecker, Devon Tuma, Artie Khovanov)

### 99.81 Properly discontinuous actions of subgroups

*Source:* `Mathlib.Topology.Algebra.Group.DiscontinuousSubgroup` (97 lines; 1 definitions/instances, 5 results; David Loeffler)

### 99.82 The action underlying a topological torsor is proper.

*Source:* `Mathlib.Topology.Algebra.ProperAction.Torsor` (34 lines; 1 definitions/instances, 0 results; Anatole Dedecker)

### 99.83 Uniform structure on topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.Basic` (764 lines; 11 definitions/instances, 45 results; Patrick Massot, Johannes Hölzl) · *cites* [bourbaki1966b]

### 99.84 Add Torsor

*Source:* `Mathlib.Topology.Algebra.ProperAction.AddTorsor` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 99.85 When a proper action is properly discontinuous

*Source:* `Mathlib.Topology.Algebra.ProperAction.CompactlyGenerated` (102 lines; 0 definitions/instances, 2 results; Etienne Marion)

### 99.86 Existence of an open normal subgroup in any clopen neighborhood of the neutral element

*Source:* `Mathlib.Topology.Algebra.ClopenNhdofOne` (92 lines; 0 definitions/instances, 3 results; Nailin Guan, Yi Song, Xuchun Li, Bryan Wang)

### 99.87 Discrete subgroups of topological groups

*Source:* `Mathlib.Topology.Algebra.IsUniformGroup.DiscreteSubgroup` (87 lines; 1 definitions/instances, 5 results; David Loeffler)

### 99.88 Theory of topological modules

*Source:* `Mathlib.Topology.Algebra.Module.Basic` (364 lines; 11 definitions/instances, 26 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 99.89 Group and ring filter bases

*Source:* `Mathlib.Topology.Algebra.FilterBasis` (425 lines; 19 definitions/instances, 21 results; Patrick Massot) · *cites* [bourbaki1966]

- 99.89.1 Main definitions and results

### 99.90 Non-unital topological (sub)algebras

*Source:* `Mathlib.Topology.Algebra.NonUnitalAlgebra` (189 lines; 12 definitions/instances, 13 results; Jireh Loreaux)

### 99.91 Uniform properties of neighborhood bases in topological algebra

*Source:* `Mathlib.Topology.Algebra.UniformFilterBasis` (57 lines; 1 definitions/instances, 2 results; Patrick Massot)

### 99.92 Short exact sequences of topological groups

*Source:* `Mathlib.Topology.Algebra.Group.Extension` (59 lines; 2 definitions/instances, 1 results; Thomas Browning)

### 99.93 Compact submodules

*Source:* `Mathlib.Topology.Algebra.Module.Compact` (49 lines; 1 definitions/instances, 3 results; Andrew Yang)

### 99.94 Linear topologies on modules and rings

*Source:* `Mathlib.Topology.Algebra.LinearTopology` (356 lines; 3 definitions/instances, 21 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández, Anatole Dedecker) · *cites* [bourbaki1981], [kaplansky_topological_1947]

- 99.94.1 Main definitions and statements
- 99.94.2 Notes on the implementation

### 99.95 Continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Basic` (1167 lines; 70 definitions/instances, 114 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 99.95.1 Properties that hold for non-necessarily commutative semirings.

### 99.96 Extension of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Extend` (72 lines; 1 definitions/instances, 3 results; Zhouhang Zhou, Moritz Doll)

### 99.97 Continuous linear maps on products and Pi types

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.PiProd` (445 lines; 15 definitions/instances, 51 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 99.97.1 Properties that hold for non-necessarily commutative semirings.

### 99.98 Restrictions of continuous linear maps to submodules

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Restrict` (233 lines; 6 definitions/instances, 29 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 99.99 Restriction of scalars for continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.RestrictScalars` (98 lines; 2 definitions/instances, 9 results; Sébastien Gouëzel, Yury Kudryashov)

### 99.100 Algebraic operations on `SeparationQuotient`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Basic` (439 lines; 67 definitions/instances, 11 results; Yury Kudryashov)

### 99.101 Positive continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Positive` (239 lines; 17 definitions/instances, 25 results; Jireh Loreaux)

### 99.102 Linear Map Pi Prod

*Source:* `Mathlib.Topology.Algebra.Module.LinearMapPiProd` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 99.103 Continuous perfect pairings

*Source:* `Mathlib.Topology.Algebra.Module.PerfectPairing` (81 lines; 3 definitions/instances, 3 results; Yaël Dillies, Andrew Yang)

### 99.104 Neighborhood bases for non-archimedean rings and modules

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Bases` (394 lines; 12 definitions/instances, 10 results; Patrick Massot)

### 99.105 Lift of `MonoidHom M N` to `MonoidHom (SeparationQuotient M) N`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Hom` (47 lines; 1 definitions/instances, 1 results; Yoh Tanimoto)

### 99.106 Continuous linear maps and quotient topological modules

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Quotient` (86 lines; 2 definitions/instances, 8 results; Anatole Dedecker, Sharvil Kesarwani)

### 99.107 Continuous linear equivalences

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Basic` (909 lines; 37 definitions/instances, 107 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

- 99.107.1 Automorphisms as continuous linear equivalences and as units of the ring of endomorphisms
- 99.107.2 Units of a ring as linear automorphisms

### 99.108 Infinite sums in topological vector spaces

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Module` (259 lines; 2 definitions/instances, 22 results; Heather Macbeth, Yury Kudryashov, Frédéric Dupuis)

### 99.109 Invertibility of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Invertible` (251 lines; 2 definitions/instances, 33 results; Sébastien Gouëzel)

### 99.110 Continuous linear equivalences on (dependent) product types

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Pi` (172 lines; 10 definitions/instances, 4 results; Kevin Buzzard)

### 99.111 Continuous linear equivalences on products of topological modules

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Prod` (185 lines; 6 definitions/instances, 20 results; Michael Rothgang)

### 99.112 Continuous linear equivalences involving submodules

*Source:* `Mathlib.Topology.Algebra.Module.Equiv.Submodule` (120 lines; 5 definitions/instances, 7 results; Yury Kudryashov)

### 99.113 Non-unital topological star (sub)algebras

*Source:* `Mathlib.Topology.Algebra.NonUnitalStarAlgebra` (202 lines; 11 definitions/instances, 15 results; Jireh Loreaux)

### 99.114 Idempotent continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.ContinuousLinearMap.Idempotent` (111 lines; 0 definitions/instances, 7 results; Monica Omar)

### 99.115 Weak topologies on modules

*Source:* `Mathlib.Topology.Algebra.Module.IsWeak` (180 lines; 3 definitions/instances, 11 results; Jireh Loreaux)

### 99.116 Topologically nilpotent elements

*Source:* `Mathlib.Topology.Algebra.TopologicallyNilpotent` (154 lines; 2 definitions/instances, 11 results; Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 99.117 Partially defined linear operators over topological vector spaces

*Source:* `Mathlib.Topology.Algebra.Module.LinearPMap` (227 lines; 4 definitions/instances, 17 results; Moritz Doll)

- 99.117.1 Closed and closable operators
- 99.117.2 The core of a linear operator
- 99.117.3 Topological properties of the inverse

### 99.118 Weak dual topology

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.WeakBilin` (199 lines; 12 definitions/instances, 8 results; Kalle Kytölä, Moritz Doll) · *cites* [schaefer1966]

### 99.119 Completion of continuous (semi-)linear maps:

*Source:* `Mathlib.Topology.Algebra.LinearMapCompletion` (118 lines; 3 definitions/instances, 10 results; Gregory Wickham)

### 99.120 Equiv

*Source:* `Mathlib.Topology.Algebra.Module.Equiv` (9 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 99.121 Weak dual topology

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.WeakDual` (367 lines; 27 definitions/instances, 27 results; Kalle Kytölä, Moritz Doll) · *cites* [schaefer1966]

### 99.122 The star operation, bundled as a continuous star-linear equiv

*Source:* `Mathlib.Topology.Algebra.Module.Star` (126 lines; 5 definitions/instances, 9 results; Eric Wieser, Frédéric Dupuis)

### 99.123 Closed submodules of a topological module

*Source:* `Mathlib.Topology.Algebra.Module.ClosedSubmodule` (387 lines; 24 definitions/instances, 54 results; Yaël Dillies)

### 99.124 Continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Basic` (722 lines; 47 definitions/instances, 49 results; Sébastien Gouëzel)

### 99.125 Transfer topological algebraic structures across `AddEquiv`s or `ContinuousLinearEquiv`s

*Source:* `Mathlib.Topology.Algebra.Module.TransferInstance` (115 lines; 2 definitions/instances, 3 results; Michael Rothgang)

### 99.126 Linear Map

*Source:* `Mathlib.Topology.Algebra.Module.LinearMap` (10 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 99.127 Topological complements of submodules

*Source:* `Mathlib.Topology.Algebra.Module.Complement` (559 lines; 8 definitions/instances, 78 results; Anatole Dedecker, Sharvil Kesarwani)

### 99.128 Continuous affine maps.

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineMap` (608 lines; 29 definitions/instances, 78 results; Oliver Nash)

### 99.129 Continuous affine equivalences

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineEquiv` (453 lines; 21 definitions/instances, 63 results; Michael Rothgang)

### 99.130 Discrete Convolution

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.DiscreteConvolution` (416 lines; 6 definitions/instances, 28 results; Fengyang Wang)

- 99.130.1 Design
- 99.130.2 Multiplication Fiber
- 99.130.3 Convolution Definition and Existence
- 99.130.4 Finite Multiplication Fibers
- 99.130.5 Commutativity
- 99.130.6 Convolution with Multiplication

### 99.131 Separation quotient is a finite module

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.FiniteDimensional` (28 lines; 1 definitions/instances, 0 results; Yury Kudryashov)

### 99.132 Topology of affine subspaces.

*Source:* `Mathlib.Topology.Algebra.AffineSubspace` (108 lines; 4 definitions/instances, 6 results; Joseph Myers)

### 99.133 Multivariate polynomials and continuity

*Source:* `Mathlib.Topology.Algebra.MvPolynomial` (33 lines; 0 definitions/instances, 1 results; Ruben Van de Velde)

### 99.134 Completion of topological rings:

*Source:* `Mathlib.Topology.Algebra.UniformRing` (308 lines; 15 definitions/instances, 15 results; Patrick Massot, Johannes Hölzl)

### 99.135 Completion of topological fields

*Source:* `Mathlib.Topology.Algebra.UniformField` (215 lines; 8 definitions/instances, 5 results; Patrick Massot)

### 99.136 Continuous actions related to intermediate fields

*Source:* `Mathlib.Topology.Algebra.IntermediateField` (37 lines; 2 definitions/instances, 0 results; Jiedong Jiang)

### 99.137 The completion of a nonarchimedean additive group

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.Completion` (74 lines; 2 definitions/instances, 0 results; Mitchell Lee)

### 99.138 Topological properties of the unitary (sub)group

*Source:* `Mathlib.Topology.Algebra.Star.Unitary` (36 lines; 3 definitions/instances, 1 results; Jireh Loreaux, Bhavik Mehta)

### 99.139 Infinite sums and products in nonarchimedean abelian groups

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Nonarchimedean` (149 lines; 0 definitions/instances, 8 results; Mitchell Lee)

### 99.140 Faithfulness of Scalar Multiplication on Completions

*Source:* `Mathlib.Topology.Algebra.UniformFaithfulSMul` (31 lines; 1 definitions/instances, 0 results; Jiedong Jiang)

### 99.141 Topological (sub)algebras

*Source:* `Mathlib.Topology.Algebra.Algebra` (715 lines; 41 definitions/instances, 80 results; Kim Morrison, Antoine Chambert-Loir, María Inés de Frutos-Fernández)

### 99.142 Isomorphisms of topological algebras

*Source:* `Mathlib.Topology.Algebra.Algebra.Equiv` (372 lines; 13 definitions/instances, 62 results; Salvatore Mercuri)

### 99.143 The compact-open topology on continuous monoid morphisms.

*Source:* `Mathlib.Topology.Algebra.Group.CompactOpen` (222 lines; 8 definitions/instances, 11 results; Thomas Browning, Nailin Guan)

### 99.144 Continuous alternating multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Alternating.Basic` (679 lines; 40 definitions/instances, 56 results; Yury Kudryashov, Heather Macbeth, Sébastien Gouëzel)

### 99.145 Algebraic operations on `SeparationQuotient`

*Source:* `Mathlib.Topology.Algebra.SeparationQuotient.Section` (100 lines; 1 definitions/instances, 10 results; Yury Kudryashov)

### 99.146 Infinite sums and products in topological fields

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.Field` (42 lines; 0 definitions/instances, 3 results; Bhavik Mehta)

### 99.147 Topological star (sub)algebras

*Source:* `Mathlib.Topology.Algebra.StarSubalgebra` (282 lines; 10 definitions/instances, 24 results; Jireh Loreaux)

### 99.148 Sums over symmetric integer intervals

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.ConditionalInt` (190 lines; 12 definitions/instances, 10 results; Chris Birkbeck)

### 99.149 Character space of a topological algebra

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.CharacterSpace` (233 lines; 11 definitions/instances, 10 results; Frédéric Dupuis)

### 99.150 Adic topology

*Source:* `Mathlib.Topology.Algebra.Nonarchimedean.AdicTopology` (305 lines; 13 definitions/instances, 13 results; Patrick Massot)

- 99.150.1 Main definitions and results

### 99.151 The kernel of a linear function is closed or dense

*Source:* `Mathlib.Topology.Algebra.Module.Simple` (40 lines; 0 definitions/instances, 1 results; Anatole Dedecker)

### 99.152 A "module topology" for modules over a topological ring

*Source:* `Mathlib.Topology.Algebra.Module.ModuleTopology` (706 lines; 10 definitions/instances, 29 results; Kevin Buzzard, Will Sawin)

- 99.152.1 Mathematical details

### 99.153 Locally convex topological modules

*Source:* `Mathlib.Topology.Algebra.Module.LocallyConvex` (268 lines; 6 definitions/instances, 17 results; Anatole Dedecker)

### 99.154 Topological monoids with open units

*Source:* `Mathlib.Topology.Algebra.IsOpenUnits` (121 lines; 6 definitions/instances, 1 results; Andrew Yang)

- 99.154.1 Units of products

### 99.155 Discreteness of subgroups in archimedean ordered groups

*Source:* `Mathlib.Topology.Algebra.Order.ArchimedeanDiscrete` (125 lines; 2 definitions/instances, 4 results; David Loeffler)

### 99.156 Algebraic facts about the topology of uniform convergence

*Source:* `Mathlib.Topology.Algebra.Module.UniformConvergence` (124 lines; 0 definitions/instances, 3 results; Anatole Dedecker) · *cites* [bourbaki1966], [bourbaki1987]

### 99.157 Images of (von Neumann) bounded sets under continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Bounded` (108 lines; 0 definitions/instances, 2 results; Yury Kudryashov)

### 99.158 Topologies of uniform convergence on the space of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.UniformConvergenceCLM` (663 lines; 27 definitions/instances, 32 results; Anatole Dedecker, Yury Kudryashov) · *cites* [bourbaki1987]

- 99.158.1 𝔖-Topologies
- 99.158.2 Continuous linear equivalences

### 99.159 Topology of compact convergence on the space of continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.CompactConvergenceCLM` (232 lines; 9 definitions/instances, 8 results; Anatole Dedecker, Yury Kudryashov, Moritz Doll) · *cites* [bourbaki1987]

- 99.159.1 Topology of compact convergence for continuous linear maps
- 99.159.2 Continuous linear equivalences

### 99.160 Vector spaces over nontrivially normed fields are perfect spaces

*Source:* `Mathlib.Topology.Algebra.Module.PerfectSpace` (38 lines; 1 definitions/instances, 1 results; Sébastien Gouëzel)

### 99.161 Topology of bounded convergence on the space of continuous linear map

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.ContinuousLinearMap` (636 lines; 24 definitions/instances, 42 results; Anatole Dedecker, Yury Kudryashov) · *cites* [bourbaki1987]

- 99.161.1 Topology of bounded convergence
- 99.161.2 Continuous linear equivalences

### 99.162 Topology of pointwise convergence on continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Module.Spaces.PointwiseConvergenceCLM` (195 lines; 11 definitions/instances, 8 results; Moritz Doll)

- 99.162.1 Topology of pointwise convergence

### 99.163 Topology on the space of continuous affine maps

*Source:* `Mathlib.Topology.Algebra.ContinuousAffineMap.Topology` (314 lines; 15 definitions/instances, 26 results; Attila Gáspár)

### 99.164 Topology on continuous multilinear maps

*Source:* `Mathlib.Topology.Algebra.Module.Multilinear.Topology` (498 lines; 19 definitions/instances, 27 results; Yury Kudryashov)

### 99.165 Topology on continuous alternating maps

*Source:* `Mathlib.Topology.Algebra.Module.Alternating.Topology` (418 lines; 21 definitions/instances, 23 results; Yury Kudryashov)

### 99.166 The quotient topology on projective space

*Source:* `Mathlib.Topology.Algebra.Projectivization` (90 lines; 1 definitions/instances, 7 results; Zayn Blore)

### 99.167 Cardinality of open subsets of vector spaces

*Source:* `Mathlib.Topology.Algebra.Module.Cardinality` (149 lines; 0 definitions/instances, 7 results; Sébastien Gouëzel)

### 99.168 A linear map which is locally an embedding is an embedding

*Source:* `Mathlib.Topology.Algebra.Module.EmbeddingOfLocal` (167 lines; 0 definitions/instances, 4 results; Anatole Dedecker) · *cites* [bourbaki2023]

### 99.169 Polynomials and limits

*Source:* `Mathlib.Topology.Algebra.Polynomial` (229 lines; 0 definitions/instances, 21 results; Robert Y. Lewis)

### 99.170 Category of Profinite Groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Basic` (413 lines; 33 definitions/instances, 18 results; Jujian Zhang, Nailin Guan, Yuyang Zhao)

- 99.170.1 Main definitions and results
- 99.170.2 Limits in the category of profinite groups

### 99.171 A profinite group is the projective limit of finite groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Limits` (189 lines; 10 definitions/instances, 4 results; Nailin Guan, Youle Fang, Jujian Zhang, Yuyang Zhao)

### 99.172 Intrinsic star operation on continuous linear maps

*Source:* `Mathlib.Topology.Algebra.Star.LinearMap` (102 lines; 4 definitions/instances, 11 results; Monica Omar)

### 99.173 Profinite completion of groups

*Source:* `Mathlib.Topology.Algebra.Category.ProfiniteGrp.Completion` (229 lines; 12 definitions/instances, 8 results; Adam Topaz)

### 99.174 Asymptotic cone of a set

*Source:* `Mathlib.Topology.Algebra.AsymptoticCone` (385 lines; 3 definitions/instances, 37 results; Attila Gáspár)

### 99.175 Pontryagin dual

*Source:* `Mathlib.Topology.Algebra.PontryaginDual` (145 lines; 8 definitions/instances, 6 results; Thomas Browning)

### 99.176 Differentiability of sum of functions

*Source:* `Mathlib.Topology.Algebra.InfiniteSum.TsumUniformlyOn` (117 lines; 0 definitions/instances, 6 results; Chris Birkbeck)

### 99.177 The determinant of a continuous linear map.

*Source:* `Mathlib.Topology.Algebra.Module.Determinant` (52 lines; 1 definitions/instances, 4 results; Jan-David Salchow, Sébastien Gouëzel, Jean Lo, Yury Kudryashov, Frédéric Dupuis,)

### 99.178 The topology on a valued ring

*Source:* `Mathlib.Topology.Algebra.Valued.ValuationTopology` (331 lines; 3 definitions/instances, 26 results; Patrick Massot)

### 99.179 The topology on a ring induced by a valuation

*Source:* `Mathlib.Topology.Algebra.ValuativeRel.ValuativeTopology` (489 lines; 7 definitions/instances, 36 results; Jiedong Jiang)

### 99.180 Valuative Relations as Valued

*Source:* `Mathlib.Topology.Algebra.Valued.ValuativeRel` (95 lines; 1 definitions/instances, 3 results; Yakov Pechersky)

- 99.180.1 Alternate constructors

### 99.181 Topological results for integer-valued rings

*Source:* `Mathlib.Topology.Algebra.Valued.WithZeroMulInt` (61 lines; 0 definitions/instances, 3 results; Salvatore Mercuri)

### 99.182 Completion of valuations

*Source:* `Mathlib.Topology.Algebra.ValuativeRel.Completion` (514 lines; 12 definitions/instances, 33 results; Patrick Massot, Jiedong Jiang, Edison Xie) · *cites* [bourbaki1989b]

### 99.183 Valued fields and their completions

*Source:* `Mathlib.Topology.Algebra.Valued.ValuedField` (557 lines; 11 definitions/instances, 13 results; Patrick Massot)

### 99.184 Topology on matrix groups

*Source:* `Mathlib.Topology.Algebra.Group.Matrix` (203 lines; 4 definitions/instances, 22 results; David Loeffler)

- 99.184.1 Topology of the general linear group
- 99.184.2 Topology of the special linear group
- 99.184.3 Mapping `SL(n, R)` to `GL(n, R)`
- 99.184.4 Shortcuts for the composite `SL(n, R) → GL(n, S)`

### 99.185 Finite-dimensional topological vector spaces over complete fields

*Source:* `Mathlib.Topology.Algebra.Module.FiniteDimension` (827 lines; 12 definitions/instances, 62 results; Sébastien Gouëzel, Anatole Dedecker)

- 99.185.1 Implementation detail

### 99.186 Continuous Perfect Pairing for `topDualPairing`

*Source:* `Mathlib.Topology.Algebra.Module.TopDualPairing` (50 lines; 1 definitions/instances, 0 results; Bjørn Solheim)

### 99.187 Building continuous bilinear maps in finite dimensions over complete fields

*Source:* `Mathlib.Topology.Algebra.Module.FiniteDimensionBilinear` (63 lines; 3 definitions/instances, 2 results; Patrick Massot, Michael Rothgang)

### 99.188 Correspondence between nontrivial nonarchimedean norms and rank one valuations

*Source:* `Mathlib.Topology.Algebra.Valued.NormedValued` (308 lines; 9 definitions/instances, 17 results; María Inés de Frutos-Fernández, Filippo A. E. Nuccio)

### 99.189 Ring topologised by a valuation

*Source:* `Mathlib.Topology.Algebra.Valued.WithVal` (667 lines; 59 definitions/instances, 81 results; Salvatore Mercuri)

### 99.190 Necessary and sufficient conditions for a locally compact valued field

*Source:* `Mathlib.Topology.Algebra.Valued.LocallyCompact` (350 lines; 0 definitions/instances, 23 results; Yakov Pechersky)

### 99.191 Compact Hausdorff Rings

*Source:* `Mathlib.Topology.Algebra.Ring.Compact` (144 lines; 2 definitions/instances, 9 results; Andrew Yang)


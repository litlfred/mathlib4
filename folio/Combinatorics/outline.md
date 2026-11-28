# Combinatorics — narrative outline

> Linearised from the import graph of `Mathlib/Combinatorics` at revision `c3e54ab` by `lean-library-ingest`. 192 modules, 7500 declarations (1726 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. The Katona circle method

### 1.1 The Katona circle method

*Source:* `Mathlib.Combinatorics.KatonaCircle` (128 lines; 5 definitions/instances, 6 results; Ching-Tsun Chou, Chris Wong, Yaël Dillies)

## 2. Undirected hypergraphs

### 2.1 Undirected hypergraphs

*Source:* `Mathlib.Combinatorics.Hypergraph.Basic` (301 lines; 13 definitions/instances, 35 results; Evan Spotte-Smith, Bhavik Mehta)

- 2.1.1 Vertex-Hyperedge Incidence
- 2.1.2 Vertex and Hyperedge Adjacency
- 2.1.3 Basic Hypergraph Definitions & Predicates

## 3. Combinatorial Designs

### 3.1 Combinatorial Designs

*Source:* `Mathlib.Combinatorics.Design.Defs` (154 lines; 7 definitions/instances, 10 results; Thomas Browning, Bhavik Mehta)

## 4. The Hales-Jewett theorem

### 4.1 The Hales-Jewett theorem

*Source:* `Mathlib.Combinatorics.HalesJewett` (516 lines; 22 definitions/instances, 27 results; David Wärn)

## 5. Young

### 5.1 Young diagrams

*Source:* `Mathlib.Combinatorics.Young.YoungDiagram` (485 lines; 20 definitions/instances, 49 results; Jake Levinson)

- 5.1.1 Rows and row lengths of Young diagrams.
- 5.1.2 Columns and column lengths of Young diagrams.
- 5.1.3 The list of row lengths of a Young diagram
- 5.1.4 Equivalence between Young diagrams and lists of natural numbers

### 5.2 Semistandard Young tableaux

*Source:* `Mathlib.Combinatorics.Young.SemistandardTableau` (147 lines; 5 definitions/instances, 10 results; Jake Levinson)

## 6. Tiles for tilings

### 6.1 Tiles for tilings

*Source:* `Mathlib.Combinatorics.Tiling.Tile` (281 lines; 14 definitions/instances, 22 results; Joseph Myers) · *cites* [GrunbaumShephard1987], [GoodmanStrauss2000], [GreenfeldTao2024]

## 7. Colexicographic order

### 7.1 Colexicographic order

*Source:* `Mathlib.Combinatorics.Colex` (551 lines; 11 definitions/instances, 58 results; Bhavik Mehta, Alena Gusakov, Yaël Dillies)

- 7.1.1 See also
- 7.1.2 Initial segments
- 7.1.3 Colex on `ℕ`

## 8. Hindman's theorem on finite sums

### 8.1 Hindman's theorem on finite sums

*Source:* `Mathlib.Combinatorics.Hindman` (277 lines; 4 definitions/instances, 12 results; David Wärn)

## 9. Combinatorial compactness and the Rado selection lemma

### 9.1 Combinatorial compactness and the Rado selection lemma

*Source:* `Mathlib.Combinatorics.Compactness` (132 lines; 0 definitions/instances, 4 results; Bhavik Mehta)

## 10. Schnirelmann density

### 10.1 Schnirelmann density

*Source:* `Mathlib.Combinatorics.Schnirelmann` (324 lines; 1 definitions/instances, 28 results; Yaël Dillies, Bhavik Mehta, Doga Can Sertbas) · *cites* [ruzsa2009]

## 11. General-Valued Constraint Satisfaction Problems

### 11.1 General-Valued Constraint Satisfaction Problems

*Source:* `Mathlib.Combinatorics.Optimization.ValuedCSP` (183 lines; 16 definitions/instances, 3 results; Martin Dvorak) · *cites* [cohen2012]

## 12. Matroid

### 12.1 Matroid Rule Set

*Source:* `Mathlib.Combinatorics.Matroid.Init` (24 lines; 0 definitions/instances, 0 results; Peter Nelson)

### 12.2 Matroids

*Source:* `Mathlib.Combinatorics.Matroid.Basic` (1143 lines; 20 definitions/instances, 154 results; Peter Nelson) · *cites* [oxley2011], [bruhnDiestelKriesellPendavinghWollan2013], [bowlerGeschke2015]

- 12.2.1 Finiteness
- 12.2.2 Cardinality
- 12.2.3 The ground `Set`

### 12.3 Matroid Independence and Basis axioms

*Source:* `Mathlib.Combinatorics.Matroid.IndepAxioms` (552 lines; 20 definitions/instances, 15 results; Peter Nelson)

### 12.4 Matroid Duality

*Source:* `Mathlib.Combinatorics.Matroid.Dual` (261 lines; 5 definitions/instances, 31 results; Peter Nelson)

### 12.5 Matroid Restriction

*Source:* `Mathlib.Combinatorics.Matroid.Minor.Restrict` (481 lines; 9 definitions/instances, 72 results; Peter Nelson)

- 12.5.1 `IsBasis` and `Base`

### 12.6 Some constructions of matroids

*Source:* `Mathlib.Combinatorics.Matroid.Constructions` (276 lines; 8 definitions/instances, 48 results; Peter Nelson)

### 12.7 Maps between matroids

*Source:* `Mathlib.Combinatorics.Matroid.Map` (720 lines; 32 definitions/instances, 68 results; Peter Nelson) · *cites* [oxley2011]

- 12.7.1 Notes

### 12.8 Matroid Closure

*Source:* `Mathlib.Combinatorics.Matroid.Closure` (1071 lines; 5 definitions/instances, 163 results; Peter Nelson)

- 12.8.1 Naming conventions

### 12.9 Sums of matroids

*Source:* `Mathlib.Combinatorics.Matroid.Sum` (307 lines; 5 definitions/instances, 25 results; Peter Nelson)

### 12.10 Matroid IsCircuits

*Source:* `Mathlib.Combinatorics.Matroid.Circuit` (774 lines; 4 definitions/instances, 88 results; Peter Nelson)

- 12.10.1 Independence and bases
- 12.10.2 Restriction
- 12.10.3 Fundamental IsCircuits
- 12.10.4 Dependence
- 12.10.5 Closure
- 12.10.6 Extensionality
- 12.10.7 Circuit Elimination
- 12.10.8 Finitary Matroids
- 12.10.9 IsCocircuits

### 12.11 Finite-rank sets

*Source:* `Mathlib.Combinatorics.Matroid.Rank.Finite` (206 lines; 1 definitions/instances, 38 results; Peter Nelson)

### 12.12 Matroid loops and coloops

*Source:* `Mathlib.Combinatorics.Matroid.Loop` (902 lines; 9 definitions/instances, 159 results; Peter Nelson)

- 12.12.1 Loops
- 12.12.2 Coloops

### 12.13 Matroid Deletion

*Source:* `Mathlib.Combinatorics.Matroid.Minor.Delete` (267 lines; 4 definitions/instances, 44 results; Peter Nelson)

- 12.13.1 Naming conventions
- 12.13.2 Deletion
- 12.13.3 Independence and Bases
- 12.13.4 Loops, circuits and closure
- 12.13.5 Finiteness

### 12.14 Matroid Contraction

*Source:* `Mathlib.Combinatorics.Matroid.Minor.Contract` (611 lines; 4 definitions/instances, 87 results; Peter Nelson)

- 12.14.1 Naming conventions
- 12.14.2 Independence and Coindependence
- 12.14.3 Bases
- 12.14.4 Finiteness
- 12.14.5 Loops and Coloops
- 12.14.6 Closure
- 12.14.7 Circuits
- 12.14.8 Commutativity

### 12.15 Matroid Minors

*Source:* `Mathlib.Combinatorics.Matroid.Minor.Order` (158 lines; 3 definitions/instances, 25 results; Peter Nelson)

- 12.15.1 Minors

### 12.16 `ℕ∞`-valued rank

*Source:* `Mathlib.Combinatorics.Matroid.Rank.ENat` (664 lines; 2 definitions/instances, 112 results; Peter Nelson)

- 12.16.1 Notes
- 12.16.2 Submodularity
- 12.16.3 Finiteness
- 12.16.4 Insertion
- 12.16.5 Independence
- 12.16.6 Singletons
- 12.16.7 Spanning Sets
- 12.16.8 Constructions
- 12.16.9 Duality

### 12.17 Cardinal-valued rank

*Source:* `Mathlib.Combinatorics.Matroid.Rank.Cardinal` (424 lines; 7 definitions/instances, 51 results; Peter Nelson, Junyan Xu)

- 12.17.1 Notes

## 13. Quiver

### 13.1 Quivers

*Source:* `Mathlib.Combinatorics.Quiver.Basic` (151 lines; 9 definitions/instances, 11 results; David Wärn, Kim Morrison)

### 13.2 Morphisms of quivers

*Source:* `Mathlib.Combinatorics.Quiver.Prefunctor` (130 lines; 4 definitions/instances, 11 results; David Wärn, Kim Morrison)

### 13.3 Subquiver

*Source:* `Mathlib.Combinatorics.Quiver.Subquiver` (81 lines; 11 definitions/instances, 0 results; David Wärn)

- 13.3.1 Wide subquivers

### 13.4 Pushing a quiver structure along a map

*Source:* `Mathlib.Combinatorics.Quiver.Push` (96 lines; 6 definitions/instances, 4 results; Rémi Bottinelli)

### 13.5 Paths in quivers

*Source:* `Mathlib.Combinatorics.Quiver.Path` (405 lines; 15 definitions/instances, 42 results; David Wärn, Kim Morrison, Matteo Cipollina, Runtian Zhou)

### 13.6 Rewriting arrows and paths along vertex equalities

*Source:* `Mathlib.Combinatorics.Quiver.Cast` (136 lines; 2 definitions/instances, 17 results; Antoine Labelle, Rémi Bottinelli)

- 13.6.1 Rewriting arrows along equalities of vertices
- 13.6.2 Rewriting paths along equalities of vertices

### 13.7 Symmetric

*Source:* `Mathlib.Combinatorics.Quiver.Symmetric` (241 lines; 20 definitions/instances, 12 results; David Wärn, Antoine Labelle, Rémi Bottinelli)

- 13.7.1 Symmetric quivers and arrow reversal

### 13.8 Connected Component

*Source:* `Mathlib.Combinatorics.Quiver.ConnectedComponent` (206 lines; 13 definitions/instances, 15 results; David Wärn, Matteo Cipollina)

- 13.8.1 Weakly and strongly connected components
- 13.8.2 Strongly connected components (directed connectivity)

### 13.9 Single-object quiver

*Source:* `Mathlib.Combinatorics.Quiver.SingleObj` (144 lines; 10 definitions/instances, 11 results; Antoine Labelle)

### 13.10 Path Decomposition and Boundary Crossing

*Source:* `Mathlib.Combinatorics.Quiver.Path.Decomposition` (64 lines; 0 definitions/instances, 2 results; Matteo Cipollina)

### 13.11 Arborescences

*Source:* `Mathlib.Combinatorics.Quiver.Arborescence` (136 lines; 8 definitions/instances, 1 results; David Wärn)

### 13.12 Path weights in a Quiver

*Source:* `Mathlib.Combinatorics.Quiver.Path.Weight` (141 lines; 3 definitions/instances, 10 results; Matteo Cipollina)

### 13.13 Path Vertices

*Source:* `Mathlib.Combinatorics.Quiver.Path.Vertices` (250 lines; 2 definitions/instances, 27 results; Matteo Cipollina)

- 13.13.1 Path vertices decomposition

### 13.14 Covering

*Source:* `Mathlib.Combinatorics.Quiver.Covering` (308 lines; 13 definitions/instances, 22 results; Antoine Labelle, Rémi Bottinelli)

### 13.15 Schreier Graphs

*Source:* `Mathlib.Combinatorics.Quiver.Schreier` (297 lines; 10 definitions/instances, 11 results; Runtian Zhou) · *cites* [Vorobets2012]

- 13.15.1 Examples
- 13.15.2 Schreier graphs for group actions
- 13.15.3 Word evaluation
- 13.15.4 Reachability in symmetrified Schreier graphs

### 13.16 Reflexive Quivers

*Source:* `Mathlib.Combinatorics.Quiver.ReflQuiver` (172 lines; 9 definitions/instances, 14 results; Mario Carneiro, Emily Riehl)

## 14. Hall

### 14.1 Hall's Marriage Theorem for finite index types

*Source:* `Mathlib.Combinatorics.Hall.Finite` (255 lines; 0 definitions/instances, 7 results; Alena Gusakov, Bhavik Mehta, Kyle Miller) · *cites* [Gusakov2021]

### 14.2 Hall's Marriage Theorem

*Source:* `Mathlib.Combinatorics.Hall.Basic` (210 lines; 5 definitions/instances, 4 results; Alena Gusakov, Bhavik Mehta, Kyle Miller) · *cites* [Hall1935], [Halpern1966]

## 15. Alon's Combinatorial Nullstellensatz

### 15.1 Alon's Combinatorial Nullstellensatz

*Source:* `Mathlib.Combinatorics.Nullstellensatz` (279 lines; 1 definitions/instances, 6 results; Antoine Chambert-Loir) · *cites* [Alon_1999], [Rote_2023]

## 16. Derangements

### 16.1 Derangements on types

*Source:* `Mathlib.Combinatorics.Derangements.Basic` (195 lines; 7 definitions/instances, 4 results; Henry Swanson)

### 16.2 Derangements on fintypes

*Source:* `Mathlib.Combinatorics.Derangements.Finite` (121 lines; 2 definitions/instances, 9 results; Henry Swanson)

### 16.3 Derangement exponential series

*Source:* `Mathlib.Combinatorics.Derangements.Exponential` (59 lines; 0 definitions/instances, 1 results; Henry Swanson, Patrick Massot)

## 17. Configurations of Points and lines

### 17.1 Configurations of Points and lines

*Source:* `Mathlib.Combinatorics.Configuration` (533 lines; 21 definitions/instances, 26 results; Thomas Browning)

## 18. Enumerative

### 18.1 Pentagonal numbers

*Source:* `Mathlib.Combinatorics.Enumerative.Pentagonal.Basic` (73 lines; 1 definitions/instances, 11 results; Weiyi Wang)

### 18.2 Pentagonal

*Source:* `Mathlib.Combinatorics.Enumerative.Pentagonal` (11 lines; 0 definitions/instances, 0 results; Weiyi Wang)

> ⚠ no module docstring — this section has no source narrative to start from.

### 18.3 Stirling Numbers

*Source:* `Mathlib.Combinatorics.Enumerative.Stirling` (199 lines; 2 definitions/instances, 21 results; Beibei Xiong, Yu Shao, Weijie Jiang, Zhengfeng Yang) · *cites* [knuth1997]

- 18.3.1 The Stirling numbers of the first kind
- 18.3.2 The Stirling numbers of the second kind

### 18.4 Double counting

*Source:* `Mathlib.Combinatorics.Enumerative.DoubleCounting` (233 lines; 2 definitions/instances, 22 results; Yaël Dillies)

- 18.4.1 Bipartite graphs
- 18.4.2 Bipartite graph

### 18.5 Incidence algebras

*Source:* `Mathlib.Combinatorics.Enumerative.IncidenceAlgebra` (662 lines; 32 definitions/instances, 54 results; Alex J. Best, Yaël Dillies) · *cites* [aigner1997], [jacobson1974], [spiegel_odonnell1997], [kung_rota_yan2009]

- 18.5.1 Additive and multiplicative structure
- 18.5.2 Scalar multiplication between incidence algebras
- 18.5.3 The Lambda function
- 18.5.4 The Zeta and Möbius functions

### 18.6 Inclusion-exclusion principle

*Source:* `Mathlib.Combinatorics.Enumerative.InclusionExclusion` (188 lines; 0 definitions/instances, 7 results; Yaël Dillies)

### 18.7 Compositions

*Source:* `Mathlib.Combinatorics.Enumerative.Composition` (1036 lines; 33 definitions/instances, 104 results; Sébastien Gouëzel)

- 18.7.1 Main functions
- 18.7.2 The composition `Composition.ones`
- 18.7.3 The composition `Composition.single`
- 18.7.4 Splitting a list
- 18.7.5 Compositions as sets
- 18.7.6 Equivalence between compositions and compositions as sets

### 18.8 Schröder numbers

*Source:* `Mathlib.Combinatorics.Enumerative.Schroder` (125 lines; 2 definitions/instances, 10 results; Weijie Jiang)

### 18.9 Catalan numbers

*Source:* `Mathlib.Combinatorics.Enumerative.Catalan.Basic` (134 lines; 2 definitions/instances, 10 results; Julian Kuelshammer)

### 18.10 Tree

*Source:* `Mathlib.Combinatorics.Enumerative.Catalan.Tree` (86 lines; 3 definitions/instances, 6 results; Julian Kuelshammer)

### 18.11 Dyck words

*Source:* `Mathlib.Combinatorics.Enumerative.DyckWord` (573 lines; 23 definitions/instances, 42 results; Jeremy Tan)

### 18.12 Partitions

*Source:* `Mathlib.Combinatorics.Enumerative.Partition.Basic` (261 lines; 18 definitions/instances, 14 results; Bhavik Mehta)

- 18.12.1 Main functions

### 18.13 Young diagram of a partition

*Source:* `Mathlib.Combinatorics.Enumerative.Partition.YoungDiagram` (88 lines; 4 definitions/instances, 5 results; Kevin Gomez)

### 18.14 Bell numbers for multisets

*Source:* `Mathlib.Combinatorics.Enumerative.Bell` (287 lines; 4 definitions/instances, 20 results; Antoine Chambert-Loir, María-Inés de Frutos—Fernández, Yu Shao, Beibei Xiong, Weijie Jiang,)

### 18.15 Pentagonal number theorem

*Source:* `Mathlib.Combinatorics.Enumerative.Pentagonal.Ring` (168 lines; 2 definitions/instances, 5 results; Weiyi Wang)

- 18.15.1 Declarations

### 18.16 Generating functions for partitions

*Source:* `Mathlib.Combinatorics.Enumerative.Partition.GenFun` (198 lines; 1 definitions/instances, 10 results; Weiyi Wang)

### 18.17 Glaisher's theorem

*Source:* `Mathlib.Combinatorics.Enumerative.Partition.Glaisher` (166 lines; 0 definitions/instances, 10 results; Weiyi Wang)

- 18.17.1 Proof outline

### 18.18 Pentagonal number theorem for power series

*Source:* `Mathlib.Combinatorics.Enumerative.Pentagonal.PowerSeries` (196 lines; 1 definitions/instances, 16 results; Weiyi Wang)

### 18.19 Euler function and pentagonal number theorem

*Source:* `Mathlib.Combinatorics.Enumerative.Pentagonal.EulerFunction` (155 lines; 1 definitions/instances, 12 results; Weiyi Wang)

## 19. Pigeonhole principles

### 19.1 Pigeonhole principles

*Source:* `Mathlib.Combinatorics.Pigeonhole` (464 lines; 0 definitions/instances, 30 results; Kyle Miller, Yury Kudryashov)

- 19.1.1 See also
- 19.1.2 The pigeonhole principles on `Finset`s, pigeons counted by weight
- 19.1.3 The pigeonhole principles on `Finset`s, pigeons counted by heads
- 19.1.4 The pigeonhole principles on `Fintypes`s, pigeons counted by weight

## 20. Set Family

### 20.1 Intersecting families

*Source:* `Mathlib.Combinatorics.SetFamily.Intersecting` (246 lines; 2 definitions/instances, 24 results; Yaël Dillies) · *cites* [kleitman1966]

- 20.1.1 `L`-intersecting families

### 20.2 Down-compressions

*Source:* `Mathlib.Combinatorics.SetFamily.Compression.Down` (273 lines; 3 definitions/instances, 24 results; Yaël Dillies)

### 20.3 Harris-Kleitman inequality

*Source:* `Mathlib.Combinatorics.SetFamily.HarrisKleitman` (125 lines; 0 definitions/instances, 8 results; Yaël Dillies) · *cites* [kleitman1966]

### 20.4 Kleitman's bound on the size of intersecting families

*Source:* `Mathlib.Combinatorics.SetFamily.Kleitman` (89 lines; 0 definitions/instances, 1 results; Yaël Dillies) · *cites* [kleitman1966]

### 20.5 Shattering families

*Source:* `Mathlib.Combinatorics.SetFamily.Shatter` (204 lines; 4 definitions/instances, 26 results; Yaël Dillies)

- 20.5.1 Vapnik-Chervonenkis dimension

### 20.6 Assouad's dual VC bound

*Source:* `Mathlib.Combinatorics.SetFamily.DualVC` (174 lines; 3 definitions/instances, 6 results; Dhruv Gupta) · *cites* [assouad1983], [matousek2002]

### 20.7 The Ahlswede-Zhang identity

*Source:* `Mathlib.Combinatorics.SetFamily.AhlswedeZhang` (436 lines; 4 definitions/instances, 45 results; Yaël Dillies, Vladimir Ivanov)

- 20.7.1 Truncated supremum, truncated infimum

### 20.8 Shadows

*Source:* `Mathlib.Combinatorics.SetFamily.Shadow` (318 lines; 2 definitions/instances, 33 results; Bhavik Mehta, Alena Gusakov, Yaël Dillies)

### 20.9 UV-compressions

*Source:* `Mathlib.Combinatorics.SetFamily.Compression.UV` (402 lines; 3 definitions/instances, 26 results; Yaël Dillies, Bhavik Mehta)

- 20.9.1 Notes
- 20.9.2 UV-compression in generalized Boolean algebras
- 20.9.3 UV-compression on finsets

### 20.10 Lubell-Yamamoto-Meshalkin inequality and Sperner's theorem

*Source:* `Mathlib.Combinatorics.SetFamily.LYM` (250 lines; 1 definitions/instances, 12 results; Bhavik Mehta, Alena Gusakov, Yaël Dillies)

- 20.10.1 Local LYM inequality
- 20.10.2 LYM inequality
- 20.10.3 Sperner's theorem

### 20.11 Kruskal-Katona theorem

*Source:* `Mathlib.Combinatorics.SetFamily.KruskalKatona` (391 lines; 3 definitions/instances, 11 results; Bhavik Mehta, Yaël Dillies)

### 20.12 The four functions theorem and corollaries

*Source:* `Mathlib.Combinatorics.SetFamily.FourFunctions` (402 lines; 1 definitions/instances, 19 results; Yaël Dillies) · *cites* [Graham1983]

## 21. Simple Graph

### 21.1 Equitabilising a partition

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Equitabilise` (209 lines; 1 definitions/instances, 8 results; Yaël Dillies, Bhavik Mehta)

### 21.2 SimpleGraph Rule Set

*Source:* `Mathlib.Combinatorics.SimpleGraph.Init` (24 lines; 0 definitions/instances, 0 results; Jannis Limperg)

### 21.3 Simple graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Basic` (1178 lines; 53 definitions/instances, 164 results; Aaron Anderson, Jalex Stark, Kyle Miller, Alena Gusakov, Hunter Monroe)

- 21.3.1 Incidence set

### 21.4 Cayley

*Source:* `Mathlib.Combinatorics.SimpleGraph.Cayley` (152 lines; 3 definitions/instances, 15 results; Edward van de Meent)

- 21.4.1 Definition of Cayley graphs

### 21.5 Darts in graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Dart` (166 lines; 8 definitions/instances, 21 results; Kyle Miller)

### 21.6 Walks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Basic` (579 lines; 16 definitions/instances, 99 results; Kyle Miller, Peter Nelson) · *cites* [Chou1994]

### 21.7 Maps between graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Maps` (930 lines; 55 definitions/instances, 126 results; Hunter Monroe, Kyle Miller)

- 21.7.1 Map and comap
- 21.7.2 Induced graphs
- 21.7.3 Homomorphisms, embeddings and isomorphisms

### 21.8 Traversing walks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Traversal` (293 lines; 5 definitions/instances, 47 results; Kyle Miller, Daniel Weber)

### 21.9 Operations on walks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Operations` (912 lines; 11 definitions/instances, 156 results; Kyle Miller, Pim Otte, Daniel Weber, Rida Hamadani)

### 21.10 Edge density

*Source:* `Mathlib.Combinatorics.SimpleGraph.Density` (402 lines; 5 definitions/instances, 51 results; Yaël Dillies, Bhavik Mehta)

- 21.10.1 Density of a relation
- 21.10.2 Density of a graph

### 21.11 Energy of a partition

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Energy` (67 lines; 1 definitions/instances, 3 results; Yaël Dillies, Bhavik Mehta)

### 21.12 Definitions for finite and locally finite graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Finite` (791 lines; 10 definitions/instances, 124 results; Aaron Anderson, Jalex Stark, Kyle Miller, Alena Gusakov)

- 21.12.1 Naming conventions
- 21.12.2 Finiteness at a vertex

### 21.13 Edge labelings

*Source:* `Mathlib.Combinatorics.SimpleGraph.Coloring.EdgeLabeling` (213 lines; 19 definitions/instances, 19 results; Bhavik Mehta, Olivia Röhrig)

### 21.14 Edge deletion

*Source:* `Mathlib.Combinatorics.SimpleGraph.DeleteEdges` (248 lines; 5 definitions/instances, 32 results; Aaron Anderson, Jalex Stark, Kyle Miller, Alena Gusakov, Hunter Monroe)

### 21.15 Graph uniformity and uniform partitions

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Uniform` (445 lines; 10 definitions/instances, 39 results; Yaël Dillies, Bhavik Mehta)

- 21.15.1 Graph uniformity
- 21.15.2 Uniform partitions
- 21.15.3 Equipartitions
- 21.15.4 Reduced graph

### 21.16 Subgraphs of a simple graph

*Source:* `Mathlib.Combinatorics.SimpleGraph.Subgraph` (1463 lines; 57 definitions/instances, 198 results; Hunter Monroe, Kyle Miller, Alena Gusakov)

- 21.16.1 Properties of `singletonSubgraph` and `subgraphOfAdj`
- 21.16.2 Subgraphs of subgraphs
- 21.16.3 Edge deletion
- 21.16.4 Induced subgraphs

### 21.17 Containment of graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Copy` (714 lines; 33 definitions/instances, 81 results; Yaël Dillies, Mitchell Horner)

- 21.17.1 Copies
- 21.17.2 Containment
- 21.17.3 Counting the copies
- 21.17.4 Killing a subgraph

### 21.18 Local graph operations

*Source:* `Mathlib.Combinatorics.SimpleGraph.Operations` (231 lines; 5 definitions/instances, 32 results; Jeremy Tan)

### 21.19 Extremal graph theory

*Source:* `Mathlib.Combinatorics.SimpleGraph.Extremal.Basic` (203 lines; 2 definitions/instances, 18 results; Mitchell Horner)

### 21.20 Incidence matrix of a simple graph

*Source:* `Mathlib.Combinatorics.SimpleGraph.IncMatrix` (183 lines; 1 definitions/instances, 15 results; Gabriel Moise, Yaël Dillies, Kyle Miller)

### 21.21 LineGraph

*Source:* `Mathlib.Combinatorics.SimpleGraph.LineGraph` (88 lines; 4 definitions/instances, 6 results; Bhavik Mehta, Snir Broshi)

### 21.22 Unit-distance graph embeddings

*Source:* `Mathlib.Combinatorics.SimpleGraph.UnitDistance.Basic` (79 lines; 6 definitions/instances, 0 results; Jeremy Tan) · *cites* [Frankl_2020], [hong2014]

### 21.23 Mapping walks between graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Maps` (311 lines; 6 definitions/instances, 45 results; Kyle Miller, Rémi Bottinelli, Yaël Dillies)

- 21.23.1 Mapping walks
- 21.23.2 Transferring between graphs
- 21.23.3 Inducing a walk
- 21.23.4 Deleting edges

### 21.24 Subwalks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Subwalks` (251 lines; 1 definitions/instances, 34 results; Rida Hamadani)

### 21.25 Decomposing walks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Decomp` (380 lines; 3 definitions/instances, 49 results; Kyle Miller, Pim Otte)

- 21.25.1 Walk decompositions

### 21.26 Chords of walks

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Chord` (102 lines; 2 definitions/instances, 10 results; Tianyi Zhao)

### 21.27 Trail, Path, and Cycle

*Source:* `Mathlib.Combinatorics.SimpleGraph.Paths` (1345 lines; 14 definitions/instances, 197 results; Kyle Miller) · *cites* [Chou1994]

- 21.27.1 Trails, paths, circuits, cycles
- 21.27.2 About paths
- 21.27.3 About cycles
- 21.27.4 Walk decompositions
- 21.27.5 Type of paths
- 21.27.6 Walks to paths
- 21.27.7 Mapping paths
- 21.27.8 Transferring between graphs
- 21.27.9 Inducing
- 21.27.10 Deleting edges

### 21.28 Counting walks of a given length

*Source:* `Mathlib.Combinatorics.SimpleGraph.Walk.Counting` (196 lines; 12 definitions/instances, 9 results; Kyle Miller)

### 21.29 Connected

*Source:* `Mathlib.Combinatorics.SimpleGraph.Connectivity.Connected` (1088 lines; 27 definitions/instances, 150 results; Kyle Miller)

- 21.29.1 `Reachable` and `Connected`
- 21.29.2 Bridge edges
- 21.29.3 2-reachability

### 21.30 Edge Connectivity

*Source:* `Mathlib.Combinatorics.SimpleGraph.Connectivity.EdgeConnectivity` (234 lines; 2 definitions/instances, 34 results; Youheng Luo)

- 21.30.1 2-reachability

### 21.31 Definition of cycle graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.CycleGraph` (197 lines; 4 definitions/instances, 25 results; Iván Renison, Bhavik Mehta)

### 21.32 Graph metric

*Source:* `Mathlib.Combinatorics.SimpleGraph.Metric` (462 lines; 3 definitions/instances, 70 results; Kyle Miller, Vincent Beffara, Rida Hamadani, Nelson Spence)

- 21.32.1 Metric
- 21.32.2 Ball

### 21.33 Definition of circulant graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Circulant` (69 lines; 2 definitions/instances, 4 results; Iván Renison, Bhavik Mehta)

### 21.34 Graph cliques

*Source:* `Mathlib.Combinatorics.SimpleGraph.Clique` (1137 lines; 22 definitions/instances, 151 results; Yaël Dillies, Bhavik Mehta)

- 21.34.1 Cliques
- 21.34.2 `n`-cliques
- 21.34.3 Graphs without cliques
- 21.34.4 Set of cliques
- 21.34.5 Clique number
- 21.34.6 Finset of cliques
- 21.34.7 Independent Sets
- 21.34.8 N-Independent sets
- 21.34.9 Graphs without independent sets
- 21.34.10 Set of independent sets
- 21.34.11 Independence Number
- 21.34.12 Finset of independent sets

### 21.35 Counting walks of a given length

*Source:* `Mathlib.Combinatorics.SimpleGraph.Connectivity.Finite` (132 lines; 6 definitions/instances, 6 results; Kyle Miller)

### 21.36 Connectivity of subgraphs and induced graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Connectivity.Subgraph` (735 lines; 9 definitions/instances, 92 results; Kyle Miller, Rémi Bottinelli)

- 21.36.1 Walks as subgraphs

### 21.37 Diameter of a simple graph

*Source:* `Mathlib.Combinatorics.SimpleGraph.Diam` (478 lines; 5 definitions/instances, 78 results; Rida Hamadani)

### 21.38 Trails and Eulerian trails

*Source:* `Mathlib.Combinatorics.SimpleGraph.Trails` (169 lines; 3 definitions/instances, 21 results; Kyle Miller)

### 21.39 Representation of components by a set of vertices

*Source:* `Mathlib.Combinatorics.SimpleGraph.Connectivity.Represents` (95 lines; 1 definitions/instances, 9 results; Pim Otte)

### 21.40 Hamiltonian Graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Hamiltonian` (434 lines; 6 definitions/instances, 67 results; Bhavik Mehta, Rishi Mehta, Linus Sommer, Yue Sun, Snir Broshi)

### 21.41 Vertex cover

*Source:* `Mathlib.Combinatorics.SimpleGraph.VertexCover` (202 lines; 2 definitions/instances, 26 results; Vlad Tsyrklevich)

### 21.42 Graph Coloring

*Source:* `Mathlib.Combinatorics.SimpleGraph.Coloring.Vertex` (631 lines; 21 definitions/instances, 74 results; Arthur Paulino, Kyle Miller)

- 21.42.1 Cliques
- 21.42.2 Isomorphisms

### 21.43 Triangles in graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Triangle.Basic` (286 lines; 5 definitions/instances, 22 results; Yaël Dillies, Bhavik Mehta)

### 21.44 Vertex Coloring

*Source:* `Mathlib.Combinatorics.SimpleGraph.Coloring.VertexColoring` (6 lines; 0 definitions/instances, 0 results)

> ⚠ no module docstring — this section has no source narrative to start from.

### 21.45 Graph partitions

*Source:* `Mathlib.Combinatorics.SimpleGraph.Partition` (155 lines; 8 definitions/instances, 5 results; Arthur Paulino, Kyle Miller)

### 21.46 Disjoint sum of graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Sum` (283 lines; 15 definitions/instances, 33 results; Iván Renison)

### 21.47 Construct a tripartite graph from its triangles

*Source:* `Mathlib.Combinatorics.SimpleGraph.Triangle.Tripartite` (257 lines; 8 definitions/instances, 27 results; Yaël Dillies, Bhavik Mehta)

### 21.48 Graph products

*Source:* `Mathlib.Combinatorics.SimpleGraph.Prod` (293 lines; 12 definitions/instances, 18 results; George Peter Banyard, Yaël Dillies, Kyle Miller)

### 21.49 Triangle counting lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Triangle.Counting` (167 lines; 1 definitions/instances, 8 results; Yaël Dillies, Bhavik Mehta)

### 21.50 The Hasse diagram as a graph

*Source:* `Mathlib.Combinatorics.SimpleGraph.Hasse` (250 lines; 11 definitions/instances, 20 results; Yaël Dillies)

### 21.51 Degree-sum formula and handshaking lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.DegreeSum` (171 lines; 0 definitions/instances, 12 results; Kyle Miller)

### 21.52 Turán's theorem

*Source:* `Mathlib.Combinatorics.SimpleGraph.Extremal.Turan` (457 lines; 7 definitions/instances, 32 results; Jeremy Tan)

- 21.52.1 Number of edges in the Turán graph

### 21.53 Bipartite graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Bipartite` (628 lines; 8 definitions/instances, 56 results; Mitchell Horner)

### 21.54 Matchings

*Source:* `Mathlib.Combinatorics.SimpleGraph.Matching` (640 lines; 6 definitions/instances, 52 results; Alena Gusakov, Arthur Paulino, Kyle Miller, Pim Otte)

### 21.55 Hamiltonian graphs from cyclic permutations

*Source:* `Mathlib.Combinatorics.SimpleGraph.Hamiltonian.Perm` (56 lines; 0 definitions/instances, 2 results; Jesse Alama)

### 21.56 Universal Vertices

*Source:* `Mathlib.Combinatorics.SimpleGraph.UniversalVerts` (80 lines; 2 definitions/instances, 4 results; Pim Otte)

### 21.57 The Zarankiewicz function

*Source:* `Mathlib.Combinatorics.SimpleGraph.Extremal.Zarankiewicz` (154 lines; 1 definitions/instances, 7 results; Mitchell Horner)

### 21.58 Tutte's theorem

*Source:* `Mathlib.Combinatorics.SimpleGraph.Tutte` (325 lines; 1 definitions/instances, 9 results; Pim Otte)

### 21.59 Acyclic graphs and trees

*Source:* `Mathlib.Combinatorics.SimpleGraph.Acyclic` (690 lines; 6 definitions/instances, 83 results; Kyle Miller, Snir Broshi) · *cites* [Chou1994]

### 21.60 Complete Multipartite Graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.CompleteMultipartite` (520 lines; 13 definitions/instances, 32 results; John Talbot, Lian Bremner Tattersall)

### 21.61 Five-wheel like graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.FiveWheelLike` (455 lines; 2 definitions/instances, 18 results; John Talbot, Lian Bremner Tattersall) · *cites* [andrasfaiErdosSos1974], [brandt2003]

### 21.62 Girth of a simple graph

*Source:* `Mathlib.Combinatorics.SimpleGraph.Girth` (203 lines; 2 definitions/instances, 32 results; Yaël Dillies)

### 21.63 Concrete colorings of common graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Coloring.Constructions` (176 lines; 6 definitions/instances, 11 results; Iván Renison)

### 21.64 Star Graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Star` (133 lines; 3 definitions/instances, 20 results; Justin Lai)

### 21.65 The Erdős-Stone-Simonovits theorem

*Source:* `Mathlib.Combinatorics.SimpleGraph.Extremal.ErdosStoneSimonovits` (309 lines; 2 definitions/instances, 9 results; Mitchell Horner)

### 21.66 Adjacency Matrices

*Source:* `Mathlib.Combinatorics.SimpleGraph.AdjMatrix` (478 lines; 8 definitions/instances, 64 results; Aaron Anderson, Jalex Stark, Kyle Miller, Lu-Ming Zhang)

### 21.67 Strongly regular graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.StronglyRegular` (224 lines; 1 definitions/instances, 14 results; Alena Gusakov, Jeremy Tan)

### 21.68 Homomorphisms from finite subgraphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Finsubgraph` (194 lines; 18 definitions/instances, 15 results; Joanna Choules)

### 21.69 Ends

*Source:* `Mathlib.Combinatorics.SimpleGraph.Ends.Defs` (295 lines; 12 definitions/instances, 25 results; Anand Rao, Rémi Bottinelli)

### 21.70 Properties of the ends of graphs

*Source:* `Mathlib.Combinatorics.SimpleGraph.Ends.Properties` (53 lines; 3 definitions/instances, 2 results; Anand Rao, Rémi Bottinelli)

### 21.71 Turán density

*Source:* `Mathlib.Combinatorics.SimpleGraph.Extremal.TuranDensity` (195 lines; 2 definitions/instances, 11 results; Mitchell Horner)

### 21.72 Hall's Marriage Theorem

*Source:* `Mathlib.Combinatorics.SimpleGraph.Hall` (137 lines; 1 definitions/instances, 4 results; Vlad Tsyrklevich)

### 21.73 Numerical bounds for Szemerédi Regularity Lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Bound` (266 lines; 3 definitions/instances, 26 results; Yaël Dillies, Bhavik Mehta)

### 21.74 Chunk of the increment partition for Szemerédi Regularity Lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Chunk` (516 lines; 2 definitions/instances, 22 results; Yaël Dillies, Bhavik Mehta)

- 21.74.1 Density estimates
- 21.74.2 `chunk`
- 21.74.3 Final bounds

### 21.75 Increment partition for Szemerédi Regularity Lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Increment` (186 lines; 2 definitions/instances, 6 results; Yaël Dillies, Bhavik Mehta)

### 21.76 Szemerédi's Regularity Lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Regularity.Lemma` (156 lines; 0 definitions/instances, 1 results; Yaël Dillies, Bhavik Mehta)

### 21.77 Triangle removal lemma

*Source:* `Mathlib.Combinatorics.SimpleGraph.Triangle.Removal` (192 lines; 1 definitions/instances, 10 results; Yaël Dillies, Bhavik Mehta)

### 21.78 Laplacian Matrix

*Source:* `Mathlib.Combinatorics.SimpleGraph.LapMatrix` (301 lines; 4 definitions/instances, 34 results; Adrian Wüthrich)

- 21.78.1 Main definitions & Results

## 22. Digraph

### 22.1 Digraphs

*Source:* `Mathlib.Combinatorics.Digraph.Basic` (232 lines; 27 definitions/instances, 15 results; Kyle Miller, Jack Cheverton, Jeremy Tan)

### 22.2 Graph Orientation

*Source:* `Mathlib.Combinatorics.Digraph.Orientation` (90 lines; 2 definitions/instances, 7 results; Rida Hamadani)

- 22.2.1 Orientation-forgetting maps on digraphs

## 23. Graph

### 23.1 Multigraphs

*Source:* `Mathlib.Combinatorics.Graph.Basic` (583 lines; 16 definitions/instances, 82 results; Peter Nelson, Jun Kwon) · *cites* [Chou1994]

- 23.1.1 Edge-vertex-vertex incidence
- 23.1.2 Edge-vertex incidence
- 23.1.3 Adjacency
- 23.1.4 Extensionality
- 23.1.5 Sets of edges or loops incident to a vertex
- 23.1.6 Compatibility of Graphs
- 23.1.7 Graphs with no edges
- 23.1.8 Graphs with two vertices
- 23.1.9 Graphs with one vertex

### 23.2 Subgraphs of multigraphs

*Source:* `Mathlib.Combinatorics.Graph.Subgraph` (433 lines; 10 definitions/instances, 70 results; Peter Nelson, Jun Kwon)

- 23.2.1 Spanning Subgraphs
- 23.2.2 Induced Subgraphs
- 23.2.3 Closed Subgraphs

### 23.3 Deletion of edges and vertices

*Source:* `Mathlib.Combinatorics.Graph.Delete` (201 lines; 4 definitions/instances, 27 results; Peter Nelson, Jun Kwon)

### 23.4 Intersection and union of graphs

*Source:* `Mathlib.Combinatorics.Graph.Lattice` (92 lines; 1 definitions/instances, 8 results; Peter Nelson, Jun Kwon)

### 23.5 Maps between graphs

*Source:* `Mathlib.Combinatorics.Graph.Maps` (110 lines; 1 definitions/instances, 12 results; Jun Kwon, Peter Nelson)

### 23.6 Edge cuts and bridges of graphs

*Source:* `Mathlib.Combinatorics.Graph.Connected.EdgeCut` (199 lines; 4 definitions/instances, 28 results; Jun Kwon) · *cites* [diestel2025]

- 23.6.1 Edge cuts
- 23.6.2 Bridges: singleton edge cuts
- 23.6.3 Bonds: minimal nonempty edge cuts

### 23.7 Simple graphs

*Source:* `Mathlib.Combinatorics.Graph.Simple` (142 lines; 7 definitions/instances, 13 results; Jun Kwon, Peter Nelson)

## 24. Additive

### 24.1 Dissociation and span

*Source:* `Mathlib.Combinatorics.Additive.Dissociation` (168 lines; 2 definitions/instances, 12 results; Yaël Dillies)

### 24.2 Freiman homomorphisms

*Source:* `Mathlib.Combinatorics.Additive.FreimanHom` (471 lines; 4 definitions/instances, 42 results; Yaël Dillies, Bhavik Mehta)

### 24.3 Corners

*Source:* `Mathlib.Combinatorics.Additive.Corner.Defs` (109 lines; 2 definitions/instances, 11 results; Yaël Dillies)

### 24.4 Relation of covering by cosets

*Source:* `Mathlib.Combinatorics.Additive.CovBySMul` (82 lines; 1 definitions/instances, 9 results; Yaël Dillies)

### 24.5 Additive energy

*Source:* `Mathlib.Combinatorics.Additive.Energy` (201 lines; 1 definitions/instances, 21 results; Yaël Dillies, Ella Yu)

### 24.6 The Plünnecke-Ruzsa inequality

*Source:* `Mathlib.Combinatorics.Additive.PluenneckeRuzsa` (274 lines; 0 definitions/instances, 20 results; Yaël Dillies, George Shakan) · *cites* [petridis2014]

- 24.6.1 See also
- 24.6.2 Noncommutative Ruzsa triangle inequality
- 24.6.3 Plünnecke-Petridis inequality
- 24.6.4 Commutative Ruzsa triangle inequality

### 24.7 Doubling and difference constants

*Source:* `Mathlib.Combinatorics.Additive.DoublingConst` (233 lines; 2 definitions/instances, 28 results; Yaël Dillies)

### 24.8 Small tripling implies small powers

*Source:* `Mathlib.Combinatorics.Additive.SmallTripling` (188 lines; 0 definitions/instances, 9 results; Yaël Dillies)

- 24.8.1 See also

### 24.9 Subset sums

*Source:* `Mathlib.Combinatorics.Additive.SubsetSum` (116 lines; 1 definitions/instances, 11 results; Aviv Bar Natan) · *cites* [Nathanson1995]

### 24.10 Convolution

*Source:* `Mathlib.Combinatorics.Additive.Convolution` (135 lines; 1 definitions/instances, 18 results; Yaël Dillies, Strahinja Gvozdić, Bhavik Mehta)

### 24.11 e-transforms

*Source:* `Mathlib.Combinatorics.Additive.ETransform` (178 lines; 3 definitions/instances, 13 results; Yaël Dillies)

- 24.11.1 Dyson e-transform
- 24.11.2 Two unnamed e-transforms

### 24.12 Sets without arithmetic progressions of length three and Roth numbers

*Source:* `Mathlib.Combinatorics.Additive.AP.Three.Defs` (462 lines; 4 definitions/instances, 41 results; Yaël Dillies, Bhavik Mehta)

### 24.13 Ruzsa's covering lemma

*Source:* `Mathlib.Combinatorics.Additive.RuzsaCovering` (76 lines; 0 definitions/instances, 2 results; Yaël Dillies)

### 24.14 Approximate subgroups

*Source:* `Mathlib.Combinatorics.Additive.ApproximateSubgroup` (217 lines; 2 definitions/instances, 11 results; Yaël Dillies, Bhavik Mehta)

### 24.15 The Cauchy-Davenport theorem

*Source:* `Mathlib.Combinatorics.Additive.CauchyDavenport` (224 lines; 1 definitions/instances, 8 results; Yaël Dillies, Bhavik Mehta)

- 24.15.1 General case
- 24.15.2 $ℤ/nℤ$
- 24.15.3 Linearly ordered cancellative semigroups

### 24.16 Sets with very small doubling

*Source:* `Mathlib.Combinatorics.Additive.VerySmallDoubling` (796 lines; 6 definitions/instances, 56 results; Yaël Dillies, Patrick Luo, Bhavik Mehta) · *cites* [tointon2020]

- 24.16.1 Doubling exactly `1`
- 24.16.2 Doubling strictly less than `3 / 2`
- 24.16.3 Doubling strictly less than `φ`
- 24.16.4 Doubling less than `2-ε`

### 24.17 The corners theorem and Roth's theorem

*Source:* `Mathlib.Combinatorics.Additive.Corner.Roth` (196 lines; 3 definitions/instances, 9 results; Yaël Dillies, Bhavik Mehta)

### 24.18 The Erdős–Ginzburg–Ziv theorem

*Source:* `Mathlib.Combinatorics.Additive.ErdosGinzburgZiv` (205 lines; 2 definitions/instances, 7 results; Yaël Dillies)

### 24.19 Randomising by a function of dissociated support

*Source:* `Mathlib.Combinatorics.Additive.Randomisation` (58 lines; 0 definitions/instances, 1 results; Yaël Dillies)

### 24.20 Behrend's bound on Roth numbers

*Source:* `Mathlib.Combinatorics.Additive.AP.Three.Behrend` (491 lines; 5 definitions/instances, 45 results; Yaël Dillies, Bhavik Mehta)

- 24.20.1 Turning the sphere into 3AP-free set
- 24.20.2 Optimization

## 25. The Ruzsa-Szemerédi problem

### 25.1 The Ruzsa-Szemerédi problem

*Source:* `Mathlib.Combinatorics.Extremal.RuzsaSzemeredi` (277 lines; 4 definitions/instances, 21 results; Yaël Dillies)

- 25.1.1 The Ruzsa-Szemerédi number
- 25.1.2 The Ruzsa-Szemerédi construction


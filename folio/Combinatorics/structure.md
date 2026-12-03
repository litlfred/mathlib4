# Combinatorics — volume structure

> Mathlib library `Mathlib.Combinatorics` at revision `22d79a1`. 192 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **DIESTEL**: R. Diestel, *Graph Theory* (Springer; free electronic edition), table of contents

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Combinatorics

## 1. Enumerative combinatorics

*Source:* best practice (definitions before use; one subject per chapter) · 45 modules

- `Mathlib.Combinatorics.Colex` — Colexicographic order
- `Mathlib.Combinatorics.Configuration` — Configurations of Points and lines
- `Mathlib.Combinatorics.Derangements.Basic` — Derangements on types
- `Mathlib.Combinatorics.Derangements.Exponential` — Derangement exponential series
- `Mathlib.Combinatorics.Derangements.Finite` — Derangements on fintypes
- `Mathlib.Combinatorics.Design.Defs` — Combinatorial Designs
- `Mathlib.Combinatorics.Enumerative.Bell` — Bell numbers for multisets
- `Mathlib.Combinatorics.Enumerative.Catalan.Basic` — Catalan numbers
- `Mathlib.Combinatorics.Enumerative.Catalan.Tree`
- `Mathlib.Combinatorics.Enumerative.Composition` — Compositions
- `Mathlib.Combinatorics.Enumerative.DoubleCounting` — Double counting
- `Mathlib.Combinatorics.Enumerative.DyckWord` — Dyck words
- `Mathlib.Combinatorics.Enumerative.IncidenceAlgebra` — Incidence algebras
- `Mathlib.Combinatorics.Enumerative.InclusionExclusion` — Inclusion-exclusion principle
- `Mathlib.Combinatorics.Enumerative.Partition.Basic` — Partitions
- `Mathlib.Combinatorics.Enumerative.Partition.GenFun` — Generating functions for partitions
- `Mathlib.Combinatorics.Enumerative.Partition.Glaisher` — Glaisher's theorem
- `Mathlib.Combinatorics.Enumerative.Partition.YoungDiagram` — Young diagram of a partition
- `Mathlib.Combinatorics.Enumerative.Pentagonal`
- `Mathlib.Combinatorics.Enumerative.Pentagonal.Basic` — Pentagonal numbers
- `Mathlib.Combinatorics.Enumerative.Pentagonal.EulerFunction` — Euler function and pentagonal number theorem
- `Mathlib.Combinatorics.Enumerative.Pentagonal.PowerSeries` — Pentagonal number theorem for power series
- `Mathlib.Combinatorics.Enumerative.Pentagonal.Ring` — Pentagonal number theorem
- `Mathlib.Combinatorics.Enumerative.Schroder` — Schröder numbers
- `Mathlib.Combinatorics.Enumerative.Stirling` — Stirling Numbers
- `Mathlib.Combinatorics.Hall.Basic` — Hall's Marriage Theorem
- `Mathlib.Combinatorics.Hall.Finite` — Hall's Marriage Theorem for finite index types
- `Mathlib.Combinatorics.KatonaCircle` — The Katona circle method
- `Mathlib.Combinatorics.Optimization.ValuedCSP` — General-Valued Constraint Satisfaction Problems
- `Mathlib.Combinatorics.Pigeonhole` — Pigeonhole principles
- `Mathlib.Combinatorics.SetFamily.AhlswedeZhang` — The Ahlswede-Zhang identity
- `Mathlib.Combinatorics.SetFamily.Compression.Down` — Down-compressions
- `Mathlib.Combinatorics.SetFamily.Compression.UV` — UV-compressions
- `Mathlib.Combinatorics.SetFamily.DualVC` — Assouad's dual VC bound
- `Mathlib.Combinatorics.SetFamily.FourFunctions` — The four functions theorem and corollaries
- `Mathlib.Combinatorics.SetFamily.HarrisKleitman` — Harris-Kleitman inequality
- `Mathlib.Combinatorics.SetFamily.Intersecting` — Intersecting families
- `Mathlib.Combinatorics.SetFamily.Kleitman` — Kleitman's bound on the size of intersecting families
- `Mathlib.Combinatorics.SetFamily.KruskalKatona` — Kruskal-Katona theorem
- `Mathlib.Combinatorics.SetFamily.LYM` — Lubell-Yamamoto-Meshalkin inequality and Sperner's theorem
- `Mathlib.Combinatorics.SetFamily.Shadow` — Shadows
- `Mathlib.Combinatorics.SetFamily.Shatter` — Shattering families
- `Mathlib.Combinatorics.Tiling.Tile` — Tiles for tilings
- `Mathlib.Combinatorics.Young.SemistandardTableau` — Semistandard Young tableaux
- `Mathlib.Combinatorics.Young.YoungDiagram` — Young diagrams

## 2. Graphs

*Source:* R. Diestel, *Graph Theory* (Springer; free electronic edition), table of contents, chap. 1–12 · 105 modules

- `Mathlib.Combinatorics.Digraph.Basic` — Digraphs
- `Mathlib.Combinatorics.Digraph.Orientation` — Graph Orientation
- `Mathlib.Combinatorics.Extremal.RuzsaSzemeredi` — The Ruzsa-Szemerédi problem
- `Mathlib.Combinatorics.Graph.Basic` — Multigraphs
- `Mathlib.Combinatorics.Graph.Connected.EdgeCut` — Edge cuts and bridges of graphs
- `Mathlib.Combinatorics.Graph.Delete` — Deletion of edges and vertices
- `Mathlib.Combinatorics.Graph.Lattice` — Intersection and union of graphs
- `Mathlib.Combinatorics.Graph.Maps` — Maps between graphs
- `Mathlib.Combinatorics.Graph.Simple` — Simple graphs
- `Mathlib.Combinatorics.Graph.Subgraph` — Subgraphs of multigraphs
- `Mathlib.Combinatorics.Hypergraph.Basic` — Undirected hypergraphs
- `Mathlib.Combinatorics.Quiver.Arborescence` — Arborescences
- `Mathlib.Combinatorics.Quiver.Basic` — Quivers
- `Mathlib.Combinatorics.Quiver.Cast` — Rewriting arrows and paths along vertex equalities
- `Mathlib.Combinatorics.Quiver.ConnectedComponent`
- `Mathlib.Combinatorics.Quiver.Covering` — Covering
- `Mathlib.Combinatorics.Quiver.Path` — Paths in quivers
- `Mathlib.Combinatorics.Quiver.Path.Decomposition` — Path Decomposition and Boundary Crossing
- `Mathlib.Combinatorics.Quiver.Path.Vertices` — Path Vertices
- `Mathlib.Combinatorics.Quiver.Path.Weight` — Path weights in a Quiver
- `Mathlib.Combinatorics.Quiver.Prefunctor` — Morphisms of quivers
- `Mathlib.Combinatorics.Quiver.Push` — Pushing a quiver structure along a map
- `Mathlib.Combinatorics.Quiver.ReflQuiver` — Reflexive Quivers
- `Mathlib.Combinatorics.Quiver.Schreier` — Schreier Graphs
- `Mathlib.Combinatorics.Quiver.SingleObj` — Single-object quiver
- `Mathlib.Combinatorics.Quiver.Subquiver`
- `Mathlib.Combinatorics.Quiver.Symmetric`
- `Mathlib.Combinatorics.SimpleGraph.Acyclic` — Acyclic graphs and trees
- `Mathlib.Combinatorics.SimpleGraph.AdjMatrix` — Adjacency Matrices
- `Mathlib.Combinatorics.SimpleGraph.Basic` — Simple graphs
- `Mathlib.Combinatorics.SimpleGraph.Bipartite` — Bipartite graphs
- `Mathlib.Combinatorics.SimpleGraph.Cayley`
- `Mathlib.Combinatorics.SimpleGraph.Circulant` — Definition of circulant graphs
- `Mathlib.Combinatorics.SimpleGraph.Clique` — Graph cliques
- `Mathlib.Combinatorics.SimpleGraph.Coloring.Constructions` — Concrete colorings of common graphs
- `Mathlib.Combinatorics.SimpleGraph.Coloring.EdgeLabeling` — Edge labelings
- `Mathlib.Combinatorics.SimpleGraph.Coloring.Vertex` — Graph Coloring
- `Mathlib.Combinatorics.SimpleGraph.Coloring.VertexColoring`
- `Mathlib.Combinatorics.SimpleGraph.CompleteMultipartite` — Complete Multipartite Graphs
- `Mathlib.Combinatorics.SimpleGraph.Connectivity.Connected`
- `Mathlib.Combinatorics.SimpleGraph.Connectivity.EdgeConnectivity` — Edge Connectivity
- `Mathlib.Combinatorics.SimpleGraph.Connectivity.Finite` — Counting walks of a given length
- `Mathlib.Combinatorics.SimpleGraph.Connectivity.Represents` — Representation of components by a set of vertices
- `Mathlib.Combinatorics.SimpleGraph.Connectivity.Subgraph` — Connectivity of subgraphs and induced graphs
- `Mathlib.Combinatorics.SimpleGraph.Copy` — Containment of graphs
- `Mathlib.Combinatorics.SimpleGraph.CycleGraph` — Definition of cycle graphs
- `Mathlib.Combinatorics.SimpleGraph.Dart` — Darts in graphs
- `Mathlib.Combinatorics.SimpleGraph.DegreeSum` — Degree-sum formula and handshaking lemma
- `Mathlib.Combinatorics.SimpleGraph.DeleteEdges` — Edge deletion
- `Mathlib.Combinatorics.SimpleGraph.Density` — Edge density
- `Mathlib.Combinatorics.SimpleGraph.Diam` — Diameter of a simple graph
- `Mathlib.Combinatorics.SimpleGraph.Ends.Defs` — Ends
- `Mathlib.Combinatorics.SimpleGraph.Ends.Properties` — Properties of the ends of graphs
- `Mathlib.Combinatorics.SimpleGraph.Extremal.Basic` — Extremal graph theory
- `Mathlib.Combinatorics.SimpleGraph.Extremal.ErdosStoneSimonovits` — The Erdős-Stone-Simonovits theorem
- `Mathlib.Combinatorics.SimpleGraph.Extremal.Turan` — Turán's theorem
- `Mathlib.Combinatorics.SimpleGraph.Extremal.TuranDensity` — Turán density
- `Mathlib.Combinatorics.SimpleGraph.Extremal.Zarankiewicz` — The Zarankiewicz function
- `Mathlib.Combinatorics.SimpleGraph.Finite` — Definitions for finite and locally finite graphs
- `Mathlib.Combinatorics.SimpleGraph.Finsubgraph` — Homomorphisms from finite subgraphs
- `Mathlib.Combinatorics.SimpleGraph.FiveWheelLike` — Five-wheel like graphs
- `Mathlib.Combinatorics.SimpleGraph.Girth` — Girth of a simple graph
- `Mathlib.Combinatorics.SimpleGraph.Hall` — Hall's Marriage Theorem
- `Mathlib.Combinatorics.SimpleGraph.Hamiltonian` — Hamiltonian Graphs
- `Mathlib.Combinatorics.SimpleGraph.Hamiltonian.Perm` — Hamiltonian graphs from cyclic permutations
- `Mathlib.Combinatorics.SimpleGraph.Hasse` — The Hasse diagram as a graph
- `Mathlib.Combinatorics.SimpleGraph.IncMatrix` — Incidence matrix of a simple graph
- `Mathlib.Combinatorics.SimpleGraph.Init` — SimpleGraph Rule Set
- `Mathlib.Combinatorics.SimpleGraph.LapMatrix` — Laplacian Matrix
- `Mathlib.Combinatorics.SimpleGraph.LineGraph` — LineGraph
- `Mathlib.Combinatorics.SimpleGraph.Maps` — Maps between graphs
- `Mathlib.Combinatorics.SimpleGraph.Matching` — Matchings
- `Mathlib.Combinatorics.SimpleGraph.Metric` — Graph metric
- `Mathlib.Combinatorics.SimpleGraph.Operations` — Local graph operations
- `Mathlib.Combinatorics.SimpleGraph.Partition` — Graph partitions
- `Mathlib.Combinatorics.SimpleGraph.Paths` — Trail, Path, and Cycle
- `Mathlib.Combinatorics.SimpleGraph.Prod` — Graph products
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Bound` — Numerical bounds for Szemerédi Regularity Lemma
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Chunk` — Chunk of the increment partition for Szemerédi Regularity Lemma
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Energy` — Energy of a partition
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Equitabilise` — Equitabilising a partition
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Increment` — Increment partition for Szemerédi Regularity Lemma
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Lemma` — Szemerédi's Regularity Lemma
- `Mathlib.Combinatorics.SimpleGraph.Regularity.Uniform` — Graph uniformity and uniform partitions
- `Mathlib.Combinatorics.SimpleGraph.Star` — Star Graphs
- `Mathlib.Combinatorics.SimpleGraph.StronglyRegular` — Strongly regular graphs
- `Mathlib.Combinatorics.SimpleGraph.Subgraph` — Subgraphs of a simple graph
- `Mathlib.Combinatorics.SimpleGraph.Sum` — Disjoint sum of graphs
- `Mathlib.Combinatorics.SimpleGraph.Trails` — Trails and Eulerian trails
- `Mathlib.Combinatorics.SimpleGraph.Triangle.Basic` — Triangles in graphs
- `Mathlib.Combinatorics.SimpleGraph.Triangle.Counting` — Triangle counting lemma
- `Mathlib.Combinatorics.SimpleGraph.Triangle.Removal` — Triangle removal lemma
- `Mathlib.Combinatorics.SimpleGraph.Triangle.Tripartite` — Construct a tripartite graph from its triangles
- `Mathlib.Combinatorics.SimpleGraph.Tutte` — Tutte's theorem
- `Mathlib.Combinatorics.SimpleGraph.UnitDistance.Basic` — Unit-distance graph embeddings
- `Mathlib.Combinatorics.SimpleGraph.UniversalVerts` — Universal Vertices
- `Mathlib.Combinatorics.SimpleGraph.VertexCover` — Vertex cover
- `Mathlib.Combinatorics.SimpleGraph.Walk.Basic` — Walks
- `Mathlib.Combinatorics.SimpleGraph.Walk.Chord` — Chords of walks
- `Mathlib.Combinatorics.SimpleGraph.Walk.Counting` — Counting walks of a given length
- `Mathlib.Combinatorics.SimpleGraph.Walk.Decomp` — Decomposing walks
- `Mathlib.Combinatorics.SimpleGraph.Walk.Maps` — Mapping walks between graphs
- `Mathlib.Combinatorics.SimpleGraph.Walk.Operations` — Operations on walks
- `Mathlib.Combinatorics.SimpleGraph.Walk.Subwalks` — Subwalks
- `Mathlib.Combinatorics.SimpleGraph.Walk.Traversal` — Traversing walks

## 3. Additive combinatorics

*Source:* best practice (definitions before use; one subject per chapter) · 21 modules

- `Mathlib.Combinatorics.Additive.AP.Three.Behrend` — Behrend's bound on Roth numbers
- `Mathlib.Combinatorics.Additive.AP.Three.Defs` — Sets without arithmetic progressions of length three and Roth numbers
- `Mathlib.Combinatorics.Additive.ApproximateSubgroup` — Approximate subgroups
- `Mathlib.Combinatorics.Additive.CauchyDavenport` — The Cauchy-Davenport theorem
- `Mathlib.Combinatorics.Additive.Convolution` — Convolution
- `Mathlib.Combinatorics.Additive.Corner.Defs` — Corners
- `Mathlib.Combinatorics.Additive.Corner.Roth` — The corners theorem and Roth's theorem
- `Mathlib.Combinatorics.Additive.CovBySMul` — Relation of covering by cosets
- `Mathlib.Combinatorics.Additive.Dissociation` — Dissociation and span
- `Mathlib.Combinatorics.Additive.DoublingConst` — Doubling and difference constants
- `Mathlib.Combinatorics.Additive.ETransform` — e-transforms
- `Mathlib.Combinatorics.Additive.Energy` — Additive energy
- `Mathlib.Combinatorics.Additive.ErdosGinzburgZiv` — The Erdős–Ginzburg–Ziv theorem
- `Mathlib.Combinatorics.Additive.FreimanHom` — Freiman homomorphisms
- `Mathlib.Combinatorics.Additive.PluenneckeRuzsa` — The Plünnecke-Ruzsa inequality
- `Mathlib.Combinatorics.Additive.Randomisation` — Randomising by a function of dissociated support
- `Mathlib.Combinatorics.Additive.RuzsaCovering` — Ruzsa's covering lemma
- `Mathlib.Combinatorics.Additive.SmallTripling` — Small tripling implies small powers
- `Mathlib.Combinatorics.Additive.SubsetSum` — Subset sums
- `Mathlib.Combinatorics.Additive.VerySmallDoubling` — Sets with very small doubling
- `Mathlib.Combinatorics.Schnirelmann` — Schnirelmann density

## 4. Ramsey theory

*Source:* R. Diestel, *Graph Theory* (Springer; free electronic edition), table of contents, chap. 9 · 3 modules

- `Mathlib.Combinatorics.Compactness` — Combinatorial compactness and the Rado selection lemma
- `Mathlib.Combinatorics.HalesJewett` — The Hales-Jewett theorem
- `Mathlib.Combinatorics.Hindman` — Hindman's theorem on finite sums

## 5. Matroids

*Source:* best practice (definitions before use; one subject per chapter) · 17 modules

- `Mathlib.Combinatorics.Matroid.Basic` — Matroids
- `Mathlib.Combinatorics.Matroid.Circuit` — Matroid IsCircuits
- `Mathlib.Combinatorics.Matroid.Closure` — Matroid Closure
- `Mathlib.Combinatorics.Matroid.Constructions` — Some constructions of matroids
- `Mathlib.Combinatorics.Matroid.Dual` — Matroid Duality
- `Mathlib.Combinatorics.Matroid.IndepAxioms` — Matroid Independence and Basis axioms
- `Mathlib.Combinatorics.Matroid.Init` — Matroid Rule Set
- `Mathlib.Combinatorics.Matroid.Loop` — Matroid loops and coloops
- `Mathlib.Combinatorics.Matroid.Map` — Maps between matroids
- `Mathlib.Combinatorics.Matroid.Minor.Contract` — Matroid Contraction
- `Mathlib.Combinatorics.Matroid.Minor.Delete` — Matroid Deletion
- `Mathlib.Combinatorics.Matroid.Minor.Order` — Matroid Minors
- `Mathlib.Combinatorics.Matroid.Minor.Restrict` — Matroid Restriction
- `Mathlib.Combinatorics.Matroid.Rank.Cardinal` — Cardinal-valued rank
- `Mathlib.Combinatorics.Matroid.Rank.ENat` — `ℕ∞`-valued rank
- `Mathlib.Combinatorics.Matroid.Rank.Finite` — Finite-rank sets
- `Mathlib.Combinatorics.Matroid.Sum` — Sums of matroids

## 6. The combinatorial Nullstellensatz

*Source:* best practice (definitions before use; one subject per chapter) · 1 modules

- `Mathlib.Combinatorics.Nullstellensatz` — Alon's Combinatorial Nullstellensatz

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


# Mathlib as a treatise — order of the libraries

> mathlib's top-level libraries import from one another in both directions, so they are not a DAG and no order respects every import. They are ordered by the median size of their modules' transitive import closure — elementary first — which is the Bourbaki principle (a book presupposes only the books before it) applied as far as the graph allows. A back-reference is a forward import across libraries and is listed so the narrative can say so.

| # | library | modules | median prerequisite closure | imports from libraries placed later |
|---|---|---|---|---|
| 1 | Logic | 47 | 301 | Algebra, Basic, Data, Order |
| 2 | Order | 335 | 451 | Algebra, Analysis, Basic, CategoryTheory, Data, Dynamics, GroupTheory, SetTheory, Topology |
| 3 | Basic | 52 | 504 | Algebra, Data |
| 4 | Data | 663 | 520 | Algebra, Analysis, GroupTheory, LinearAlgebra, NumberTheory, RingTheory, SetTheory, Topology |
| 5 | SetTheory | 57 | 832 | Algebra, GroupTheory, RingTheory, Topology |
| 6 | Computability | 29 | 1511 | Algebra, Analysis |
| 7 | Algebra | 1407 | 1542 | AlgebraicTopology, Analysis, CategoryTheory, FieldTheory, GroupTheory, LinearAlgebra, MeasureTheory, NumberTheory, RingTheory, Topology |
| 8 | Topology | 709 | 1579 | AlgebraicTopology, Analysis, CategoryTheory, Combinatorics, Dynamics, FieldTheory, Geometry, GroupTheory, LinearAlgebra, MeasureTheory, NumberTheory, RingTheory |
| 9 | GroupTheory | 174 | 1583 | CategoryTheory, Combinatorics, Dynamics, FieldTheory, LinearAlgebra, NumberTheory, RingTheory |
| 10 | Combinatorics | 192 | 1600 | Analysis, CategoryTheory, Dynamics, FieldTheory, LinearAlgebra, NumberTheory, RingTheory |
| 11 | ModelTheory | 34 | 1618 | CategoryTheory, FieldTheory, LinearAlgebra, RingTheory |
| 12 | CategoryTheory | 1142 | 1693 | AlgebraicTopology, FieldTheory, LinearAlgebra |
| 13 | Dynamics | 37 | 1740 | Analysis, MeasureTheory, Probability, RingTheory |
| 14 | AlgebraicTopology | 167 | 1762 | Geometry |
| 15 | InformationTheory | 9 | 1790 | Analysis, MeasureTheory, Probability |
| 16 | LinearAlgebra | 393 | 1809 | Analysis, FieldTheory, RepresentationTheory, RingTheory |
| 17 | RingTheory | 736 | 1833 | Analysis, FieldTheory, NumberTheory |
| 18 | Analysis | 820 | 2058 | FieldTheory, Geometry, MeasureTheory, NumberTheory |
| 19 | Condensed | 32 | 2199 | — |
| 20 | FieldTheory | 87 | 2209 | NumberTheory |
| 21 | RepresentationTheory | 45 | 2232 | — |
| 22 | MeasureTheory | 343 | 2437 | Probability |
| 23 | Geometry | 170 | 2447 | — |
| 24 | NumberTheory | 255 | 2588 | AlgebraicGeometry |
| 25 | AlgebraicGeometry | 141 | 2655 | — |
| 26 | Probability | 141 | 2977 | — |

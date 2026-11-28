# Representation Theory — narrative outline

> Linearised from the import graph of `Mathlib/RepresentationTheory` at revision `c3e54ab` by `lean-library-ingest`. 45 modules, 1761 declarations (633 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. Monoid representations

### 1.1 Monoid representations

*Source:* `Mathlib.RepresentationTheory.Basic` (759 lines; 36 definitions/instances, 47 results; Antoine Labelle)

- 1.1.1 `ofModule` and `asModule` are inverses.

## 2. Invariant submodules of a group representation

### 2.1 Invariant submodules of a group representation

*Source:* `Mathlib.RepresentationTheory.Submodule` (95 lines; 4 definitions/instances, 7 results; Oliver Nash)

## 3. Subrepresentations

### 3.1 Subrepresentations

*Source:* `Mathlib.RepresentationTheory.Subrepresentation` (216 lines; 15 definitions/instances, 12 results; FLT Project)

## 4. Intertwining maps

### 4.1 Intertwining maps

*Source:* `Mathlib.RepresentationTheory.Intertwining` (870 lines; 57 definitions/instances, 123 results; Stepan Nesterov, Edison Xie)

## 5. Equiv

### 5.1 Equiv

*Source:* `Mathlib.RepresentationTheory.Equiv` (181 lines; 8 definitions/instances, 14 results; Edison Xie)

- 5.1.1 Main purpose

## 6. Stabilizers in representations

### 6.1 Stabilizers in representations

*Source:* `Mathlib.RepresentationTheory.Stabilizer` (70 lines; 1 definitions/instances, 7 results; Jiaxi Mo)

## 7. Semisimple representations

### 7.1 Semisimple representations

*Source:* `Mathlib.RepresentationTheory.Semisimple` (54 lines; 1 definitions/instances, 2 results; Stepan Nesterov)

## 8. Maschke's theorem

### 8.1 Maschke's theorem

*Source:* `Mathlib.RepresentationTheory.Maschke` (193 lines; 7 definitions/instances, 8 results; Kim Morrison)

## 9. Continuous

### 9.1 Continuous representations

*Source:* `Mathlib.RepresentationTheory.Continuous.Basic` (742 lines; 45 definitions/instances, 85 results; Edison Xie)

### 9.2 Topological representations

*Source:* `Mathlib.RepresentationTheory.Continuous.TopRep` (301 lines; 32 definitions/instances, 24 results; Edison Xie, Richard Hill)

## 10. Linearization of `G`-sets as representations

### 10.1 Linearization of `G`-sets as representations

*Source:* `Mathlib.RepresentationTheory.Action` (265 lines; 9 definitions/instances, 25 results; Yunzhou Xie)

## 11. Rep

### 11.1 `Rep k G` is the category of `k`-linear representations of `G`.

*Source:* `Mathlib.RepresentationTheory.Rep.Basic` (1064 lines; 102 definitions/instances, 98 results; Edison Xie, Kim Morrison)

### 11.2 Equivalence between `Rep k G` and `ModuleCat k[G]`

*Source:* `Mathlib.RepresentationTheory.Rep.Iso` (201 lines; 18 definitions/instances, 4 results; Edison Xie)

- 11.2.1 The categorical equivalence `Rep k G ≌ Module.{u} k[G]`.

### 11.3 Restriction of representations

*Source:* `Mathlib.RepresentationTheory.Rep.Res` (166 lines; 11 definitions/instances, 12 results; Edison Xie)

## 12. Coinduced representations

### 12.1 Coinduced representations

*Source:* `Mathlib.RepresentationTheory.Coinduced` (318 lines; 20 definitions/instances, 5 results; Amelia Livingston)

## 13. Basic facts about algebra representations

### 13.1 Basic facts about algebra representations

*Source:* `Mathlib.RepresentationTheory.AlgebraRepresentation.Basic` (64 lines; 0 definitions/instances, 3 results; Stepan Nesterov)

## 14. Irreducible representations

### 14.1 Irreducible representations

*Source:* `Mathlib.RepresentationTheory.Irreducible` (99 lines; 4 definitions/instances, 8 results; Stepan Nesterov)

## 15. Coinvariants of a group representation

### 15.1 Coinvariants of a group representation

*Source:* `Mathlib.RepresentationTheory.Coinvariants` (528 lines; 40 definitions/instances, 33 results; Amelia Livingston)

## 16. Induced representations

### 16.1 Induced representations

*Source:* `Mathlib.RepresentationTheory.Induced` (250 lines; 14 definitions/instances, 4 results; Amelia Livingston)

## 17. (Co)induced representations of a finite index subgroup

### 17.1 (Co)induced representations of a finite index subgroup

*Source:* `Mathlib.RepresentationTheory.FiniteIndex` (280 lines; 7 definitions/instances, 20 results; Amelia Livingston)

## 18. `FDRep k G` is the category of finite-dimensional `k`-linear representations of `G`.

### 18.1 `FDRep k G` is the category of finite-dimensional `k`-linear representations of `G`.

*Source:* `Mathlib.RepresentationTheory.FDRep` (220 lines; 15 definitions/instances, 8 results; Kim Morrison)

## 19. Tannaka duality for finite groups

### 19.1 Tannaka duality for finite groups

*Source:* `Mathlib.RepresentationTheory.Tannaka` (237 lines; 13 definitions/instances, 10 results; Yacine Benmeuraiem)

## 20. Subspace of invariants a group representation

### 20.1 Subspace of invariants a group representation

*Source:* `Mathlib.RepresentationTheory.Invariants` (297 lines; 19 definitions/instances, 14 results; Antoine Labelle)

## 21. Characters of representations

### 21.1 Characters of representations

*Source:* `Mathlib.RepresentationTheory.Character` (264 lines; 2 definitions/instances, 22 results; Antoine Labelle)

## 22. Applications of Maschke's theorem

### 22.1 Applications of Maschke's theorem

*Source:* `Mathlib.RepresentationTheory.FinGroupCharZero` (131 lines; 4 definitions/instances, 3 results; Sophie Morel)

## 23. Homological

### 23.1 Continuous cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.ContCohomology.Basic` (151 lines; 10 definitions/instances, 7 results; Richard Hill, Andrew Yang, Edison Xie)

### 23.2 Functoriality of continuous cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.ContCohomology.Functoriality` (171 lines; 4 definitions/instances, 12 results; Edison Xie, Richard Hill)

### 23.3 Low degree continuous cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.ContCohomology.LowDegree` (93 lines; 3 definitions/instances, 3 results; Richard Hill, Andrew Yang, Edison Xie)

### 23.4 Projective resolution of `k` as a trivial `k`-linear representation of a finite cyclic group

*Source:* `Mathlib.RepresentationTheory.Homological.FiniteCyclic` (249 lines; 8 definitions/instances, 6 results; Amelia Livingston)

### 23.5 The standard and bar resolutions of `k` as a trivial `k`-linear `G`-representation

*Source:* `Mathlib.RepresentationTheory.Homological.Resolution` (450 lines; 26 definitions/instances, 11 results; Amelia Livingston)

### 23.6 The group cohomology of a `k`-linear `G`-representation

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.Basic` (229 lines; 11 definitions/instances, 8 results; Amelia Livingston)

### 23.7 Shapiro's lemma for group cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.Shapiro` (66 lines; 2 definitions/instances, 0 results; Amelia Livingston)

### 23.8 The group homology of a `k`-linear `G`-representation

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.Basic` (263 lines; 15 definitions/instances, 9 results; Amelia Livingston)

### 23.9 Shapiro's lemma for group homology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.Shapiro` (76 lines; 2 definitions/instances, 0 results; Amelia Livingston)

### 23.10 The Tate–Shafarevich group of a Galois module

*Source:* `Mathlib.RepresentationTheory.Homological.ContCohomology.Sha` (91 lines; 1 definitions/instances, 4 results; Edison Xie, David Kurniadi Angdinata)

### 23.11 The low-degree cohomology of a `k`-linear `G`-representation

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.LowDegree` (1061 lines; 56 definitions/instances, 91 results; Amelia Livingston, Joël Riou)

### 23.12 Functoriality of group cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.Functoriality` (547 lines; 24 definitions/instances, 44 results; Amelia Livingston)

### 23.13 The low-degree homology of a `k`-linear `G`-representation

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.LowDegree` (1078 lines; 52 definitions/instances, 96 results; Amelia Livingston)

### 23.14 Long exact sequence in group cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.LongExactSequence` (204 lines; 5 definitions/instances, 14 results; Amelia Livingston)

### 23.15 Functoriality of group homology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.Functoriality` (844 lines; 26 definitions/instances, 53 results; Amelia Livingston)

- 23.15.1 Exactness of the corestriction-coinflation sequence in degree 1

### 23.16 Long exact sequence in group homology

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.LongExactSequence` (184 lines; 5 definitions/instances, 12 results; Amelia Livingston)

### 23.17 Group cohomology of a finite cyclic group

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.FiniteCyclic` (143 lines; 6 definitions/instances, 4 results; Amelia Livingston)

### 23.18 Group homology of a finite cyclic group

*Source:* `Mathlib.RepresentationTheory.Homological.GroupHomology.FiniteCyclic` (151 lines; 6 definitions/instances, 4 results; Amelia Livingston)

### 23.19 Tate Cohomology

*Source:* `Mathlib.RepresentationTheory.Homological.TateCohomology.Basic` (245 lines; 16 definitions/instances, 16 results; Yunzhou Xie, Yaël Dillies)

- 23.19.1 Key definitions

### 23.20 Hilbert's Theorem 90

*Source:* `Mathlib.RepresentationTheory.Homological.GroupCohomology.Hilbert90` (204 lines; 2 definitions/instances, 5 results; Riccardo Brasca, Amelia Livingston)


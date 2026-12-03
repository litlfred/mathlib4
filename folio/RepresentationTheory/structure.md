# RepresentationTheory — volume structure

> Mathlib library `Mathlib.RepresentationTheory` at revision `22d79a1`. 45 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **A**: Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- **ETINGOF**: P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Representation theory

## 1. Representations and their morphisms

*Source:* P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827), chap. 2 · 16 modules

- `Mathlib.RepresentationTheory.Action` — Linearization of `G`-sets as representations
- `Mathlib.RepresentationTheory.AlgebraRepresentation.Basic` — Basic facts about algebra representations
- `Mathlib.RepresentationTheory.Basic` — Monoid representations
- `Mathlib.RepresentationTheory.Continuous.Basic` — Continuous representations
- `Mathlib.RepresentationTheory.Continuous.TopRep` — Topological representations
- `Mathlib.RepresentationTheory.Equiv`
- `Mathlib.RepresentationTheory.FDRep` — `FDRep k G` is the category of finite-dimensional `k`-linear representations of `G`.
- `Mathlib.RepresentationTheory.Intertwining` — Intertwining maps
- `Mathlib.RepresentationTheory.Irreducible` — Irreducible representations
- `Mathlib.RepresentationTheory.Rep.Basic` — `Rep k G` is the category of `k`-linear representations of `G`.
- `Mathlib.RepresentationTheory.Rep.Iso` — Equivalence between `Rep k G` and `ModuleCat k[G]`
- `Mathlib.RepresentationTheory.Rep.Res` — Restriction of representations
- `Mathlib.RepresentationTheory.Semisimple` — Semisimple representations
- `Mathlib.RepresentationTheory.Stabilizer` — Stabilizers in representations
- `Mathlib.RepresentationTheory.Submodule` — Invariant submodules of a group representation
- `Mathlib.RepresentationTheory.Subrepresentation` — Subrepresentations

## 2. Finite groups: Maschke and characters

*Source:* P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827), chap. 4 · 3 modules

- `Mathlib.RepresentationTheory.Character` — Characters of representations
- `Mathlib.RepresentationTheory.FinGroupCharZero` — Applications of Maschke's theorem
- `Mathlib.RepresentationTheory.Maschke` — Maschke's theorem

## 3. Invariants, coinvariants, induction

*Source:* P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827), chap. 4–5 · 6 modules

- `Mathlib.RepresentationTheory.Coinduced` — Coinduced representations
- `Mathlib.RepresentationTheory.Coinvariants` — Coinvariants of a group representation
- `Mathlib.RepresentationTheory.FiniteIndex` — (Co)induced representations of a finite index subgroup
- `Mathlib.RepresentationTheory.Induced` — Induced representations
- `Mathlib.RepresentationTheory.Invariants` — Subspace of invariants a group representation
- `Mathlib.RepresentationTheory.Tannaka` — Tannaka duality for finite groups

## 4. Group cohomology

*Source:* Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. X, §8 · 20 modules

- `Mathlib.RepresentationTheory.Homological.ContCohomology.Basic` — Continuous cohomology
- `Mathlib.RepresentationTheory.Homological.ContCohomology.Functoriality` — Functoriality of continuous cohomology
- `Mathlib.RepresentationTheory.Homological.ContCohomology.LowDegree` — Low degree continuous cohomology
- `Mathlib.RepresentationTheory.Homological.ContCohomology.Sha` — The Tate–Shafarevich group of a Galois module
- `Mathlib.RepresentationTheory.Homological.FiniteCyclic` — Projective resolution of `k` as a trivial `k`-linear representation of a finite cyclic group
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.Basic` — The group cohomology of a `k`-linear `G`-representation
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.FiniteCyclic` — Group cohomology of a finite cyclic group
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.Functoriality` — Functoriality of group cohomology
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.Hilbert90` — Hilbert's Theorem 90
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.LongExactSequence` — Long exact sequence in group cohomology
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.LowDegree` — The low-degree cohomology of a `k`-linear `G`-representation
- `Mathlib.RepresentationTheory.Homological.GroupCohomology.Shapiro` — Shapiro's lemma for group cohomology
- `Mathlib.RepresentationTheory.Homological.GroupHomology.Basic` — The group homology of a `k`-linear `G`-representation
- `Mathlib.RepresentationTheory.Homological.GroupHomology.FiniteCyclic` — Group homology of a finite cyclic group
- `Mathlib.RepresentationTheory.Homological.GroupHomology.Functoriality` — Functoriality of group homology
- `Mathlib.RepresentationTheory.Homological.GroupHomology.LongExactSequence` — Long exact sequence in group homology
- `Mathlib.RepresentationTheory.Homological.GroupHomology.LowDegree` — The low-degree homology of a `k`-linear `G`-representation
- `Mathlib.RepresentationTheory.Homological.GroupHomology.Shapiro` — Shapiro's lemma for group homology
- `Mathlib.RepresentationTheory.Homological.Resolution` — The standard and bar resolutions of `k` as a trivial `k`-linear `G`-representation
- `Mathlib.RepresentationTheory.Homological.TateCohomology.Basic` — Tate Cohomology

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


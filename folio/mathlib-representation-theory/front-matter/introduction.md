## Motivation

Representation theory studies [groups](../mathlib-algebra/index.html#term-group) through their linear actions. For finite groups over the complex numbers the theory is complete: every representation decomposes into irreducible ones, and these are classified by their characters, a finite table of numbers that encodes much of the structure of the group. Over other [fields](../mathlib-algebra/index.html#term-field), or for actions on modules that do not decompose, the obstructions are measured by group cohomology, which in the case of Galois groups becomes one of the main tools of number theory. The library contains both sides, the semisimple theory of characters and the homological theory of cohomology, linked by induction from [subgroups](../mathlib-group-theory/index.html#term-subgroup).

## Key results

The volume follows a group acting linearly from its first definition to its cohomology. Chapter 1 sets up :refterm[representations]{#representation} and proves [Schur's lemma](#thm:schur), in its [algebraically closed form](#thm:schur-closed), with the consequence that [irreducible representations of abelian groups are one-dimensional](#thm:abelian-one-dim).

Chapter 2 proves [Maschke's theorem](#thm:maschke) and builds character theory: [invariants are counted by averaging the character](#thm:average-char), characters satisfy the [inner product formula](#thm:char-inner), irreducible characters are [orthonormal](#thm:orthonormal) and [detect irreducibility](#thm:norm-one), and their values are [algebraic integers](#thm:char-integral). Chapter 3 studies the [averaging projection](#thm:average-projection), [Frobenius reciprocity](#thm:frobenius), the [coinduction adjunction](#thm:coind-adjoint), the [agreement of induction and coinduction](#thm:ind-coind) for finite index, and [Tannaka duality](#thm:tannaka). Chapter 4 defines :refterm[group cohomology]{#group-cohomology}, computes [H¹ for trivial coefficients](#thm:h1-trivial), proves the [long exact sequence](#thm:long-exact), [Shapiro's lemma](#thm:shapiro), the [periodic cohomology of cyclic groups](#thm:cyclic) and [Hilbert's Theorem 90](#thm:hilbert-90) with its [cyclic form](#thm:hilbert-90-cyclic).

## How to read this volume

Chapter 1 sets up representations and Schur's lemma, and chapter 2 builds character theory on it. Chapter 3 introduces invariants and induction, which chapter 4 needs for Shapiro's lemma. Chapter 4 can be read after chapter 1 by a reader who wants cohomology without characters. Each chapter ends with a guide to its modules.

## Connections to other volumes

- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): a representation is a [module](../mathlib-algebra/index.html#term-module) over the group [algebra](../mathlib-algebra/index.html#term-algebra), and characters are traces of the linear maps of chapter 1.
- [Category theory](../mathlib-category-theory/index.html#chap:front-matter): the [category](../mathlib-category-theory/index.html#term-category) of representations is monoidal and abelian, induction and coinduction are adjoints, and Tannaka duality reconstructs the group from its fibre [functor](../mathlib-category-theory/index.html#term-functor).
- [Group theory](../mathlib-group-theory/index.html#chap:front-matter): subgroups, cosets and finite cyclic groups supply induction, Shapiro's lemma and periodic cohomology.
- [Field theory](../mathlib-field-theory/index.html#chap:front-matter): Galois groups act on fields, and Hilbert's Theorem 90 is the vanishing of the first cohomology of that action.
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): Galois cohomology and the norm map of chapter 4 are the starting point of class field theory.
- [Algebraic topology](../mathlib-algebraic-topology/index.html#chap:front-matter): group cohomology is the cohomology of the classifying space, built from the standard resolution.

## How this volume is made

This volume narrates Mathlib's `RepresentationTheory` library at revision `22d79a1`: 45 modules arranged in 4 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007); P. Etingof et al., *Introduction to Representation Theory* (AMS 2011; arXiv:0901.0827).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/RepresentationTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/RepresentationTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

## Motivation

Field theory began with the question of which polynomial equations can be solved by formulas, and Galois's answer, that the question is about a group of symmetries of the roots, created modern algebra. The theory studies a field through its extensions: their degrees, the elements they contain and the polynomials those elements satisfy, and the automorphisms that permute the roots. Its central result, the fundamental theorem of Galois theory, turns the lattice of fields between $F$ and $E$ into the lattice of subgroups of a finite group. With it one proves that the quintic is not solvable by radicals, that the cube cannot be doubled with ruler and compass, and that there is exactly one finite field of each prime-power size. The library develops this theory in full generality, including positive characteristic, where separability becomes a real condition, and infinite extensions, where the Galois group is a profinite topological group.

## Key results

The volume starts from [intermediate fields](#def:intermediate-field), the [tower law](#thm:tower-law) for degrees, the [degree of a simple extension](#thm:adjoin-finrank) and [Artin's lemma](#thm:artin) on fixed fields. Chapter 2 introduces the [minimal polynomial](#def:minimal-polynomial), proves that it is [irreducible](#thm:minpoly-irreducible) and [divides every annihilating polynomial](#thm:minpoly-dvd), and proves the [primitive element theorem](#thm:primitive-element), the [uniqueness of splitting fields](#thm:splitting-field-unique), the [existence](#thm:algebraic-closure-exists) and [uniqueness](#thm:algebraic-closure-unique) of algebraic closures, their [classification](#thm:steinitz) and the [Ax–Grothendieck theorem](#thm:ax-grothendieck). Chapter 3 defines [separable polynomials](#def:separable-polynomial), proves the [derivative criterion](#thm:separable-iff-derivative), that [perfect fields have no inseparable polynomials](#thm:perfect-separable), and that the separable degree is [multiplicative](#thm:separable-degree-tower) and [detects separability](#thm:separable-degree-eq).

Chapter 4 defines [Galois extensions](#def:galois-extension), proves that they are [normal and separable](#thm:galois-iff) and [have as many automorphisms as their degree](#thm:card-aut), and proves the [fundamental theorem of Galois theory](#thm:fundamental-theorem), the [normal basis theorem](#thm:normal-basis), the [infinite fundamental theorem](#thm:infinite-galois), the [cyclicity of Kummer extensions](#thm:kummer) and the [Abel–Ruffini theorem](#thm:abel-ruffini). Chapter 5 defines the [size of a finite field](#def:finite-field-card), proves it is a [prime power](#thm:finite-field-card), that [every element is a root of $X^q - X$](#thm:fermat), that [fields of every prime-power size exist](#thm:galois-field) and [are unique](#thm:finite-field-unique), and the [Chevalley–Warning theorem](#thm:chevalley-warning). Chapter 6 proves [Lüroth's theorem](#thm:luroth) and [Liouville's theorem](#thm:liouville) on elementary integration.

## How to read this volume

Chapters 1 and 2 are the foundation: degrees and towers, then algebraic elements, splitting fields and algebraic closures. Chapter 3 on separability is needed for Galois theory in chapter 4, the centre of the volume. Chapter 5 on finite fields can be read after chapter 2 and uses chapter 4 only for the cyclicity of Galois groups, and chapter 6 on rational function fields and differential fields is largely independent. Each chapter ends with a guide to its modules.

## Connections to other volumes

- [Algebra](../mathlib-algebra/index.html#chap:front-matter): the algebraic hierarchy defines fields, polynomials and algebras, on which every chapter builds.
- [Group theory](../mathlib-group-theory/index.html#chap:front-matter): Galois groups are finite groups, and the solvability, Sylow theory and simplicity of alternating groups proved there decide the questions of chapter 4.
- [Linear algebra](../mathlib-linear-algebra/index.html#chap:front-matter): degrees are dimensions of vector spaces, and the tower law of chapter 1 is a statement about bases.
- [Ring theory](../mathlib-ring-theory/index.html#chap:front-matter): integral elements, minimal polynomials over rings, Wedderburn's little theorem and the cyclicity of the multiplicative group of a finite field live there.
- [Number theory](../mathlib-number-theory/index.html#chap:front-matter): number fields, cyclotomic fields and local fields are the main sources of Galois extensions, and absolute Galois groups are their symmetry groups.
- [Model theory](../mathlib-model-theory/index.html#chap:front-matter): the completeness of the theory of algebraically closed fields gives the Ax–Grothendieck theorem of chapter 2.
- [Representation theory](../mathlib-representation-theory/index.html#chap:front-matter): the normal basis theorem says a Galois extension is the regular representation of its group, and Hilbert's theorem 90 is a statement in group cohomology.
- [Algebraic geometry](../mathlib-algebraic-geometry/index.html#chap:front-matter): function fields of curves are finite extensions of rational function fields, the setting of Lüroth's theorem in chapter 6.

## How this volume is made

This volume narrates Mathlib's `FieldTheory` library at revision `22d79a1`: 87 modules arranged in 6 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/FieldTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/FieldTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

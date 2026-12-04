## Motivation

:refterm[Algebra]{#algebra} studies operations and the laws they obey. The same few structures (:refterm[groups]{#group}, :refterm[rings]{#ring}, :refterm[modules]{#module}) appear in number theory, geometry, topology and physics, so a fact proved once from the axioms is available everywhere. A formal library makes that economy literal: Mathlib proves each lemma under the weakest hypotheses that make it true, and the rest of the library reuses it. This volume is a guided reading of that library, in the order a textbook would use rather than the order of its files.

## Key results

The volume moves from one law of composition to two, and then to the structures built on rings. In a group, [the inverse of a product reverses the order](#thm:mul-inv-rev) and [equal products cancel](#thm:mul-left-cancel) (chapter 1); in a ring the [rule of signs](#thm:neg-mul-neg) $(-a)(-b) = ab$ follows from distributivity alone (chapter 4). With both operations available, the classical closed forms for finite sums, [Gauss's formula](#thm:gauss-sum) and [the geometric sum](#thm:geom-sum), are proved by splitting off the last term (chapter 5). :refterm[Polynomials]{#polynomial} in one variable are controlled by degree: [degrees add](#lem:degree-mul), which makes [division with remainder](#thm:division-monic) possible, which gives [the factor theorem](#thm:factor-theorem), which bounds [the number of roots by the degree](#thm:card-roots) (chapter 8). In several variables, polynomial rings are the free commutative algebras, characterised by [their universal property](#thm:mv-universal) (chapter 9). Order brings [the Cauchy–Schwarz inequality](#thm:cauchy-schwarz) for finite sums (chapter 10), the commutator brings [the Jacobi identity](#thm:jacobi) of Lie algebras (chapter 11), and exact sequences bring [the snake lemma](#thm:snake) and [exactness in homology](#thm:homology-exact) (chapter 12).

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:algebra-open-problems) lists open problems and references.

## How this volume is made

This volume narrates Mathlib's `Algebra` library at revision `22d79a1`: 1407 modules arranged in 13 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007); Bourbaki, *Groupes et algèbres de Lie*, chap. I–IX (Hermann 1971–75; Masson 1982; Springer 2006–07); E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Algebra/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Algebra/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

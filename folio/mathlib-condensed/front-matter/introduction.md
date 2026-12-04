## Motivation

Topology and algebra do not mix well: topological abelian [groups](../mathlib-algebra/index.html#term-group) do not form an [abelian category](../mathlib-category-theory/index.html#term-abelian-category), so homological algebra cannot be applied to them directly. :refterm[Condensed]{#condensed} mathematics, developed by Clausen and Scholze from 2018 and independently by Barwick and Haine as pyknotic objects, replaces a [topological space](../mathlib-topology/index.html#term-topological-space) by the [functor](../mathlib-category-theory/index.html#term-functor) of its [continuous maps](../mathlib-topology/index.html#term-continuous) from compact [Hausdorff spaces](../mathlib-topology/index.html#term-hausdorff). Condensed sets contain compactly generated spaces, and condensed abelian groups form an abelian [category](../mathlib-category-theory/index.html#term-category) with exact products and filtered colimits. Mathlib's `Condensed` library builds this theory and its light variant.

## Key results

The volume develops condensed mathematics, in which a topological space is replaced by the sheaf of its continuous maps from profinite sets. Chapter 1 sets up the site. Condensed sets can be built equally from [Stonean or compact Hausdorff spaces](#thm:stonean-equivalence), [epimorphisms are tested on Stonean spaces](#thm:epi-stonean), [compactly generated spaces embed fully faithfully](#thm:compactly-generated), and [discreteness has several equivalent characterisations](#thm:discrete-tfae).

Chapter 2 passes to condensed modules, where the [free module functor is left adjoint to the forgetful functor](#thm:free-forget) and solidity is defined. Chapter 3 restricts to light profinite sets. [Sequential spaces embed fully faithfully](#thm:sequential), [epimorphisms are locally surjective](#thm:light-epi), and the [free module on the convergent sequence is internally projective](#thm:sequence-projective).

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why it is needed and one after saying what it gives and where it leads, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules, linked to the Lean documentation, closes the chapter. The [closing chapter](#prose:condensed-open-problems) lists open problems and references.

## Connections to other volumes

- [Topology](../mathlib-topology/index.html#chap:front-matter): compact Hausdorff, profinite and Stonean spaces, and the compactly generated and sequential spaces that embed into condensed and light condensed sets.
- [Category theory](../mathlib-category-theory/index.html#chap:front-matter): Grothendieck topologies, sheaves and coherent sites, which define condensed objects, and the [adjunctions](../mathlib-category-theory/index.html#term-adjunction) and equivalences of sheaf categories used throughout.
- [Algebra](../mathlib-algebra/index.html#chap:front-matter): the abelian groups and modules whose condensed versions form the abelian categories of chapters 2 and 3.
- [Ring theory](../mathlib-ring-theory/index.html#chap:front-matter): the [rings](../mathlib-algebra/index.html#term-ring) over which condensed modules and solid modules are defined.
- [Set theory](../mathlib-set-theory/index.html#chap:front-matter): the [cardinal](../mathlib-set-theory/index.html#term-cardinal) bounds that make light profinite sets a small category, the reason chapter 3 avoids the size issues of chapter 1.

## How this volume is made

This volume narrates Mathlib's `Condensed` library at revision `22d79a1`: 32 modules arranged in 3 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019); best practice (definitions before use; one subject per chapter).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Condensed/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Condensed/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

## Motivation

Category theory studies mathematical structures through the maps between them. It began as a language for algebraic topology (Eilenberg and Mac Lane, 1945), became the foundation of Grothendieck's algebraic geometry, and is now the organising language of Mathlib itself: [groups](../mathlib-algebra/index.html#term-group), [rings](../mathlib-algebra/index.html#term-ring), spaces and sheaves are all :refterm[categories]{#category} in the library, and theorems proved once for categories apply to each.

## Key results

The volume is built around a short chain of results, each of which the next one uses. The [Yoneda lemma](#thm:yoneda-lemma) (chapter 3) says an object is determined by the maps into it, and its corollary, the [full faithfulness of the Yoneda embedding](#cor:yoneda-embedding), is what makes every universal property determine its object. Applied to :refterm[limits]{#limit} it gives that [limits are unique up to unique isomorphism](#thm:limit-unique), and existence reduces to two shapes because [limits are built from products and equalizers](#thm:limits-from-products) (chapter 4). :refterm[Adjunctions]{#adjunction} organise free and forgetful constructions: [adjoints are unique](#thm:adjoint-unique) and [right adjoints preserve limits](#thm:rapl) (chapter 5), and every adjunction [gives a monad](#prop:adjunction-monad) (chapter 6). For categories with extra structure, Mac Lane's [coherence theorem](#thm:coherence) (chapter 7) lets a [tensor product](../mathlib-linear-algebra/index.html#term-tensor-product) be written without brackets, the [Freyd–Mitchell embedding theorem](#thm:freyd-mitchell) (chapter 8) lets an :refterm[abelian category]{#abelian-category} be treated as a category of modules, and [sheafification](#thm:sheafification) (chapter 9) is a left adjoint, so the results of chapter 5 apply to sheaves.

## How to read this volume

Each chapter opens with an overview, then follows its threads one at a time. A thread introduces each definition and result where the story needs it, with a paragraph before saying why and one after saying what it gives, and ends by describing in prose the Mathlib modules that carry it. A table of all the chapter's modules closes the chapter. The [closing chapter](#prose:category-theory-further) points to further directions and lists references.

## How this volume is made

This volume narrates Mathlib's `CategoryTheory` library at revision `22d79a1`: 1142 modules arranged in 9 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007); E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition); T. Leinster, *Basic Category Theory* (CUP 2014; arXiv:1612.09375, CC BY); The Stacks Project (stacks.math.columbia.edu, GFDL).

The full assignment of modules to chapters, with the source of every heading, is in [`folio/CategoryTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/CategoryTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

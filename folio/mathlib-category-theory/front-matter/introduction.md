## Motivation

Category theory studies mathematical structures through the maps between them. It began as a language for algebraic topology (Eilenberg and Mac Lane, 1945), became the foundation of Grothendieck's algebraic geometry, and is now the organising language of Mathlib itself: groups, rings, spaces and sheaves are all categories in the library, and theorems proved once for categories apply to each.

## Key results

1. **The Yoneda lemma** and the [full faithfulness of the Yoneda embedding](#cor:yoneda-embedding) ([chapter 3](#thm:yoneda-lemma)).
2. **Limits** are [unique up to unique isomorphism](#thm:limit-unique) and are [built from products and equalizers](#thm:limits-from-products) (chapter 4).
3. **Adjunctions.** [Right adjoints preserve limits](#thm:rapl), and [adjoints are unique](#thm:adjoint-unique) (chapter 5).
4. **Monads** [arise from adjunctions](#prop:adjunction-monad) (chapter 6).
5. **Mac Lane's [coherence theorem](#thm:coherence)** for monoidal categories (chapter 7).
6. **The [Freyd–Mitchell embedding theorem](#thm:freyd-mitchell)** for abelian categories (chapter 8).
7. **[Sheafification](#thm:sheafification)** as a left adjoint (chapter 9).

## How to read this volume

Each chapter has an overview with motivation and key results, the definitions with links to Mathlib, the key results with short proofs in words, and examples worked by hand. The [closing chapter](#prose:category-theory-further) points to further directions and lists references.

## How this volume is made

This volume narrates Mathlib's `CategoryTheory` library at revision `22d79a1`: 1142 modules arranged in 9 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition)
- T. Leinster, *Basic Category Theory* (CUP 2014; arXiv:1612.09375, CC BY)
- The Stacks Project (stacks.math.columbia.edu, GFDL)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/CategoryTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/CategoryTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

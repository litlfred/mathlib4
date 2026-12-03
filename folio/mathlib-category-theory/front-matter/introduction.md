This volume narrates Mathlib's `CategoryTheory` library at revision `22d79a1`: 1142 modules arranged in 9 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007)
- E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition)
- T. Leinster, *Basic Category Theory* (CUP 2014; arXiv:1612.09375, CC BY)
- The Stacks Project (stacks.math.columbia.edu, GFDL)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/CategoryTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/CategoryTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

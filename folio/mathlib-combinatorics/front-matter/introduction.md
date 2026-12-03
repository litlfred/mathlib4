This volume narrates Mathlib's `Combinatorics` library at revision `22d79a1`: 192 modules arranged in 6 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- R. Diestel, *Graph Theory* (Springer; free electronic edition), table of contents
- best practice (definitions before use; one subject per chapter)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Combinatorics/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Combinatorics/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

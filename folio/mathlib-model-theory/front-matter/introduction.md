This volume narrates Mathlib's `ModelTheory` library at revision `22d79a1`: 34 modules arranged in 4 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- D. Marker, *Model Theory: An Introduction* (Springer 2002), table of contents

The full assignment of modules to chapters, with the source of every heading, is in [`folio/ModelTheory/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/ModelTheory/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

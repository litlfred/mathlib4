This volume narrates Mathlib's `Analysis` library at revision `22d79a1`: 820 modules arranged in 12 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- Bourbaki, *Espaces vectoriels topologiques*, chap. I–V (Masson 1981; Springer 2007)
- Bourbaki, *Fonctions d'une variable réelle* (Hermann 1976; Springer 2007)
- Bourbaki, *Intégration*, chap. I–IX (Hermann 1965–69; Springer 2007)
- Bourbaki, *Théories spectrales*, chap. I–II (Hermann 1967; Springer 2019)
- Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71)
- best practice (definitions before use; one subject per chapter)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Analysis/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Analysis/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

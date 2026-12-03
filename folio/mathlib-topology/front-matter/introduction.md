This volume narrates Mathlib's `Topology` library at revision `22d79a1`: 709 modules arranged in 15 chapters.

The library itself is not changed. The volume is an overlay: each chapter points into the library by module, and each definition names the Mathlib declaration that formalises it, so nothing is re-formalised.

The chapters follow a structure chosen on purpose rather than the library's directory layout. Bourbaki's *Éléments de mathématique* is the first source; where it does not cover a subject, an open-access textbook is used, and otherwise best practice. The sources are:

- A. Hatcher, *Algebraic Topology* (CUP 2002; author's free edition)
- Bourbaki, *Topologie algébrique*, chap. 1–4 (Springer 2016)
- Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007)
- Bourbaki, *Variétés différentielles et analytiques. Fascicule de résultats* (Hermann 1967–71)
- E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition)
- The Stacks Project (stacks.math.columbia.edu, GFDL)

The full assignment of modules to chapters, with the source of every heading, is in [`folio/Topology/structure.md`](https://github.com/litlfred/mathlib4/blob/master/folio/Topology/structure.md).

Mathlib's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) belong to the Lean documentation and are linked from there; they do not set this volume's structure.

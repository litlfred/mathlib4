# Mathlib as a treatise

One paper per mathematical library of mathlib, written from the library's own
formal statements. The order of the libraries is in [libraries.md](libraries.md);
each library's structure is `folio/<Library>/structure.md`.

## The volumes

Every top-level library of Mathlib has a volume of its own, in the order of
[libraries.md](libraries.md). A volume's chapters come from its `structure.md`,
which names the source of every heading: Bourbaki's *Éléments de mathématique*
first, then open-access textbooks, then best practice (owner ruling,
2026-12-03). Mathlib's curriculum maps (`docs/overview.yaml`,
`docs/undergrad.yaml`) are not used for structure.

Each chapter opens with an overview, then gives its definitions, each naming the
Mathlib declaration that formalises it, then lists its modules in import order
with links to the Lean documentation. The volumes are an overlay: no Mathlib
source file is changed.

Information Theory is the worked example, narrated result by result. The other
volumes have their structure, chapter overviews, core definitions and module
tables. Narration result by result follows library by library.

| # | Volume | Chapters | Modules | Definitions | Site | Structure |
|---|---|---|---|---|---|---|
| 1 | Logic | 6 | 47 | 4 | [en/mathlib-logic](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-logic/) | [Logic/structure.md](Logic/structure.md) |
| 2 | Order | 11 | 335 | 7 | [en/mathlib-order](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-order/) | [Order/structure.md](Order/structure.md) |
| 3 | Basic Notions | 3 | 52 | 2 | [en/mathlib-basic](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-basic/) | [Basic/structure.md](Basic/structure.md) |
| 4 | Data Types and Numbers | 11 | 663 | 7 | [en/mathlib-data](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-data/) | [Data/structure.md](Data/structure.md) |
| 5 | Set Theory | 4 | 57 | 2 | [en/mathlib-set-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-set-theory/) | [SetTheory/structure.md](SetTheory/structure.md) |
| 6 | Computability | 5 | 29 | 3 | [en/mathlib-computability](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-computability/) | [Computability/structure.md](Computability/structure.md) |
| 7 | Algebra | 13 | 1407 | 15 | [en/mathlib-algebra](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-algebra/) | [Algebra/structure.md](Algebra/structure.md) |
| 8 | Topology | 15 | 709 | 8 | [en/mathlib-topology](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-topology/) | [Topology/structure.md](Topology/structure.md) |
| 9 | Group Theory | 11 | 174 | 5 | [en/mathlib-group-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-group-theory/) | [GroupTheory/structure.md](GroupTheory/structure.md) |
| 10 | Combinatorics | 6 | 192 | 2 | [en/mathlib-combinatorics](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-combinatorics/) | [Combinatorics/structure.md](Combinatorics/structure.md) |
| 11 | Model Theory | 4 | 34 | 3 | [en/mathlib-model-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-model-theory/) | [ModelTheory/structure.md](ModelTheory/structure.md) |
| 12 | Category Theory | 9 | 1142 | 8 | [en/mathlib-category-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-category-theory/) | [CategoryTheory/structure.md](CategoryTheory/structure.md) |
| 13 | Dynamics | 2 | 37 | 2 | [en/mathlib-dynamics](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-dynamics/) | [Dynamics/structure.md](Dynamics/structure.md) |
| 14 | Algebraic Topology | 4 | 167 | 3 | [en/mathlib-algebraic-topology](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-algebraic-topology/) | [AlgebraicTopology/structure.md](AlgebraicTopology/structure.md) |
| 15 | Information Theory | 3 | 9 | 6 | [en/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/information-theory/) | [InformationTheory/structure.md](InformationTheory/structure.md) |
| 16 | Linear Algebra | 9 | 393 | 7 | [en/mathlib-linear-algebra](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-linear-algebra/) | [LinearAlgebra/structure.md](LinearAlgebra/structure.md) |
| 17 | Ring Theory | 15 | 736 | 8 | [en/mathlib-ring-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-ring-theory/) | [RingTheory/structure.md](RingTheory/structure.md) |
| 18 | Analysis | 12 | 820 | 5 | [en/mathlib-analysis](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-analysis/) | [Analysis/structure.md](Analysis/structure.md) |
| 19 | Condensed Mathematics | 3 | 32 | 1 | [en/mathlib-condensed](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-condensed/) | [Condensed/structure.md](Condensed/structure.md) |
| 20 | Field Theory | 6 | 87 | 5 | [en/mathlib-field-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-field-theory/) | [FieldTheory/structure.md](FieldTheory/structure.md) |
| 21 | Representation Theory | 4 | 45 | 2 | [en/mathlib-representation-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-representation-theory/) | [RepresentationTheory/structure.md](RepresentationTheory/structure.md) |
| 22 | Measure Theory | 6 | 343 | 4 | [en/mathlib-measure-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-measure-theory/) | [MeasureTheory/structure.md](MeasureTheory/structure.md) |
| 23 | Geometry | 4 | 170 | 2 | [en/mathlib-geometry](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-geometry/) | [Geometry/structure.md](Geometry/structure.md) |
| 24 | Number Theory | 7 | 255 | 3 | [en/mathlib-number-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-number-theory/) | [NumberTheory/structure.md](NumberTheory/structure.md) |
| 25 | Algebraic Geometry | 7 | 141 | 2 | [en/mathlib-algebraic-geometry](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-algebraic-geometry/) | [AlgebraicGeometry/structure.md](AlgebraicGeometry/structure.md) |
| 26 | Probability | 6 | 141 | 3 | [en/mathlib-probability](https://litlfred.github.io/mathlib4/branches/claude-project-thread-1xjmxi/en/mathlib-probability/) | [Probability/structure.md](Probability/structure.md) |

The site links are the staging preview of this branch.

## Example: Information Theory, in the six UN languages

The first paper written is [Information Theory](information-theory/information-theory.ts)
(9 modules, 37 blocks, 3 chapters). Its front matter (prologue, introduction and
authors' note) is translated into all six UN languages; the chapters are in the
English source.

| Language | Site | Markdown | Front matter | Chapters |
|---|---|---|---|---|
| English (source) | [en/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/en/information-theory/) | [information-theory.en.md](rendered/information-theory.en.md) | source | source |
| العربية | [ar/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/ar/information-theory/) | [information-theory.ar.md](rendered/information-theory.ar.md) | translated | English |
| Español | [es/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/es/information-theory/) | [information-theory.es.md](rendered/information-theory.es.md) | translated | English |
| Français | [fr/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/fr/information-theory/) | [information-theory.fr.md](rendered/information-theory.fr.md) | translated | English |
| Русский | [ru/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/ru/information-theory/) | [information-theory.ru.md](rendered/information-theory.ru.md) | translated | English |
| 中文 | [zh/information-theory](https://litlfred.github.io/mathlib4/branches/claude-project-thread-b830c8/zh/information-theory/) | [information-theory.zh.md](rendered/information-theory.zh.md) | translated | English |

The site is the staging preview of this branch. The Markdown pages are built from the blocks and `translations/<locale>/front-matter.po`
by `buildDocumentMarkdown` and are regenerated, not edited.

### How it was checked

- **Lean to prose.** Every declaration a block names resolves in the library
  source, and every main declaration of each cited module is stated in the paper
  (`lean-narrative-roundtrip`: 28 pass, 0 fail, 9 narrative blocks n/a). An
  independent reviewer, shown only the formal statements and the prose, ruled on
  the 18 result and definition blocks (`lean-narrative-fidelity`: 16 pass, 2 minor
  warnings, 0 fail).
- **Translation.** Coverage, preserved terms and untranslated echoes are checked
  by script (15 of 15 pass). Each locale was translated back into English by an
  agent that saw only that locale's text, and a separate agent compared the
  back-translation with the original (`translation-semantic-roundtrip`: 14 pass,
  1 minor warning).
- **Quotations.** A passage quoted in its own language is kept verbatim in every
  locale (`translation-quotation-verbatim`, record in `translations/quotations.json`).
  This paper quotes none.

The verdicts are in `test/results/`. The translations are agent drafts and have
not been reviewed by a native speaker.

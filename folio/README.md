# Mathlib as a treatise

One paper per mathematical library of mathlib, written from the library's own
formal statements. The order of the libraries is in [libraries.md](libraries.md);
each library's proposed outline is `folio/<Library>/outline.md`.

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

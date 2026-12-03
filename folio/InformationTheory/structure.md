# InformationTheory — volume structure

> Mathlib library `Mathlib.InformationTheory` at revision `22d79a1`. 9 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **COVER**: T. Cover, J. Thomas, *Elements of Information Theory* (Wiley 2006), table of contents

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Information theory

## 1. Hamming distance

*Source:* T. Cover, J. Thomas, *Elements of Information Theory* (Wiley 2006), table of contents, chap. 7 · 1 modules

- `Mathlib.InformationTheory.Hamming` — Hamming spaces

## 2. Source coding

*Source:* T. Cover, J. Thomas, *Elements of Information Theory* (Wiley 2006), table of contents, chap. 5 · 4 modules

- `Mathlib.InformationTheory.Coding.Kraft` — Kraft's Inequality
- `Mathlib.InformationTheory.Coding.KraftMcMillan` — Kraft-McMillan Inequality
- `Mathlib.InformationTheory.Coding.PrefixFree` — Prefix-Free Codes
- `Mathlib.InformationTheory.Coding.UniquelyDecodable` — Uniquely Decodable Codes

## 3. Relative entropy

*Source:* T. Cover, J. Thomas, *Elements of Information Theory* (Wiley 2006), table of contents, chap. 2 · 4 modules

- `Mathlib.InformationTheory.KullbackLeibler.Basic` — Kullback-Leibler divergence
- `Mathlib.InformationTheory.KullbackLeibler.ChainRule` — Chain rule for the Kullback-Leibler divergence
- `Mathlib.InformationTheory.KullbackLeibler.DataProcessing` — Data processing inequality for the Kullback-Leibler divergence
- `Mathlib.InformationTheory.KullbackLeibler.KLFun` — The real function `fun x ↦ x * log x + 1 - x`

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


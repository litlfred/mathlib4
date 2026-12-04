# Condensed — volume structure

> Mathlib library `Mathlib.Condensed` at revision `22d79a1`. 32 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **SCHOLZE**: P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Condensed mathematics

## 1. Condensed sets and their basic properties

*Source:* P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019), Lectures I–II · 15 modules

- `Mathlib.Condensed.AB` — AB axioms in condensed modules
- `Mathlib.Condensed.Basic` — Condensed Objects
- `Mathlib.Condensed.Discrete.Basic` — Discrete-underlying adjunction
- `Mathlib.Condensed.Discrete.Characterization` — Characterizing discrete condensed sets and `R`-modules.
- `Mathlib.Condensed.Discrete.Colimit` — The condensed set given by left Kan extension from `FintypeCat` to `Profinite`.
- `Mathlib.Condensed.Discrete.LocallyConstant` — The sheaf of locally constant maps on `CompHausLike P`
- `Mathlib.Condensed.Discrete.Module` — Discrete condensed `R`-modules
- `Mathlib.Condensed.EffectiveEpi` — The functor from compact Hausdorff spaces to condensed sets preserves effective epimorphisms
- `Mathlib.Condensed.Epi` — Epimorphisms of condensed objects
- `Mathlib.Condensed.Equivalence` — Sheaves on CompHaus are equivalent to sheaves on Stonean
- `Mathlib.Condensed.Explicit` — The explicit sheaf condition for condensed sets
- `Mathlib.Condensed.Functors` — Functors from categories of topological spaces to condensed sets
- `Mathlib.Condensed.Limits` — Limits in categories of condensed objects
- `Mathlib.Condensed.TopCatAdjunction` — The adjunction between condensed sets and topological spaces
- `Mathlib.Condensed.TopComparison` — The functor from topological spaces to condensed sets

## 2. Condensed abelian groups and solid modules

*Source:* P. Scholze, *Lectures on Condensed Mathematics* (free notes, 2019), Lectures V–VI · 2 modules

- `Mathlib.Condensed.Module` — Condensed `R`-modules
- `Mathlib.Condensed.Solid` — Solid modules

## 3. Light condensed sets

*Source:* best practice (definitions before use; one subject per chapter) · 15 modules

- `Mathlib.Condensed.Light.AB` — Grothendieck's AB axioms for light condensed modules
- `Mathlib.Condensed.Light.Basic` — Light condensed objects
- `Mathlib.Condensed.Light.EffectiveEpi` — The functor from light profinite sets to light condensed sets preserves effective epimorphisms
- `Mathlib.Condensed.Light.Epi` — Epimorphisms of light condensed objects
- `Mathlib.Condensed.Light.Explicit` — The explicit sheaf condition for light condensed sets
- `Mathlib.Condensed.Light.Functors` — Functors from categories of topological spaces to light condensed sets
- `Mathlib.Condensed.Light.Instances` — `HasSheafify` instances
- `Mathlib.Condensed.Light.InternallyProjective` — Characterization of internal projectivity in light condensed modules
- `Mathlib.Condensed.Light.Limits` — Limits in categories of light condensed objects
- `Mathlib.Condensed.Light.Module` — Light condensed `R`-modules
- `Mathlib.Condensed.Light.Monoidal` — Closed symmetric monoidal structure on light condensed modules
- `Mathlib.Condensed.Light.Sequence` — The free light condensed `R`-module `R[ℕ∪∞]` is internally projective
- `Mathlib.Condensed.Light.Small` — Equivalence of light condensed objects with sheaves on a small site
- `Mathlib.Condensed.Light.TopCatAdjunction` — The adjunction between light condensed sets and topological spaces
- `Mathlib.Condensed.Light.TopComparison` — The functor from topological spaces to light condensed sets

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


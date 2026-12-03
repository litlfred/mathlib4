Localising a ring at a multiplicative set inverts its elements universally. Localising at a prime ideal gives a local ring that sees the ring near that prime.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. II.

Its principal modules describe themselves as follows.

- **Localizations away from an element** (`Mathlib.RingTheory.Localization.Away.Basic`): * `IsLocalization.Away (x : R) S` expresses that `S` is a localization away from `x`, as an   abbreviation of `IsLocalization (Submonoid.powers x) S`.
- **Localizations of commutative rings** (`Mathlib.RingTheory.Localization.Basic`): This file contains various basic results on localizations.
- **Localizations of commutative rings** (`Mathlib.RingTheory.Localization.Defs`): We characterize the localization of a commutative ring `R` at a submonoid `M` up to isomorphism; that is, a commutative ring `S` is the localization of `R` at `M` iff we can find a ring homomorphism `f : R →+* S` satisfying 3 properties: 1.
- **Fraction ring / fraction field Frac(R) as localization** (`Mathlib.RingTheory.Localization.FractionRing`).

The chapter gathers 64 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

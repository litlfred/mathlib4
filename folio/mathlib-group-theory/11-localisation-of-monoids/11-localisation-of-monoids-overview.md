Localising a commutative monoid at a submonoid makes its elements invertible in a universal way. It is the monoid-level form of the localisation of rings.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. II, §1.

Its principal modules describe themselves as follows.

- **Localizing commutative monoids away from an element** (`Mathlib.GroupTheory.MonoidLocalization.Away`): We treat the special case of localizing away from an element in the sections `AwayMap` and `Away`.
- **Localizations of commutative monoids** (`Mathlib.GroupTheory.MonoidLocalization.Basic`): Localizing a commutative ring at one of its submonoids does not rely on the ring's addition, so we can generalize localizations to commutative monoids.
- **Mapping properties of monoid localizations** (`Mathlib.GroupTheory.MonoidLocalization.Maps`): Given an `S`-localization map `f : M →* N`, we can define `Submonoid.LocalizationMap.lift`, the homomorphism from `N` induced by a homomorphism from `M` which maps elements of `S` to invertible elements of the codomain.
- **Localization over left Ore sets.** (`Mathlib.GroupTheory.OreLocalization.Basic`): This file defines the localization of a monoid over a left Ore set and proves its universal mapping property.

The chapter gathers 15 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

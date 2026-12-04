In the free monoidal :refterm[category]{#category} on a set of objects, there is at most one arrow between any two objects. Consequently any two arrows built only from associators, unitors and their inverses, between the same two objects of a monoidal category, are equal.

*Lean:* `CategoryTheory.FreeMonoidalCategory.subsingleton_hom` (the `monoidal_coherence` tactic applies it).

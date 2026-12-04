The integers are made from the natural numbers by formally adding inverses, and the rational numbers from the integers by formally adding fractions. [Localisation](../mathlib-ring-theory/index.html#term-localization) of a commutative [monoid](../mathlib-algebra/index.html#term-monoid) is the common construction: given a submonoid $S$, it adjoins inverses of the elements of $S$, with $a/s = b/t$ when $uat = ubs$ for some $u \in S$. When $S$ is the whole monoid the result is the Grothendieck [group](../mathlib-algebra/index.html#term-group), the universal group receiving the monoid, which is how K-theory turns isomorphism classes of vector bundles into a group. Localisation of commutative monoids is the multiplicative half of the localisation of [rings](../mathlib-algebra/index.html#term-ring) in the commutative [algebra volume](../mathlib-algebra/index.html), and Ore localisation extends it to noncommutative monoids satisfying Ore's condition. Mathlib develops localisation maps by a universal property, the Grothendieck group, localisation away from an element, and Ore sets.

**Key results.** [Equality of fractions in a cancellative monoid](#thm:localization-eq); [A cancellative monoid embeds in its Grothendieck group](#thm:grothendieck-injective).

Localising a commutative monoid at a submonoid makes its elements invertible in a universal way. It is the monoid-level form of the localisation of rings.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre commutative* \cite[chap. II, §1]{bourbaki-ac,bourbaki-ca-en}.

It follows 2 threads in turn: [localisation of commutative monoids](#sec:11-localisation-of-monoids-localisation) and [ore localisation](#sec:11-localisation-of-monoids-ore). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 15 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

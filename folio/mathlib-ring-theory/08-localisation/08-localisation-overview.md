Localisation inverts a set of elements. It generalises the construction of $\mathbb{Q}$ from $\mathbb{Z}$, and geometrically it restricts attention to an open subset or to a neighbourhood of a point: localising at a prime ideal $\mathfrak p$ produces the local ring $R_{\mathfrak p}$, whose unique maximal ideal is the extension of $\mathfrak p$, and which records the behaviour of $R$ near $\mathfrak p$. Two facts make localisation central. The prime ideals of a localisation are exactly the primes of $R$ avoiding the inverted set, so localisation selects part of the spectrum. And many properties are local: an element, a module or a map is zero, injective or surjective as soon as it is so after localising at every maximal ideal, so problems reduce to local rings, where Nakayama's lemma is strongest. Mathlib characterises localisations by a universal property rather than a single construction, develops local rings, residue fields and local homomorphisms, proves the local nature of reducedness, finite presentation, projectivity, integral closedness and many other properties, and treats Ore localisation for noncommutative rings.

**Key results.** [The universal property of localisation](#thm:localization-universal); [Primes of a localisation](#thm:primes-of-localization); [Being zero is a local property](#thm:local-zero).

Localising a ring at a multiplicative set inverts its elements universally. Localising at a prime ideal gives a local ring that sees the ring near that prime.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. II.

It follows 3 threads in turn: [localisation](#sec:08-localisation-localisation), [local rings](#sec:08-localisation-local-rings) and [local properties](#sec:08-localisation-local-properties). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 64 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

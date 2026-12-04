An element is integral over a ring $R$ when it is a root of a monic polynomial over $R$, as an algebraic integer is a root of a monic integer polynomial. Integral extensions are the ring-theoretic analogue of finite field extensions and of finite maps of varieties: integral elements form a subring, integrality is transitive, and the integral closure of $\mathbb{Z}$ in a number field is its ring of integers. The central results relate the primes of a ring to those of an integral extension. Every prime has a prime lying over it, primes can be extended along chains (going up), and there are no inclusions between primes over the same prime, so integral extensions preserve Krull dimension. Noether normalisation says that every finitely generated algebra over a field is integral over a polynomial ring, which makes it possible to prove Hilbert's Nullstellensatz, the dictionary between radical ideals and algebraic sets. Mathlib also treats integrally closed domains, going down, quasi-finite algebras and Zariski's main theorem.

**Key results.** [Integrality is transitive](#thm:integral-transitive); [Lying over and going up](#thm:lying-over); [Noether normalisation](#thm:noether-normalization); [Hilbert’s Nullstellensatz](#thm:nullstellensatz).

An element is integral over a ring when it is a root of a monic polynomial over it. Integral extensions satisfy going-up and lying-over, which relate their prime ideals.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. V.

It follows 2 threads in turn: [integral elements and integral closure](#sec:09-integral-extensions-integrality) and [noether normalisation and the nullstellensatz](#sec:09-integral-extensions-nullstellensatz). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 17 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

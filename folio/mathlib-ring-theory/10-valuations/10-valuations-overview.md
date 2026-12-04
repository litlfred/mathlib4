A valuation measures how divisible an element is: the $p$-adic valuation of a rational number counts the factors of $p$ in it, and the order of vanishing of a rational function at a point counts the zeros there. Abstractly a valuation is a multiplicative map to an ordered group, with a zero, satisfying the ultrametric inequality, and its elements of value at most one form a valuation ring, a domain in which of any two elements one divides the other. Valuations are the bridge between algebra and the metric and topological world: a valuation of rank one is an absolute value, and completing with respect to it gives the $p$-adic numbers and Laurent series fields. The most important valuation rings are the discrete valuation rings, the local principal ideal domains that are not fields, which appear as local rings at points of smooth curves and at primes of rings of integers. Mathlib develops valuations, valuation rings and subrings, their extension to localisations and to algebraic extensions, discrete and rank-one valuations, the equivalent characterisations of discrete valuation rings, valuative relations, and ramification groups.

**Key results.** [Divisibility in a valuation ring is total](#thm:valuation-ring-total); [Characterisations of discrete valuation rings](#thm:dvr-tfae).

A valuation measures the size of elements of a field by values in an ordered group. Discrete valuation rings are the local rings of points on curves.

This chapter is part of *Commutative algebra (Bourbaki, Algèbre commutative)*. Its order of subjects follows Bourbaki, *Algèbre commutative*, chap. I–X (Hermann 1961–65; Masson 1983–98; Springer 2006–07), chap. VI.

It follows 2 threads in turn: [valuations and valuation rings](#sec:10-valuations-valuations) and [discrete valuation rings](#sec:10-valuations-dvr). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 27 modules of `Mathlib.RingTheory`, listed with links to their Lean documentation at the end of the chapter.

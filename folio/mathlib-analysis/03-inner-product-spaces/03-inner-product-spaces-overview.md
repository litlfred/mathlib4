An inner product adds angles to lengths. Hilbert spaces, complete :refterm[inner product spaces]{#inner-product-space}, are the setting of quantum mechanics and of Fourier series, and behave almost like Euclidean space: orthogonal projections exist and every [continuous](../mathlib-topology/index.html#term-continuous) functional is an inner product with a fixed vector.

**Key results.** [The Cauchy–Schwarz inequality](#thm:cauchy-schwarz-inner); [Closest points in convex sets](#thm:projection); [The Riesz representation theorem](#thm:riesz).

An inner product gives lengths and angles. Hilbert spaces are the complete inner product spaces; orthogonal projections and the Riesz [representation](../mathlib-representation-theory/index.html#term-representation) theorem hold there.

This chapter is part of *:refterm[Normed spaces]{#normed-space} (Bourbaki, EVT I–V; TS I)*. Its order of subjects follows *Espaces vectoriels topologiques* \cite[chap. V]{bourbaki-evt,bourbaki-tvs-en}.

It follows 4 threads in turn: [inner products, norms and orthogonality](#sec:03-inner-product-spaces-basic), [projections and the riesz representation](#sec:03-inner-product-spaces-projection), [self-adjoint operators and spectral theory](#sec:03-inner-product-spaces-spectral) and [harmonic functions and the laplacian](#sec:03-inner-product-spaces-harmonic). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 56 modules of `Mathlib.Analysis`, listed with links to their Lean documentation at the end of the chapter.

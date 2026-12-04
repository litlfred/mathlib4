An affine space is a vector space that has forgotten its origin: points cannot be added, but they can be subtracted to give vectors, and a vector can be added to a point. This is the natural setting of elementary geometry, where lines and planes need not pass through a chosen origin. Mathlib models it as a torsor of a [module](../mathlib-algebra/index.html#term-module) and develops affine maps, affine subspaces, affine combinations such as barycentres, and affine independence, the right notion of general position for points. Projective space is the other way of completing linear algebra to geometry: the projective space $\mathbb{P}(V)$ is the set of lines through the origin of $V$, in which any two distinct lines in a plane meet. Mathlib constructs projectivisations, their subspaces, collinearity and independence, and counts the points of projective spaces over finite [fields](../mathlib-algebra/index.html#term-field). The chapter's results connect both geometries back to linear algebra.

**Key results.** [Affine independence is linear independence of differences](#thm:affine-independence); [The number of points of a finite projective space](#thm:projective-card).

An affine space is a set on which a vector space acts simply transitively. Projective space is the set of lines through the origin of a vector space.

This chapter is part of *Linear algebra (Bourbaki, Algèbre II)*. Its order of subjects follows *Algèbre* \cite[chap. II, §9]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [affine spaces](#sec:05-affine-and-projective-spaces-affine) and [projective spaces and orientations](#sec:05-affine-and-projective-spaces-projective). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 43 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

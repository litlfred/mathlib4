A bilinear form on $V$ is a function $B(v, w)$ that is linear in each argument; a quadratic form is a function $Q(v) = B(v, v)$, homogeneous of degree two. These are the objects behind dot products, lengths, angles, the second derivative test, conic sections and Lorentzian geometry. When $2$ is invertible, symmetric bilinear forms and quadratic forms determine each other through polarisation, and the basic theorem is that every such form can be diagonalised: there is a basis in which $Q$ becomes a weighted sum of squares. Over an algebraically closed field the weights can be taken to be $0$ or $1$, and over the reals they can be taken to be $0$ and $\pm 1$, with the number of each sign independent of the basis, Sylvester's law of inertia. Mathlib develops bilinear and sesquilinear forms, orthogonality, nondegeneracy, isometries, quadratic maps over arbitrary rings, their polarisation, and their classification over special fields.

**Key results.** [Symmetric bilinear forms have orthogonal bases](#thm:orthogonal-basis); [Every quadratic form is a weighted sum of squares](#thm:weighted-squares); [Real quadratic forms are sums of signed squares](#thm:sylvester).

A bilinear form pairs a module with itself into the ring of scalars. Quadratic forms, orthogonality and the Clifford algebra of a quadratic form are developed here.

This chapter is part of *Forms (Bourbaki, Algèbre IX)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. IX.

It follows 3 threads in turn: [bilinear and sesquilinear forms](#sec:08-bilinear-sesquilinear-and-quadratic-forms-bilinear), [quadratic forms and their classification](#sec:08-bilinear-sesquilinear-and-quadratic-forms-quadratic) and [clifford algebras and spin groups](#sec:08-bilinear-sesquilinear-and-quadratic-forms-clifford). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 40 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

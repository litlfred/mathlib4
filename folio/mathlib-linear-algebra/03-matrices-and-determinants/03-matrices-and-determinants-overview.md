Once bases are chosen, a linear map between free modules of finite rank becomes a matrix, composition becomes matrix multiplication, and change of basis becomes conjugation. Mathlib develops matrices in their own right, indexed by arbitrary finite types, together with the dictionary to linear maps. The determinant is the central invariant: it is the unique alternating multilinear function of the columns with value $1$ on the identity, it is multiplicative, and a square matrix over a commutative ring is invertible exactly when its determinant is a unit. The adjugate matrix makes this explicit and gives Cramer's rule, and special determinants such as Vandermonde's appear in interpolation and coding theory. The chapter also treats elementary and block matrices, the Smith normal form over principal ideal domains, special linear and orthogonal groups, and the rank of a matrix.

**Key results.** [The determinant is multiplicative](#thm:det-mul); [The determinant of the transpose](#thm:det-transpose); [The adjugate identity and invertibility](#thm:adjugate); [The Vandermonde determinant](#thm:vandermonde).

Matrices represent linear maps between free modules once bases are chosen. The determinant of a square matrix is multiplicative and detects invertibility over a commutative ring.

This chapter is part of *Linear algebra (Bourbaki, Algèbre II)*. Its order of subjects follows Bourbaki, *Algèbre*, chap. I–X (Hermann 1970; Masson 1981; Springer 2007), chap. II, §10; chap. III, §8.

It follows 3 threads in turn: [matrices and linear maps](#sec:03-matrices-and-determinants-matrices), [determinants and invertibility](#sec:03-matrices-and-determinants-determinants) and [matrix groups](#sec:03-matrices-and-determinants-groups). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 102 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

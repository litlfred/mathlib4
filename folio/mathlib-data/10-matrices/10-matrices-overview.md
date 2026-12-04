Matrices are the concrete form of linear maps between finite-dimensional free [modules](../mathlib-algebra/index.html#term-module), and in Mathlib a :refterm[matrix]{#matrix} with rows indexed by $m$ and columns by $n$ is simply a function $m \times n \to \alpha$, with arbitrary :refterm[finite]{#set-finite} index types. The Data library supplies the algebra of these arrays: multiplication, transposition, diagonal and block matrices, and their interaction. The [linear algebra volume](../mathlib-linear-algebra/index.html) then attaches [determinants](../mathlib-linear-algebra/index.html#term-determinant), inverses and the correspondence with linear maps. This chapter states that matrix multiplication is associative, that the transpose reverses products, that diagonal matrices multiply entrywise, and that block matrices multiply blockwise, the last being the tool behind every inductive argument on the size of a matrix.

**Key results.** [Matrix multiplication is associative](#thm:matrix-mul-assoc); [The transpose of a product](#thm:transpose-mul); [Diagonal matrices multiply entrywise](#thm:diagonal-mul); [Block matrices multiply blockwise](#thm:block-mul).

This chapter is part of *Numbers*. Its order of subjects follows *Algèbre* \cite[chap. II, §10]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [the algebra of matrices](#sec:10-matrices-algebra) and [block and dependent matrices](#sec:10-matrices-blocks). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 16 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

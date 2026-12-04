The :refterm[tensor product]{#tensor-product} $M \otimes_R N$ of two modules is the universal recipient of bilinear maps: bilinear maps $M \times N \to P$ correspond exactly to linear maps $M \otimes_R N \to P$. It turns multilinear algebra into linear algebra, and it is how one changes the [ring](../mathlib-algebra/index.html#term-ring) of scalars, by forming $S \otimes_R M$, how one builds spaces of functions of several variables, and how quantum mechanics combines systems. Its elements are sums of pure tensors $m \otimes n$, subject to the bilinearity relations, and most elements are not pure. Mathlib constructs the tensor product as a quotient of a free [module](../mathlib-algebra/index.html#term-module), proves its universal property, its associativity, commutativity and unit isomorphisms, its behaviour on bases and dimensions, and its interaction with direct sums, quotients, base change and homomorphism modules. The chapter's results are the universal property and the dimension formula.

**Key results.** [The universal property of the tensor product](#thm:tensor-universal); [The dimension of a tensor product](#thm:tensor-dimension).

The tensor product of two modules turns bilinear maps into linear ones. It is associative, commutative and distributes over direct sums, up to natural isomorphism.

This chapter is part of *Multilinear algebra (Bourbaki, Algèbre III)*. Its order of subjects follows *Algèbre* \cite[chap. II, §3]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [tensor products of modules](#sec:06-tensor-products-tensor) and [multilinear maps and tensor powers](#sec:06-tensor-products-multilinear). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 45 modules of `Mathlib.LinearAlgebra`, listed with links to their Lean documentation at the end of the chapter.

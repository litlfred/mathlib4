The rational numbers are the field of fractions of the integers, and Lean represents each of them by a reduced fraction: a numerator, a positive denominator, and a proof that the two are coprime. With this [representation](../mathlib-representation-theory/index.html#term-representation) equality is decidable and arithmetic is computable, and Mathlib adds the order, the floor function, square roots of rational squares, and the maps from $\mathbb Q$ into every field of characteristic zero. This chapter states the normal form of a rational number, the countability of $\mathbb Q$, the injectivity of its embedding into every field of characteristic zero, and the computable test for being the square of a rational number, which shows directly that $\sqrt 2$ is irrational. The rationals are dense in the :refterm[reals]{#real} of chapter 8, and their completion with respect to the usual absolute value is $\mathbb R$.

**Key results.** [A rational number is its numerator over its denominator](#thm:num-div-den); [The rationals are countably infinite](#thm:rat-denumerable); [Embedding the rationals into fields of characteristic zero](#thm:cast-injective); [Rational squares](#thm:rat-square).

This chapter is part of *Numbers*. Its order of subjects follows *Algèbre* \cite[chap. I, §9]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [the rational numbers](#sec:07-rational-numbers-rationals) and [nonnegative and dyadic rationals](#sec:07-rational-numbers-nonnegative). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 25 modules of `Mathlib.Data`, listed with links to their Lean documentation at the end of the chapter.

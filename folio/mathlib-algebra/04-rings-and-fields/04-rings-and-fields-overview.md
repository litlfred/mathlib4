A :refterm[ring]{#ring} has two operations linked by the distributive law. Much of school :refterm[algebra]{#algebra}, such as the rule of signs, is a consequence of that law alone and holds in every ring, including rings of matrices, of :refterm[polynomials]{#polynomial} and of functions.

**Key results.** [The rule of signs](#thm:neg-mul-neg).

A ring carries two laws, addition and multiplication, linked by distributivity. A :refterm[field]{#field} is a :refterm[commutative ring]{#commutative-ring} in which every nonzero element is invertible. The chapter also treats characteristic, Euclidean domains and rings with an involution.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §8–§9]{bourbaki-alg,bourbaki-algebra-en}.

It follows 8 threads in turn: [semirings and rings](#sec:04-rings-and-fields-rings), [subrings, subsemirings and quotient rings](#sec:04-rings-and-fields-sub), [fields and euclidean domains](#sec:04-rings-and-fields-fields), [characteristic](#sec:04-rings-and-fields-char), [star rings and the centre](#sec:04-rings-and-fields-star), [specific rings and algebras](#sec:04-rings-and-fields-special), [continued fractions, discriminants and recurrences](#sec:04-rings-and-fields-arith) and [groups acting on rings](#sec:04-rings-and-fields-ringact). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 197 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

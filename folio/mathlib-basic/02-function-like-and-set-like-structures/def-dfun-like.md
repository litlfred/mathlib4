A type $F$ is :defterm[function-like]{#dfun-like} with domain $\alpha$ and codomain family $\beta$ if it comes with an [injective](../mathlib-logic/index.html#term-injective) coercion $F \to \prod_{a \in \alpha} \beta(a)$. Elements of $F$ can then be applied to elements of $\alpha$. The non-dependent case `FunLike` has constant codomain and covers all homomorphisms of algebraic structures.

*Lean:* `DFunLike`.

Given a commutative diagram with exact rows $A_1 \to A_2 \to A_3 \to 0$ and $0 \to B_1 \to B_2 \to B_3$ in an [abelian category](../mathlib-category-theory/index.html#term-abelian-category), with vertical maps $f_i : A_i \to B_i$, there is a connecting map $\delta : \ker f_3 \to \operatorname{coker} f_1$ and an exact sequence
$$\ker f_1 \to \ker f_2 \to \ker f_3 \xrightarrow{\delta} \operatorname{coker} f_1 \to \operatorname{coker} f_2 \to \operatorname{coker} f_3.$$

*Lean:* `CategoryTheory.ShortComplex.SnakeInput.snake_lemma`.

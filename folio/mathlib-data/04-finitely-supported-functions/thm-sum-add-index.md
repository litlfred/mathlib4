Let $h \colon \alpha \to M \to N$ with $N$ a commutative [monoid](../mathlib-algebra/index.html#term-monoid), written additively, satisfy $h(a, 0) = 0$ and $h(a, b_1 + b_2) = h(a, b_1) + h(a, b_2)$. Then $\sum_{a} h(a, f(a) + g(a)) = \sum_a h(a, f(a)) + \sum_a h(a, g(a))$ for all $f, g \colon \alpha \to_0 M$, each sum taken over the relevant support. The additive statement is `Finsupp.sum_add_index'`.

*Lean:* `Finsupp.prod_add_index'`.

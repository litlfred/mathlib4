Let $K$ be a :refterm[number field]{#number-field} with $r_1$ [real](../mathlib-data/index.html#term-real) embeddings and $r_2$ pairs of complex ones, and let $r = r_1 + r_2 - 1$. There are units $\varepsilon_1, \dots, \varepsilon_r$ such that every unit of $\mathcal{O}_K$ is uniquely a root of unity times $\varepsilon_1^{a_1} \cdots \varepsilon_r^{a_r}$ with integers $a_i$.

*Lean:* `NumberField.Units.exist_unique_eq_mul_prod`.

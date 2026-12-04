Let $R$ be a :refterm[Noetherian ring]{#noetherian-ring}, $I$ an :refterm[ideal]{#ideal}, $M$ a finitely generated [module](../mathlib-algebra/index.html#term-module) and $N \subseteq M$ a submodule. There is $k$ such that $I^n M \cap N = I^{n-k}(I^k M \cap N)$ for all $n \ge k$.

*Lean:* `Ideal.exists_pow_inf_eq_pow_smul`.

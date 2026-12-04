Let $\alpha$ be [nonempty](../mathlib-basic/index.html#term-nonempty) and $f : \alpha \to \beta$ :refterm[injective]{#injective}. The function $\mathrm{invFun}\, f$, which sends $b$ to a chosen preimage of $b$ when one exists and to a fixed element of $\alpha$ otherwise, satisfies $\mathrm{invFun}\, f\,(f(a)) = a$ for every $a$.

*Lean:* `Function.leftInverse_invFun`.

A :defterm[Weierstrass curve]{#weierstrass-curve} over a [ring](../mathlib-algebra/index.html#term-ring) $R$ is the cubic $y^2 + a_1 xy + a_3 y = x^3 + a_2 x^2 + a_4 x + a_6$ with coefficients $a_i \in R$. It is an elliptic curve (`WeierstrassCurve.IsElliptic`) when its discriminant $\Delta$ is a unit, and then its :defterm[$j$-invariant]{#j-invariant} is $j = c_4^3/\Delta$, where $c_4$ is a fixed [polynomial](../mathlib-algebra/index.html#term-polynomial) in the coefficients.

*Lean:* `WeierstrassCurve`.

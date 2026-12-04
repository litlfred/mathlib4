If $\varphi$ is [injective](../mathlib-logic/index.html#term-injective) and differentiable on a measurable set $s \subseteq \mathbb{R}^n$ (more generally a finite-dimensional [real](../mathlib-data/index.html#term-real) space), then $\int_{\varphi(s)} g \, d\lambda = \int_s |\det D\varphi(x)| \, g(\varphi(x)) \, dx$.

*Lean:* `MeasureTheory.integral_image_eq_integral_abs_det_fderiv_smul`.

If $f$ is continuous on the closed disc $\overline{B}(c, R)$ and complex-differentiable inside it (except on a countable set), then for $|w - c| < R$,
$$f(w) = \frac{1}{2\pi i}\oint_{|z - c| = R} \frac{f(z)}{z - w}\,dz.$$

*Lean:* `Complex.two_pi_I_inv_smul_circleIntegral_sub_inv_smul_of_differentiable_on_off_countable`.

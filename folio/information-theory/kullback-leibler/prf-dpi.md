For (1) we may assume that $\mu \ll \nu$ and that the log-likelihood ratio is integrable, since otherwise the right side is $\infty$. Then both sides are integrals of $\phi$ applied to a density. The density of $g_*\mu$ with respect to $g_*\nu$, pulled back along $g$, is the conditional expectation of $d\mu/d\nu$ given $g^{-1}$ of the $\sigma$-algebra of $Y$. By Jensen's inequality for the convex function $\phi$ and conditional expectations, $\phi$ of the conditional expectation is at most the conditional expectation of $\phi$, almost everywhere. Integrating gives (1), because the integral of a conditional expectation equals the integral of the function.

(2) is (1) for the identity map from $(X, \mathcal{F})$ to $(X, \mathcal{G})$.

For (3), $\kappa \circ \mu$ is the second marginal of $\mu \otimes \kappa$. So by (1), applied to the projection onto $Y$, and then the special case of the chain rule,
$$\mathrm{KL}(\kappa\circ\mu\,\|\,\kappa\circ\nu) \le \mathrm{KL}(\mu\otimes\kappa\,\|\,\nu\otimes\kappa) = \mathrm{KL}(\mu\,\|\,\nu). \qquad \blacksquare$$

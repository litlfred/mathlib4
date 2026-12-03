Let $\mu, \nu$ be finite measures on $X$, and let $\kappa, \eta$ be Markov kernels from $X$ to $Y$. Write $\mu \otimes \kappa$ for the joint measure on $X \times Y$ whose first marginal is $\mu$ and whose conditional law given $x$ is $\kappa(x)$. Then
$$\mathrm{KL}(\mu \otimes \kappa\,\|\,\nu \otimes \eta) = \mathrm{KL}(\mu\,\|\,\nu) + \mathrm{KL}(\mu \otimes \kappa\,\|\,\mu \otimes \eta).$$
In particular $\mathrm{KL}(\mu \otimes \kappa\,\|\,\nu \otimes \kappa) = \mathrm{KL}(\mu\,\|\,\nu)$.

*Lean:* `klDiv_compProd_eq_add`, `klDiv_compProd_left`.

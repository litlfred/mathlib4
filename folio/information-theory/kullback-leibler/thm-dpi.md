Let $\mu, \nu$ be finite measures on $X$.

1. For every measurable $g : X \to Y$, $\ \mathrm{KL}(g_*\mu\,\|\,g_*\nu) \le \mathrm{KL}(\mu\,\|\,\nu)$.
2. For every sub-$\sigma$-algebra $\mathcal{G}$, $\ \mathrm{KL}(\mu|_{\mathcal{G}}\,\|\,\nu|_{\mathcal{G}}) \le \mathrm{KL}(\mu\,\|\,\nu)$.
3. For every Markov kernel $\kappa$ from $X$ to $Y$, $\ \mathrm{KL}(\kappa \circ \mu\,\|\,\kappa \circ \nu) \le \mathrm{KL}(\mu\,\|\,\nu)$.

*Lean:* `klDiv_map_le`, `klDiv_trim_le`, `klDiv_comp_right_le`.

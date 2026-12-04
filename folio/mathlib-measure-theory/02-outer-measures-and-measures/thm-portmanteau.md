Probability :refterm[measures]{#measure} $\mu_i$ on a metrisable space converge weakly to $\mu$ (integrals of bounded [continuous](../mathlib-topology/index.html#term-continuous) functions converge) as soon as $\mu(G) \le \liminf_i \mu_i(G)$ for every open set $G$.

*Lean:* `MeasureTheory.tendsto_of_forall_isOpen_le_liminf`.

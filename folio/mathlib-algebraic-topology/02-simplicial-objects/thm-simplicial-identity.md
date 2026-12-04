The face maps $\delta_i \colon [n] \to [n+1]$, which skip the value $i$, satisfy $\delta_i \circ \delta_j = \delta_{j+1} \circ \delta_i$ for $i \le j$, together with similar identities involving the degeneracies $\sigma_i \colon [n+1] \to [n]$, which repeat the value $i$. Dually, in a :refterm[simplicial object]{#simplicial-object} the face maps $d_i = X(\delta_i)$ satisfy $d_i d_{j+1} = d_j d_i$ for $i \le j$ (`CategoryTheory.SimplicialObject.δ_comp_δ`).

*Lean:* `SimplexCategory.δ_comp_δ`.

A :defterm[gluing datum]{#glue-data} of :refterm[schemes]{#scheme} consists of schemes $U_i$, open subschemes $V_{ij} \subseteq U_i$ with $V_{ii} = U_i$, and isomorphisms $t_{ij} \colon V_{ij} \to V_{ji}$ with $t_{ii} = \mathrm{id}$ satisfying the cocycle condition $t_{jk} \circ t_{ij} = t_{ik}$ on triple intersections. Its gluing is a scheme $X$ covered by open subschemes isomorphic to the $U_i$ that meet along the $V_{ij}$.

*Lean:* `AlgebraicGeometry.Scheme.GlueData`.

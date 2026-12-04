Let $G$ be finite cyclic with generator $g$ and let $N = \sum_{h \in G} h$ be the norm. For every :refterm[representation]{#representation} $A$ and every even $i > 0$, $H^i(G, A) \cong \ker(g - 1)/N A = A^G / NA$; for odd $i$, $H^i(G, A) \cong \ker N / (g - 1)A$ (`groupCohomologyIsoOdd`).

*Lean:* `Rep.FiniteCyclicGroup.groupCohomologyIsoEven`.

A short exact sequence $0 \to A \to B \to C \to 0$ of :refterm[representations]{#representation} gives a long exact sequence $\cdots \to H^n(G, A) \to H^n(G, B) \to H^n(G, C) \xrightarrow{\delta} H^{n+1}(G, A) \to \cdots$. The theorem states exactness at $H^n(G, B)$; exactness at the other two places is `mapShortComplex₁_exact` and `mapShortComplex₃_exact`.

*Lean:* `groupCohomology.mapShortComplex₂_exact`.

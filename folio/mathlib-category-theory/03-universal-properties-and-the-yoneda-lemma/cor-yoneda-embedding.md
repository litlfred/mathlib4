The :refterm[functor]{#functor} $X \mapsto \mathrm{Hom}(-, X)$ from $\mathbf{C}$ to presheaves on $\mathbf{C}$ is fully faithful: arrows $X \to Y$ correspond bijectively to :refterm[natural transformations]{#nat-trans} $\mathrm{Hom}(-, X) \to \mathrm{Hom}(-, Y)$. In particular $X \cong Y$ as soon as their representable functors are isomorphic.

*Lean:* `CategoryTheory.Yoneda.fullyFaithful`.

The :defterm[Yoneda embedding]{#yoneda} sends an object $X$ of $\mathcal C$ to the :refterm[functor]{#functor} $\mathrm{Hom}(-,X)$. The Yoneda lemma says it is fully faithful: :refterm[natural transformations]{#nat-trans} $\mathrm{Hom}(-,X)\Rightarrow F$ correspond to elements of $F(X)$.

In Mathlib: [`CategoryTheory.yoneda`](https://leanprover-community.github.io/mathlib4_docs/find/?pattern=CategoryTheory.yoneda#doc).

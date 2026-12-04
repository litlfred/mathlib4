1. **Higher categories.** Much modern use of category theory is in $\infty$-categories (Joyal, Lurie), where composition is associative only up to coherent homotopy. Mathlib has the beginnings, in the Algebraic Topology library (`Mathlib.AlgebraicTopology.Quasicategory`: quasicategories, nerves, inner fibrations), but not the $\infty$-categorical Yoneda lemma or adjoint functor theorems at revision `22d79a1`.
2. **Coherence beyond monoidal categories.** Coherence for braided and symmetric monoidal categories (Joyal–Street 1993) says which diagrams commute; unlike the monoidal case, not all of them do, and the answer involves the braid groups.
3. **Elementary topoi.** Lawvere and Tierney's elementary topoi axiomatise categories of sheaves by a subobject classifier. Mathlib defines subobject classifiers (`Mathlib.CategoryTheory.Subobject.Classifier`); the internal logic of a topos is a natural next step.

No open conjecture of category theory is stated as settled here.

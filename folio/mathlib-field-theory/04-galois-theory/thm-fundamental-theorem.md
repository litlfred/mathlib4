Let $E/F$ be finite Galois with [group](../mathlib-algebra/index.html#term-group) $G$. The map sending an :refterm[intermediate field]{#intermediate-field} $M$ to the [subgroup](../mathlib-group-theory/index.html#term-subgroup) $\mathrm{Gal}(E/M)$ of elements fixing $M$ is an order-reversing bijection from intermediate fields to subgroups of $G$, with inverse $H \mapsto E^H$. Moreover $[E : M] = |\mathrm{Gal}(E/M)|$, and $M/F$ is Galois exactly when $\mathrm{Gal}(E/M)$ is normal, with $\mathrm{Gal}(M/F) \cong G/\mathrm{Gal}(E/M)$.

*Lean:* `IsGalois.intermediateFieldEquivSubgroup`.

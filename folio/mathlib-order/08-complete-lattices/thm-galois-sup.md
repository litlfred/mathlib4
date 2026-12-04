If $l : \alpha \to \beta$ and $u : \beta \to \alpha$ between :refterm[complete lattices]{#complete-lattice} form a Galois connection, $l(a) \le b \iff a \le u(b)$, then $l(\sup s) = \sup_{a \in s} l(a)$ for every subset $s$.

*Lean:* `GaloisConnection.l_sSup`.

A :defterm[locally ringed space]{#locally-ringed-space} is a topological space $X$ with a sheaf $\mathcal{O}_X$ of commutative rings all of whose stalks $\mathcal{O}_{X,x}$ are local rings. A morphism $(f, f^\#) : X \to Y$ is a continuous map with a map of sheaves $\mathcal{O}_Y \to f_* \mathcal{O}_X$ whose induced maps on stalks $\mathcal{O}_{Y, f(x)} \to \mathcal{O}_{X, x}$ are local homomorphisms.

*Lean:* `AlgebraicGeometry.LocallyRingedSpace`.

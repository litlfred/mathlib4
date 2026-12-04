Field theory studies a [field](../mathlib-algebra/index.html#term-field) $K$ through the larger fields $L$ that contain it. An extension $L/K$ makes $L$ a vector space over $K$, and its dimension $[L : K]$, the degree, is the first and most useful invariant: it multiplies along towers $K \subseteq M \subseteq L$, and it controls which numbers can be constructed from others. The fields lying between $K$ and $L$ are the :refterm[intermediate fields]{#intermediate-field}, and the smallest one containing a set $S$ is the field $K(S)$ obtained by adjoining $S$. Mathlib makes intermediate fields a [complete lattice](../mathlib-order/index.html#term-complete-lattice), so that [adjunction](../mathlib-category-theory/index.html#term-adjunction), intersections and composita are its operations, and it develops relative degrees, linear disjointness, prime fields, cardinalities and extensions of embeddings. The second source of extensions is symmetry: a finite [group](../mathlib-algebra/index.html#term-group) acting on a field fixes a subfield, and Artin's lemma computes its degree. This is the bridge from groups to fields that Galois theory in chapter 4 turns into a dictionary.

**Key results.** [The tower law](#thm:tower-law); [The degree of a simple extension](#thm:adjoin-finrank); [Artin’s lemma](#thm:artin).

A field extension $L/K$ makes $L$ a vector space over $K$, whose dimension is the degree. Degrees multiply in a tower $K\subseteq L\subseteq M$.

This chapter is part of *Commutative fields (Bourbaki, Algèbre V)*. Its order of subjects follows *Algèbre* \cite[chap. V, §1–§2]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [intermediate fields, adjunction and degrees](#sec:01-extensions-intermediate-fields-and-towers-intermediate) and [embeddings, fixed fields and cardinality](#sec:01-extensions-intermediate-fields-and-towers-embeddings). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 16 modules of `Mathlib.FieldTheory`, listed with links to their Lean documentation at the end of the chapter.

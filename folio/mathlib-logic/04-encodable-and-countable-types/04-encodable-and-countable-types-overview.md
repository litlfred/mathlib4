A :refterm[countable type]{#countable} is one that injects into the natural numbers, and an encodable type is one equipped with a specific injection together with a partial inverse that decodes it. The distinction matters in a constructive setting: an encoding lets one search through a type, decide equality and choose elements computably, while countability only asserts that an encoding exists. Encodable types are used to define computable functions on structured data in the [computability volume](../mathlib-computability/index.html) and to turn countable unions into unions indexed by $\mathbb{N}$ in measure theory. The modules of this chapter define encodings, build them for options, sums, products, lists, vectors and finite function types, and relate them to countability.

**Key results.** [Encodings are injective](#thm:encode-injective); [Countable types are encodable](#thm:of-countable); [Encoding a sum](#thm:sum-encoding); [Countable unions as unions over $\mathbb{N}$](#thm:union-decode).

This chapter is part of *Formal language and logic*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §6]{bourbaki-ens,bourbaki-sets-en}.

It follows one thread, [encodings and countability](#sec:04-encodable-and-countable-types-encodings). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 3 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.

This chapter gathers two results about arithmetic that are stepping stones to the [limits](../mathlib-category-theory/index.html#term-limit) of formal proof. Gödel's incompleteness theorem needs a way to speak about finite sequences of natural numbers using only addition and multiplication, and Gödel's beta function provides it by the Chinese remainder theorem; Mathlib proves the beta function lemma as a step towards formalising the theorem. The hydra game of Kirby and Paris is a game that always terminates although Peano arithmetic cannot prove that it does; Mathlib proves termination for the version in which cut heads regrow with smaller labels, as the well-foundedness of a relation on multisets. Both modules are short, and both point to larger formalisations not yet in the library.

**Key results.** [The coprime moduli of the beta function](#thm:coprime-moduli); [Gödel’s beta function lemma](#thm:beta-lemma); [Every hydra game terminates](#thm:hydra).

This chapter is part of *Formal language and logic*. Its order of subjects follows *Sets, Logic, Computation* \cite[Part "Incompleteness"]{openlogic-slc}.

It follows 2 threads in turn: [gödel’s beta function](#sec:06-g-del-s-incompleteness-and-the-hydra-beta) and [the hydra game](#sec:06-g-del-s-incompleteness-and-the-hydra-hydra-game). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 2 modules of `Mathlib.Logic`, listed with links to their Lean documentation at the end of the chapter.

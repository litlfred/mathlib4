:refterm[Zorn's lemma]{#zorn} is the form of the axiom of choice used in algebra and analysis: to produce a maximal object, check that every chain of objects has an upper bound. It gives bases of vector spaces, [maximal ideals](../mathlib-ring-theory/index.html#term-maximal-ideal), algebraic closures, the Hahn–Banach theorem and ultrafilters. Mathlib proves it from the axiom of choice and also the classical equivalent forms: [Hausdorff](../mathlib-topology/index.html#term-hausdorff)'s maximal chain principle, the Teichmüller–Tukey lemma for families of finite character, and the Bourbaki–Witt fixed point theorem, which needs no choice at all. Kőnig's lemma on infinite finitely branching trees is a weak form of choice that appears in compactness arguments.

**Key results.** [Hausdorff’s maximality principle](#thm:hausdorff-maximal); [The Teichmüller–Tukey lemma](#thm:teichmuller-tukey); [The Bourbaki–Witt theorem](#thm:bourbaki-witt); [Kőnig’s lemma](#thm:konig).

Zorn's lemma gives maximal elements in :refterm[partial orders]{#partial-order} whose chains are bounded. It is the form in which the axiom of choice is used across the library.

This chapter is part of *Ordered sets*. Its order of subjects follows *Théorie des ensembles* \cite[chap. III, §2, no. 4]{bourbaki-ens,bourbaki-sets-en}.

It follows one thread, [zorn’s lemma and its equivalents](#sec:06-zorn-s-lemma-and-the-axiom-of-choice-choice). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 6 modules of `Mathlib.Order`, listed with links to their Lean documentation at the end of the chapter.

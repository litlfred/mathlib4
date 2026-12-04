The Yoneda lemma is the central fact of category theory. It says that an object is determined, up to unique isomorphism, by the maps into it, and that natural transformations out of a representable functor are computed by evaluating at the identity. Every universal property is an instance.

**Key results.** [The Yoneda lemma](#thm:yoneda-lemma); [The Yoneda embedding is fully faithful](#cor:yoneda-embedding).

The Yoneda lemma says an object is determined by the functor it represents. Every universal property is a statement about a representable functor.

This chapter is part of *Categories, functors and natural transformations*. Its order of subjects follows E. Riehl, *Category Theory in Context* (Dover 2016; author's free edition), chap. 2.

It follows 3 threads in turn: [the Yoneda lemma and representable functors](#sec:03-universal-properties-and-the-yoneda-lemma-yoneda), [subobjects and subfunctors](#sec:03-universal-properties-and-the-yoneda-lemma-subobjects) and [generators and separators](#sec:03-universal-properties-and-the-yoneda-lemma-generators). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 34 modules of `Mathlib.CategoryTheory`, listed with links to their Lean documentation at the end of the chapter.

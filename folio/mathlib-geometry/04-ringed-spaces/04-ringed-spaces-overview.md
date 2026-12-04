A ringed space is a topological space together with a sheaf of commutative rings, its functions. Smooth manifolds with their sheaves of smooth functions, complex manifolds with their holomorphic functions and schemes with their regular functions are all ringed spaces, and in each case the stalk at a point, the ring of germs of functions, is a local ring whose maximal ideal consists of the germs vanishing at the point. Mathlib develops the hierarchy of presheafed spaces, sheafed spaces, ringed spaces and locally ringed spaces with their categories, stalks and stalk maps, basic open sets of sections, residue fields and evaluation of sections at points, open immersions and their pullbacks, gluing, and colimits. This is the foundation on which schemes are built in the algebraic geometry volume.

**Key results.** [Morphisms are local on stalks](#thm:stalk-local-hom); [Sections are units on their basic open set](#thm:basic-open-unit); [Basic opens of products](#thm:basic-open-mul); [Evaluation at a point](#thm:evaluation); [Pullbacks along open immersions](#thm:open-immersion-pullback); [Locally ringed spaces have colimits](#thm:lrs-colimits).

This chapter is part of *Geometry*. Its order of subjects follows the Stacks Project \cite[Tag 0090 (ringed spaces)]{stacks}.

It follows 3 threads in turn: [presheafed and sheafed spaces](#sec:04-ringed-spaces-presheafed), [ringed spaces and basic open sets](#sec:04-ringed-spaces-ringed) and [locally ringed spaces](#sec:04-ringed-spaces-locally-ringed). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 10 modules of `Mathlib.Geometry`, listed with links to their Lean documentation at the end of the chapter.

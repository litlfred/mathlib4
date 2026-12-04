[Groups](../mathlib-algebra/index.html#term-group) arise as symmetries, and a group action records how a group moves the points of a set. Every action splits the set into orbits, and the elements fixing a point form its stabiliser, a :refterm[subgroup]{#subgroup} whose cosets correspond to the points of the orbit. This correspondence is the source of most counting arguments in finite group theory: the class equation comes from the action of a group on itself by conjugation, Sylow's theorems in chapter 5 come from actions on subgroups and cosets, and Burnside's lemma counts orbits, and so counts objects up to symmetry. Mathlib defines actions of [monoids](../mathlib-algebra/index.html#term-monoid) and groups, orbits, stabilisers and fixed points, equivariant maps, blocks and primitive actions, multiple transitivity, and Iwasawa's and Jordan's criteria for simplicity and for containing the alternating group.

**Key results.** [The orbit–stabiliser theorem](#thm:orbit-stabilizer); [Burnside’s lemma](#thm:burnside); [The class equation](#thm:class-equation).

A group action lets a group move the points of a set. Orbits, stabilisers and the orbit–stabiliser relation are the basic counting tools, and the class equation follows from them.

This chapter is part of *Groups (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §5]{bourbaki-alg,bourbaki-algebra-en}.

It follows 3 threads in turn: [actions, orbits and stabilisers](#sec:04-group-actions-actions), [equivariant maps and sub-actions](#sec:04-group-actions-equivariant) and [transitivity, primitivity and simplicity criteria](#sec:04-group-actions-primitive). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 32 modules of `Mathlib.GroupTheory`, listed with links to their Lean documentation at the end of the chapter.

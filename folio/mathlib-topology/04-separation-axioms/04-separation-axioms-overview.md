Abstract topological spaces can be pathological: points need not be closed, and limits need not be unique. The separation axioms $T_0$ to $T_6$, organised by Tietze, Urysohn and Alexandrov in the 1920s, measure how well open sets distinguish points and closed sets. The Hausdorff axiom $T_2$ is the one assumed almost everywhere, and normality $T_4$ is what makes continuous real functions plentiful.

**Key results.** [Limits are unique in Hausdorff spaces](#thm:limits-unique); [Urysohn's lemma](#thm:urysohn); [The Tietze extension theorem](#thm:tietze).

The separation axioms $T_0$ to $T_4$ say how well points and closed sets can be separated by open sets. Hausdorff spaces are those in which limits are unique.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §8; chap. IX, §4.

It follows 2 threads in turn: [the separation axioms](#sec:04-separation-axioms-axioms) and [continuous functions on normal spaces](#sec:04-separation-axioms-functions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 21 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

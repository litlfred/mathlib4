Compactness is the topological substitute for finiteness. Heine and Borel found that every open cover of $[a, b]$ by intervals has a finite subcover, and the abstract definition, every open cover has a finite subcover, was given by Alexandrov and Urysohn (1923). Compact sets behave like points: continuous images are compact, real functions on them attain their bounds, and arbitrary products of them are compact (Tychonoff, 1930).

**Key results.** [The extreme value theorem](#thm:extreme-value); [Continuous bijections from compact to Hausdorff spaces are homeomorphisms](#thm:compact-to-t2); [Tychonoff's theorem](#thm:tychonoff); [The Baire category theorem](#thm:baire).

A space is compact when every open cover has a finite subcover. Compactness is preserved by continuous images and by products.

This chapter is part of *Topological structures (Bourbaki, TG I)*. Its order of subjects follows Bourbaki, *Topologie générale*, chap. I–X (Hermann 1971–74; Springer 2007), chap. I, §9.

It follows 4 threads in turn: [compact sets](#sec:05-compactness-compact), [local compactness and its variants](#sec:05-compactness-local), [compactifications](#sec:05-compactness-compactifications) and [the Baire category theorem](#sec:05-compactness-baire). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 22 modules of `Mathlib.Topology`, listed with links to their Lean documentation at the end of the chapter.

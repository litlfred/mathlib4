Additive combinatorics studies the additive structure of finite subsets of abelian groups. Its basic objects are sumsets $A + B = \{a + b\}$, and its basic theme is that a set with a small sumset must be structured, close to a progression or a subgroup, while a dense set must contain additive patterns such as arithmetic progressions. Mathlib proves the Cauchy–Davenport theorem on sumsets in $\mathbb{Z}/p$, the Erdős–Ginzburg–Ziv theorem on zero sums, the Ruzsa triangle and Plünnecke–Ruzsa inequalities relating different sumsets, Freiman homomorphisms and approximate subgroups, Roth's theorem on three-term progressions through the corners theorem and the triangle removal lemma of chapter 2, and Behrend's construction of large progression-free sets.

**Key results.** [The Cauchy–Davenport theorem](#thm:cauchy-davenport); [The Erdős–Ginzburg–Ziv theorem](#thm:egz); [The Ruzsa triangle inequality](#thm:ruzsa-triangle); [The Plünnecke–Ruzsa inequality](#thm:pluennecke); [Roth’s theorem on arithmetic progressions](#thm:roth); [Behrend’s construction](#thm:behrend).

This chapter is part of *Combinatorics*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows 3 threads in turn: [sumsets and their structure](#sec:03-additive-combinatorics-sumsets), [sumsets in cyclic groups and zero sums](#sec:03-additive-combinatorics-zero-sums) and [arithmetic progressions and corners](#sec:03-additive-combinatorics-progressions). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 21 modules of `Mathlib.Combinatorics`, listed with links to their Lean documentation at the end of the chapter.

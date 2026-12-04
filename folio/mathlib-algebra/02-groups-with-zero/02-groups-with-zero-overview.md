A :refterm[field]{#field} is a :refterm[group]{#group} under multiplication once zero is removed. Mathlib packages this as a *:refterm[group with zero]{#group-with-zero}*: a :refterm[monoid]{#monoid} with an absorbing element $0$ in which every other element is invertible. Keeping $0$ inside the structure, with the convention $0^{-1} = 0$, lets one write $a/b$ for all $b$ and state hypotheses like $b \neq 0$ only where they are needed.

**Key results.** [Inverses of nonzero elements](#lem:mul-inv-cancel0).

A group with zero is a monoid that becomes a group once an absorbing zero is set aside. The nonzero elements of a field under multiplication are the model case. Stating division and cancellation here once lets :refterm[rings]{#ring} and fields reuse them.

This chapter is part of *Algebraic structures (Bourbaki, Algèbre I)*. Its order of subjects follows *Algèbre* \cite[chap. I, §9 (rings and fields)]{bourbaki-alg,bourbaki-algebra-en}.

It follows 2 threads in turn: [monoids and groups with zero](#sec:02-groups-with-zero-gwz) and [actions of groups with zero](#sec:02-groups-with-zero-action). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 59 :refterm[modules]{#module} of `Mathlib.Algebra`, listed with links to their Lean documentation at the end of the chapter.

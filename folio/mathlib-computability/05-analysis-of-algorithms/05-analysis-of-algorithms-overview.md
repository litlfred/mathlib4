Divide-and-conquer algorithms split a problem of size $n$ into smaller pieces, solve them recursively and combine the answers, and their running time satisfies a recurrence of the form $T(n) = \sum_i a_i T(b_i n) + g(n)$. Mergesort, Karatsuba multiplication and the fast Fourier transform are all of this kind. The Akra–Bazzi theorem gives the order of growth of the solution directly from the coefficients and the cost $g$ of combining, generalising the master theorem taught in algorithms courses to unequal splits and to sizes rounded to integers. It is the first result of the analysis of algorithms in Mathlib and connects the computability library with asymptotic analysis.

**Key results.** [The Akra–Bazzi theorem](#thm:akra-bazzi).

This chapter is part of *Computability*. Its order of subjects follows best practice (definitions before use; one subject per chapter).

It follows one thread, [the Akra–Bazzi theorem](#sec:05-analysis-of-algorithms-akra-bazzi). Each thread states its definitions and results where the story needs them and then says which Mathlib modules carry it and how they build on one another.

The chapter gathers 3 modules of `Mathlib.Computability`, listed with links to their Lean documentation at the end of the chapter.

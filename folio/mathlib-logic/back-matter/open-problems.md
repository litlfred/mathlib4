These are open questions of mathematics and of formalisation. None is used in this volume.

**Gödel's incompleteness theorems in Mathlib.** The beta function lemma of chapter 6 is a step towards the first incompleteness theorem, which has been formalised in Lean outside Mathlib (the `lean4-logic` project, which Mathlib's module cites) but is not yet in the library. Bringing it in requires a theory of arithmetical definability compatible with the [model theory volume](../mathlib-model-theory/index.html).

**Stronger hydras.** Mathlib's hydra relabels regrown heads by a well-founded relation. The Kirby–Paris hydra, where the number of regrown heads grows with the move number, and the Buchholz hydra, whose termination is not provable even in $\Pi^1_1$-comprehension with bar induction, are listed as future work in `Mathlib.Logic.Hydra`. Formalising them needs [ordinal](../mathlib-set-theory/index.html#term-ordinal) notations up to $\varepsilon_0$ for the first and up to the Takeuti–Feferman–Buchholz ordinal for the second.

**Termination of the Collatz map.** It is open whether iterating $n \mapsto n/2$ for even $n$ and $n \mapsto 3n + 1$ for odd $n$ reaches $1$ from every positive integer. The question is a statement about iterates in the sense of chapter 2; Conway showed that natural generalisations of it are undecidable.

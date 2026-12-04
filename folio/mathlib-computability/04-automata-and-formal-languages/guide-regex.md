[`RegularExpressions`](https://leanprover-community.github.io/mathlib4_docs/Mathlib/Computability/RegularExpressions.html) defines regular expressions with empty, epsilon, letter, sum, concatenation and star, their language by structural recursion into the Kleene algebra of languages, and Brzozowski's derivatives. It defines a matching algorithm by derivatives and proves it correct, which makes membership in the language of a regular expression decidable by computation.

Judging by what these modules import, this part rests on [languages](#sec:04-automata-and-formal-languages-languages).

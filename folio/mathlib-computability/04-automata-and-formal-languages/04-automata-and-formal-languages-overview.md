This chapter is part of *Computability*. Its order of subjects follows The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Computability" (languages).

Its principal modules describe themselves as follows.

- **Deterministic Finite Automata** (`Mathlib.Computability.DFA`): A Deterministic Finite Automaton (DFA) is a state machine which decides membership in a particular `Language`, by following a path uniquely determined by an input string.
- **Epsilon Nondeterministic Finite Automata** (`Mathlib.Computability.EpsilonNFA`): This file contains the definition of an epsilon Nondeterministic Finite Automaton (`εNFA`), a state machine which determines whether a string (implemented as a list over an arbitrary alphabet) is in a regular set by evaluating the string over every possible path, also having access to ε-transitions,
- **Languages** (`Mathlib.Computability.Language`): This file contains the definition and operations on formal languages over an alphabet.
- **Nondeterministic Finite Automata** (`Mathlib.Computability.NFA`): A Nondeterministic Finite Automaton (NFA) is a state machine which decides membership in a particular `Language`, by following every possible path that describes an input string.

The chapter gathers 7 modules of `Mathlib.Computability`, listed with links to their Lean documentation at the end of the chapter.

# Computability — volume structure

> Mathlib library `Mathlib.Computability` at revision `22d79a1`. 29 modules. Each heading names its source; within a chapter, modules keep the import order of `outline.md`. This is an overlay: the library itself is unchanged.

## Ruling

Owner, 2026-12-03: *"I don't need approval on narrative for mathlib4 just go"*. Review of this structure is waived; it was chosen by the agent in the order of authority of `lean-library-ingestion` step 3 (Bourbaki first, then open-access textbooks, then best practice).

## Sources

- **BP**: best practice (definitions before use; one subject per chapter)
- **OLP**: The Open Logic Project, *Sets, Logic, Computation* (CC BY)

The library's own curriculum maps (`docs/overview.yaml`, `docs/undergrad.yaml`) are not a structural source; they are linked from the rendered Lean documentation.

# Part 1. Computability

## 1. Encodings and primitive recursion

*Source:* The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Computability", Recursive functions · 4 modules

- `Mathlib.Computability.Ackermann` — Ackermann function
- `Mathlib.Computability.Encoding` — Encodings
- `Mathlib.Computability.Primrec.Basic` — The primitive recursive functions
- `Mathlib.Computability.Primrec.List` — Primitive recursive functions on Lists

## 2. Partial recursive functions

*Source:* The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Computability", Recursive functions · 8 modules

- `Mathlib.Computability.Halting` — Computability theory and the halting problem
- `Mathlib.Computability.Partrec` — The partial recursive functions
- `Mathlib.Computability.PartrecBasis` — A simplified basis for partial recursive functions
- `Mathlib.Computability.PartrecCode` — Gödel Numbering for Partial Recursive Functions.
- `Mathlib.Computability.RE` — Computable and Recursively Enumerable Predicates
- `Mathlib.Computability.RecursiveIn` — Oracle computability
- `Mathlib.Computability.Reduce` — Strong reducibility and degrees.
- `Mathlib.Computability.TuringDegree` — Turing degrees

## 3. Turing machines

*Source:* The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Turing machines" · 7 modules

- `Mathlib.Computability.StateTransition` — State Transition Systems
- `Mathlib.Computability.TuringMachine.Computable` — Computable functions
- `Mathlib.Computability.TuringMachine.Config` — Modelling partial recursive functions using Turing machines
- `Mathlib.Computability.TuringMachine.PostTuringMachine` — Turing machines
- `Mathlib.Computability.TuringMachine.StackTuringMachine` — Turing machines
- `Mathlib.Computability.TuringMachine.Tape` — Turing machine tapes
- `Mathlib.Computability.TuringMachine.ToPartrec` — Modelling partial recursive functions using Turing machines

## 4. Automata and formal languages

*Source:* The Open Logic Project, *Sets, Logic, Computation* (CC BY), Part "Computability" (languages) · 7 modules

- `Mathlib.Computability.ContextFreeGrammar` — Context-Free Grammars
- `Mathlib.Computability.DFA` — Deterministic Finite Automata
- `Mathlib.Computability.EpsilonNFA` — Epsilon Nondeterministic Finite Automata
- `Mathlib.Computability.Language` — Languages
- `Mathlib.Computability.MyhillNerode` — Myhill–Nerode theorem
- `Mathlib.Computability.NFA` — Nondeterministic Finite Automata
- `Mathlib.Computability.RegularExpressions` — Regular Expressions

## 5. Analysis of algorithms

*Source:* best practice (definitions before use; one subject per chapter) · 3 modules

- `Mathlib.Computability.AkraBazzi.AkraBazzi` — Divide-and-conquer recurrences and the Akra-Bazzi theorem
- `Mathlib.Computability.AkraBazzi.GrowsPolynomially` — Akra-Bazzi theorem: the polynomial growth condition
- `Mathlib.Computability.AkraBazzi.SumTransform` — Akra-Bazzi theorem: the sum transform

# Unplaced

0 modules no source above places; grouped by directory, flagged so a fallback is not mistaken for a choice.


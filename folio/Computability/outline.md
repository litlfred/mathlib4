# Computability — narrative outline

> Linearised from the import graph of `Mathlib/Computability` at revision `c3e54ab` by `lean-library-ingest`. 29 modules, 1605 declarations (416 with docstrings). Chapter order is a topological order of the chapter-level import DAG and section order a topological order of modules, ties broken elementary-first (smaller transitive import closure). Subsections are the headings of each module's own docstring. It is a proposal for an author: every section names the Lean module it narrates, which is its provenance.

## 1. State Transition Systems

### 1.1 State Transition Systems

*Source:* `Mathlib.Computability.StateTransition` (297 lines; 13 definitions/instances, 25 results; Mario Carneiro, Pim Spelier, Daan van Gent)

## 2. Primrec

### 2.1 The primitive recursive functions

*Source:* `Mathlib.Computability.Primrec.Basic` (904 lines; 19 definitions/instances, 136 results; Mario Carneiro) · *cites* [carneiro2019]

### 2.2 Primitive recursive functions on Lists

*Source:* `Mathlib.Computability.Primrec.List` (804 lines; 6 definitions/instances, 96 results; Mario Carneiro) · *cites* [carneiro2019]

## 3. The partial recursive functions

### 3.1 The partial recursive functions

*Source:* `Mathlib.Computability.Partrec` (782 lines; 9 definitions/instances, 105 results; Mario Carneiro) · *cites* [carneiro2019]

## 4. Gödel Numbering for Partial Recursive Functions.

### 4.1 Gödel Numbering for Partial Recursive Functions.

*Source:* `Mathlib.Computability.PartrecCode` (1059 lines; 15 definitions/instances, 38 results; Mario Carneiro) · *cites* [carneiro2019]

## 5. Oracle computability

### 5.1 Oracle computability

*Source:* `Mathlib.Computability.RecursiveIn` (266 lines; 5 definitions/instances, 32 results; Tanner Duve, Elan Roth) · *cites* [odifreddi1989]

## 6. Ackermann function

### 6.1 Ackermann function

*Source:* `Mathlib.Computability.Ackermann` (396 lines; 2 definitions/instances, 45 results; Violeta Hernández Palacios)

- 6.1.1 Proof approach

## 7. A simplified basis for partial recursive functions

### 7.1 A simplified basis for partial recursive functions

*Source:* `Mathlib.Computability.PartrecBasis` (173 lines; 2 definitions/instances, 19 results; Mario Carneiro)

## 8. Computable and Recursively Enumerable Predicates

### 8.1 Computable and Recursively Enumerable Predicates

*Source:* `Mathlib.Computability.RE` (250 lines; 2 definitions/instances, 19 results; Mario Carneiro)

## 9. Turing degrees

### 9.1 Turing degrees

*Source:* `Mathlib.Computability.TuringDegree` (111 lines; 6 definitions/instances, 10 results; Tanner Duve, Elan Roth) · *cites* [odifreddi1989]

## 10. Computability theory and the halting problem

### 10.1 Computability theory and the halting problem

*Source:* `Mathlib.Computability.Halting` (71 lines; 0 definitions/instances, 5 results; Mario Carneiro) · *cites* [carneiro2019]

## 11. Strong reducibility and degrees.

### 11.1 Strong reducibility and degrees.

*Source:* `Mathlib.Computability.Reduce` (437 lines; 19 definitions/instances, 58 results; Minchao Wu, Mario Carneiro) · *cites* [soare1987]

## 12. Languages

### 12.1 Languages

*Source:* `Mathlib.Computability.Language` (413 lines; 19 definitions/instances, 55 results; Fox Thomson, Martin Dvorak, Rudy Peterson)

## 13. Context-Free Grammars

### 13.1 Context-Free Grammars

*Source:* `Mathlib.Computability.ContextFreeGrammar` (369 lines; 11 definitions/instances, 49 results; Martin Dvorak)

- 13.1.1 Main definitions and statements

## 14. Deterministic Finite Automata

### 14.1 Deterministic Finite Automata

*Source:* `Mathlib.Computability.DFA` (395 lines; 12 definitions/instances, 37 results; Fox Thomson, Chris Wong, Rudy Peterson)

## 15. Regular Expressions

### 15.1 Regular Expressions

*Source:* `Mathlib.Computability.RegularExpressions` (372 lines; 13 definitions/instances, 28 results; Fox Thomson)

## 16. Myhill–Nerode theorem

### 16.1 Myhill–Nerode theorem

*Source:* `Mathlib.Computability.MyhillNerode` (110 lines; 2 definitions/instances, 12 results; Chris Wong)

## 17. Nondeterministic Finite Automata

### 17.1 Nondeterministic Finite Automata

*Source:* `Mathlib.Computability.NFA` (416 lines; 12 definitions/instances, 42 results; Fox Thomson, Maja Kądziołka, Chris Wong, Rudy Peterson)

## 18. Epsilon Nondeterministic Finite Automata

### 18.1 Epsilon Nondeterministic Finite Automata

*Source:* `Mathlib.Computability.EpsilonNFA` (395 lines; 13 definitions/instances, 37 results; Fox Thomson, Yaël Dillies, Anthony DeRossi)

- 18.1.1 Conversions between `εNFA` and `NFA`
- 18.1.2 Regex-like operations

## 19. Encodings

### 19.1 Encodings

*Source:* `Mathlib.Computability.Encoding` (266 lines; 32 definitions/instances, 12 results; Pim Spelier, Daan van Gent)

- 19.1.1 Examples
- 19.1.2 Deprecated aliases for `FinEncoding` and unbundled `Γ`

## 20. Turing Machine

### 20.1 Turing machine tapes

*Source:* `Mathlib.Computability.TuringMachine.Tape` (608 lines; 35 definitions/instances, 62 results; Mario Carneiro)

### 20.2 Turing machines

*Source:* `Mathlib.Computability.TuringMachine.PostTuringMachine` (1014 lines; 48 definitions/instances, 27 results; Mario Carneiro)

- 20.2.1 Naming conventions
- 20.2.2 The TM0 model
- 20.2.3 The TM1 model
- 20.2.4 TM1 emulator in TM0
- 20.2.5 TM1(Γ) emulator in TM1(Bool)
- 20.2.6 TM0 emulator in TM1

### 20.3 Turing machines

*Source:* `Mathlib.Computability.TuringMachine.StackTuringMachine` (810 lines; 32 definitions/instances, 25 results; Mario Carneiro)

- 20.3.1 Naming conventions
- 20.3.2 The TM2 model
- 20.3.3 TM2 emulator in TM1

### 20.4 Modelling partial recursive functions using Turing machines

*Source:* `Mathlib.Computability.TuringMachine.Config` (727 lines; 18 definitions/instances, 23 results; Mario Carneiro)

- 20.4.1 A simplified basis for partrec
- 20.4.2 From compositional semantics to sequential semantics

### 20.5 Computable functions

*Source:* `Mathlib.Computability.TuringMachine.Computable` (274 lines; 32 definitions/instances, 0 results; Pim Spelier, Daan van Gent)

### 20.6 Modelling partial recursive functions using Turing machines

*Source:* `Mathlib.Computability.TuringMachine.ToPartrec` (1281 lines; 37 definitions/instances, 72 results; Mario Carneiro)

- 20.6.1 Simulating sequentialized partial recursive functions in TM2

## 21. Akra Bazzi

### 21.1 Akra-Bazzi theorem: the polynomial growth condition

*Source:* `Mathlib.Computability.AkraBazzi.GrowsPolynomially` (690 lines; 1 definitions/instances, 31 results; Frédéric Dupuis)

### 21.2 Akra-Bazzi theorem: the sum transform

*Source:* `Mathlib.Computability.AkraBazzi.SumTransform` (761 lines; 7 definitions/instances, 66 results; Frédéric Dupuis)

- 21.2.1 Main definitions and results
- 21.2.2 Definition of Akra-Bazzi recurrences
- 21.2.3 Smoothing function
- 21.2.4 Akra-Bazzi exponent `p`
- 21.2.5 The sum transform

### 21.3 Divide-and-conquer recurrences and the Akra-Bazzi theorem

*Source:* `Mathlib.Computability.AkraBazzi.AkraBazzi` (681 lines; 1 definitions/instances, 16 results; Frédéric Dupuis)

- 21.3.1 Main definitions and results
- 21.3.2 Implementation
- 21.3.3 Technical lemmas
- 21.3.4 Main proof


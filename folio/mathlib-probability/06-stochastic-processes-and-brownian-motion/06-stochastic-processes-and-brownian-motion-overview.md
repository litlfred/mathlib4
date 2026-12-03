A stochastic process is a family of random variables indexed by time. Brownian motion is the continuous process with independent Gaussian increments.

This chapter is part of *Probability (Durrett)*. Its order of subjects follows R. Durrett, *Probability: Theory and Examples* (CUP; author's free edition), chap. 7–8.

Its principal modules describe themselves as follows.

- **Adapted and progressively measurable processes** (`Mathlib.Probability.Process.Adapted`): This file defines the related notions of a process `u` being (strongly) `Adapted` or `Progressive` (progressively measurable) with respect to a filtration `f`, and proves some basic facts about them.
- **Filtrations** (`Mathlib.Probability.Process.Filtration`): This file defines filtrations of a measurable space and σ-finite filtrations.
- **Hitting times** (`Mathlib.Probability.Process.HittingTime`): Given a stochastic process, the hitting time provides the first time the process "hits" some subset of the state space.
- **Stopping times, stopped processes and stopped values** (`Mathlib.Probability.Process.Stopping`): Definition and properties of stopping times.

The chapter gathers 13 modules of `Mathlib.Probability`, listed with links to their Lean documentation at the end of the chapter.

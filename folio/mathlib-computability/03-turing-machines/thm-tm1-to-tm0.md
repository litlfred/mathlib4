Every TM1 machine $M$, whose states are small programs with branching and goto, is simulated by a TM0 machine $\mathrm{tr}\, M$, which only reads, writes and moves one cell per step: for every input tape $l$, $\mathrm{TM0.eval}(\mathrm{tr}\, M)\, l = \mathrm{TM1.eval}\, M\, l$.

*Lean:* `Turing.TM1to0.tr_eval`.

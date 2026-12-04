For every code $c$ of the intermediate language there is a TM2 machine with four stacks whose run on the initial configuration for input $v$ halts with output $c.\mathrm{eval}\, v$: $\mathrm{eval}(\mathrm{TM2.step}\, \mathrm{tr})(\mathrm{init}\, c\, v) = \mathrm{halt} \langle\$\rangle\, c.\mathrm{eval}\, v$. Composed with the previous theorem, every :refterm[partial recursive function]{#partrec} is computed by a stack machine, and by the further translation `Turing.TM2to1` by a single-tape machine.

*Lean:* `Turing.PartrecToTM2.tr_eval`.

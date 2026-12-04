There is a :refterm[primitive recursive function]{#primrec} $\mathrm{curry}$ on codes with $\mathrm{eval}(\mathrm{curry}\, c\, m)\, n = \mathrm{eval}\, c\, \langle m, n\rangle$. A program of two arguments can be specialised to its first argument, effectively in the code.

*Lean:* `Nat.Partrec.Code.smn`.

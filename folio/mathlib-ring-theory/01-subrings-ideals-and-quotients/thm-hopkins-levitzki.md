A Noetherian [commutative ring](../mathlib-algebra/index.html#term-commutative-ring) is Artinian, that is satisfies the descending chain condition on :refterm[ideals]{#ideal}, if and only if every :refterm[prime ideal]{#prime-ideal} is maximal. Conversely every Artinian [ring](../mathlib-algebra/index.html#term-ring) is Noetherian, by the Hopkins–Levitzki theorem (`IsArtinianRing.tfae`).

*Lean:* `isArtinianRing_iff_krullDimLE_zero`.

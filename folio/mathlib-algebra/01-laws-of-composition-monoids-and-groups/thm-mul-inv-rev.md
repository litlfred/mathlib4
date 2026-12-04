In a :refterm[group]{#group} $G$, for all $a, b \in G$,
$$(ab)^{-1} = b^{-1} a^{-1}.$$
The order reverses: to undo "first $b$, then $a$" one undoes $a$ first.

*Lean:* `mul_inv_rev` (stated for division monoids, which include groups).

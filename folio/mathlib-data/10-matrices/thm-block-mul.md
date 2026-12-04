For block matrices $\begin{pmatrix} A & B \\ C & D \end{pmatrix}$ and $\begin{pmatrix} A' & B' \\ C' & D' \end{pmatrix}$ with compatible index types, the product is $\begin{pmatrix} AA' + BC' & AB' + BD' \\ CA' + DC' & CB' + DD' \end{pmatrix}$.

*Lean:* `Matrix.fromBlocks_multiply`.

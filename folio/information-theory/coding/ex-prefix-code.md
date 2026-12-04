Over the binary alphabet ($D = 2$) the code $S = \{0, 10, 110, 111\}$ is prefix-free: every codeword except $111$ ends at its first $0$, and $111$ contains no $0$, so no codeword begins another. A string such as $1100111$ is decoded left to right without lookahead as $110 \cdot 0 \cdot 111$. Its Kraft sum is
$$2^{-1} + 2^{-2} + 2^{-3} + 2^{-3} = 1,$$
so [Kraft's inequality](#cor:kraft) holds with equality: no codeword can be shortened, and no word can be added, without losing prefix-freeness.

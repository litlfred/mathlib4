Let $K$ be the Kraft sum and $\ell$ the length of the longest codeword. The proof counts concatenations. Fix $r \ge 1$ and expand $K^r$ as a sum over $r$-tuples of codewords, where the tuple $(w_1, \dots, w_r)$ contributes $D^{-|w_1 \cdots w_r|}$. By unique decodability distinct tuples have distinct concatenations, so $K^r$ is a sum of $D^{-|x|}$ over a set $T$ of distinct words $x$. No codeword is empty (Lemma *No empty codeword*), so each $x \in T$ has length between $r$ and $r\ell$. Group $T$ by length. There are at most $D^s$ words of length $s$, and each contributes $D^{-s}$, so each length contributes at most $1$. With at most $r\ell$ lengths,
$$K^r \le r\ell \qquad \text{for every } r \ge 1.$$
If $K > 1$, then $r\ell / K^r \to 0$, since exponential growth beats linear, which contradicts this bound for large $r$. Hence $K \le 1$. $\blacksquare$

*Lean:* `IsUniquelyDecodable.finsetSum_one_div_card_pow_length_le_one`; the concatenation map of $r$ codewords is the private definition `concatFn`.

*Provenance:* this counting argument is due to Karush (1961), and is the proof in Cover and Thomas, Theorem 5.5.1. It is also the argument outlined in the module docstring and in the step comments of the private lemma `kraft_mcmillan_inequality_aux`.

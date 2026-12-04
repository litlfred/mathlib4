For every primitive recursive $f : \mathbb{N} \to \mathbb{N}$ there is an $m$ with $f(n) < A(m, n)$ for all $n$, where $A(0,n) = n+1$, $A(m+1, 0) = A(m, 1)$ and $A(m+1, n+1) = A(m, A(m+1, n))$.

*Lean:* `exists_lt_ack_of_nat_primrec`.

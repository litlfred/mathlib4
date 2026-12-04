Let $r$ be a transitive relation on $\alpha$ and $f : \mathbb{N} \to \alpha$ a sequence. There is a strictly increasing $g : \mathbb{N} \to \mathbb{N}$ such that either $r(f(g(m)), f(g(n)))$ for all $m < n$, or $\neg r(f(g(m)), f(g(n)))$ for all $m < n$.

*Lean:* `exists_increasing_or_nonincreasing_subseq`.

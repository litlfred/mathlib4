Say $p$ is many-one reducible to $q$ when there is a computable $f$ with $p(a) \Leftrightarrow q(f(a))$ for all $a$. If $p$ reduces to $q$ and $q$ is computable, then $p$ is computable.

*Lean:* `computable_of_manyOneReducible`.

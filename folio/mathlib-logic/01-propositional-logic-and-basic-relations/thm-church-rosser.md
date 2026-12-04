Let $r$ be a relation on $\alpha$ and $r^*$ its reflexive transitive closure. Suppose that whenever $a \to b$ and $a \to c$ are single steps of $r$, there is a $d$ with $b \to d$ in at most one step and $c \to^* d$. Then $r^*$ is confluent: if $a \to^* b$ and $a \to^* c$, then $b \to^* d$ and $c \to^* d$ for some $d$.

*Lean:* `Relation.church_rosser`.

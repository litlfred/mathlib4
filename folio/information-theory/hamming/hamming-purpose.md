*Source:* `Mathlib.InformationTheory.Hamming` (Wrenna Robson), revision `c3e54ab`.

Error-correcting codes are measured by how far apart their codewords are, and the distance used is the Hamming distance: the number of positions in which two words differ. The minimum distance of a code is defined in this metric. Words of length $n$ here are elements of a finite product $\prod_{i \in \iota} \beta_i$, where the index set $\iota$ is finite and each alphabet $\beta_i$ has decidable equality. The alphabet may vary from position to position.

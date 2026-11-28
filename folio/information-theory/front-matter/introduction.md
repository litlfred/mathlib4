The three chapters follow the order in which the library builds its subjects. That order is computed from the import graph of the library at revision `c3e54ab`. A chapter comes before every chapter that imports it, and where the graph allows a choice, the chapter that needs less prerequisite mathematics comes first.

**Chapter 1, Hamming spaces.** For words $x, y$ of length $n$, the Hamming distance $d(x,y)$ is the number of positions where they differ. We prove that it is a metric, and that on words over abelian groups it is the distance of a norm, the Hamming weight. This is the metric in which the minimum distance of an error-correcting code is measured.

**Chapter 2, Source coding.** A code is a set $S$ of words over a finite alphabet of $D$ letters. It is *uniquely decodable* if every concatenation of codewords can be parsed in only one way, and *prefix-free* if no codeword begins another. A prefix-free code without the empty word is uniquely decodable. The main theorem is the Kraft–McMillan inequality
$$\sum_{w \in S} D^{-|w|} \le 1$$
for every finite uniquely decodable code. Kraft's inequality for prefix-free codes, finite or infinite, follows from it.

**Chapter 3, The Kullback–Leibler divergence.** For finite measures $\mu, \nu$, the divergence $\mathrm{KL}(\mu\,\|\,\nu)$ is $\int \log \frac{d\mu}{d\nu}\, d\mu + \nu(X) - \mu(X)$ when $\mu \ll \nu$ and the logarithm is integrable, and $\infty$ otherwise. The correction term makes the divergence nonnegative and zero exactly when $\mu = \nu$, for finite measures as well as probability measures. We then prove the chain rule for joint measures built from kernels, and the data processing inequality: neither a measurable map nor a Markov kernel can increase the divergence.

Each section names the Lean module it narrates. Each definition and result names the declaration that proves it, so every statement here can be checked against the library.

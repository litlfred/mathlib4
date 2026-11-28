# Information Theory

<a id="chap:front-matter"></a>
## Front matter

<a id="sec:prologue"></a>
### Prologue

<a id="prose:prologue"></a>
**Prologue.**

This paper is a reading of one small library of formal mathematics, the `InformationTheory` library of mathlib, as a short textbook. Everything stated here is proved in Lean 4. The paper's task is the one a textbook has always had. It puts the results in an order a reader can follow, says what each object is for, and gives each proof in the form a mathematician would write.

The library is small, nine modules in all, and it covers three subjects. The first is the Hamming distance on words of a fixed length. The second is the coding inequalities of Kraft and McMillan, which bound the lengths of the words of a decodable code. The third is the Kullback–Leibler divergence between two finite measures: its definition, Gibbs' inequality, the chain rule and the data processing inequality.

<a id="sec:introduction"></a>
### Introduction

<a id="prose:introduction"></a>
**Introduction.**

The three chapters follow the order in which the library builds its subjects. That order is computed from the import graph of the library at revision `c3e54ab`. A chapter comes before every chapter that imports it, and where the graph allows a choice, the chapter that needs less prerequisite mathematics comes first.

**Chapter 1, Hamming spaces.** For words $x, y$ of length $n$, the Hamming distance $d(x,y)$ is the number of positions where they differ. We prove that it is a metric, and that on words over abelian groups it is the distance of a norm, the Hamming weight. This is the metric in which the minimum distance of an error-correcting code is measured.

**Chapter 2, Source coding.** A code is a set $S$ of words over a finite alphabet of $D$ letters. It is *uniquely decodable* if every concatenation of codewords can be parsed in only one way, and *prefix-free* if no codeword begins another. A prefix-free code without the empty word is uniquely decodable. The main theorem is the Kraft–McMillan inequality
$$\sum_{w \in S} D^{-|w|} \le 1$$
for every finite uniquely decodable code. Kraft's inequality for prefix-free codes, finite or infinite, follows from it.

**Chapter 3, The Kullback–Leibler divergence.** For finite measures $\mu, \nu$, the divergence $\mathrm{KL}(\mu\,\|\,\nu)$ is $\int \log \frac{d\mu}{d\nu}\, d\mu + \nu(X) - \mu(X)$ when $\mu \ll \nu$ and the logarithm is integrable, and $\infty$ otherwise. The correction term makes the divergence nonnegative and zero exactly when $\mu = \nu$, for finite measures as well as probability measures. We then prove the chain rule for joint measures built from kernels, and the data processing inequality: neither a measurable map nor a Markov kernel can increase the divergence.

Each section names the Lean module it narrates. Each definition and result names the declaration that proves it, so every statement here can be checked against the library.

<a id="sec:authors-note"></a>
### Authors' note

<a id="prose:authors-note"></a>
**Authors' note.**

The mathematics here was formalised by the authors of the modules it narrates. Wrenna Robson wrote the Hamming spaces. Elazar Gershuni wrote the codes and the Kraft and McMillan inequalities. Rémy Degenne and Lorenzo Luccioli wrote the Kullback–Leibler divergence. The prose was written from their module documentation, which is the provenance of each section, and from the formal statements, which the prose must agree with.

Three conventions of the formal library show up in the statements. Codes are sets of lists, so a word is a list of letters and its length is $|w|$. The divergence takes values in $[0, \infty]$, so it is nonnegative by definition, and Gibbs' inequality becomes a statement about the real number inside it. The chain rule is proved first in a form that needs no measurability hypothesis. Where a statement here differs in form from its textbook version, a remark says why.

The classical sources are those the modules cite: McMillan (1956) for unique decipherability, and Cover and Thomas, *Elements of Information Theory*, Chapter 5, for Kraft's inequality.

<a id="chap:hamming"></a>
## Hamming spaces

<a id="sec:hamming-distance"></a>
### The Hamming distance

<a id="prose:hamming-purpose"></a>
*Source:* `Mathlib.InformationTheory.Hamming` (Wrenna Robson), revision `c3e54ab`.

Error-correcting codes are measured by how far apart their codewords are, and the distance used is the Hamming distance: the number of positions in which two words differ. The minimum distance of a code is defined in this metric. Words of length $n$ here are elements of a finite product $\prod_{i \in \iota} \beta_i$, where the index set $\iota$ is finite and each alphabet $\beta_i$ has decidable equality. The alphabet may vary from position to position.

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:hamming-dist"></a>
<span class="fa-block-kind">Definition</span> **Hamming distance.** For $x, y \in \prod_{i} \beta_i$, the **Hamming distance** is
$$d_H(x, y) = \#\{\, i \in \iota : x_i \ne y_i \,\},$$
a natural number.

</div>

<div class="fa-block fa-block-proposition" markdown="1">

<a id="prop:hamming-metric"></a>
<span class="fa-block-kind">Proposition</span> **The Hamming distance is a metric.** For all $x, y, z$:

1. $d_H(x, x) = 0$, and $d_H(x, y) = 0$ only if $x = y$;
2. $d_H(x, y) = d_H(y, x)$;
3. $d_H(x, z) \le d_H(x, y) + d_H(y, z)$.

Moreover $d_H(x, y) \le |\iota|$.

<div class="fa-block-meta" markdown="1">

*Lean:* `hammingDist_self`, `eq_of_hammingDist_eq_zero`, `hammingDist_comm`, `hammingDist_triangle`, `hammingDist_le_card_fintype`. The library also proves the left and right forms of the triangle inequality and the usual reformulations (`hammingDist_eq_zero`, `hammingDist_pos`, `hammingDist_lt_one`). Each one corresponds to a general metric-space lemma.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:hamming-metric"></a>
<span class="fa-block-kind">Proof</span> Items 1 and 2 are immediate from the definition, since $x_i \ne x_i$ never holds and $x_i \ne y_i$ is symmetric. For the triangle inequality, if $x_i \ne z_i$ then $x_i \ne y_i$ or $y_i \ne z_i$. So the set of positions where $x$ and $z$ differ is contained in the union of the two sets where $x, y$ and $y, z$ differ. The cardinality of a union is at most the sum of the cardinalities. The bound by $|\iota|$ holds because the set is a subset of $\iota$. $\blacksquare$

</div>

<div class="fa-block fa-block-proposition" markdown="1">

<a id="prop:hamming-maps"></a>
<span class="fa-block-kind">Proposition</span> **Maps applied letter by letter.** Let $f_i : \gamma_i \to \beta_i$ be maps and write $f(x)_i = f_i(x_i)$. Then $d_H(f(x), f(y)) \le d_H(x, y)$, with equality when every $f_i$ is injective.

<div class="fa-block-meta" markdown="1">

*Lean:* `hammingDist_comp_le_hammingDist`, `hammingDist_comp`.

</div>

</div>

<a id="sec:hamming-weight"></a>
### The Hamming weight

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:hamming-norm"></a>
<span class="fa-block-kind">Definition</span> **Hamming weight.** When each $\beta_i$ has a zero, the **Hamming weight** of $x$ is the number of its nonzero entries:
$$\|x\|_H = \#\{\, i : x_i \ne 0 \,\} = d_H(x, 0).$$

<div class="fa-block-meta" markdown="1">

*Lean:* `hammingNorm`, `hammingDist_zero_right`.

</div>

</div>

<div class="fa-block fa-block-proposition" markdown="1">

<a id="prop:hamming-norm"></a>
<span class="fa-block-kind">Proposition</span> **The weight is a norm for the Hamming distance.** If each $\beta_i$ is an additive group, then $d_H(x, y) = \|x - y\|_H$. The weight vanishes only at $0$, and $\|k \cdot x\|_H = \|x\|_H$ when $b \mapsto k \cdot b$ is injective on each $\beta_i$. Hence the words, taken as the type synonym $\mathrm{Hamming}\,\beta$, form a normed group, abelian when the $\beta_i$ are, whose norm is the weight (as a real number) and whose metric is the Hamming distance.

<div class="fa-block-meta" markdown="1">

*Lean:* `hammingDist_eq_hammingNorm`, `hammingNorm_eq_zero`, `hammingNorm_smul`, `Hamming.dist_eq_hammingDist`, `Hamming.norm_eq_hammingNorm`, and the normed abelian group instance on the type `Hamming β`.

</div>

</div>

<div class="fa-block fa-block-remark" markdown="1">

<a id="rem:hamming-synonym"></a>
<span class="fa-block-kind">Remark</span> **Formalisation note: a type synonym.** The product $\prod_i \beta_i$ already carries a metric in mathlib, the supremum metric. To give the same set the Hamming metric without a clash, the library introduces a type synonym `Hamming β` for $\prod_i \beta_i$, with conversions `toHamming` and `ofHamming`, and puts the Hamming metric and norm on the synonym. A reader of the mathematics can ignore the distinction. It matters only when the Lean statement must say which metric is meant.

<div class="fa-block-meta" markdown="1">

*Lean:* `Hamming`, `Hamming.toHamming`, `Hamming.ofHamming`, `Hamming.dist_eq_hammingDist`.

</div>

</div>

<a id="chap:coding"></a>
## Source coding

<a id="sec:uniquely-decodable"></a>
### Uniquely decodable codes

<a id="prose:coding-purpose"></a>
*Source:* `Mathlib.InformationTheory.Coding.UniquelyDecodable`, `.PrefixFree`, `.KraftMcMillan`, `.Kraft` (Elazar Gershuni), revision `c3e54ab`.

A source is encoded by replacing each symbol with a codeword, a finite word over an alphabet $\alpha$ of $D$ letters, and concatenating the results. Decoding is possible only if the concatenation determines the codewords. This chapter shows what that requirement costs: the codewords cannot all be short. Throughout, a **code** is a set $S$ of words over $\alpha$. For a list of codewords $(w_1, \dots, w_r)$, the concatenation $w_1 w_2 \cdots w_r$ is called its *flattening*.

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:uniquely-decodable"></a>
<span class="fa-block-kind">Definition</span> **Uniquely decodable code.** A code $S$ is **uniquely decodable** if any two finite lists of codewords with the same flattening are equal: $w_1 \cdots w_r = v_1 \cdots v_s$ with all $w_i, v_j \in S$ implies $r = s$ and $w_i = v_i$ for all $i$.

</div>

<div class="fa-block fa-block-lemma" markdown="1">

<a id="lem:ud-empty"></a>
<span class="fa-block-kind">Lemma</span> **No empty codeword.** A uniquely decodable code does not contain the empty word. Consequently, flattening is injective on lists of codewords.

<div class="fa-block-meta" markdown="1">

*Lean:* `IsUniquelyDecodable.epsilon_notMem`, `IsUniquelyDecodable.flatten_injective`.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:ud-empty"></a>
<span class="fa-block-kind">Proof</span> If the empty word $\varepsilon$ were a codeword, the lists $()$ and $(\varepsilon)$ would both flatten to $\varepsilon$, yet they are different lists. Injectivity of flattening is the definition restated. $\blacksquare$

</div>

<a id="sec:prefix-free"></a>
### Prefix-free codes

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:prefix-free"></a>
<span class="fa-block-kind">Definition</span> **Prefix-free code.** A code $S$ is **prefix-free** if no codeword is a proper prefix of another: for $x, y \in S$, if $x$ is a prefix of $y$ then $x = y$.

</div>

<div class="fa-block fa-block-theorem" markdown="1">

<a id="thm:prefix-free-ud"></a>
<span class="fa-block-kind">Theorem</span> **Prefix-free codes are uniquely decodable.** A prefix-free code that does not contain the empty word is uniquely decodable. In particular, every prefix-free code with at least two codewords is uniquely decodable.

<div class="fa-block-meta" markdown="1">

*Lean:* `IsPrefixFree.isUniquelyDecodable`, `IsPrefixFree.isUniquelyDecodable_of_nontrivial`.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:prefix-free-ud"></a>
<span class="fa-block-kind">Proof</span> Suppose $w_1 \cdots w_r = v_1 \cdots v_s$ with all words codewords. We argue by induction on $r$. If either list is empty, the common flattening is empty, and the other list must be empty too, since no codeword is empty. Otherwise one of $w_1, v_1$ is a prefix of the other, because both begin the same word. By prefix-freeness $w_1 = v_1$. Cancelling it on the left leaves $w_2 \cdots w_r = v_2 \cdots v_s$, and the induction hypothesis applies.

For the second statement, a prefix-free code containing $\varepsilon$ is $\{\varepsilon\}$, because $\varepsilon$ is a prefix of every word. So a code with two codewords does not contain it. $\blacksquare$

</div>

<a id="sec:kraft-mcmillan"></a>
### The Kraft–McMillan inequality

<div class="fa-block fa-block-theorem" markdown="1">

<a id="thm:kraft-mcmillan"></a>
<span class="fa-block-kind">Theorem</span> **Kraft–McMillan inequality.** Let $\alpha$ be a finite nonempty alphabet of $D$ letters and $S$ a finite uniquely decodable code over $\alpha$. Then
$$\sum_{w \in S} D^{-|w|} \le 1.$$

The left side is the **Kraft sum** of $S$. The inequality is due to McMillan (1956).

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:kraft-mcmillan"></a>
<span class="fa-block-kind">Proof</span> Let $K$ be the Kraft sum and $\ell$ the length of the longest codeword. The proof counts concatenations. Fix $r \ge 1$ and expand $K^r$ as a sum over $r$-tuples of codewords, where the tuple $(w_1, \dots, w_r)$ contributes $D^{-|w_1 \cdots w_r|}$. By unique decodability distinct tuples have distinct concatenations, so $K^r$ is a sum of $D^{-|x|}$ over a set $T$ of distinct words $x$. No codeword is empty (Lemma *No empty codeword*), so each $x \in T$ has length between $r$ and $r\ell$. Group $T$ by length. There are at most $D^s$ words of length $s$, and each contributes $D^{-s}$, so each length contributes at most $1$. With at most $r\ell$ lengths,
$$K^r \le r\ell \qquad \text{for every } r \ge 1.$$
If $K > 1$, then $r\ell / K^r \to 0$, since exponential growth beats linear, which contradicts this bound for large $r$. Hence $K \le 1$. $\blacksquare$

<div class="fa-block-meta" markdown="1">

*Lean:* `IsUniquelyDecodable.finsetSum_one_div_card_pow_length_le_one`; the concatenation map of $r$ codewords is the private definition `concatFn`.

*Provenance:* the counting argument is the one outlined in the module docstring and in the step comments of the private lemma `kraft_mcmillan_inequality_aux`.

</div>

</div>

<a id="sec:kraft"></a>
### Kraft's inequality

<div class="fa-block fa-block-corollary" markdown="1">

<a id="cor:kraft"></a>
<span class="fa-block-kind">Corollary</span> **Kraft's inequality.** The Kraft sum of a finite prefix-free code over a $D$-letter alphabet is at most $1$. For an arbitrary, possibly infinite, prefix-free code $S$, the Kraft sum $\sum_{w \in S} D^{-|w|}$ is summable and at most $1$.

<div class="fa-block-meta" markdown="1">

*Lean:* `IsPrefixFree.finsetSum_one_div_card_pow_length_le_one`, `IsPrefixFree.summable_one_div_card_pow_length`, `IsPrefixFree.tsum_one_div_card_pow_length_le_one`. *Reference:* Cover and Thomas, *Elements of Information Theory*, Chapter 5.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:kraft"></a>
<span class="fa-block-kind">Proof</span> If $\varepsilon \in S$, then $S = \{\varepsilon\}$ and the sum is $D^0 = 1$. Otherwise $S$ is uniquely decodable by Theorem *Prefix-free codes are uniquely decodable*, and the Kraft–McMillan inequality applies. For an infinite code, every finite subset is again prefix-free, so every finite partial sum of the nonnegative series is at most $1$. Hence the series is summable, with sum at most $1$. $\blacksquare$

</div>

<a id="chap:kullback-leibler"></a>
## The Kullback–Leibler divergence

<a id="sec:kl-fun"></a>
### The function $x \log x + 1 - x$

<a id="prose:kl-purpose"></a>
*Source:* `Mathlib.InformationTheory.KullbackLeibler.KLFun`, `.Basic`, `.ChainRule`, `.DataProcessing` (Rémy Degenne, Lorenzo Luccioli), revision `c3e54ab`.

The Kullback–Leibler divergence measures how far one measure is from another. It is an $f$-divergence: an integral against $\nu$ of a convex function of the density $d\mu/d\nu$. Everything in this chapter flows from the convex function that the integral uses, so we begin with it.

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:kl-fun"></a>
<span class="fa-block-kind">Definition</span> **The function klFun.** Let $\phi : \mathbb{R} \to \mathbb{R}$, $\phi(x) = x \log x + 1 - x$, with the convention $0 \log 0 = 0$. The logarithm is the real logarithm of the library, which also sets $\log x = \log |x|$ for $x < 0$; only $x \ge 0$ is used.

</div>

<div class="fa-block fa-block-proposition" markdown="1">

<a id="prop:kl-fun"></a>
<span class="fa-block-kind">Proposition</span> **Properties of klFun.** On $[0, \infty)$ the function $\phi$ is continuous and strictly convex, with $\phi(0) = 1$, $\phi(1) = 0$ and $\phi' = \log$ away from $0$. Hence $\phi \ge 0$ on $[0, \infty)$, and $\phi(x) = 0$ exactly when $x = 1$.

<div class="fa-block-meta" markdown="1">

*Lean:* `strictConvexOn_klFun`, `continuous_klFun`, `klFun_zero`, `klFun_one`, `deriv_klFun`, `klFun_nonneg`, `klFun_eq_zero_iff`.

</div>

</div>

<div class="fa-block fa-block-remark" markdown="1">

<a id="rem:kl-fun-choice"></a>
<span class="fa-block-kind">Remark</span> **Why this function.** For probability measures, adding an affine term $a(x - 1)$ to $\phi$ does not change the integral $\int \phi(d\mu/d\nu)\, d\nu$. Among these choices, $\phi$ is the one with $\phi(1) = 0$ and $\phi'(1) = 0$. That choice is what keeps the divergence nonnegative, and zero only at $\mu = \nu$, for finite measures as well.

</div>

<a id="sec:kl-div"></a>
### The divergence

<div class="fa-block fa-block-definition" markdown="1">

<a id="def:kl-div"></a>
<span class="fa-block-kind">Definition</span> **Kullback–Leibler divergence.** Let $\mu, \nu$ be measures on $X$, and let $\operatorname{llr}(\mu,\nu) = \log \frac{d\mu}{d\nu}$ be the log-likelihood ratio. The **Kullback–Leibler divergence** $\mathrm{KL}(\mu\,\|\,\nu) \in [0, \infty]$ is
$$\mathrm{KL}(\mu\,\|\,\nu) = \int \operatorname{llr}(\mu,\nu)\, d\mu + \nu(X) - \mu(X)$$
if $\mu \ll \nu$ and $\operatorname{llr}(\mu,\nu)$ is $\mu$-integrable, and $\infty$ otherwise. Here the total masses $\mu(X), \nu(X)$ are read as real numbers, an infinite mass counting as $0$, and a negative value of the right-hand side is replaced by $0$. For finite measures that replacement never happens: [Gibbs' inequality](#thm:gibbs) says the right-hand side is nonnegative.

</div>

<div class="fa-block fa-block-proposition" markdown="1">

<a id="prop:kl-as-f-div"></a>
<span class="fa-block-kind">Proposition</span> **The divergence is an f-divergence.** For finite measures with $\mu \ll \nu$ and $\operatorname{llr}(\mu,\nu)$ integrable,
$$\int \operatorname{llr}(\mu,\nu)\, d\mu + \nu(X) - \mu(X) = \int \phi\!\left(\frac{d\mu}{d\nu}\right) d\nu.$$
If $\mu \ll \nu$, the integrability of $\operatorname{llr}(\mu,\nu)$ with respect to $\mu$ is equivalent to that of $\phi(d\mu/d\nu)$ with respect to $\nu$.

<div class="fa-block-meta" markdown="1">

*Lean:* `integral_klFun_rnDeriv`, `integrable_klFun_rnDeriv_iff`.

</div>

</div>

<div class="fa-block fa-block-theorem" markdown="1">

<a id="thm:gibbs"></a>
<span class="fa-block-kind">Theorem</span> **Gibbs' inequality and its converse.** For finite measures $\mu, \nu$ with $\mu \ll \nu$ and integrable log-likelihood ratio,
$$\int \operatorname{llr}(\mu,\nu)\, d\mu + \nu(X) - \mu(X) \ge 0.$$
Moreover $\mathrm{KL}(\mu\,\|\,\nu) = 0$ if and only if $\mu = \nu$.

<div class="fa-block-meta" markdown="1">

*Lean:* `integral_llr_add_sub_measure_univ_nonneg`, `klDiv_eq_zero_iff`.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:gibbs"></a>
<span class="fa-block-kind">Proof</span> By the previous proposition the quantity is $\int \phi(d\mu/d\nu)\, d\nu$, and $\phi \ge 0$ on $[0, \infty)$. If the divergence is zero, it is finite, so $\mu \ll \nu$. The integral of the nonnegative function $\phi(d\mu/d\nu)$ then vanishes, so $\phi(d\mu/d\nu) = 0$ $\nu$-almost everywhere. Since $\phi$ vanishes only at $1$, we get $d\mu/d\nu = 1$ almost everywhere, that is, $\mu = \nu$. Conversely $\mathrm{KL}(\mu\,\|\,\mu) = 0$. $\blacksquare$

</div>

<div class="fa-block fa-block-remark" markdown="1">

<a id="rem:kl-values"></a>
<span class="fa-block-kind">Remark</span> **Formalisation note: values in [0, ∞].** In mathlib the divergence takes values in the extended nonnegative reals, so it is nonnegative by definition. Gibbs' inequality therefore appears as a statement about the real number inside the definition. The correction term $\nu(X) - \mu(X)$ vanishes for probability measures, where the definition reduces to the familiar $\int \log\frac{d\mu}{d\nu}\, d\mu$.

</div>

<a id="sec:chain-rule"></a>
### The chain rule

<div class="fa-block fa-block-theorem" markdown="1">

<a id="thm:chain-rule"></a>
<span class="fa-block-kind">Theorem</span> **Chain rule.** Let $\mu, \nu$ be finite measures on $X$, and let $\kappa, \eta$ be Markov kernels from $X$ to $Y$. Write $\mu \otimes \kappa$ for the joint measure on $X \times Y$ whose first marginal is $\mu$ and whose conditional law given $x$ is $\kappa(x)$. Then
$$\mathrm{KL}(\mu \otimes \kappa\,\|\,\nu \otimes \eta) = \mathrm{KL}(\mu\,\|\,\nu) + \mathrm{KL}(\mu \otimes \kappa\,\|\,\mu \otimes \eta).$$
In particular $\mathrm{KL}(\mu \otimes \kappa\,\|\,\nu \otimes \kappa) = \mathrm{KL}(\mu\,\|\,\nu)$.

<div class="fa-block-meta" markdown="1">

*Lean:* `klDiv_compProd_eq_add`, `klDiv_compProd_left`.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:chain-rule"></a>
<span class="fa-block-kind">Proof</span> The main ingredient is the chain rule for Radon–Nikodym derivatives:
$$\frac{d(\mu\otimes\kappa)}{d(\nu\otimes\eta)} = \frac{d\mu}{d\nu} \cdot \frac{d(\mu\otimes\kappa)}{d(\mu\otimes\eta)}.$$
Taking logarithms splits the log-likelihood ratio of the joint measures into a sum of two. Integrating, with the correction terms matching because the kernels are Markov, gives the identity. Two degenerate cases remain. First, $\mu\otimes\kappa \ll \nu\otimes\eta$ holds if and only if $\mu \ll \nu$ and $\mu\otimes\kappa \ll \mu\otimes\eta$, so if either side is infinite for lack of absolute continuity, so is the other. Second, the same equivalence holds for integrability of the log-likelihood ratios. Its proof uses the convexity of $x \mapsto x \log x$. $\blacksquare$

<div class="fa-block-meta" markdown="1">

*Provenance:* this is the proof outline in the module docstring of `Mathlib.InformationTheory.KullbackLeibler.ChainRule`, section *Proof*.

</div>

</div>

<div class="fa-block fa-block-remark" markdown="1">

<a id="rem:chain-rule-form"></a>
<span class="fa-block-kind">Remark</span> **Formalisation note: the conditional term.** The chain rule is usually written with the conditional divergence $\int \mathrm{KL}(\kappa(x)\,\|\,\eta(x))\, d\mu(x)$ as its second term. That form needs $x \mapsto \mathrm{KL}(\kappa(x)\,\|\,\eta(x))$ to be measurable, which does not hold in every measurable space. The form above, with $\mathrm{KL}(\mu \otimes \kappa\,\|\,\mu \otimes \eta)$, holds with no assumption on $X$ and $Y$, so the library proves it first.

</div>

<a id="sec:data-processing"></a>
### The data processing inequality

<a id="prose:dpi-purpose"></a>
Processing data, deterministically or at random, cannot make two sources easier to distinguish. For the divergence this becomes an inequality, proved here in three forms: for measurable maps, for passing to a sub-$\sigma$-algebra, and for Markov kernels.

<div class="fa-block fa-block-theorem" markdown="1">

<a id="thm:dpi"></a>
<span class="fa-block-kind">Theorem</span> **Data processing inequality.** Let $\mu, \nu$ be finite measures on $X$.

1. For every measurable $g : X \to Y$, $\ \mathrm{KL}(g_*\mu\,\|\,g_*\nu) \le \mathrm{KL}(\mu\,\|\,\nu)$.
2. For every sub-$\sigma$-algebra $\mathcal{G}$, $\ \mathrm{KL}(\mu|_{\mathcal{G}}\,\|\,\nu|_{\mathcal{G}}) \le \mathrm{KL}(\mu\,\|\,\nu)$.
3. For every Markov kernel $\kappa$ from $X$ to $Y$, $\ \mathrm{KL}(\kappa \circ \mu\,\|\,\kappa \circ \nu) \le \mathrm{KL}(\mu\,\|\,\nu)$.

<div class="fa-block-meta" markdown="1">

*Lean:* `klDiv_map_le`, `klDiv_trim_le`, `klDiv_comp_right_le`.

</div>

</div>

<div class="fa-block fa-block-proof" markdown="1">

<a id="prf:dpi"></a>
<span class="fa-block-kind">Proof</span> For (1) we may assume that $\mu \ll \nu$ and that the log-likelihood ratio is integrable, since otherwise the right side is $\infty$. Then both sides are integrals of $\phi$ applied to a density. The density of $g_*\mu$ with respect to $g_*\nu$, pulled back along $g$, is the conditional expectation of $d\mu/d\nu$ given $g^{-1}$ of the $\sigma$-algebra of $Y$. By Jensen's inequality for the convex function $\phi$ and conditional expectations, $\phi$ of the conditional expectation is at most the conditional expectation of $\phi$, almost everywhere. Integrating gives (1), because the integral of a conditional expectation equals the integral of the function.

(2) is (1) for the identity map from $(X, \mathcal{F})$ to $(X, \mathcal{G})$.

For (3), $\kappa \circ \mu$ is the second marginal of $\mu \otimes \kappa$. So by (1), applied to the projection onto $Y$, and then the special case of the chain rule,
$$\mathrm{KL}(\kappa\circ\mu\,\|\,\kappa\circ\nu) \le \mathrm{KL}(\mu\otimes\kappa\,\|\,\nu\otimes\kappa) = \mathrm{KL}(\mu\,\|\,\nu). \qquad \blacksquare$$

</div>

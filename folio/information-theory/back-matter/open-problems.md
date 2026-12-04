The results of this paper are the foundations of a first course; most of the course is still to be formalised. This chapter records, against the pinned revision `c3e54ab`, the standard results that the `InformationTheory` library does not contain. They are formalisation targets, not open mathematical problems: each is a theorem of the literature cited with it.

The first gap concerns **entropy and mutual information**: Shannon entropy, conditional entropy and mutual information of discrete random variables, with their chain rules (Cover and Thomas, Chapter 2). The relative entropy of Chapter 1 is in the library; the entropy itself is not. A Lean development of Shannon entropy for finitely valued random variables exists outside mathlib, in the formalisation of the Polynomial Freiman–Ruzsa conjecture (Gowers, Green, Manners and Tao, 2023).

A second is **the noiseless coding theorem**, comprising [Shannon's lower bound](#rem:source-coding-bound) $L \ge H_D(p)$, the matching upper bound $L < H_D(p) + 1$, and the optimality of Huffman codes (Huffman 1952; Cover and Thomas, §§5.3–5.8).

Third, **the converse of Kraft's inequality** is missing: every list of lengths with Kraft sum at most $1$ is realised by a prefix-free code ([see the example](#ex:kraft-not-sufficient); Kraft 1949).

Fourth, the library has no theory of **codes with a minimum distance**: the minimum distance of a code, the correction of $t$ errors by codes of minimum distance $2t+1$ ([the repetition code](#ex:repetition-code) is the smallest case), the Hamming and Singleton bounds, and linear codes (MacWilliams and Sloane, Chapters 1–2).

Fifth, **inequalities between divergences** are absent, among them Pinsker's inequality $\|\mu - \nu\|_{\mathrm{TV}} \le \sqrt{\mathrm{KL}(\mu\,\|\,\nu)/2}$ for probability measures, and the theory of general $f$-divergences of which the divergence is one case (Csiszár 1967; Polyanskiy and Wu 2025).

Finally, **channel coding** itself is not yet formalised: channel capacity and Shannon's noisy channel coding theorem (Shannon 1948; Cover and Thomas, Chapter 7).

Closing the first two gaps would let the remark of Chapter 2 become a theorem with a Lean reference, and would make the link between the first two chapters formal.

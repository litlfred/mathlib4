The main ingredient is the chain rule for Radon–Nikodym derivatives:
$$\frac{d(\mu\otimes\kappa)}{d(\nu\otimes\eta)} = \frac{d\mu}{d\nu} \cdot \frac{d(\mu\otimes\kappa)}{d(\mu\otimes\eta)}.$$
Taking logarithms splits the log-likelihood ratio of the joint measures into a sum of two. Integrating, with the correction terms matching because the kernels are Markov, gives the identity. Two degenerate cases remain. First, $\mu\otimes\kappa \ll \nu\otimes\eta$ holds if and only if $\mu \ll \nu$ and $\mu\otimes\kappa \ll \mu\otimes\eta$, so if either side is infinite for lack of absolute continuity, so is the other. Second, the same equivalence holds for integrability of the log-likelihood ratios. Its proof uses the convexity of $x \mapsto x \log x$. $\blacksquare$

*Provenance:* this is the proof outline in the module docstring of `Mathlib.InformationTheory.KullbackLeibler.ChainRule`, section *Proof*.

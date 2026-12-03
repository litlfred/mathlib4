When each $\beta_i$ has a zero, the **Hamming weight** of $x$ is the number of its nonzero entries:
$$\|x\|_H = \#\{\, i : x_i \ne 0 \,\} = d_H(x, 0).$$

*Lean:* `hammingNorm`, `hammingDist_zero_right`.

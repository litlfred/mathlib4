For every bilinear map $f : M \times N \to P$ there is a unique linear map $\tilde f : M \otimes_R N \to P$ with $\tilde f(m \otimes n) = f(m, n)$. Uniqueness is the extensionality principle that two linear maps from $M \otimes_R N$ agreeing on pure tensors are equal (`TensorProduct.ext'`).

*Lean:* `TensorProduct.lift.tmul`, the defining equation of `TensorProduct.lift`.

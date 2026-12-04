The encoding of $\alpha \oplus \beta$ interleaves the encodings of the summands: $\mathrm{encode}(\mathrm{inl}\, a) = 2\, \mathrm{encode}(a)$ and $\mathrm{encode}(\mathrm{inr}\, b) = 2\, \mathrm{encode}(b) + 1$ (`Encodable.encode_inr`).

*Lean:* `Encodable.encode_inl`.

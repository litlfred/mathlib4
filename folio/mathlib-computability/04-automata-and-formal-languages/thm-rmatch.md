For a regular expression $P$ and a word $x$, the Boolean function $\mathrm{rmatch}\, P\, x$, computed by taking Brzozowski derivatives of $P$ letter by letter and testing whether the result accepts the empty word, returns true exactly when $x$ belongs to the language of $P$.

*Lean:* `RegularExpression.rmatch_iff_matches'`.

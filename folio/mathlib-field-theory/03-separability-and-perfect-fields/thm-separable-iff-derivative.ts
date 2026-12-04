import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:separable-iff-derivative",
  "title": "An irreducible polynomial is separable iff its derivative is nonzero",
  "uses": [
    "def:separable-polynomial"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.separable_iff_derivative_ne_zero",
    "validation": "external"
  },
  "proofs": [
    "prf:separable-iff-derivative"
  ],
  "tags": [
    "key-result"
  ]
});

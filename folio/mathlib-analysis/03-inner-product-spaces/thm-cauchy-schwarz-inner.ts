import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cauchy-schwarz-inner",
  "title": "The Cauchy–Schwarz inequality",
  "uses": [
    "def:inner-product-space"
  ],
  "lean": {
    "ref": "mathlib:norm_inner_le_norm",
    "validation": "external"
  },
  "proofs": [
    "prf:cauchy-schwarz-inner"
  ],
  "tags": [
    "key-result"
  ]
});

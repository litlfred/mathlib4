import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:neg-mul-neg",
  "title": "The rule of signs",
  "uses": [
    "def:ring"
  ],
  "lean": {
    "ref": "mathlib:neg_mul_neg",
    "validation": "external"
  },
  "proofs": [
    "prf:neg-mul-neg"
  ],
  "tags": [
    "key-result"
  ]
});

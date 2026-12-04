import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:norm-sq-mul",
  "title": "The norm squared is multiplicative",
  "uses": [
    "thm:mul-conj"
  ],
  "lean": {
    "ref": "mathlib:Complex.normSq_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:norm-sq-mul"
  ],
  "tags": [
    "key-result"
  ]
});

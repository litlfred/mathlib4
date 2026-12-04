import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:det-mul",
  "title": "The determinant is multiplicative",
  "uses": [
    "def:determinant"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:det-mul"
  ],
  "tags": [
    "key-result"
  ]
});

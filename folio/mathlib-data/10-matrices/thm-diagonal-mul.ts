import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:diagonal-mul",
  "title": "Diagonal matrices multiply entrywise",
  "uses": [
    "def:matrix"
  ],
  "lean": {
    "ref": "mathlib:Matrix.diagonal_mul_diagonal",
    "validation": "external"
  },
  "proofs": [
    "prf:diagonal-mul"
  ],
  "tags": [
    "key-result"
  ]
});

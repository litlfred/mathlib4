import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:transpose-mul",
  "title": "The transpose of a product",
  "uses": [
    "def:matrix"
  ],
  "lean": {
    "ref": "mathlib:Matrix.transpose_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:transpose-mul"
  ],
  "tags": [
    "key-result"
  ]
});

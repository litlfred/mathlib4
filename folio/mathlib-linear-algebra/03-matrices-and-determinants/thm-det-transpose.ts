import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:det-transpose",
  "title": "The determinant of the transpose",
  "uses": [
    "def:determinant"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_transpose",
    "validation": "external"
  },
  "proofs": [
    "prf:det-transpose"
  ],
  "tags": [
    "key-result"
  ]
});

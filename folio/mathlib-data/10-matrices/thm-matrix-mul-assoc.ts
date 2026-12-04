import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:matrix-mul-assoc",
  "title": "Matrix multiplication is associative",
  "uses": [
    "def:matrix"
  ],
  "lean": {
    "ref": "mathlib:Matrix.mul_assoc",
    "validation": "external"
  },
  "proofs": [
    "prf:matrix-mul-assoc"
  ],
  "tags": [
    "key-result"
  ]
});

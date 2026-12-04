import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:vandermonde",
  "title": "The Vandermonde determinant",
  "uses": [
    "thm:adjugate"
  ],
  "lean": {
    "ref": "mathlib:Matrix.det_vandermonde",
    "validation": "external"
  },
  "proofs": [
    "prf:vandermonde"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:adjugate",
  "title": "The adjugate identity and invertibility",
  "uses": [
    "thm:det-mul"
  ],
  "lean": {
    "ref": "mathlib:Matrix.mul_adjugate",
    "validation": "external"
  },
  "proofs": [
    "prf:adjugate"
  ],
  "tags": [
    "key-result"
  ]
});

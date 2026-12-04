import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:ennreal-mul-top",
  "title": "Multiplication by infinity",
  "uses": [
    "def:ennreal"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.mul_top",
    "validation": "external"
  },
  "proofs": [
    "prf:ennreal-mul-top"
  ],
  "tags": [
    "key-result"
  ]
});

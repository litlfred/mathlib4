import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:rat-square",
  "title": "Rational squares",
  "uses": [
    "thm:num-div-den"
  ],
  "lean": {
    "ref": "mathlib:Rat.exists_mul_self",
    "validation": "external"
  },
  "proofs": [
    "prf:rat-square"
  ],
  "tags": [
    "key-result"
  ]
});

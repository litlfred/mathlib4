import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:num-div-den",
  "title": "A rational number is its numerator over its denominator",
  "uses": [
    "def:rat"
  ],
  "lean": {
    "ref": "mathlib:Rat.num_div_den",
    "validation": "external"
  },
  "proofs": [
    "prf:num-div-den"
  ],
  "tags": [
    "key-result"
  ]
});

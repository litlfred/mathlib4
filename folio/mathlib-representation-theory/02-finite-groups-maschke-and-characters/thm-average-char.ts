import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:average-char",
  "title": "The average of a character counts invariants",
  "uses": [
    "thm:maschke"
  ],
  "lean": {
    "ref": "mathlib:Representation.card_inv_mul_sum_char_eq_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:average-char"
  ],
  "tags": [
    "key-result"
  ]
});

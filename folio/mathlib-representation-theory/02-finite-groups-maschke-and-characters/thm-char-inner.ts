import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:char-inner",
  "title": "The inner product of characters",
  "uses": [
    "thm:average-char"
  ],
  "lean": {
    "ref": "mathlib:Representation.card_inv_mul_sum_char_mul_char_eq_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:char-inner"
  ],
  "tags": [
    "key-result"
  ]
});

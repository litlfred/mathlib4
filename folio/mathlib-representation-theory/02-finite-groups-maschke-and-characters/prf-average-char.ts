import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:average-char",
  "uses": [
    "thm:average-char"
  ],
  "lean": {
    "ref": "mathlib:Representation.card_inv_mul_sum_char_eq_finrank",
    "validation": "external"
  },
  "of": "thm:average-char"
});

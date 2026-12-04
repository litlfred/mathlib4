import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:char-inner",
  "uses": [
    "thm:char-inner"
  ],
  "lean": {
    "ref": "mathlib:Representation.card_inv_mul_sum_char_mul_char_eq_finrank",
    "validation": "external"
  },
  "of": "thm:char-inner"
});

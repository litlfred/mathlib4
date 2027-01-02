import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-card-le-card-mul-left",
  "uses": [
    "lem:pw-card-le-card-mul-left"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_le_card_mul_left",
    "validation": "external"
  },
  "of": "lem:pw-card-le-card-mul-left"
});

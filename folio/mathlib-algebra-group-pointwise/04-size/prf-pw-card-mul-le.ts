import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pw-card-mul-le",
  "uses": [
    "thm:pw-card-mul-le"
  ],
  "lean": {
    "ref": "mathlib:Finset.card_mul_le",
    "validation": "external"
  },
  "of": "thm:pw-card-mul-le"
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:neg-mul-neg",
  "uses": [
    "thm:neg-mul-neg"
  ],
  "lean": {
    "ref": "mathlib:neg_mul_neg",
    "validation": "external"
  },
  "of": "thm:neg-mul-neg"
});

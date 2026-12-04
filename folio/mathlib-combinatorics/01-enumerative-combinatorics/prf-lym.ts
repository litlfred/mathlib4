import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:lym",
  "uses": [
    "thm:lym"
  ],
  "lean": {
    "ref": "mathlib:Finset.lubell_yamamoto_meshalkin_inequality_sum_inv_choose",
    "validation": "external"
  },
  "of": "thm:lym"
});

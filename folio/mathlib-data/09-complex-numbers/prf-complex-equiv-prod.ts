import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:complex-equiv-prod",
  "uses": [
    "thm:complex-equiv-prod"
  ],
  "lean": {
    "ref": "mathlib:Complex.equivRealProd",
    "validation": "external"
  },
  "of": "thm:complex-equiv-prod"
});

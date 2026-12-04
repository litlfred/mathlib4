import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cantor-normal-form",
  "uses": [
    "thm:cantor-normal-form"
  ],
  "lean": {
    "ref": "mathlib:Ordinal.CNF.eval_coeff",
    "validation": "external"
  },
  "of": "thm:cantor-normal-form"
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:bayes",
  "uses": [
    "thm:bayes"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.cond_eq_inv_mul_cond_mul",
    "validation": "external"
  },
  "of": "thm:bayes"
});

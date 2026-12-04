import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:bayes",
  "title": "Bayes' theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.cond_eq_inv_mul_cond_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:bayes"
  ]
});

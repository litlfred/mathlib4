import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:poisson-limit",
  "title": "The Poisson limit theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.tendsto_choose_mul_pow_of_tendsto_mul_atTop",
    "validation": "external"
  },
  "proofs": [
    "prf:poisson-limit"
  ],
  "tags": [
    "key-result"
  ]
});

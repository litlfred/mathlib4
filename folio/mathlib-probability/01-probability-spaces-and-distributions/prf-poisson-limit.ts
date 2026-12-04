import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:poisson-limit",
  "uses": [
    "thm:poisson-limit"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.tendsto_choose_mul_pow_of_tendsto_mul_atTop",
    "validation": "external"
  },
  "of": "thm:poisson-limit"
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:clt",
  "uses": [
    "thm:clt"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub",
    "validation": "external"
  },
  "of": "thm:clt"
});

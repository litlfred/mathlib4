import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:clt",
  "title": "The central limit theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.tendstoInDistribution_inv_sqrt_mul_sum_sub",
    "validation": "external"
  },
  "proofs": [
    "prf:clt"
  ],
  "tags": [
    "key-result"
  ]
});

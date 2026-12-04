import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:indep-mul",
  "uses": [
    "thm:indep-mul"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IndepFun.integral_mul_eq_mul_integral",
    "validation": "external"
  },
  "of": "thm:indep-mul"
});

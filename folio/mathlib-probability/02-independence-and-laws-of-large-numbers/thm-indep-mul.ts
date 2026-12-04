import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:indep-mul",
  "title": "Expectations multiply for independent variables",
  "uses": [
    "def:independent"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IndepFun.integral_mul_eq_mul_integral",
    "validation": "external"
  },
  "proofs": [
    "prf:indep-mul"
  ]
});

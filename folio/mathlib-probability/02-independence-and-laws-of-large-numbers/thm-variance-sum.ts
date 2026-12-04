import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:variance-sum",
  "title": "Variances add for independent variables",
  "uses": [
    "thm:indep-mul"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.IndepFun.variance_add",
    "validation": "external"
  }
});

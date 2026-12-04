import { definition } from "../../schema/builders";

export default definition({
  "label": "def:independent",
  "title": "independent random variables",
  "defines": [
    "independent"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.iIndepFun",
    "validation": "external"
  }
});

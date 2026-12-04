import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:doob-maximal",
  "title": "Doob's maximal inequality",
  "uses": [
    "thm:optional-stopping"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.maximal_ineq",
    "validation": "external"
  },
  "proofs": [
    "prf:doob-maximal"
  ]
});

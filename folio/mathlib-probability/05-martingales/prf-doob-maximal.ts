import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:doob-maximal",
  "uses": [
    "thm:doob-maximal"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.maximal_ineq",
    "validation": "external"
  },
  "of": "thm:doob-maximal"
});

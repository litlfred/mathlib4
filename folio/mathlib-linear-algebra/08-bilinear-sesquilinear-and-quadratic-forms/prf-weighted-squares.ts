import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:weighted-squares",
  "uses": [
    "thm:weighted-squares"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.equivalent_weightedSumSquares",
    "validation": "external"
  },
  "of": "thm:weighted-squares"
});

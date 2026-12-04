import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:weighted-squares",
  "title": "Every quadratic form is a weighted sum of squares",
  "uses": [
    "thm:orthogonal-basis"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.equivalent_weightedSumSquares",
    "validation": "external"
  },
  "proofs": [
    "prf:weighted-squares"
  ],
  "tags": [
    "key-result"
  ]
});

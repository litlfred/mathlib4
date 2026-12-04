import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:sylvester",
  "title": "Real quadratic forms are sums of signed squares",
  "uses": [
    "thm:weighted-squares"
  ],
  "lean": {
    "ref": "mathlib:QuadraticForm.equivalent_signType_weighted_sum_squared",
    "validation": "external"
  },
  "proofs": [
    "prf:sylvester"
  ],
  "tags": [
    "key-result"
  ]
});

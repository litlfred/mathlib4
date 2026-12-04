import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:cauchy-schwarz",
  "title": "The Cauchy–Schwarz inequality for finite sums",
  "uses": [],
  "lean": {
    "ref": "mathlib:Finset.sum_mul_sq_le_sq_mul_sq",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});

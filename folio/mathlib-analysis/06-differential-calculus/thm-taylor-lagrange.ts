import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:taylor-lagrange",
  "title": "Taylor's theorem with Lagrange remainder",
  "uses": [
    "def:fderiv"
  ],
  "lean": {
    "ref": "mathlib:taylor_mean_remainder_lagrange",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});

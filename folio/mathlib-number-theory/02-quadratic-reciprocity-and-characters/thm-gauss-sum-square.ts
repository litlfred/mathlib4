import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:gauss-sum-square",
  "title": "The square of a quadratic Gauss sum",
  "uses": [],
  "lean": {
    "ref": "mathlib:gaussSum_sq",
    "validation": "external"
  },
  "proofs": [
    "prf:gauss-sum-square"
  ],
  "tags": [
    "key-result"
  ]
});

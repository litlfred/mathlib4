import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:derangements",
  "title": "Counting derangements",
  "uses": [
    "thm:inclusion-exclusion"
  ],
  "lean": {
    "ref": "mathlib:numDerangements_sum",
    "validation": "external"
  },
  "proofs": [
    "prf:derangements"
  ],
  "tags": [
    "key-result"
  ]
});

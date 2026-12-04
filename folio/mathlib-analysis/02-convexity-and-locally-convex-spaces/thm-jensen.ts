import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:jensen",
  "title": "Jensen's inequality",
  "uses": [],
  "lean": {
    "ref": "mathlib:ConvexOn.map_sum_le",
    "validation": "external"
  },
  "proofs": [
    "prf:jensen"
  ],
  "tags": [
    "key-result"
  ]
});

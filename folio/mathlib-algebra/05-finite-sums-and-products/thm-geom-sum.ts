import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:geom-sum",
  "title": "Geometric sums",
  "uses": [],
  "lean": {
    "ref": "mathlib:geom_sum_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:geom-sum"
  ],
  "tags": [
    "key-result"
  ]
});

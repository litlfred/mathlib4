import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:well-order-comparison",
  "title": "Well-orders are comparable",
  "uses": [],
  "lean": {
    "ref": "mathlib:InitialSeg.total",
    "validation": "external"
  },
  "proofs": [
    "prf:well-order-comparison"
  ],
  "tags": [
    "key-result"
  ]
});

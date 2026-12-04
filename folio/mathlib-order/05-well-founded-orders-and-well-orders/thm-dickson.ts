import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:dickson",
  "title": "Products of well-quasi-orders",
  "uses": [],
  "lean": {
    "ref": "mathlib:WellQuasiOrdered.prod",
    "validation": "external"
  },
  "proofs": [
    "prf:dickson"
  ],
  "tags": [
    "key-result"
  ]
});

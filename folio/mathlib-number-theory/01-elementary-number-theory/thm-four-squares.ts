import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:four-squares",
  "title": "Lagrange’s four-square theorem",
  "uses": [],
  "lean": {
    "ref": "mathlib:Nat.sum_four_squares",
    "validation": "external"
  },
  "proofs": [
    "prf:four-squares"
  ],
  "tags": [
    "key-result"
  ]
});

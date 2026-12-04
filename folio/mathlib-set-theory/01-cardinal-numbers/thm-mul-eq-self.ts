import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mul-eq-self",
  "title": "Infinite cardinals are idempotent",
  "uses": [
    "def:cardinal"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mul_eq_self",
    "validation": "external"
  },
  "proofs": [
    "prf:mul-eq-self"
  ],
  "tags": [
    "key-result"
  ]
});

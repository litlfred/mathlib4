import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:mul-inv-rev",
  "title": "Inverse of a product",
  "uses": [
    "def:group"
  ],
  "lean": {
    "ref": "mathlib:mul_inv_rev",
    "validation": "external"
  },
  "proofs": [
    "prf:mul-inv-rev"
  ],
  "tags": [
    "key-result"
  ]
});

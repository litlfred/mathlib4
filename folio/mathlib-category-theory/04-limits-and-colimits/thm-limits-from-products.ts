import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:limits-from-products",
  "title": "Limits from products and equalizers",
  "uses": [
    "def:limit"
  ],
  "lean": {
    "ref": "mathlib:CategoryTheory.Limits.has_limits_of_hasEqualizers_and_products",
    "validation": "external"
  },
  "proofs": [
    "prf:limits-from-products"
  ],
  "tags": [
    "key-result"
  ]
});

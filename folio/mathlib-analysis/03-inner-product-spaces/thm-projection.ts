import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:projection",
  "title": "Closest points in convex sets",
  "uses": [
    "def:inner-product-space"
  ],
  "lean": {
    "ref": "mathlib:exists_norm_eq_iInf_of_complete_convex",
    "validation": "external"
  },
  "tags": [
    "key-result"
  ]
});

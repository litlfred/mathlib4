import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:convex-hull",
  "title": "The convex hull",
  "uses": [
    "def:convex-space"
  ],
  "lean": {
    "ref": "mathlib:Convexity.convexHull_eq_iInter",
    "validation": "external"
  },
  "proofs": [
    "prf:convex-hull"
  ],
  "tags": [
    "key-result"
  ]
});

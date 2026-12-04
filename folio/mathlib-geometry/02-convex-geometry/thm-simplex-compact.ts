import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:simplex-compact",
  "title": "The standard simplex is compact",
  "uses": [
    "def:convex-space"
  ],
  "lean": {
    "ref": "mathlib:Convexity.StdSimplex.compactSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:simplex-compact"
  ],
  "tags": [
    "key-result"
  ]
});

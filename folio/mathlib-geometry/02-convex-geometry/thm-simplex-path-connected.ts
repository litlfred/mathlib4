import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:simplex-path-connected",
  "title": "The standard simplex is path-connected",
  "uses": [
    "def:convex-space"
  ],
  "lean": {
    "ref": "mathlib:Convexity.StdSimplex.pathConnectedSpace",
    "validation": "external"
  },
  "proofs": [
    "prf:simplex-path-connected"
  ],
  "tags": [
    "key-result"
  ]
});

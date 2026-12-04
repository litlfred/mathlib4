import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:convex-contractible",
  "title": "The simplicial set of a convex space is acyclic",
  "uses": [
    "def:convex-space"
  ],
  "lean": {
    "ref": "mathlib:Convexity.ConvexSpace.toSSet.d_comp_cone_add_cone_comp_d",
    "validation": "external"
  },
  "proofs": [
    "prf:convex-contractible"
  ],
  "tags": [
    "key-result"
  ]
});

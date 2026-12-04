import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:convex-contractible",
  "uses": [
    "thm:convex-contractible"
  ],
  "lean": {
    "ref": "mathlib:Convexity.ConvexSpace.toSSet.d_comp_cone_add_cone_comp_d",
    "validation": "external"
  },
  "of": "thm:convex-contractible"
});

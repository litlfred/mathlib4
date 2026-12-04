import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:convex-hull",
  "uses": [
    "thm:convex-hull"
  ],
  "lean": {
    "ref": "mathlib:Convexity.convexHull_eq_iInter",
    "validation": "external"
  },
  "of": "thm:convex-hull"
});

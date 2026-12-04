import { definition } from "../../schema/builders";

export default definition({
  "label": "def:convex-space",
  "title": "Convex spaces",
  "defines": [
    "convex-space"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Convexity.ConvexSpace",
    "validation": "external"
  }
});

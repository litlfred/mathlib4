import { definition } from "../../schema/builders";

export default definition({
  "label": "def:smooth-manifold",
  "title": "smooth manifold",
  "defines": [
    "smooth-manifold"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsManifold",
    "validation": "external"
  }
});

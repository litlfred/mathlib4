import { definition } from "../../schema/builders";

export default definition({
  "label": "def:weierstrass-curve",
  "title": "Weierstrass curves",
  "defines": [
    "weierstrass-curve"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:WeierstrassCurve",
    "validation": "external"
  }
});

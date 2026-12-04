import { definition } from "../../schema/builders";

export default definition({
  "label": "def:integral-scheme",
  "title": "Integral schemes",
  "defines": [
    "integral-scheme"
  ],
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsIntegral",
    "validation": "external"
  }
});

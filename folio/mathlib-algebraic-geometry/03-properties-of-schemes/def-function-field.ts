import { definition } from "../../schema/builders";

export default definition({
  "label": "def:function-field",
  "title": "The function field",
  "defines": [
    "function-field"
  ],
  "uses": [
    "def:integral-scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.functionField",
    "validation": "external"
  }
});

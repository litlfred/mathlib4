import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ga-is-scalar-tower",
  "title": "Scalar tower",
  "defines": [
    "scalar-tower"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsScalarTower",
    "validation": "external"
  }
});

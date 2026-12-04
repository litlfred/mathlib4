import { definition } from "../../schema/builders";

export default definition({
  "label": "def:cone-face",
  "title": "Faces of a cone",
  "defines": [
    "cone-face"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:PointedCone.IsFaceOf",
    "validation": "external"
  }
});

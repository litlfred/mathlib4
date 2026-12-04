import { definition } from "../../schema/builders";

export default definition({
  "label": "def:glue-data",
  "title": "Gluing data for schemes",
  "defines": [
    "glue-data"
  ],
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.GlueData",
    "validation": "external"
  }
});

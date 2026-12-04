import { definition } from "../../schema/builders";

export default definition({
  "label": "def:affine-scheme",
  "title": "Affine schemes",
  "defines": [
    "affine-scheme"
  ],
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsAffine",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:determinant",
  "title": "determinant",
  "defines": [
    "determinant"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Matrix.det",
    "validation": "external"
  }
});

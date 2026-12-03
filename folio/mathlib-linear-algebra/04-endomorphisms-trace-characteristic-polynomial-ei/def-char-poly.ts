import { definition } from "../../schema/builders";

export default definition({
  "label": "def:char-poly",
  "title": "characteristic polynomial",
  "defines": [
    "char-poly"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Matrix.charpoly",
    "validation": "external"
  }
});

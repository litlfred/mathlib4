import { definition } from "../../schema/builders";

export default definition({
  "label": "def:polynomial",
  "title": "polynomial ring",
  "defines": [
    "polynomial"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Polynomial",
    "validation": "external"
  }
});

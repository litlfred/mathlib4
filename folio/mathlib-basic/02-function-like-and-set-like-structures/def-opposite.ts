import { definition } from "../../schema/builders";

export default definition({
  "label": "def:opposite",
  "title": "Opposite types",
  "defines": [
    "opposite"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Opposite",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:bochner-integral",
  "title": "Bochner integral",
  "defines": [
    "bochner-integral"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral",
    "validation": "external"
  }
});

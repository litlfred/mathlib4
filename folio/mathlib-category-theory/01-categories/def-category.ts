import { definition } from "../../schema/builders";

export default definition({
  "label": "def:category",
  "title": "category",
  "defines": [
    "category"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:CategoryTheory.Category",
    "validation": "external"
  }
});

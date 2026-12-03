import { definition } from "../../schema/builders";

export default definition({
  "label": "def:limit",
  "title": "limit",
  "defines": [
    "limit"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:CategoryTheory.Limits.IsLimit",
    "validation": "external"
  }
});

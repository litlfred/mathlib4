import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ordinal",
  "title": "ordinal number",
  "defines": [
    "ordinal"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Ordinal",
    "validation": "external"
  }
});

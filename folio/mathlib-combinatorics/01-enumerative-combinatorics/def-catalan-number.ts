import { definition } from "../../schema/builders";

export default definition({
  "label": "def:catalan-number",
  "title": "Catalan numbers",
  "defines": [
    "catalan-number"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:catalan",
    "validation": "external"
  }
});

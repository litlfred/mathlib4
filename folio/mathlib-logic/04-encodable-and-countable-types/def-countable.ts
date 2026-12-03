import { definition } from "../../schema/builders";

export default definition({
  "label": "def:countable",
  "title": "countable type",
  "defines": [
    "countable"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Countable",
    "validation": "external"
  }
});

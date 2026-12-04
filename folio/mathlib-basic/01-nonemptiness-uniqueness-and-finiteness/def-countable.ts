import { definition } from "../../schema/builders";

export default definition({
  "label": "def:countable",
  "title": "Countable types",
  "defines": [
    "countable"
  ],
  "uses": [
    "def:finite"
  ],
  "lean": {
    "ref": "mathlib:Countable",
    "validation": "external"
  }
});

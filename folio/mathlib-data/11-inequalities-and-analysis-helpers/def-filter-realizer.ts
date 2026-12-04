import { definition } from "../../schema/builders";

export default definition({
  "label": "def:filter-realizer",
  "title": "Realizers of filters",
  "defines": [
    "filter-realizer"
  ],
  "uses": [
    "def:set"
  ],
  "lean": {
    "ref": "mathlib:Filter.Realizer",
    "validation": "external"
  }
});

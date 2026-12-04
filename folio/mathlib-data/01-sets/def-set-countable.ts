import { definition } from "../../schema/builders";

export default definition({
  "label": "def:set-countable",
  "title": "Countable sets",
  "defines": [
    "set-countable"
  ],
  "uses": [
    "def:set"
  ],
  "lean": {
    "ref": "mathlib:Set.Countable",
    "validation": "external"
  }
});

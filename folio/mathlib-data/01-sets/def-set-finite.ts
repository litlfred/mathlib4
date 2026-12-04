import { definition } from "../../schema/builders";

export default definition({
  "label": "def:set-finite",
  "title": "Finite sets",
  "defines": [
    "set-finite"
  ],
  "uses": [
    "def:set"
  ],
  "lean": {
    "ref": "mathlib:Set.Finite",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:horn",
  "title": "Horns",
  "defines": [
    "horn"
  ],
  "uses": [
    "def:simplicial-set"
  ],
  "lean": {
    "ref": "mathlib:SSet.horn",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:solvable-group",
  "title": "solvable group",
  "defines": [
    "solvable-group"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:IsSolvable",
    "validation": "external"
  }
});

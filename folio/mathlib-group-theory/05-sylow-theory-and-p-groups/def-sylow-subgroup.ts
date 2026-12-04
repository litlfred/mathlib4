import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sylow-subgroup",
  "title": "Sylow subgroup",
  "defines": [
    "sylow-subgroup"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Sylow",
    "validation": "external"
  }
});

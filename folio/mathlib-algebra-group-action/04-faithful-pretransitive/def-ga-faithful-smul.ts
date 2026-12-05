import { definition } from "../../schema/builders";

export default definition({
  "label": "def:ga-faithful-smul",
  "title": "Faithful action",
  "defines": [
    "faithful-action"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:FaithfulSMul",
    "validation": "external"
  }
});

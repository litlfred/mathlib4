import { definition } from "../../schema/builders";

export default definition({
  "label": "def:monotone",
  "title": "monotone map",
  "defines": [
    "monotone"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Monotone",
    "validation": "external"
  }
});

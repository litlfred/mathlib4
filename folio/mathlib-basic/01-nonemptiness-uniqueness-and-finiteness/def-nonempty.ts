import { definition } from "../../schema/builders";

export default definition({
  "label": "def:nonempty",
  "title": "nonempty type",
  "defines": [
    "nonempty"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Nonempty",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:maximal-ideal",
  "title": "maximal ideal",
  "defines": [
    "maximal-ideal"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Ideal.IsMaximal",
    "validation": "external"
  }
});

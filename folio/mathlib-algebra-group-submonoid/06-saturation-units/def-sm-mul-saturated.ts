import { definition } from "../../schema/builders";

export default definition({
  "label": "def:sm-mul-saturated",
  "title": "Saturated submonoid",
  "defines": [
    "saturated-submonoid"
  ],
  "uses": [
    "def:sm-submonoid"
  ],
  "lean": {
    "ref": "mathlib:Submonoid.MulSaturated",
    "validation": "external"
  }
});

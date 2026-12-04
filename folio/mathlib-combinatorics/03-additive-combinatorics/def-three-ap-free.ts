import { definition } from "../../schema/builders";

export default definition({
  "label": "def:three-ap-free",
  "title": "Sets without three-term progressions",
  "defines": [
    "three-ap-free"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:ThreeAPFree",
    "validation": "external"
  }
});

import { definition } from "../../schema/builders";

export default definition({
  "label": "def:prime-ideal",
  "title": "prime ideal",
  "defines": [
    "prime-ideal"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Ideal.IsPrime",
    "validation": "external"
  }
});

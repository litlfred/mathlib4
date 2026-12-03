import { definition } from "../../schema/builders";

export default definition({
  "label": "def:periodic-point",
  "title": "periodic point",
  "defines": [
    "periodic-point"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:Function.IsPeriodicPt",
    "validation": "external"
  }
});

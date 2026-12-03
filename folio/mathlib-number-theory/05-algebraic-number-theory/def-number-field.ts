import { definition } from "../../schema/builders";

export default definition({
  "label": "def:number-field",
  "title": "number field",
  "defines": [
    "number-field"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:NumberField",
    "validation": "external"
  }
});

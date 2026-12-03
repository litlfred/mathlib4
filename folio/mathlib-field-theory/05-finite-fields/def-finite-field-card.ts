import { definition } from "../../schema/builders";

export default definition({
  "label": "def:finite-field-card",
  "title": "number of elements of a finite field",
  "defines": [
    "finite-field-card"
  ],
  "uses": [],
  "lean": {
    "ref": "mathlib:FiniteField.card",
    "validation": "external"
  }
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finite-field-card",
  "uses": [
    "thm:finite-field-card"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.card",
    "validation": "external"
  },
  "of": "thm:finite-field-card"
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finite-field-unique",
  "uses": [
    "thm:finite-field-unique"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.algEquivOfCardEq",
    "validation": "external"
  },
  "of": "thm:finite-field-unique"
});

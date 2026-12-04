import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:splitting-field-unique",
  "uses": [
    "thm:splitting-field-unique"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.IsSplittingField.algEquiv",
    "validation": "external"
  },
  "of": "thm:splitting-field-unique"
});

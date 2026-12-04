import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:splitting-field-unique",
  "title": "Splitting fields are unique",
  "uses": [
    "def:minimal-polynomial"
  ],
  "lean": {
    "ref": "mathlib:Polynomial.IsSplittingField.algEquiv",
    "validation": "external"
  },
  "proofs": [
    "prf:splitting-field-unique"
  ],
  "tags": [
    "key-result"
  ]
});

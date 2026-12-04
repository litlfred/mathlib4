import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finite-field-card",
  "title": "The size of a finite field is a prime power",
  "uses": [
    "def:finite-field-card"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.card",
    "validation": "external"
  },
  "proofs": [
    "prf:finite-field-card"
  ],
  "tags": [
    "key-result"
  ]
});

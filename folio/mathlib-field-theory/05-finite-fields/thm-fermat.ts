import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:fermat",
  "title": "Every element is a root of $X^q - X$",
  "uses": [
    "thm:finite-field-card"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.pow_card",
    "validation": "external"
  },
  "proofs": [
    "prf:fermat"
  ],
  "tags": [
    "key-result"
  ]
});

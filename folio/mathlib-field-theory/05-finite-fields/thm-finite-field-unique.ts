import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finite-field-unique",
  "title": "Finite fields of the same size are isomorphic",
  "uses": [
    "thm:galois-field",
    "thm:splitting-field-unique"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.algEquivOfCardEq",
    "validation": "external"
  },
  "proofs": [
    "prf:finite-field-unique"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:unit-theorem",
  "title": "Dirichlet’s unit theorem",
  "uses": [
    "def:number-field"
  ],
  "lean": {
    "ref": "mathlib:NumberField.Units.exist_unique_eq_mul_prod",
    "validation": "external"
  },
  "proofs": [
    "prf:unit-theorem"
  ],
  "tags": [
    "key-result"
  ]
});

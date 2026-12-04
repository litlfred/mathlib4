import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:hermite",
  "title": "Hermite’s theorem",
  "uses": [
    "def:number-field"
  ],
  "lean": {
    "ref": "mathlib:NumberField.finite_of_discr_bdd",
    "validation": "external"
  },
  "proofs": [
    "prf:hermite"
  ],
  "tags": [
    "key-result"
  ]
});

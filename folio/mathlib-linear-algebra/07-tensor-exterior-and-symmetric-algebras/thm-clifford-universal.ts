import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:clifford-universal",
  "title": "The universal property of the Clifford algebra",
  "uses": [
    "def:quadratic-form",
    "thm:tensor-universal"
  ],
  "lean": {
    "ref": "mathlib:CliffordAlgebra.lift_ι_apply",
    "validation": "external"
  },
  "proofs": [
    "prf:clifford-universal"
  ],
  "tags": [
    "key-result"
  ]
});

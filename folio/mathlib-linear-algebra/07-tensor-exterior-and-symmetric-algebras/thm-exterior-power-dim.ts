import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:exterior-power-dim",
  "title": "The dimension of an exterior power",
  "uses": [
    "thm:clifford-universal",
    "def:determinant"
  ],
  "lean": {
    "ref": "mathlib:exteriorPower.finrank_eq",
    "validation": "external"
  },
  "proofs": [
    "prf:exterior-power-dim"
  ],
  "tags": [
    "key-result"
  ]
});

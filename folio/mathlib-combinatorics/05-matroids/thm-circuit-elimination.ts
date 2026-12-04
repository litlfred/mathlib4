import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:circuit-elimination",
  "title": "Strong circuit elimination",
  "uses": [
    "def:matroid"
  ],
  "lean": {
    "ref": "mathlib:Matroid.IsCircuit.strong_elimination",
    "validation": "external"
  },
  "proofs": [
    "prf:circuit-elimination"
  ],
  "tags": [
    "key-result"
  ]
});

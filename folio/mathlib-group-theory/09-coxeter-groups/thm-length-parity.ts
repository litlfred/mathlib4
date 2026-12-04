import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:length-parity",
  "title": "Multiplying by a generator changes the length by one",
  "uses": [
    "def:subgroup"
  ],
  "lean": {
    "ref": "mathlib:CoxeterSystem.length_mul_simple",
    "validation": "external"
  },
  "proofs": [
    "prf:length-parity"
  ],
  "tags": [
    "key-result"
  ]
});

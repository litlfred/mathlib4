import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:galois-field",
  "title": "A field of every prime-power size",
  "uses": [
    "thm:fermat"
  ],
  "lean": {
    "ref": "mathlib:GaloisField.card",
    "validation": "external"
  },
  "proofs": [
    "prf:galois-field"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:galois-iff",
  "title": "Galois means normal and separable",
  "uses": [
    "def:galois-extension"
  ],
  "lean": {
    "ref": "mathlib:isGalois_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:galois-iff"
  ],
  "tags": [
    "key-result"
  ]
});

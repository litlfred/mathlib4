import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:card-aut",
  "title": "A finite Galois extension has as many automorphisms as its degree",
  "uses": [
    "thm:galois-iff"
  ],
  "lean": {
    "ref": "mathlib:IsGalois.card_aut_eq_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:card-aut"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:projective-card",
  "title": "The number of points of a finite projective space",
  "uses": [
    "thm:invariance-of-dimension"
  ],
  "lean": {
    "ref": "mathlib:Projectivization.card_of_finrank",
    "validation": "external"
  },
  "proofs": [
    "prf:projective-card"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:euclid-lemma",
  "title": "Euclid lemma",
  "uses": [
    "def:nat-prime"
  ],
  "lean": {
    "ref": "mathlib:Nat.Prime.dvd_mul",
    "validation": "external"
  },
  "proofs": [
    "prf:euclid-lemma"
  ],
  "tags": [
    "key-result"
  ]
});

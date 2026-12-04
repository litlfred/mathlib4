import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:artin",
  "title": "Artin’s lemma",
  "uses": [
    "def:intermediate-field"
  ],
  "lean": {
    "ref": "mathlib:FixedPoints.finrank_eq_card",
    "validation": "external"
  },
  "proofs": [
    "prf:artin"
  ],
  "tags": [
    "key-result"
  ]
});

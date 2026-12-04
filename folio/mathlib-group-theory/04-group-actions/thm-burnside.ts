import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:burnside",
  "title": "Burnside’s lemma",
  "uses": [
    "thm:orbit-stabilizer"
  ],
  "lean": {
    "ref": "mathlib:MulAction.sum_card_fixedBy_eq_card_orbits_mul_card_group",
    "validation": "external"
  },
  "proofs": [
    "prf:burnside"
  ],
  "tags": [
    "key-result"
  ]
});

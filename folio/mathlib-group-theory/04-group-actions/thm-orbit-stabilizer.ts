import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:orbit-stabilizer",
  "title": "The orbit–stabiliser theorem",
  "uses": [
    "thm:lagrange"
  ],
  "lean": {
    "ref": "mathlib:MulAction.card_orbit_mul_card_stabilizer_eq_card_group",
    "validation": "external"
  },
  "proofs": [
    "prf:orbit-stabilizer"
  ],
  "tags": [
    "key-result"
  ]
});

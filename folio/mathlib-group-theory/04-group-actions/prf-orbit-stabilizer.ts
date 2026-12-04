import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:orbit-stabilizer",
  "uses": [
    "thm:orbit-stabilizer"
  ],
  "lean": {
    "ref": "mathlib:MulAction.card_orbit_mul_card_stabilizer_eq_card_group",
    "validation": "external"
  },
  "of": "thm:orbit-stabilizer"
});

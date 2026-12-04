import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:burnside",
  "uses": [
    "thm:burnside"
  ],
  "lean": {
    "ref": "mathlib:MulAction.sum_card_fixedBy_eq_card_orbits_mul_card_group",
    "validation": "external"
  },
  "of": "thm:burnside"
});

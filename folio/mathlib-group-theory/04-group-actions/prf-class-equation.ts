import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:class-equation",
  "uses": [
    "thm:class-equation"
  ],
  "lean": {
    "ref": "mathlib:Group.nat_card_center_add_sum_card_noncenter_eq_card",
    "validation": "external"
  },
  "of": "thm:class-equation"
});

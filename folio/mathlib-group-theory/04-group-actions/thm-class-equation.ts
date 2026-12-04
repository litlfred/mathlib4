import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:class-equation",
  "title": "The class equation",
  "uses": [
    "thm:orbit-stabilizer"
  ],
  "lean": {
    "ref": "mathlib:Group.nat_card_center_add_sum_card_noncenter_eq_card",
    "validation": "external"
  },
  "proofs": [
    "prf:class-equation"
  ],
  "tags": [
    "key-result"
  ]
});

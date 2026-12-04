import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:discriminant-gt-two",
  "title": "Every proper extension of $\\mathbb{Q}$ ramifies",
  "uses": [
    "def:number-field"
  ],
  "lean": {
    "ref": "mathlib:NumberField.abs_discr_gt_two",
    "validation": "external"
  },
  "proofs": [
    "prf:discriminant-gt-two"
  ],
  "tags": [
    "key-result"
  ]
});

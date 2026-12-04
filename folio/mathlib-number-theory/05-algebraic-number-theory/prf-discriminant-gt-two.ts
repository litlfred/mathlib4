import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:discriminant-gt-two",
  "uses": [
    "thm:discriminant-gt-two"
  ],
  "lean": {
    "ref": "mathlib:NumberField.abs_discr_gt_two",
    "validation": "external"
  },
  "of": "thm:discriminant-gt-two"
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:minkowski-bound",
  "uses": [
    "thm:minkowski-bound"
  ],
  "lean": {
    "ref": "mathlib:NumberField.exists_ideal_in_class_of_norm_le",
    "validation": "external"
  },
  "of": "thm:minkowski-bound"
});

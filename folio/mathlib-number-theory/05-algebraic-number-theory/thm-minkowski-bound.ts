import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:minkowski-bound",
  "title": "Ideals of small norm in each class",
  "uses": [
    "def:number-field"
  ],
  "lean": {
    "ref": "mathlib:NumberField.exists_ideal_in_class_of_norm_le",
    "validation": "external"
  },
  "proofs": [
    "prf:minkowski-bound"
  ],
  "tags": [
    "key-result"
  ]
});

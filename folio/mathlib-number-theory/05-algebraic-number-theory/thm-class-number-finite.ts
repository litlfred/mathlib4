import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:class-number-finite",
  "title": "Class number one means principal",
  "uses": [
    "def:number-field"
  ],
  "lean": {
    "ref": "mathlib:NumberField.classNumber_eq_one_iff",
    "validation": "external"
  },
  "proofs": [
    "prf:class-number-finite"
  ],
  "tags": [
    "key-result"
  ]
});

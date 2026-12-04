import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:class-number-finite",
  "uses": [
    "thm:class-number-finite"
  ],
  "lean": {
    "ref": "mathlib:NumberField.classNumber_eq_one_iff",
    "validation": "external"
  },
  "of": "thm:class-number-finite"
});

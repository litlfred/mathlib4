import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:unit-theorem",
  "uses": [
    "thm:unit-theorem"
  ],
  "lean": {
    "ref": "mathlib:NumberField.Units.exist_unique_eq_mul_prod",
    "validation": "external"
  },
  "of": "thm:unit-theorem"
});

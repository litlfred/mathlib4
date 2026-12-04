import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fermat",
  "uses": [
    "thm:fermat"
  ],
  "lean": {
    "ref": "mathlib:FiniteField.pow_card",
    "validation": "external"
  },
  "of": "thm:fermat"
});

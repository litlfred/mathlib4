import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:rat-square",
  "uses": [
    "thm:rat-square"
  ],
  "lean": {
    "ref": "mathlib:Rat.exists_mul_self",
    "validation": "external"
  },
  "of": "thm:rat-square"
});

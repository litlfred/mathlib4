import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:mul-eq-self",
  "uses": [
    "thm:mul-eq-self"
  ],
  "lean": {
    "ref": "mathlib:Cardinal.mul_eq_self",
    "validation": "external"
  },
  "of": "thm:mul-eq-self"
});

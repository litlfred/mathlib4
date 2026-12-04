import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:ennreal-mul-top",
  "uses": [
    "thm:ennreal-mul-top"
  ],
  "lean": {
    "ref": "mathlib:ENNReal.mul_top",
    "validation": "external"
  },
  "of": "thm:ennreal-mul-top"
});

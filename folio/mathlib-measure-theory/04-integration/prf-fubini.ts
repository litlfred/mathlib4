import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:fubini",
  "uses": [
    "thm:fubini"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral_prod",
    "validation": "external"
  },
  "of": "thm:fubini"
});

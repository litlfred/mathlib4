import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:holder",
  "uses": [
    "thm:holder"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral_mul_le_Lp_mul_Lq_of_nonneg",
    "validation": "external"
  },
  "of": "thm:holder"
});

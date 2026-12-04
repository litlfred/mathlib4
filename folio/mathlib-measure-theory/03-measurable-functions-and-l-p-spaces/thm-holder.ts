import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:holder",
  "title": "Hölder's inequality",
  "uses": [
    "def:bochner-integral"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.integral_mul_le_Lp_mul_Lq_of_nonneg",
    "validation": "external"
  },
  "proofs": [
    "prf:holder"
  ],
  "tags": [
    "key-result"
  ]
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:cramer-wold",
  "uses": [
    "thm:cramer-wold"
  ],
  "lean": {
    "ref": "mathlib:MeasureTheory.tendstoInDistribution_iff_tendstoInDistribution_inner",
    "validation": "external"
  },
  "of": "thm:cramer-wold"
});

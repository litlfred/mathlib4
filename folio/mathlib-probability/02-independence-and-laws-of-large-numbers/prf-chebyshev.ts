import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:chebyshev",
  "uses": [
    "thm:chebyshev"
  ],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.meas_ge_le_variance_div_sq",
    "validation": "external"
  },
  "of": "thm:chebyshev"
});

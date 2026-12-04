import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:chebyshev",
  "title": "Chebyshev's inequality",
  "uses": [],
  "lean": {
    "ref": "mathlib:ProbabilityTheory.meas_ge_le_variance_div_sq",
    "validation": "external"
  },
  "proofs": [
    "prf:chebyshev"
  ]
});

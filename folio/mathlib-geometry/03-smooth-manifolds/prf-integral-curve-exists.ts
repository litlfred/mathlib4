import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:integral-curve-exists",
  "uses": [
    "thm:integral-curve-exists"
  ],
  "lean": {
    "ref": "mathlib:exists_isMIntegralCurveAt_of_contMDiffAt",
    "validation": "external"
  },
  "of": "thm:integral-curve-exists"
});

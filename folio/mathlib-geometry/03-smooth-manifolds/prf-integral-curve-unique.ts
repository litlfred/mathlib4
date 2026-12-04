import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:integral-curve-unique",
  "uses": [
    "thm:integral-curve-unique"
  ],
  "lean": {
    "ref": "mathlib:isMIntegralCurve_Ioo_eq_of_contMDiff_boundaryless",
    "validation": "external"
  },
  "of": "thm:integral-curve-unique"
});

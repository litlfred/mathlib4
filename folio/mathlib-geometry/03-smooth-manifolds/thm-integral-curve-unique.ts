import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:integral-curve-unique",
  "title": "Uniqueness of integral curves",
  "uses": [
    "thm:integral-curve-exists"
  ],
  "lean": {
    "ref": "mathlib:isMIntegralCurve_Ioo_eq_of_contMDiff_boundaryless",
    "validation": "external"
  },
  "proofs": [
    "prf:integral-curve-unique"
  ],
  "tags": [
    "key-result"
  ]
});

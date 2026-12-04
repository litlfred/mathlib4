import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:integral-curve-exists",
  "title": "Existence of integral curves",
  "uses": [
    "def:smooth-manifold"
  ],
  "lean": {
    "ref": "mathlib:exists_isMIntegralCurveAt_of_contMDiffAt",
    "validation": "external"
  },
  "proofs": [
    "prf:integral-curve-exists"
  ],
  "tags": [
    "key-result"
  ]
});

import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:integral-iff",
  "uses": [
    "thm:integral-iff"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.isIntegral_iff_irreducibleSpace_and_isReduced",
    "validation": "external"
  },
  "of": "thm:integral-iff"
});

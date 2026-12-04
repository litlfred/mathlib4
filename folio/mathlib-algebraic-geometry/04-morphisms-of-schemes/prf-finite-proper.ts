import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:finite-proper",
  "uses": [
    "thm:finite-proper"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsFinite.iff_isProper_and_locallyQuasiFinite",
    "validation": "external"
  },
  "of": "thm:finite-proper"
});

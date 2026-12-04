import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:finite-proper",
  "title": "Finite means proper and quasi-finite",
  "uses": [
    "thm:zariski-main"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.IsFinite.iff_isProper_and_locallyQuasiFinite",
    "validation": "external"
  },
  "proofs": [
    "prf:finite-proper"
  ],
  "tags": [
    "key-result"
  ]
});

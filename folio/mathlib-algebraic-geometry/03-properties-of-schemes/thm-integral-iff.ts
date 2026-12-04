import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:integral-iff",
  "title": "Integral means reduced and irreducible",
  "uses": [
    "def:integral-scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.isIntegral_iff_irreducibleSpace_and_isReduced",
    "validation": "external"
  },
  "proofs": [
    "prf:integral-iff"
  ],
  "tags": [
    "key-result"
  ]
});

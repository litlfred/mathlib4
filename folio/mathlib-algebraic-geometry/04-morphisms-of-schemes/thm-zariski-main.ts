import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:zariski-main",
  "title": "Zariski main theorem",
  "uses": [
    "thm:valuative-proper"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.Hom.exists_isIso_morphismRestrict_toNormalization",
    "validation": "external"
  },
  "proofs": [
    "prf:zariski-main"
  ],
  "tags": [
    "key-result"
  ]
});

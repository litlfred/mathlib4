import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:zariski-main",
  "uses": [
    "thm:zariski-main"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.Hom.exists_isIso_morphismRestrict_toNormalization",
    "validation": "external"
  },
  "of": "thm:zariski-main"
});

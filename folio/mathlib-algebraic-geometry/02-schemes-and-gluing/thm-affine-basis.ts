import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:affine-basis",
  "title": "Affine opens form a basis",
  "uses": [
    "def:affine-scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.Scheme.isBasis_affineOpens",
    "validation": "external"
  },
  "proofs": [
    "prf:affine-basis"
  ],
  "tags": [
    "key-result"
  ]
});

import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:affine-equivalence",
  "title": "Affine schemes are opposite to rings",
  "uses": [
    "def:affine-scheme",
    "thm:spec-fully-faithful"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.AffineScheme.equivCommRingCat",
    "validation": "external"
  },
  "proofs": [
    "prf:affine-equivalence"
  ],
  "tags": [
    "key-result"
  ]
});

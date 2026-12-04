import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:group-law",
  "title": "The points of an elliptic curve form a group",
  "uses": [
    "def:weierstrass-curve"
  ],
  "lean": {
    "ref": "mathlib:WeierstrassCurve.Affine.Point.toClass_injective",
    "validation": "external"
  },
  "proofs": [
    "prf:group-law"
  ],
  "tags": [
    "key-result"
  ]
});

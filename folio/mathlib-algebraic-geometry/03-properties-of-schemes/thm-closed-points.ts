import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:closed-points",
  "title": "Rational points are closed points",
  "uses": [
    "def:scheme"
  ],
  "lean": {
    "ref": "mathlib:AlgebraicGeometry.pointEquivClosedPoint",
    "validation": "external"
  },
  "proofs": [
    "prf:closed-points"
  ],
  "tags": [
    "key-result"
  ]
});

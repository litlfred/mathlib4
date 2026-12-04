import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:intersecting-chords",
  "title": "The power of a point",
  "uses": [
    "def:cospherical"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.mul_dist_eq_mul_dist_of_cospherical",
    "validation": "external"
  },
  "proofs": [
    "prf:intersecting-chords"
  ],
  "tags": [
    "key-result"
  ]
});

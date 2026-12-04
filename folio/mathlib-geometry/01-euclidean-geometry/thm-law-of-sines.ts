import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:law-of-sines",
  "title": "The law of sines",
  "uses": [
    "thm:law-of-cosines"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.sin_angle_mul_dist_eq_sin_angle_mul_dist",
    "validation": "external"
  },
  "proofs": [
    "prf:law-of-sines"
  ],
  "tags": [
    "key-result"
  ]
});

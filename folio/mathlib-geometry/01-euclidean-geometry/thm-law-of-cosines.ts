import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:law-of-cosines",
  "title": "The law of cosines",
  "uses": [
    "thm:pythagoras"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_eq_dist_sq_add_dist_sq_sub_two_mul_dist_mul_dist_mul_cos_angle",
    "validation": "external"
  },
  "proofs": [
    "prf:law-of-cosines"
  ],
  "tags": [
    "key-result"
  ]
});

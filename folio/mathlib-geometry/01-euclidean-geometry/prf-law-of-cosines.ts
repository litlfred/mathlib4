import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:law-of-cosines",
  "uses": [
    "thm:law-of-cosines"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_eq_dist_sq_add_dist_sq_sub_two_mul_dist_mul_dist_mul_cos_angle",
    "validation": "external"
  },
  "of": "thm:law-of-cosines"
});

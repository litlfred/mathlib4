import { proof } from "../../schema/builders";

export default proof({
  "label": "prf:pythagoras",
  "uses": [
    "thm:pythagoras"
  ],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_eq_dist_sq_add_dist_sq_iff_angle_eq_pi_div_two",
    "validation": "external"
  },
  "of": "thm:pythagoras"
});

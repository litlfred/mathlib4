import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:pythagoras",
  "title": "The Pythagorean theorem and its converse",
  "uses": [],
  "lean": {
    "ref": "mathlib:EuclideanGeometry.dist_sq_eq_dist_sq_add_dist_sq_iff_angle_eq_pi_div_two",
    "validation": "external"
  },
  "proofs": [
    "prf:pythagoras"
  ],
  "tags": [
    "key-result"
  ]
});

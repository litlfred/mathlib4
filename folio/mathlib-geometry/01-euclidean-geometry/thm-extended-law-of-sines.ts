import { theorem } from "../../schema/builders";

export default theorem({
  "label": "thm:extended-law-of-sines",
  "title": "The extended law of sines",
  "uses": [
    "thm:inscribed-angle",
    "thm:law-of-sines"
  ],
  "lean": {
    "ref": "mathlib:Affine.Triangle.dist_div_sin_angle_eq_two_mul_circumradius",
    "validation": "external"
  },
  "proofs": [
    "prf:extended-law-of-sines"
  ],
  "tags": [
    "key-result"
  ]
});
